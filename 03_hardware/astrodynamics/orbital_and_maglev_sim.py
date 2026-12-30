#!/usr/bin/env python3
"""Stdlib-only astrodynamics and linear maglev baseline verifier.

Reproduces the canonical numbers in 00_project_system/MASTER_PLAN.md:
- Acceleration track length L = v^2 / (2 * a) (~16.3 km at ~200 g to 8 km/s)
- Eastward Earth rotation bonus 465.1 * cos(lat) * sin(az)
- Drag-free 4 km x 400 km transfer ellipse (v_p = 8,025.5 m/s, dv_circ = 116.4 m/s)
- Kinetic energy & pulsed power for 1,000 kg at 8 km/s (32 GJ, ~7.8 GW avg / ~15.7 GW peak)
- Tier 3 skyhook catch-speed delta-v and energy savings

Usage:
  python3 03_hardware/astrodynamics/orbital_and_maglev_sim.py --dry-run
  python3 03_hardware/astrodynamics/orbital_and_maglev_sim.py --self-test
"""

from __future__ import annotations

import argparse
import json
import math
import sys

G0_M_S2 = 9.80665
EARTH_EQ_SPEED_M_S = 465.1
EARTH_MEAN_RADIUS_KM = 6371.0
MU_EARTH_KM3_S2 = 398600.4418
GAMMA_AIR = 1.4
R_DRY_AIR = 287.05


def track_kinematics(v_exit_m_s: float, accel_g: float) -> dict[str, float]:
    accel_m_s2 = accel_g * G0_M_S2
    length_m = (v_exit_m_s ** 2) / (2.0 * accel_m_s2)
    duration_s = v_exit_m_s / accel_m_s2
    return {
        "v_exit_m_s": v_exit_m_s,
        "accel_g": accel_g,
        "accel_m_s2": round(accel_m_s2, 3),
        "length_m": round(length_m, 2),
        "length_km": round(length_m / 1000.0, 3),
        "length_mi": round(length_m / 1609.344, 3),
        "duration_s": round(duration_s, 3),
    }


def speed_of_sound_m_s(temp_k: float) -> float:
    return math.sqrt(GAMMA_AIR * R_DRY_AIR * temp_k)


def earth_rotation_bonus_m_s(lat_deg: float, azimuth_deg: float) -> float:
    lat_rad = math.radians(lat_deg)
    az_rad = math.radians(azimuth_deg)
    return EARTH_EQ_SPEED_M_S * math.cos(lat_rad) * math.sin(az_rad)


def transfer_ellipse(perigee_alt_km: float, apogee_alt_km: float) -> dict[str, float]:
    r_p = EARTH_MEAN_RADIUS_KM + perigee_alt_km
    r_a = EARTH_MEAN_RADIUS_KM + apogee_alt_km
    semi_major = 0.5 * (r_p + r_a)
    v_p_m_s = math.sqrt(MU_EARTH_KM3_S2 * (2.0 / r_p - 1.0 / semi_major)) * 1000.0
    v_a_m_s = v_p_m_s * (r_p / r_a)
    v_circ_m_s = math.sqrt(MU_EARTH_KM3_S2 / r_a) * 1000.0
    dv_circ_m_s = v_circ_m_s - v_a_m_s
    return {
        "perigee_alt_km": perigee_alt_km,
        "apogee_alt_km": apogee_alt_km,
        "v_p_m_s": round(v_p_m_s, 2),
        "v_a_m_s": round(v_a_m_s, 2),
        "v_circ_400_m_s": round(v_circ_m_s, 2),
        "dv_circ_m_s": round(dv_circ_m_s, 2),
    }


def pulsed_power_budget(mass_kg: float, v_exit_m_s: float, duration_s: float) -> dict[str, float]:
    ke_j = 0.5 * mass_kg * (v_exit_m_s ** 2)
    p_avg_w = ke_j / duration_s
    # Under constant acceleration, v(t) = a*t so peak power at exit P_peak = m*a*v_exit = 2 * P_avg.
    p_peak_w = 2.0 * p_avg_w
    return {
        "mass_kg": mass_kg,
        "v_exit_m_s": v_exit_m_s,
        "ke_gj": round(ke_j / 1e9, 3),
        "p_avg_gw": round(p_avg_w / 1e9, 3),
        "p_peak_gw": round(p_peak_w / 1e9, 3),
    }


def skyhook_catch_reduction(v_base_m_s: float, v_catch_m_s: float) -> dict[str, float]:
    dv_saved = v_base_m_s - v_catch_m_s
    ke_ratio = (v_catch_m_s / v_base_m_s) ** 2
    heat_proxy_ratio = (v_catch_m_s / v_base_m_s) ** 3
    return {
        "v_base_m_s": v_base_m_s,
        "v_catch_m_s": v_catch_m_s,
        "dv_saved_m_s": round(dv_saved, 1),
        "ke_fraction_remaining": round(ke_ratio, 4),
        "ke_reduction_pct": round((1.0 - ke_ratio) * 100.0, 2),
        "stagnation_heating_proxy_ratio": round(heat_proxy_ratio, 4),
    }


