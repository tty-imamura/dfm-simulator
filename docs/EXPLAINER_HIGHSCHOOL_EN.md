# Physics That Emerges from Simple Assumptions — An Introduction to the Determinant-Field Model (for science-minded high-schoolers)

Audience: anyone who has studied high-school mechanics (circular motion, universal gravitation).
This is **not real physics — it is a thought experiment with hypothetical laws**.
This is the English edition of `docs/EXPLAINER_HIGHSCHOOL.md`; the Japanese text is the original.

The whole document fits in one line:

> **Assume a simple Determinant-Field Model (DFM), and look-alikes of many real physical phenomena *emerge* on their own. Try them yourself in the app.**

We never wrote down the law of gravity, the laws of thermodynamics, phase transitions or
cosmic expansion as formulas. All we put in is a handful of rules that grow out of a single
idea — *coordinates are decided by majority vote*. And yet the screen fills with phenomena
that look strikingly like universal gravitation, time dilation, thermal equilibrium, latent
heat, boiling, molecules, galactic rotation and redshift. Where the resemblance holds and
where it breaks — you can probe that boundary yourself, in a simulator that runs in your
browser.

Simulator: `https://tty-imamura.github.io/dfm-simulator/` (works on iPhone; dev version at `/beta/`)
The axioms, equations and machine-verified results live in two English papers (core laws
and box universe) in the repository's `paper/` folder.

---

## 1. Starting riddle: a universe with a single star

