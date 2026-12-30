import * as THREE from "./vendor/three.module.min.js";

const REPO_BASE = "https://github.com/Colorado-Startups/satellite-sling/blob/main/02_challenges/";

const PALETTE = {
  ground: 0xf6f7fb,
  navy: 0x001970,
  navyMid: 0x1e3385,
  ridgeSlate: 0xcbd5ea,
  iceTube: 0xcbe0ff,
  alpenglowDeep: 0xc43c1c,
  alpenglow: 0xff5a36,
  violetDeep: 0x5636d6,
  violet: 0x7b5cff,
  violetGlow: 0x886aff,
  goldDeep: 0x8a6212,
  gold: 0xf2b233,
  gridLine: 0xd0d9ec,
};

const TIER_META = {
  suborbital: {
    label: "Tier 1: Suborbital Test Sling · Mach 3 to 9 goal",
    clock: "Clock 1/2 (2026 to 2028) -> Clock 3a",
    camRadius: 9.8,
    camElev: 0.34,
    camAzim: 0.56,
  },
  mountain: {
    label: "Tier 2: Mountain Mass Driver · ~10 mi (16.3 km) · ~200 g east",
    clock: "Clock 3a Horizon (Q-01: 7% orbit by 2040)",
    camRadius: 11.4,
    camElev: 0.3,
    camAzim: 0.42,
  },
  skyhook: {
    label: "Tier 3: Orbital Skyhook Catcher · Rotating LEO MXER tether",
    clock: "Clock 3b (15 to 20+ yr horizon)",
    camRadius: 10.6,
    camElev: 0.32,
    camAzim: 0.62,
  },
};

const SUBSYSTEMS = [
  {
    id: "coils",
    name: "Pulsed Power & Maglev Coils",
    tag: "CH-04",
    colorHex: "#7B5CFF",
    clock: "Clock 1/2 (MJ banks) -> Clock 3a (32 GJ)",
    body: "Non-contact linear induction / superconducting coils fed by capacitor or flywheel galleries. A 1,000 kg package at 8 km/s carries 32 GJ kinetic energy (~7.8 GW avg, ~15.7 GW peak over 4.08 s before losses).",
    goal: "32 GJ / ~4.08 s shot",
    file: "CH-04_pulsed_power_and_maglev_coils.md",
  },
  {
    id: "muzzle",
    name: "Vacuum Tube & Plasma Window",
    tag: "CH-02",
    colorHex: "#FF5A36",
    clock: "Clock 2 (coupons) -> Clock 3a (muzzle seal)",
    body: "Near-vacuum launch bore sealed at the atmospheric exit by fast mechanical shutters and an Ady Hershcovitch-style magnetically confined plasma window to block shock inrush without debris.",
    goal: "<10 Pa bore to ambient",
    file: "CH-02_vacuum_muzzle_and_plasma_window.md",
  },
  {
    id: "aeroshell",
    name: "Aeroshell & Hardened Cargo",
    tag: "CH-01 / CH-03",
    colorHex: "#C43C1C",
    clock: "Clock 1 (15k g shells) -> Clock 3a (Mach 24.7)",
    body: "Cargo-only forever (~200 g excludes humans). Potted SmallSat avionics sit inside an ablative hypersonic aeroshell and separable sabot built for ~Mach 24.5 to 24.7 exit heating at 260 K.",
    goal: "~200 g, cargo-only",
    file: "CH-03_hypersonic_aeroshell_and_heating.md",
  },
  {
    id: "orbit",
    name: "Kick Stage & Orbital Skyhook",
    tag: "CH-05 / CH-06",
    colorHex: "#F2B233",
    clock: "Clock 3a (kick) -> Clock 3b (MXER tether)",
    body: "A ground sling alone produces a suborbital ellipse (drag-free 4 km x 400 km: v_p = 8,025.5 m/s, dv_circ = 116.4 m/s). Orbit requires an onboard apogee kick thruster (Tier 2) or a rotating LEO MXER skyhook catcher (Tier 3).",
    goal: "dv_circ 116.4 m/s base",
    file: "CH-05_orbital_circularization_and_kick_stage.md",
  },
  {
    id: "siting",
    name: "Siting, Safety & Sacred Land",
    tag: "CH-07 to CH-09",
    colorHex: "#001970",
    clock: "All Tiers · Ethics & FAA Part 450/420",
    body: "All ridge geometry here is strictly abstract. Pikes Peak (Tava Kaa-vi, Ute) and Blanca Peak (Sisnaajini, Navajo) are never depicted or proposed as launcher sites. National Park and wilderness exclusions apply alongside coastal-first proving corridors.",
    goal: "Zero sacred-peak siting",
    file: "CH-09_siting_geology_and_sacred_land.md",
  },
];

