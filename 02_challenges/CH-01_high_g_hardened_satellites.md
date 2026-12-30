# CH-01: High-G Hardened Satellites and Avionics

## Problem Statement
Conventional satellites are designed for roughly `5 to 15 g` rocket launch loads with fragile deployable solar arrays, liquid batteries, and cantilevered optics. Satellite Sling's Tier 2 baseline sustains `~200 g` (`1,961.3 m/s^2`, `P-03`) for `4.08 s` (cargo-only forever), and subscale Tier 1 test rigs may spike even higher (`1,000+ g`). Standard off-the-shelf CubeSat buses crack, delaminate, or lose crystal oscillator stability under sustained axial acceleration.

## Current State
Clock 1/2 precedents already exceed `200 g` by orders of magnitude. Guided artillery shells such as the M982 Excalibur operate around `15,000 g` (`P-05`, verified). SpinLaunch completed `10` suborbital tests up to `30,000 ft` (`2021 to 2022`) and demonstrated `10,000 g` survival testing for CubeSat/OreSat subsystems before spinning off Meridian Space in September 2026. The remaining gap is publishing open, non-proprietary SmallSat structural, battery, and reaction-wheel screening standards.

## Target Goal
Clock 2/3a open reference specification for a `200 g` continuous / `1,000 g` shock-qualified modular cargo satellite envelope (`1U` to `1,000 kg` class), including potting compounds, connector retention, solid-state or ruggedized lithium batteries, MEMS inertial sensors, and cold-gas or solid apogee-kick integration.

## How to Contribute
- Draft an open component qualification matrix separating verified `10,000 g` to `15,000 g` artillery/SpinLaunch precedents from untested commercial parts.
- Model axial load paths and potting mass penalties inside `03_hardware/mechanical_cad/`.
- Propose non-destructive centrifuge or drop-tower coupon tests in GitHub Discussions.