Suppose the universe contains exactly one star. Can you say it is *moving*? To move is to
change position *relative to something*; with nothing to compare against, the question seems
undecidable. Newton's famous **bucket argument** led him to posit an invisible standard —
*absolute space*. The 19th-century physicist **Ernst Mach** pushed back: the water's surface
curves because it rotates *relative to the stars*; in an empty universe, rotation itself
would be meaningless (**Mach's principle**). Our model universe goes all-in on Mach's side.

## 2. The assumptions — all of them

1. **Determinant W**: space does not pre-exist. Each location's "ease of fixing
   coordinates" is the sum of w = mass / distance (m/d). **The determinant is a voting
   right on "which one is at rest" at that location** — more mass and less distance mean
   more votes. The contribution of the entire distant universe is folded into one number,
   the background determinant **D0**.
2. **Climb the slope**: particles accelerate up the determinant's gradient.
3. **Rest by majority (dragging)**: "at rest" at each point is the determinant-weighted
   average motion of nearby masses. Near a massive or spinning body, space itself is dragged.
4. **Clocks and light from one psi**: where W is high, clocks tick slower and light bends
   toward the "harder-to-travel" region — both from a single scalar psi.
5. **Heat is internal**: particles carry an internal temperature exchanged by contact.
   Temperature enters mechanics only as a repulsion — **thermal pressure (E5')**.
6. **Contact and bonds**: overlapping particles push back; under set conditions they carry
   short-range bonding/cohesive intermolecular forces.
7. **The box (optional)**: the distant universe's determinant, bundled into a "box",
   thins over time — cosmic expansion.

That's everything. Every phenomenon in the catalog below is a *consequence* of these rules.

## 3. The emergence catalog — what to verify, in which sample

Each entry states what you CAN confirm (✅) and what you CANNOT (⚠️) — hiding that boundary
is against this model's house rules.

### 3-1. Inverse-square gravity (🪐 Saturn's rings and the astronomy samples)

The slope of w = m/d is proportional to m/d². Having assumed only "gradient = force,"
**the inverse-square law of gravitation appears by itself** — no law of gravity was written.
- ✅ Orbits, ring stability, two/three-body motion (🌍 Earth & Moon uses the real mass
  ratio and synchronous rotation)
- ⚠️ The model is 2-D borrowing the 3-D formula; strong-field GR (black holes) is out of scope

### 3-2. The standard of inertia — Newton vs Mach (🪣 Mach's bucket)

One D0 slider is a miniature of the 300-year dispute.
- ✅ D0=0: space inside a spinning ring co-rotates (pure Mach). Large D0: the distant
  universe's votes win and you get near-absolute space (Newton) — continuously connected
- ⚠️ The real universe's D0 cannot be measured; it is a thought-experiment dial

### 3-3. Frame dragging and galactic rotation curves (🌌 Galaxy / 🌀 rotor solo)

Because the inner stars drag space around, outer stars ride the rotating space and keep
their speed with little gravity — **the outer stars move faster than in the no-drag control**
(a model-internal comparison — it does not say the whole curve becomes flat).
The suggested A/B runs drag-on vs drag-off side by side.
- ✅ A mechanism demo: *if* dragging were strong, the outer disc would move faster (stage "partial"
  in the phenomena status page — the yardstick is the speed ratio to the no-drag control). Momentum
  and angular momentum are conserved exactly, reaction included (see the conservation monitor)
- ⚠️ **Not a claim about the real universe.** Real dragging (Lense-Thirring) is tiny, and
  dark matter has many independent lines of evidence

### 3-4. Time dilation, light bending, Shapiro delay (🛰️ weak-field GR calibration, 🔭 lensing, ☿ Mercury)

Set the knob — the spacetime coefficient X_k (the reciprocal of the older Kt) — to its real value (reference gravity G_0 ÷ reference light speed c_0², the "correspondence lock"; when loaded values already satisfy it the lock switches on by itself and the values stay as they are) and:
- ✅ GPS clock gain **+38.6 μs/day** (including the ground clock's rotation), starlight deflection at the Sun's limb **1.75″**, and
  Shapiro delay **≈281 μs** — the values from the single scalar psi all fall inside a ±1% window
  around the weak-field GR formula values (the yardstick is the formula value, not a run that
  copies an observation)
- ⚠️ For Mercury, read **the orbit the sample builds** and **how far the extra perihelion shift goes** separately.
  - The orbit: the sample 🌡️ `mercurySunInertial3d` (Sun-Mercury 3D) runs Mercury's orbit around the Sun.
    A run with the base rules only (no K1 drag, no G_loc) does **not** show the extra perihelion shift (≈43″/century)
  - The extra perihelion shift: measured as the difference in the apsidal rate between runs with and without
    the pair the same sample declares — the K1 drag (`physics.relativeDrag`; rule R_d = Y_k m for all bodies,
    the Sun included; not matched) and G_loc (`physics.gLoc`; n = 2, receiver side). The difference is
    42.98″/century (G_loc part −28.65″/century, retrograde, + K1 drag part +71.63″/century); the rule
    residual 2.618e-5″/century is inside the 1.000e-3″/century gate (stage "inside the gate" in the
    phenomena status page)
  - The yardstick is the two-body 1PN formula value (42.98051″/century — not an observation), and the
    coefficient Y_k is set by a rule (not tuned to the observed Mercury value, and not an independent
    prediction). The sample ☿ `mercury`, with the explicit E12 geodesic extension — promoting the clock's
    psi into the law of motion — is a separate sample that compares perihelion advance with and
    without the geodesic 1PN term (the baseline-subtracted ratio 3.01 (perihelion read at step points) lies within the theoretical 3±0.6).
    A model that states plainly where it is inside the window and where it is not

### 3-5. The basics of thermodynamics (🔥 equilibrium, 📏 conduction, 🌈 radiative cooling, ♨️ convection, 🧪 buoyancy)

- ✅ Bodies at different temperatures equalize on contact (zeroth-law-like equilibrium);
  heat travels faster between closer particles; hotter bodies cool faster; heating the floor
  makes **convection cells start turning on their own**; hot light particles get pushed up
- ⚠️ "Pressure" here is the assumed thermal-pressure rule, not kinetic theory; real gas
  constants and material properties are out of scope

### 3-6. Phase change emerging — the bond budget (🧬 three states emerging)

Since dispatch 60 there is no phase switch and no specified melting point or latent heat
anywhere. The only assumption is a **bond budget** (each molecule splits its budget among
however many partners are currently in range; the fewer the bonds, the stronger each
remaining one; partners are set by geometry alone, every instant).
- ✅ Competing against thermal pressure (E5′) alone, this makes solid (lattice) →
  droplet clusters → a **molecular gas** (small clusters flying free) emerge. The last
  bond is the strongest, so the gas is made of "molecules", not loose atoms — you can
  watch it directly as the bond lines grow darker and thicker. **Latent heat emerges
  too**: while bonds are breaking, injected heat goes into climbing out of the wells
  and the temperature visibly stalls (read it on the phase graph: temperature vs mean
  coordination). Conduction and damping also derive from the bonding state, and the
  energy ledger closes (conservation monitor)
- ⚠️ No claim of an exact horizontal plateau like a specified latent heat (and no
  quantitative reproduction of real melting points); supercooling/nucleation statistics
  are uncalibrated

### 3-7. Lattice and molecules — budget × angle (🧊)

- ✅ Add a budget of three plus a **signed bond angle** ("120° is a well, over-packed
  angles are a barrier" — a minimal analogue of sp² orbital repulsion) and slow cooling
  anneals an **open honeycomb lattice** in (the no-angle control packs into a dense
  pile — set them side by side in A/B). Reheat the wall and the same two rules
  dissociate it into a molecular gas. Quench it and you get a glassy, disordered net —
  the rate dependence of annealing itself
- ⚠️ Not a quantitative reproduction of real covalent crystals; pressure can still
  crush the lattice (the angular well is finite)

### 3-8. Chains emerging (⛓️)

- ✅ Set the budget to two and the ideal angle to 180°, and the same rules make
  **chains (molecular spaghetti)** well up. Chain ends concentrate the budget and catch
  partners; chain bodies are pushed straight. One budget knob walks through a family of
  structures: chains (2) ⇄ honeycomb net (3) ⇄ isotropic lump (6)
- ⚠️ Not a quantitative reproduction of real polymers or associating fluids; no charges
  or dipoles — the discovery in this model is that budget plus angle suffice for chains

### 3-9. Cosmic expansion and redshift (📦 box-universe series, 🧭 two H estimators)

- ✅ Galaxies separate; light waves stretch (redshift); bound systems do not expand. In 🧭,
  **measuring the same universe two different ways splits the expansion-rate answer by ~8%**
  — because one estimator assumes a formula that differs from this universe's actual law.
  Its size is set to the same level as the real **Hubble tension** (~9%)
- ⚠️ That closeness is by setting the size, not an explanation of the real tension (the on-screen
  note says so itself)

### 3-10. Igniting a star (⭐ star core)

- ✅ The skeleton of the stellar energy story: gravitational contraction → hot dense core →
  fusion releases heat → the star shines. Against a fusion-off control, radiated energy is
  about 75× larger
- ⚠️ Real nuclear reaction rates and stellar-structure quantities are out of scope

## 4. Summary table — where it's real, where it's assumption

| Topic | Real physics | This model |
|------|-----------|----------|
| Inverse-square gravity | Given as law / derived from GR | Emerges from the determinant's slope ◎ |
| Standard of inertia | Absolute space … partially Machian | Pure majority vote; D0 interpolates the two |
| Frame dragging | Real (Lense-Thirring) but tiny | A free knob (this is the "assumption") |
| Galactic rotation curves (outer disc) | Flat — explained by dark matter (much independent evidence) | Strong dragging makes the outer speed exceed the control (model-internal only; stage "partial") |
| Time dilation / light bending | Established GR | Same-shaped formulas from one scalar (inside a ±1% window around the weak-field formula values) |
| Heat and pressure | Translational molecular motion | Internal temperature + thermal pressure (assumed rule) |
| Latent heat / phase change | Intermolecular forces + statistical mechanics | Emerges from enthalpy bookkeeping + intermolecular forces |
| Molecules | Quantum chemical bonds | Look-alike structures from classical bond-budget/valence rules |
| Cosmic expansion | GR + observation (FLRW) | One knob: the box determinant thinning |
| Conservation laws | Exact | Momentum, angular momentum and energy machine-verified with ledgers (QA) |

## 5. Getting around the app

1. Use the category selector to narrow the list (e.g. the Thermal Lab). Open a sample and
   read its description tab — a three-part 📌summary / 🔎observe / 🎛control structure tells
   you what to look for.
2. Samples with a **suggested A/B** run a one-tap control experiment (drag on/off etc.) in
   split screen.
3. The **conservation monitor** (in the Display category) shows the momentum, angular
   momentum and energy ledgers live — the audit that keeps "emergence" honest.
4. Every parameter is editable; reset with ⏮ if things blow up. Phase-change samples have
   their own knobs (melting point, latent heats, bonds, …).
5. Every claim is put through the machine QA suite on every build (`tests/`).

## 6. To go further

Keywords: Mach's principle / Newton's bucket / Lense-Thirring effect / gravitational time
dilation (GPS) / gravitational lensing / galactic rotation curves and dark matter / latent
heat and phase transitions / Hubble tension. After playing with the model, each of these
should feel like "ah, that knob".

The axioms, formulas and verification records are written up as two English papers (core
laws & box universe) in `paper/`. Reading them is also a worked example of what it means to
*turn a thought experiment into something checkable*.