const canvas = document.getElementById("scene-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(PALETTE.ground);

const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 120);

scene.add(new THREE.HemisphereLight(0xffffff, 0xcad6f0, 1.35));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.42);
keyLight.position.set(9, 13, 10);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0xc2d5ff, 0.85);
rimLight.position.set(-8, 7, -9);
scene.add(rimLight);

const grid = new THREE.GridHelper(22, 22, 0xb8c6e2, PALETTE.gridLine);
grid.position.y = -1.95;
scene.add(grid);

const rootGroup = new THREE.Group();
scene.add(rootGroup);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let currentTier = "suborbital";
let selectedSubsystem = "coils";
let explodeFactor = 0.16;
let pulsesOn = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let animatedPulses = [];
let explodableParts = [];
let interactiveMeshes = [];
let skyhookSpinner = null;

const orbit = {
  radius: TIER_META.suborbital.camRadius,
  azim: TIER_META.suborbital.camAzim,
  elev: TIER_META.suborbital.camElev,
  dragging: false,
  lastX: 0,
  lastY: 0,
  moved: false,
};

function updateCamera() {
  const x = orbit.radius * Math.cos(orbit.elev) * Math.sin(orbit.azim);
  const y = orbit.radius * Math.sin(orbit.elev);
  const z = orbit.radius * Math.cos(orbit.elev) * Math.cos(orbit.azim);
  camera.position.set(x, y, z);
  camera.lookAt(0, 0.15, 0);
}

function resizeRenderer() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(300, Math.floor(rect.width));
  const h = Math.max(380, Math.floor(rect.height));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function disposeObject(obj) {
  if (obj.children && obj.children.length > 0) {
    while (obj.children.length > 0) {
      const child = obj.children[obj.children.length - 1];
      obj.remove(child);
      disposeObject(child);
    }
  }
  if (obj.geometry) obj.geometry.dispose();
  if (obj.material) {
    if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
    else obj.material.dispose();
  }
}

function clearGroup(group) {
  while (group.children.length > 0) {
    const child = group.children[group.children.length - 1];
    group.remove(child);
    disposeObject(child);
  }
  animatedPulses = [];
  explodableParts = [];
  interactiveMeshes = [];
  skyhookSpinner = null;
}

function tagPart(mesh, subsystemId, explodeVec, highlightEmissive = null) {
  mesh.userData.subsystemId = subsystemId;
  mesh.userData.basePos = mesh.position.clone();
  mesh.userData.explodeVec = explodeVec.clone();
  if (mesh.material && "emissive" in mesh.material) {
    mesh.userData.baseEmissiveHex = mesh.material.emissive.getHex();
    mesh.userData.baseEmissiveIntensity = mesh.material.emissiveIntensity;
    mesh.userData.highlightEmissiveHex =
      highlightEmissive !== null ? highlightEmissive : mesh.material.emissive.getHex() || 0x3b52b5;
  }
  explodableParts.push(mesh);
  interactiveMeshes.push(mesh);
  return mesh;
}

function makeNavyMat() {
  return new THREE.MeshStandardMaterial({
    color: PALETTE.navy,
    metalness: 0.62,
    roughness: 0.34,
  });
}

function makeNavySoftMat() {
  return new THREE.MeshStandardMaterial({
    color: PALETTE.navyMid,
    metalness: 0.45,
    roughness: 0.42,
  });
}