def compute_baseline() -> dict[str, object]:
    kin = track_kinematics(v_exit_m_s=8000.0, accel_g=200.0)
    a_260 = speed_of_sound_m_s(260.0)
    orb = transfer_ellipse(perigee_alt_km=4.0, apogee_alt_km=400.0)
    pwr = pulsed_power_budget(mass_kg=1000.0, v_exit_m_s=8000.0, duration_s=kin["duration_s"])
    return {
        "status": "ok",
        "kinematics_200g_8kms": kin,
        "mach_at_260k": round(8000.0 / a_260, 2),
        "rotation_bonus_m_s": {
            "lat_37_1_east_90": round(earth_rotation_bonus_m_s(37.1, 90.0), 1),
            "lat_37_9_east_90": round(earth_rotation_bonus_m_s(37.9, 90.0), 1),
            "lat_37_5_se_135": round(earth_rotation_bonus_m_s(37.5, 135.0), 1),
        },
        "transfer_ellipse_4x400_km": orb,
        "pulsed_power_1000kg": pwr,
        "skyhook_examples": [
            skyhook_catch_reduction(8000.0, 6000.0),
            skyhook_catch_reduction(8000.0, 5000.0),
            skyhook_catch_reduction(8000.0, 4000.0),
        ],
    }


def self_test() -> int:
    data = compute_baseline()
    kin = data["kinematics_200g_8kms"]
    rot = data["rotation_bonus_m_s"]
    orb = data["transfer_ellipse_4x400_km"]
    pwr = data["pulsed_power_1000kg"]
    sky = data["skyhook_examples"]

    checks = [
        (abs(kin["length_km"] - 16.315) < 0.05, f"expected ~16.3 km track, got {kin['length_km']}"),
        (abs(kin["duration_s"] - 4.079) < 0.02, f"expected ~4.08 s duration, got {kin['duration_s']}"),
        (abs(rot["lat_37_1_east_90"] - 371.0) < 0.2, f"expected ~371.0 m/s at 37.1N east, got {rot['lat_37_1_east_90']}"),
        (abs(rot["lat_37_9_east_90"] - 367.0) < 0.2, f"expected ~367.0 m/s at 37.9N east, got {rot['lat_37_9_east_90']}"),
        (abs(rot["lat_37_5_se_135"] - 260.9) < 0.3, f"expected ~260.9 m/s at 37.5N SE, got {rot['lat_37_5_se_135']}"),
        (abs(orb["v_p_m_s"] - 8025.5) < 0.5, f"expected v_p ~8025.5 m/s, got {orb['v_p_m_s']}"),
        (abs(orb["dv_circ_m_s"] - 116.4) < 0.3, f"expected dv_circ ~116.4 m/s, got {orb['dv_circ_m_s']}"),
        (abs(pwr["ke_gj"] - 32.0) < 0.01, f"expected 32 GJ kinetic energy, got {pwr['ke_gj']}"),
        (abs(pwr["p_avg_gw"] - 7.845) < 0.05, f"expected ~7.8 GW avg power, got {pwr['p_avg_gw']}"),
        (abs(pwr["p_peak_gw"] - 15.69) < 0.1, f"expected ~15.7 GW peak power, got {pwr['p_peak_gw']}"),
        (sky[0]["ke_reduction_pct"] == 43.75, f"expected 43.75% KE reduction at 6 km/s, got {sky[0]['ke_reduction_pct']}"),
        (sky[2]["ke_reduction_pct"] == 75.0, f"expected 75.0% KE reduction at 4 km/s, got {sky[2]['ke_reduction_pct']}"),
        (24.0 < data["mach_at_260k"] < 25.0, f"expected Mach ~24.5-24.8 at 260 K, got {data['mach_at_260k']}"),
    ]
    failed = [msg for ok, msg in checks if not ok]
    if failed:
        for msg in failed:
            print(f"self-test: FAIL: {msg}", file=sys.stderr)
        return 1
    print("self-test: PASS (track, rotation, 4x400 ellipse, 32 GJ pulsed power, skyhook delta-v)")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify Satellite Sling orbital and maglev baseline physics.")
    parser.add_argument("--dry-run", action="store_true", help="Print JSON baseline calculations.")
    parser.add_argument("--self-test", action="store_true", help="Verify baseline numbers against MASTER_PLAN.md.")
    args = parser.parse_args()

    if args.self_test:
        return self_test()
    if args.dry_run:
        print(json.dumps(compute_baseline(), indent=2))
        return 0
    print(json.dumps(compute_baseline(), indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