function makeTubeMat() {
  return new THREE.MeshPhysicalMaterial({
    color: PALETTE.iceTube,
    emissive: PALETTE.violetGlow,
    emissiveIntensity: 0.16,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.72,
    clearcoat: 0.9,
  });
}

function makeGlowMat(colorHex, emissiveHex, intensity = 0.55) {
  return new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity: intensity,
    metalness: 0.35,
    roughness: 0.28,
  });
}

function addPulseCurve(curve, colorHex, speed, phase, radius = 0.095) {
  const geo = new THREE.SphereGeometry(radius, 12, 12);
  const mat = new THREE.MeshBasicMaterial({ color: colorHex });
  const sphere = new THREE.Mesh(geo, mat);
  rootGroup.add(sphere);
  animatedPulses.push({ mesh: sphere, curve, speed, phase });
}

function buildSuborbital() {
  // Evacuated horizontal EM test tube on trestles.
  const tubeGeo = new THREE.CylinderGeometry(0.46, 0.46, 7.6, 28, 1, false);
  tubeGeo.rotateZ(Math.PI / 2);
  const tube = new THREE.Mesh(tubeGeo, makeTubeMat());
  tube.position.set(0, 0.15, 0);
  rootGroup.add(tagPart(tube, "muzzle", new THREE.Vector3(0, 0.65, 0), PALETTE.alpenglow));

  // Support trestles (siting/safety footing).
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.1;
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.72, 1.35), makeNavyMat());
    pier.position.set(x, -1.08, 0);
    rootGroup.add(tagPart(pier, "siting", new THREE.Vector3(0, -0.55, 0), PALETTE.navyMid));
  }

  // 8 maglev drive coil rings along the evacuated rail.
  for (let i = 0; i < 8; i++) {
    const x = -3.2 + i * 0.9;
    const coilGeo = new THREE.TorusGeometry(0.64, 0.095, 14, 36);
    coilGeo.rotateY(Math.PI / 2);
    const coil = new THREE.Mesh(coilGeo, makeGlowMat(PALETTE.violet, PALETTE.violetDeep, 0.42));
    coil.position.set(x, 0.15, 0);
    rootGroup.add(tagPart(coil, "coils", new THREE.Vector3((i - 3.5) * 0.08, 0.35, 0.35)));
  }

  // Flanking pulsed capacitor banks with gold busbars.
  for (let b = -1; b <= 1; b++) {
    const bx = b * 2.1;
    const bank = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 1.05), makeNavySoftMat());
    bank.position.set(bx, -1.45, -1.7);
    rootGroup.add(tagPart(bank, "coils", new THREE.Vector3(0, -0.2, -0.85)));

    const capTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.18, 0.85),
      makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.38)
    );
    capTop.position.set(bx, -0.88, -1.7);
    rootGroup.add(tagPart(capTop, "coils", new THREE.Vector3(0, 0.15, -0.95)));

    const conduit = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.05, 1.2),
      makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.25)
    );
    conduit.position.set(bx, -0.35, -0.92);
    rootGroup.add(tagPart(conduit, "coils", new THREE.Vector3(0, 0.1, -0.6)));
  }

  // Fast muzzle valve + plasma window collar at right exit.
  const valveHousing = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 1.55), makeNavyMat());
  valveHousing.position.set(3.85, 0.15, 0);
  rootGroup.add(tagPart(valveHousing, "muzzle", new THREE.Vector3(0.95, 0, 0), PALETTE.alpenglow));

  const plasmaRingGeo = new THREE.TorusGeometry(0.56, 0.11, 16, 40);
  plasmaRingGeo.rotateY(Math.PI / 2);
  const plasmaRing = new THREE.Mesh(plasmaRingGeo, makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.72));
  plasmaRing.position.set(4.2, 0.15, 0);
  rootGroup.add(tagPart(plasmaRing, "muzzle", new THREE.Vector3(1.35, 0, 0)));

  // High-g test payload sled emerging from bore.
  const sledGeo = new THREE.ConeGeometry(0.28, 1.2, 20);
  sledGeo.rotateZ(-Math.PI / 2);
  const sled = new THREE.Mesh(sledGeo, makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.35));
  sled.position.set(2.35, 0.15, 0);
  rootGroup.add(tagPart(sled, "aeroshell", new THREE.Vector3(0.7, 0.75, 0)));

  // Apogee kick reference target ring downrange.
  const rangeMarkerGeo = new THREE.TorusGeometry(0.32, 0.04, 12, 28);
  rangeMarkerGeo.rotateY(Math.PI / 2);
  const rangeMarker = new THREE.Mesh(rangeMarkerGeo, makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.45));
  rangeMarker.position.set(5.45, 0.35, 0);
  rootGroup.add(tagPart(rangeMarker, "orbit", new THREE.Vector3(1.1, 0.4, 0)));

  const borePath = new THREE.LineCurve3(new THREE.Vector3(-3.6, 0.15, 0), new THREE.Vector3(5.6, 0.35, 0));
  addPulseCurve(borePath, PALETTE.alpenglow, 0.52, 0.0, 0.1);
  addPulseCurve(borePath, PALETTE.violetGlow, 0.52, 0.5, 0.09);
}

function buildMountain() {
  // Strictly generic abstract cutaway ridge slope (no real or sacred peak depicted).
  const slopeShape = new THREE.Shape();
  slopeShape.moveTo(-4.8, -1.9);
  slopeShape.lineTo(2.4, -1.9);
  slopeShape.lineTo(2.4, 1.45);
  slopeShape.lineTo(-4.8, -1.25);
  slopeShape.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(slopeShape, {
    depth: 2.2,
    bevelEnabled: false,
  });
  extrudeGeo.translate(0, 0, -1.65);
  const ridgeMat = new THREE.MeshStandardMaterial({
    color: PALETTE.ridgeSlate,
    roughness: 0.78,
    metalness: 0.08,
  });
  const ridge = new THREE.Mesh(extrudeGeo, ridgeMat);
  rootGroup.add(tagPart(ridge, "siting", new THREE.Vector3(0, -0.3, -1.1), PALETTE.navyMid));

  // Cutaway base plinth showing abstract engineering datum.
  const base = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.28, 3.4), makeNavyMat());
  base.position.set(-1.1, -1.8, -0.25);
  rootGroup.add(tagPart(base, "siting", new THREE.Vector3(0, -0.75, 0)));

  // Inclined evacuated launch tube along the generic slope.
  const slopeAngle = Math.atan2(1.45 - (-1.25), 2.4 - (-4.8));
  const tunnelLen = 7.7;
  const tunnelGeo = new THREE.CylinderGeometry(0.4, 0.4, tunnelLen, 28);
  tunnelGeo.rotateZ(Math.PI / 2 - slopeAngle);
  const tunnel = new THREE.Mesh(tunnelGeo, makeTubeMat());
  tunnel.position.set(-1.2, 0.16, 0.18);
  rootGroup.add(tagPart(tunnel, "muzzle", new THREE.Vector3(-0.15, 0.75, 0.65), PALETTE.alpenglow));

  // Drive coil rings up the inclined tunnel.
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = -4.5 + t * 6.6;
    const y = -1.08 + t * 2.48;
    const ringGeo = new THREE.TorusGeometry(0.56, 0.085, 14, 32);
    ringGeo.rotateY(Math.PI / 2);
    ringGeo.rotateZ(slopeAngle);
    const ring = new THREE.Mesh(ringGeo, makeGlowMat(PALETTE.violet, PALETTE.violetDeep, 0.44));
    ring.position.set(x, y, 0.18);
    rootGroup.add(tagPart(ring, "coils", new THREE.Vector3(0, 0.35, 0.8)));
  }

  // Underground capacitor power galleries carved into the cutaway front.
  for (let g = 0; g < 3; g++) {
    const gx = -2.9 + g * 1.9;
    const gy = -1.25 + g * 0.25;
    const bay = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.56, 0.55),
      makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.42)
    );
    bay.position.set(gx, gy, 0.56);
    rootGroup.add(tagPart(bay, "coils", new THREE.Vector3(0, -0.35, 0.95)));
  }

  // Plasma-window muzzle collar exiting the upper ridge.
  const muzzleGeo = new THREE.TorusGeometry(0.58, 0.13, 16, 36);
  muzzleGeo.rotateY(Math.PI / 2);
  muzzleGeo.rotateZ(slopeAngle);
  const muzzle = new THREE.Mesh(muzzleGeo, makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.78));
  muzzle.position.set(2.42, 1.52, 0.18);
  rootGroup.add(tagPart(muzzle, "muzzle", new THREE.Vector3(0.75, 0.45, 0.45)));

  // Departing aeroshell + apogee kick trajectory arc.
  const arcCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(2.42, 1.52, 0.18),
    new THREE.Vector3(4.35, 2.75, 0.18),
    new THREE.Vector3(5.85, 2.9, 0.18)
  );
  const arcGeo = new THREE.TubeGeometry(arcCurve, 40, 0.055, 10, false);
  const arcMesh = new THREE.Mesh(arcGeo, makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.55));
  rootGroup.add(tagPart(arcMesh, "orbit", new THREE.Vector3(0.8, 0.75, 0)));

  const craftGeo = new THREE.ConeGeometry(0.24, 0.95, 18);
  craftGeo.rotateZ(-Math.PI / 2 + 0.25);
  const craft = new THREE.Mesh(craftGeo, makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.5));
  craft.position.set(4.15, 2.48, 0.18);
  rootGroup.add(tagPart(craft, "aeroshell", new THREE.Vector3(0.95, 0.95, 0)));

  const boreCurve = new THREE.LineCurve3(
    new THREE.Vector3(-4.5, -1.08, 0.18),
    new THREE.Vector3(2.42, 1.52, 0.18)
  );
  addPulseCurve(boreCurve, PALETTE.violetGlow, 0.48, 0.0, 0.11);
  addPulseCurve(arcCurve, PALETTE.alpenglow, 0.58, 0.25, 0.1);
}

function buildSkyhook() {
  // Curved Earth-limb reference arc beneath orbital catcher.
  const limbCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-5.8, -2.05, -1.4),
    new THREE.Vector3(0, -1.2, -1.4),
    new THREE.Vector3(5.8, -2.05, -1.4)
  );
  const limbMesh = new THREE.Mesh(
    new THREE.TubeGeometry(limbCurve, 48, 0.06, 10, false),
    makeNavySoftMat()
  );
  rootGroup.add(tagPart(limbMesh, "siting", new THREE.Vector3(0, -0.65, -0.6)));

  // Rotating LEO MXER hub and twin counterweighted tether arms.
  const spinner = new THREE.Group();
  spinner.position.set(0, 0.55, 0);
  rootGroup.add(spinner);
  skyhookSpinner = spinner;

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.1, 8), makeNavyMat());
  hub.rotation.x = Math.PI / 2;
  spinner.add(tagPart(hub, "orbit", new THREE.Vector3(0, 0.35, 0)));

  // Glowing violet electrodynamic reboost rails mounted laterally on hub.
  for (const sx of [-1.85, 1.85]) {
    const edtRail = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.18, 0.42),
      makeGlowMat(PALETTE.violet, PALETTE.violetDeep, 0.62)
    );
    edtRail.position.set(sx, 0, 0);
    spinner.add(tagPart(edtRail, "coils", new THREE.Vector3(sx * 0.45, 0, 0)));
  }

  // Twin tether arms + counterweight (top) and catcher cradle (bottom).
  const armLen = 2.65;
  const topArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, armLen, 16),
    makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.48)
  );
  topArm.position.set(0, armLen / 2 + 0.55, 0);
  spinner.add(tagPart(topArm, "orbit", new THREE.Vector3(0, 0.95, 0)));

  const bottomArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, armLen, 16),
    makeGlowMat(PALETTE.gold, PALETTE.goldDeep, 0.48)
  );
  bottomArm.position.set(0, -(armLen / 2 + 0.55), 0);
  spinner.add(tagPart(bottomArm, "orbit", new THREE.Vector3(0, -0.95, 0)));

  const counterweight = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.9), makeNavyMat());
  counterweight.position.set(0, armLen + 0.85, 0);
  spinner.add(tagPart(counterweight, "siting", new THREE.Vector3(0, 1.25, 0)));

  const catcherRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.13, 16, 36),
    makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.74)
  );
  catcherRing.position.set(0, -(armLen + 0.85), 0);
  spinner.add(tagPart(catcherRing, "muzzle", new THREE.Vector3(0, -1.25, 0)));

  // Approaching suborbital capsule and rendezvous curve.
  const approachCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-4.6, -1.65, 0.2),
    new THREE.Vector3(-2.1, -1.45, 0.2),
    new THREE.Vector3(-0.35, -1.9, 0.05)
  );
  const approachTube = new THREE.Mesh(
    new THREE.TubeGeometry(approachCurve, 36, 0.05, 8, false),
    makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.45)
  );
  rootGroup.add(tagPart(approachTube, "aeroshell", new THREE.Vector3(-0.65, -0.45, 0)));

  const capsuleGeo = new THREE.ConeGeometry(0.24, 0.88, 18);
  capsuleGeo.rotateZ(-Math.PI / 2);
  const capsule = new THREE.Mesh(capsuleGeo, makeGlowMat(PALETTE.alpenglow, PALETTE.alpenglowDeep, 0.55));
  capsule.position.set(-2.5, -1.55, 0.2);
  rootGroup.add(tagPart(capsule, "aeroshell", new THREE.Vector3(-0.85, -0.5, 0.35)));

  addPulseCurve(approachCurve, PALETTE.alpenglow, 0.5, 0.0, 0.1);
  addPulseCurve(
    new THREE.LineCurve3(new THREE.Vector3(-2.6, 0.55, 0), new THREE.Vector3(2.6, 0.55, 0)),
    PALETTE.violetGlow,
    0.45,
    0.4,
    0.09
  );
}

function applyExplode() {
  for (const part of explodableParts) {
    part.position.copy(part.userData.basePos).addScaledVector(part.userData.explodeVec, explodeFactor);
  }
}

function applyHighlight() {
  for (const mesh of interactiveMeshes) {
    const isHit = mesh.userData.subsystemId === selectedSubsystem;
    if (mesh.material && "emissive" in mesh.material && "baseEmissiveHex" in mesh.userData) {
      if (isHit) {
        mesh.material.emissive.setHex(mesh.userData.highlightEmissiveHex);
        mesh.material.emissiveIntensity = Math.max(mesh.userData.baseEmissiveIntensity + 0.35, 0.58);
      } else {
        mesh.material.emissive.setHex(mesh.userData.baseEmissiveHex);
        mesh.material.emissiveIntensity = mesh.userData.baseEmissiveIntensity;
      }
    }
  }
  document.querySelectorAll(".sub-btn").forEach((btn) => {
    const selected = btn.dataset.id === selectedSubsystem;
    btn.classList.toggle("selected", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
}

function showSubsystemDetail(id) {
  selectedSubsystem = id;
  const sub = SUBSYSTEMS.find((s) => s.id === id) || SUBSYSTEMS[0];
  document.getElementById("detail-clock").textContent = sub.clock;
  document.getElementById("detail-title").textContent = sub.name;
  document.getElementById("detail-body").textContent = sub.body;
  document.getElementById("detail-goal").textContent = sub.goal;
  document.getElementById("detail-challenge").textContent = sub.tag;
  document.getElementById("detail-link").href = `${REPO_BASE}${sub.file}`;
  applyHighlight();
}

function buildTier(tierKey) {
  currentTier = tierKey;
  clearGroup(rootGroup);
  if (tierKey === "suborbital") buildSuborbital();
  else if (tierKey === "mountain") buildMountain();
  else buildSkyhook();

  const meta = TIER_META[tierKey];
  document.getElementById("tier-badge").textContent = meta.label;
  document.getElementById("clock-badge").textContent = meta.clock;
  rootGroup.rotation.y = 0;
  orbit.radius = meta.camRadius;
  orbit.elev = meta.camElev;
  orbit.azim = meta.camAzim;
  updateCamera();
  applyExplode();
  applyHighlight();

  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.tier === tierKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function populateSidebar() {
  const list = document.getElementById("subsystem-list");
  list.replaceChildren();
  for (const sub of SUBSYSTEMS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sub-btn";
    btn.dataset.id = sub.id;
    btn.setAttribute("aria-pressed", String(sub.id === selectedSubsystem));

    const left = document.createElement("span");
    left.className = "sub-label";

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.backgroundColor = sub.colorHex;
    left.appendChild(dot);
    left.appendChild(document.createTextNode(sub.name));

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = sub.tag;

    btn.appendChild(left);
    btn.appendChild(tag);
    btn.addEventListener("click", () => showSubsystemDetail(sub.id));
    list.appendChild(btn);
  }
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => buildTier(tab.dataset.tier));
});

const explodeRange = document.getElementById("explode-range");
const explodeValue = document.getElementById("explode-value");
explodeRange.addEventListener("input", () => {
  explodeFactor = Number(explodeRange.value) / 100;
  explodeValue.textContent = `${explodeRange.value}%`;
  applyExplode();
});

const togglePulsesBtn = document.getElementById("toggle-pulses");
function syncPulseBtn() {
  togglePulsesBtn.setAttribute("aria-pressed", String(pulsesOn));
  togglePulsesBtn.textContent = pulsesOn ? "Pulses: On" : "Pulses: Off";
}
togglePulsesBtn.addEventListener("click", () => {
  pulsesOn = !pulsesOn;
  syncPulseBtn();
});
syncPulseBtn();

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
reducedMotionQuery.addEventListener("change", (ev) => {
  if (ev.matches) {
    pulsesOn = false;
    syncPulseBtn();
  }
});

document.getElementById("reset-camera").addEventListener("click", () => {
  const meta = TIER_META[currentTier];
  rootGroup.rotation.y = 0;
  orbit.radius = meta.camRadius;
  orbit.elev = meta.camElev;
  orbit.azim = meta.camAzim;
  updateCamera();
});

canvas.addEventListener("pointerdown", (e) => {
  orbit.dragging = true;
  orbit.moved = false;
  orbit.lastX = e.clientX;
  orbit.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
  if (!orbit.dragging) return;
  const dx = e.clientX - orbit.lastX;
  const dy = e.clientY - orbit.lastY;
  if (Math.abs(dx) + Math.abs(dy) > 2) orbit.moved = true;
  orbit.azim -= dx * 0.008;
  orbit.elev = Math.max(-0.22, Math.min(1.25, orbit.elev + dy * 0.007));
  orbit.lastX = e.clientX;
  orbit.lastY = e.clientY;
  updateCamera();
});

canvas.addEventListener("pointercancel", () => {
  orbit.dragging = false;
});

canvas.addEventListener("pointerup", (e) => {
  orbit.dragging = false;
  if (!orbit.moved) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.subsystemId) {
      showSubsystemDetail(hits[0].object.userData.subsystemId);
    }
  }
});

canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    orbit.radius = Math.max(4.5, Math.min(18.5, orbit.radius + e.deltaY * 0.005));
    updateCamera();
  },
  { passive: false }
);

window.addEventListener("resize", resizeRenderer);

populateSidebar();
resizeRenderer();
buildTier("suborbital");

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;

  if (pulsesOn) {
    const tSec = now * 0.001;
    for (const p of animatedPulses) {
      p.mesh.visible = true;
      const u = (tSec * p.speed + p.phase) % 1.0;
      p.curve.getPoint(u, p.mesh.position);
    }
    if (skyhookSpinner) {
      skyhookSpinner.rotation.z += dt * 0.35;
    } else {
      rootGroup.rotation.y += dt * 0.06;
    }
  } else {
    for (const p of animatedPulses) {
      p.mesh.visible = false;
    }
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
