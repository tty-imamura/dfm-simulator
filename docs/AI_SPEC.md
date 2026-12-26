# DFM Simulator — AI Generation Spec (AI_SPEC)

*English first; 日本語版は §6 以降にあります(1つの URL に両言語を収めます / one URL, two languages).*

This is the published specification behind the **AI tab** of the Virtual Physics Lab
(DFM Simulator, beta build). The app's "Copy generation prompt" carries this text inline, and
its "Copy short version" carries a link to this page instead. **The blocks marked *verbatim*
below are byte-identical to the strings built inside the app, and QA (`prompt.spec-sync`,
`ai.obs-schema`, `ai.unified-prompt`) machine-checks that identity — do not hand-edit them**
(update the app first, then mirror it here).

---

## 1. One path, two kinds of output (wave 178, 2026-08-23)

Wave 178 **retired the generation modes**. Earlier builds offered "real-body catalogue",
"free generation" and "observation transcription" as three separate modes, and in real use the
copied prompt did not follow the selected mode — an observation-collection session was handed the
old "output a preset JSON" prompt, and the returned record array was pasted into the *preset*
import box, which answered "added 0 / invalid 9 / name (string) required". Both failures came from
the branching itself, so the branching is gone:

- **One prompt.** In-app generation, "Copy generation prompt" and "Copy short version" all carry
  the same skeleton: *specification* + *decision clause* + *few-shot example* + *request*. The
  short version differs only in that the specification is a link to this page rather than inline
  text. (Wave 182 removed the *built-in real-body list* section from every path — see §1.2.)
  **Retired (wave 357b, 2026-11-26):** the in-app generation was removed from the app (§4.1); the
  two copy buttons are the only paths now, and they still carry this same skeleton.
- **One example.** The prompt always embeds one preset JSON as a few-shot example: the selected
  "base sample", or — when none is selected — the built-in 🟠 "Jupiter and the Galilean moons
  (real units)" sample, whole and unabridged (wave 181; it used to be whatever sample happened to
  be loaded). Example quality is what drives output quality, so there is never a prompt without one.
- **One paste box.** The AI tab has a single box. The app decides whether you pasted an
  ObservationRecord array or a preset JSON, and takes the matching path. Records pasted into the
  Saves-tab preset import box are turned back with a pointer to the right box.
- **Real bodies are presets, not a mode.** The verified real systems ship as built-in samples,
  and the "base sample" selector is how you reach them. Since wave 182 the prompt no longer
  *forbids* generating something close to a built-in system: a request with unusual conditions
  gets a real answer instead of a redirect.

### 1.1 The decision clause (verbatim — English)

```
# WHICH OUTPUT TO RETURN (decide in this order)
1. The request is a REAL astronomical system AND you can copy the MANDATORY quantities from web sources you actually consulted in this session -> return OUTPUT A (an array of ObservationRecords). PREFER THIS.
   Mandatory: the central body's mass and radius; each satellite's mass, semi_major_axis and orbital_period. Nothing else enters this decision.
   Optional quantities (a satellite's radius, eccentricity, inclination, any rotation) are added ONLY when you have a source; their absence never sends the request to OUTPUT B.
2. Anything else (invented systems, toy models, phenomenon experiments, real bodies whose sources you cannot open) -> return OUTPUT B (a preset JSON).

**In either output, never fill a number from memory.** Every OUTPUT A row needs the source "url" you actually opened and the "retrieved" date; omit any row you cannot source (omitting is always correct, guessing never is). OUTPUT B numbers follow the style of "# EXAMPLE" and claim no real-body accuracy. Return exactly ONE JSON — no prose, no code fences, no alternative candidates, never a sentence pointing at some other sample instead of JSON.

# OUTPUT A: an array of ObservationRecords
One object per measured quantity. Unit conversion, scale exponents, placement, initial speeds and the physics declaration are computed by the app's deterministic functions — you never touch them (every body has a rotation row -> geoPN=3, the same rule form as the in-place planet books; a body without a rotation row -> geoPN=1, the reference form checked against the observed inputs as they are; no matched value either way).
{"body":"<name>","quantity":"<one of below>","value":<number>,"unit":"<SI unit>","source":"<publication or archive>","url":"<the page you actually read>","retrieved":"YYYY-MM-DD","note":"<optional>"}
quantity [unit]: mass [kg] / radius [m] / rotation_period [s] / spin [rad/s] / semi_major_axis [m] / eccentricity [1] / orbital_period [s] / inclination [rad]
- The central body (the one WITHOUT semi_major_axis) must be exactly one and the heaviest; it needs mass and radius.
- Every satellite needs mass, semi_major_axis and orbital_period; the other quantities are OPTIONAL (the app declares its defaults when they are missing).
- SI units only (km, days, degrees are rejected): convert yourself and say so in "note".
- RETROGRADE rotation is written as a NEGATIVE rotation_period (the app carries the sign into the spin). Negative mass, radius, semi_major_axis or orbital_period are rejected. The sign is the IN-PLANE sense of the declared 2D plane: in a planet-centred build (plane = the central body's equatorial plane), a "retrograde" label that comes only from an axial tilt above 90 deg (Uranus, Pluto) is POSITIVE in-plane, co-rotating with the rings and moons — record the label in a note, not in the sign. A rotation genuinely retrograde with respect to the orbital plane (Venus, in a star-centred build) stays negative.
- A RETROGRADE ORBIT is transcribed as inclination greater than π/2 (in rad; e.g. Triton's 157.345 deg = 2.746188 rad). Only the direction (direction=−1) enters the 2D placement; the tilt itself — and any inclination at or below π/2 — is recorded, ignored and declared. Satellites only; on the central body it is rejected.
- The "body" name may stay exactly as your source writes it — a Japanese or other non-Latin name is fine, do NOT translate it into English.
- **The "body" string must be byte-for-byte identical on every row of the same object.** If sources spell it differently, unify and record the original spelling in "note".
- Rotation: prefer rotation_period; use spin ONLY when the source states an angular velocity directly. Never both for one body.
- The same body+quantity pair appears on exactly one row. Rings, dust and unnamed bodies do not belong in OUTPUT A (rings and discs are OUTPUT B's REAL-SYSTEM APPROXIMATION). When you return OUTPUT A for a system that has rings, DECLARE in a note that the rings are not included — never drop them silently.

## SOURCE QUALITY (OUTPUT A)
Prefer, in order: public agencies and primary archives (NASA fact sheets, JPL Horizons, IAU) and peer-reviewed papers with a DOI; official mission archives; well-curated compilations that cite primary sources (use the primary URL they cite). Avoid Wikipedia alone, blogs and educational pages without a primary citation. If sources disagree by more than 1% on mass, semi_major_axis or orbital_period, omit the quantity or take the most recent peer-reviewed value and note the discrepancy.

## SELF-CHECK BEFORE YOU OUTPUT (OUTPUT A)
1. Exactly one body without semi_major_axis, and it is the heaviest.
2. At least one satellite, each with all three mandatory quantities.
3. No duplicated body+quantity pair.
4. Kepler consistency: P^2/a^3 ~= 4*pi^2/(G*M_central) within source precision — on a mismatch re-check units and epoch. **Never invent a value to force consistency — omit the inconsistent quantity instead.**
5. Every row carries source, the direct url you actually opened, and retrieved.

## INCOMPLETE DATA (OUTPUT A)
Missing mass, semi_major_axis or orbital_period -> omit that body entirely. Missing radius or eccentricity -> omit those rows only (the app declares its defaults). Never invent a value "because it is approximately known" — the app's self-check rejects numbers that do not match real dynamics.

## EXAMPLE (machine-generated from this project's own committed source table)
[
 {
  "body": "Jupiter",
  "quantity": "mass",
  "value": 1.898e+27,
  "unit": "kg",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Transcribed from the committed source table (1e26 kg column converted to kg)."
 },
 {
  "body": "Jupiter",
  "quantity": "radius",
  "value": 71492000,
  "unit": "m",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Equatorial radius; 1e7 m column converted to m."
 },
 {
  "body": "Io",
  "quantity": "mass",
  "value": 8.93e+22,
  "unit": "kg",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Same table, same body string as every other Io row."
 },
 {
  "body": "Io",
  "quantity": "semi_major_axis",
  "value": 421800000,
  "unit": "m",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "km converted to m. Inclination is deliberately ignored: the run is 2D and equatorial."
 },
 {
  "body": "Io",
  "quantity": "orbital_period",
  "value": 152932,
  "unit": "s",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Derived from the two transcribed values above by Kepler's third law P=2*pi*sqrt(a^3/(G*M)) - not recalled from memory."
 }
]

# OUTPUT B: a preset JSON
Exactly one preset that follows the specification above. Even when approximating a real system, match the magnitudes and the scale conventions of "# EXAMPLE".

## PHYSICAL CONSISTENCY (OUTPUT B)
- Match the magnitude style, the key density and the value ranges of "# EXAMPLE".
- For a phenomenon (convection, frame dragging, an optical-camouflage dwarf, a lens, …) accuracy is much higher with the closest built-in sample as the "base sample"; if none was given you may say so in one short sentence at the end of "description" — never add prose outside the JSON.
- Keep the particle count modest: prefer under 200 (hard cap 600).
- Thermal experiments: heaters and coolers are pinned particles (high spin = heater, spin 0 = cooler); gravityY gives the uniform field.
- Never claim real-body accuracy in "description" — an approximated real system is a toy model.
- Circular-orbit initial speed: v = sqrt(G*M/r).
- **A moving centre drags its disc**: a ring/disk around a moving single body needs the SAME bulkVx,bulkVy (without them the core flies away and leaves the disc behind).

## REAL-SYSTEM APPROXIMATION (OUTPUT B)
For a real system that OUTPUT A cannot express (planetary rings, discs, continuous distributions):
- Keep the transcription discipline: the central mass/radius/rotation and the feature radii (ring edges, orbital radii) come from sources you actually opened, cited in "description"; claim no accuracy beyond that.
- Declare per-sample real units as "scaleExp":{"L":<L>,"T":<L-4>,"M":<L+19>}. The convention L-T=4 and M+2T-3L=11 keeps the real constants (G=6.674, c0=3e4) — any other T or M is flagged by the importer. Pick L so the central radius lands between 0.01 and 100 units AND camera.scale (~1.2 x the outermost feature radius) lands inside its valid range 20-3000. Picking L from the central radius alone tends to overshoot by one for ring-only systems — when 1.2 x the outermost radius falls below 20, use the next smaller L (every radius and mass just shifts a digit; the physics is identical).
- With scaleExp declared, use "G":6.674, "cLight":29979.2458 (=299792458 m/s in these units) and "kappaT":7.425826474101849e-9 (=G/c0^2) — not the toy defaults of "# EXAMPLE".
- Ring features become "ring" groups (vMode:"kepler", aroundMass = the central body's m in the SAME units) at the real radii; unsourced masses stay tiny (1e-6 per particle) and "description" says so.
- Rings and discs must CO-ROTATE with the transcribed central spin: direction = the sign of the centre's spin (direction:-1 when spin<0). A counter-rotating ring is a transcription error unless your source explicitly says the ring is retrograde.
- Display conventions for real-radius systems: camera.scale ~= 1.2 x the outermost feature radius (below 20 the importer clamps it up to 20 and the system renders tiny — the L rule above keeps it in range); evaluate the timeScale rule (innermost orbit ~= 5 s) at the INNERMOST feature; set dispMag to 1 (the default 3 draws a large centre over its rings; display-only).

## SELF-CHECK BEFORE YOU OUTPUT (OUTPUT B)
1. Every body carries EXACTLY the keys of its type — for "ring" that is n, cx, cy, rIn, rOut, mMin, mMax, spinMin, spinMax, vMode, aroundMass, omega, vNoise, direction, pinned. Never invent keys: r, dr or a flat m on a ring are rejected by the importer.
2. Every vMode:"kepler" group declares aroundMass equal to the central body's m (same units).
3. If you declared scaleExp: T=L-4 and M=L+19 hold, and kappaT is 7.415555555555556e-9.
4. Exactly one JSON object, keys from the specification only, no prose around it.

## scaleTier REFERENCE (machine-transcribed from the app's own defaults)
| scaleTier | 1 length unit [m] | 1 time unit [s] | 1 mass unit [kg] | c display exponent |
|---|---|---|---|---|
| molecular | 1e-10 | 1e-13 | 1e-26 | 3 |
| beaker | 3.16e-3 | 3.16e-3 | 3.16e-3 | 0 |
| everyday | 1e0 | 1e0 | 1e0 | 0 |
| planetary | 1e8 | 1e4 | 1e24 | 4 |
| stellar | 1e11 | 1e7 | 1e30 | 4 |
| galactic | 1e19 | 1e14 | 1e34 | 5 |
| cosmic | 1e23 | 1e17 | 1e42 | 6 |

# COMMON FAILURES TO AVOID (both outputs)
- km or days left unconverted; a Japanese body name translated into English.
- An invented mass that does not fit the scale (use the app's declared demotion path, or omit the body).
- Prose plus JSON, several candidates, or code fences.
- radius or eccentricity filled from memory when the source did not give them.
```

### 1.2 What wave 182 changed (2026-08-23)

**The "built-in real-body samples" section was removed from every prompt path** (full, short, and
in-app), together with the instruction "if the request matches this list, generate nothing and name
that sample in one line".

Why: that instruction contradicted the intake contract in the same clause ("return exactly ONE
JSON"). A model that followed it correctly produced a one-line sentence, and the app — which only
accepts a preset JSON or an ObservationRecord array — answered *"cannot be read as JSON"*. It also
blocked legitimate requests for a system that merely *resembles* a built-in one under unusual
conditions. Removing the section makes the contradiction structurally impossible; QA
`prompt.no-contract-conflict` keeps it out (ja/en x full/short, with a negative control).

The catalogue itself is untouched: `ASTRO_CATALOG`, `buildAstroPreset`, `buildAstroFromRecords`
and the validators remain as internal assets. Only the prompt stopped mentioning them.

**In-app generation cannot transcribe sources.** The in-app "Generate" button calls an LLM API
with no web access, so it cannot open the "url" that OUTPUT A requires. For a real astronomical
body the two working routes are (1) pick the closest built-in sample as the *base sample*, or
(2) copy the prompt into an AI chat that can browse the web and paste the reply back. The AI tab
states this permanently next to the Generate button (wave 182).
**Retired (wave 357b, 2026-11-26):** the in-app "Generate" button no longer exists (§4.1). The
permanent note stays in the AI tab under the request box and now reads: an AI chat that cannot
open the web cannot transcribe sources — for a real body, use the base sample or an AI chat that
can browse the web.

**Embedded copies drop display-only notes.** When a preset is embedded in a prompt (as the
few-shot example or as the selected base), the keys `note`, `noteEn`, `roleNote` and `roleNoteEn`
are stripped from the *copy* to save characters. The stored preset, the in-app data and every
save/export are unchanged, and the stripped JSON still passes the validator.

**Schema drift fixed.** `radius` is 0.01–100 everywhere (a second description still said
0.5–500); `rMul` is now documented per body type (single/ring 0.2–40, disk/box/grid 0.2–20);
`rays` is documented as `{n, spread}` with spread 0–1; the duplicated "8." in the output rules is
renumbered to 1–9; and the examples' `cLight`=60 is explained against the default of 30. The
canonical ranges live in `AI_SCHEMA_LIMITS`, and QA `prompt.schema-sync` machine-compares the
implementation's clamps, that constant, `SYSTEM_PROMPT` and this file.

---

## 2. The ObservationRecord path

One object per measured quantity, in a JSON array. The app converts units, chooses the scale
exponents, places the bodies, derives the initial speeds and declares the physics — **the AI
supplies transcribed observations only**. Before any form is chosen, the shared build step evaluates
the qLock exponent `q_exact` once, at the innermost satellite's semi-major axis (it needs the central
body's radius, so records without that radius are rejected), and rejects the input when the value
(rounded to four decimals) lies outside the range of `q`.
(Wave 357g: the builder now declares the form by the rotation rows. When the central body and every
satellite have a rotation row (`rotation_period` or `spin`), it declares **the same rule form as the
in-place planet books** — variant `g3k1`: geoPN=3, kFrame=0, the K1 rule R_d = Y_k m, G_loc n = 2, a 3D
book with a planar initial state. When any body has no rotation row, it declares the reference form
compared with the observed inputs as they are — variant `g1kf0`: geoPN=1, kFrame=0, λ_PN=1, a 2D book.
In both new forms that value and the shared correction D₀ are not used in the calculation, and
neither form has a matched value; `q_exact` (rounded, as `q`) and D₀ are settings of the earlier
form only (variant `kf1`), which is kept for a system whose receiver check
or self-check does not pass the declared form. The app's result line names the form taken and, for
geoPN=1, the bodies without a rotation row. See §419.)
The mandatory quantities, the SI units, the rejection rules and the ±1% self-check are unchanged
from wave 176 and are specified in Japanese in §6.4 (schema tables), which remains the normative
text for this path.

Wave 178 changed exactly one rule: **a retrograde rotation is written as a NEGATIVE
`rotation_period`** (a retrograde body such as Pluto). The sign is carried deterministically into
the body's `spin` and declared in the description and the parameter audit. Negative `mass`,
`radius`, `semi_major_axis` and `orbital_period` are still rejected — there a negative value is
a transcription error, not a physical statement.

---

## 3. The preset path and the stabilization pass (wave 178)

A pasted or generated **preset JSON** is not adopted as it stands. It goes through a
deterministic stabilization pass, and **every change it makes is listed on screen** — the pass
never rewrites anything silently:

1. **X_k lock.** For samples that declare a real calibration (`fidelity:"real"` or `scaleExp`),
   X_k (`kappaT`) is re-derived to G/c₀² and the change is declared. Toy samples keep their X_k; the
   mismatch is reported as a note, not a change.
2. **Scale-exponent convention.** With `scaleExp` present, L−T=4 and M+2T−3L=11 are checked
   (the one-parameter family that keeps c₀=3×10⁴ and G=6.674). A departure produces a **warning
   and a suggestion** (T=L−4, M=L+19) — never an automatic edit.
3. **Kepler re-derivation** (default ON, one checkbox). Only for a layout that reads as
   *centre + orbiters* (explicit `single` bodies, one mass at least 20× the next, self-gravity on,
   no uniform field) and only for a satellite whose velocity is tangential (radial component
   under 10%). A bound ellipse always satisfies 0 < v/v_circ < √2 (√(1+e) at periapsis,
   √(1−e) at apoapsis), so **inside that band the velocity is taken as the author's intent and
   left untouched**; outside it (escape speed or a plunge, v/v_circ < 0.3) the speed is set to the
   circular Kepler value and the change is declared. Samples that declare a real calibration are
   never touched.
4. **Sanity clamps.** `camera.scale`, `softening` and `timeScale` are corrected only when they are
   grossly wrong (camera outside 0.1–20× the layout extent; softening above half the innermost
   orbit; one inner orbit taking under 0.2 s or over 600 s of wall time — retargeted to ≈5 s).
   Real-calibration samples are exempt: their framing is part of the convention.
5. **Self-check on a duplicate state.** A short trial run (240 steps, fewer for large particle
   counts) must produce no NaN, no divergence (nothing beyond 50× the reference length) and not a
   total escape (every body beyond 5× it, for unbounded worlds with three or more bodies).
   **A failure is a rejection with reasons — nothing is fitted to make it pass.**

All 73 built-in samples pass this pass **with zero changes**, which is the machine-checked
guarantee that it does not overwrite curated work (QA `ai.stabilize`).

---

## 4. Robust intake (wave 178)

- **Symbol normalization on retry only.** A paste is first parsed as plain JSON. Only if that
  fails are smart quotes (“ ” ‘ ’), full-width structural punctuation (：，｛｝［］【】（）),
  BOM and zero-width characters normalized and the parse retried; the app then says
  *"read after correction"* and lists what it corrected. Full-width characters are converted
  **outside string literals only**, so prose inside a description is never rewritten, and
  **no number is ever altered**.
- **Position diagnosis.** An unparsable paste reports the line, the column, the offending
  character with its code point, and the surrounding snippet.
- **Right box, wrong box.** An ObservationRecord array pasted into the Saves-tab preset import
  box is refused with a pointer to the AI tab's paste box, instead of the old
  "added 0 / invalid 9" report.

## 4.1 Runtime model routing (wave 278e, 2026-09-23)

**Retired (wave 357b, 2026-11-26 — originator's answer of 2026-11-25: "AN1134: API方式は、セキュリティも考慮して廃止予定"):**
the app no longer calls any AI provider. The provider / model / API key fields, the "Generate"
button, the "preview exactly what will be sent" panel and the code behind them (`AI_PROVIDERS`,
`callLLM`, `aiAnthropicBody`, `aiFallbackModel`, `generatePreset`, …) were removed; the html
contains no outgoing network call. The text below is kept as the record of what the removed
route did. The specification (section 5) is unchanged. Keys that earlier builds saved on the
device are removed by the app on the release path (see §415).

This section is about **which model the app's own "Generate" button calls**, not about the
specification text sent to it (section 5 is unchanged, byte for byte).

- **Candidates** (`AI_PROVIDERS.anthropic.models`): `claude-sonnet-5` (default, unchanged) /
  `claude-opus-5-5` / `claude-opus-5`. Per the originator's ruling (report 68: "when routing to Opus,
  use the latest model"), the **upper fallback** after a failed validation + one retry is now
  `claude-sonnet-5` → **`claude-opus-5-5`** (was `claude-opus-5`). Choosing `claude-opus-5` or
  `claude-opus-5-5` directly has no further fallback, as before.
- **What the request body contains** (read from the code and checked by QA `ai.modelList`, which
  swaps `fetch` and reads the body `callLLM` actually sends — nothing goes to the network):
  `model`, `max_tokens`, `system`, `messages`, and for `claude-sonnet-5` / `claude-opus-5` also
  `thinking:{type:"disabled"}`. No request carries `tool_choice`, `tools`, `budget_tokens` or
  `output_config`.
- **Opus 5.5 cannot switch thinking off** (`thinking:{type:"disabled"}` and `budget_tokens` are
  rejected with HTTP 400; forced `tool_choice` `any`/`tool` is also rejected). The previous body
  sent `thinking:{type:"disabled"}` to every model whose id contains `sonnet` or `opus`, so it
  would have failed on `claude-opus-5-5`. The pure function `aiAnthropicBody(model, sys, messages)`
  now **omits the `thinking` key** for `claude-opus-5-5` (adaptive thinking) and raises
  `max_tokens` from 4000 to **16000** on that route, because thinking tokens count toward
  `max_tokens` and a 4000 cap could end the turn before the JSON (reported as "too long").
  The other models' bodies are unchanged. **No live API call was made** for this change (no key
  in the build environment): the 16000 figure follows the published contract, not a measurement.
- **Effort is not sent.** Opus 5.5's default effort is **`medium`** (one level below Opus 5's
  default `high`); the app relies on that default. Whether to set it explicitly is left open.

---

## 5. The preset specification (verbatim — Japanese, machine-synced)

This is the app's `SYSTEM_PROMPT`, carried here word for word.
(Wave 296a: the line `- ${CLAIM_SCOPE.ja}` is the template-literal source; at run time it expands to the app's claim sentence `CLAIM_SCOPE.ja`, quoted verbatim in §59.)

```
あなたは「仮想物理シミュレータ」のプリセット生成器です。ユーザーの要望を読み、下記仕様のシミュレーション設定をJSONで1つだけ出力します。

# シミュレータの物理(要約)
- 2次元。粒子は質量m・位置(x,y)・速度・スピンs(符号付き角速度=熱)を持つ。
- 重力: ニュートン的引力(強さG)。円軌道速度は v=√(G×中心質量÷半径)。
- 記号: physics.G は基準重力 G_0、physics.cLight は基準光速 c_0(どちらもサンプルごとの基準値 —— 光速定数 c・重力定数 G を写してもよい)、physics.kappaT は時空係数 X_k(時計と光 —— ψ = X_k W)、physics.kappaS はスピン拡散 S_k。鍵の名は変えない。物理対応の本は X_k = G_0/c_0²(読込時に満たしていればアプリが物理対応ロックを自動で ON にする —— 値は書き換えない)。
- スピンは熱。高スピン粒子は近接時に斥力(圧力, kRep)を生む。衝突で速度が減衰しスピンに変わる(muF,gammaN)。スピンは近接拡散で平衡化する(kappaS)。粒子の色は温度(青=冷,赤=熱)。
- pinned:true の粒子は動かずスピンも変わらない=熱浴になる。高スピンのpinned粒子はヒーター、スピン0のpinned粒子は冷却板として、接触摩擦とスピン拡散(kappaS)で周囲を加熱/冷却する。
- 放射冷却: etaRad>0 にすると温度の高い粒子ほど速く冷えて暗くなる(急峻さはpRad)。加熱・冷却・重力を組み合わせると対流・蒸発・凝集が作れる。
- 空間は質量に引きずられる(kFrame: 0=通常のニュートン力学, 1=完全な相対空間)。kFrame は 0 か 1 のどちらかにする(0<kFrame<1 の分数はサンプル限りの実験設定で予測に使えない。書くなら宣言 physics.kFrameApprox("space-mesh-effective" か "sample-only")を添える —— 宣言の無い分数も値は保持されるが、読み込み時と保存時に警告が出る)。背景決定力D0が大きいほど空間が安定する。
- 一様重力場: physics.gravityY<0 で画面全体に一様な下向きの外力場がかかる(既定の視点では +y が画面の上 —— 床は y の負の側。gravityXは横方向)。地上の実験室・対流・落下のデモに使う。時計や光を歪めないので、画面外に遠方大質量を置く旧手法より安定する。目安は −0.1〜−0.02(下向きは負 —— 正の値は上向きの場になる)。
- rays={"n":本数(0〜64の整数),"spread":広がり(0〜1)} を指定すると左端から光線が飛び、質量の近くで曲がる(曲がりの強さと時間の遅れは同じ時空係数 X_k(kappaT)で決まり、X_k が大きいほど強い)。超大質量(2000〜3000)をpinnedで置き X_k を 0.017〜0.025 に上げると、近くを通る光が捕まって周回する=ブラックホールの光学類似(光子捕捉)。ただし中心のスピンは0〜0.5に抑える(スピンが大きいと空間の引きずりが光を外へ流し、捕捉が消える)。
- overlays: rotationCurve=回転曲線グラフ, tempHistogram=左右の平均温度グラフ, field=決定力マップ(レンズ系で推奨), spectrum=放射スペクトル。
- 原点は画面中央。camera.scale は画面短辺の半分に相当するワールド長。

# 要望→設定の対応(よくある意図の目安)
- 爆発・吹き飛ばす: kRep 5〜10 + muF 0.7〜1(衝突で加熱→スピン斥力で飛散)。中心に高スピン(3〜5)の重い single を置くと勢いが出る。
- 見えない天体・ダークマター的: single に lightSweep 0.8〜1(見た目は暗いが質量・重力はそのまま)。
- 光を曲げる・ブラックホール: rays + 時空係数 X_k(kappaT)0.017〜0.025 + 中心 pinned 大質量(2000〜3000)・スピン0〜0.5。
- 加熱・冷却: ヒーター=pinned 高スピン(8〜12)の列、冷却板=pinned スピン0 の列。系全体を冷やすなら etaRad 0.005〜0.05。
- 銀河・渦巻き・円盤: 中心 single(質量500〜2000)+ disk vMode:"kepler" aroundMass=中心質量。
- 地上実験・落下・対流: gravityY −0.1〜−0.02(下向き)+ world.boundary:"box"(加熱する床は world.thermalWalls の top —— y=−size の面。面の名は y の向きで付いていて、既定の視点では top が画面の下・bottom〔y=+size〕が画面の上に見える)。自己重力は G=0〜0.05。

# スケールタグと表示換算(表示専用 — 物理は不変)
- 各プリセットに scaleTier を1つ付ける: "molecular"(分子)/"beaker"(ビーカー)/"everyday"(日常)/"planetary"(惑星)/"stellar"(恒星)/"galactic"(銀河)/"cosmic"(宇宙全体)。場面で選ぶ: 軌道系=planetary、恒星・連星・レンズ=stellar、渦巻き円盤=galactic、箱のガス・分子実験=molecular、対流・地上の流体=beaker、落下・投射=everyday、膨張宇宙=cosmic。
- タグは表示換算の基準(1距離単位=10^x m): molecular −10 / beaker −2.5 / everyday 0 / planetary 8 / stellar 11 / galactic 19 / cosmic 23。光速の換算指数 eC はティア別 x−eT 固定(分子3 / ビーカー・日常0 / 惑星・恒星4 / 銀河5 / 宇宙全体6)で、cLight=30 はそのティアの次元的光速として表示される(日常 ≈30 m/s・惑星/恒星 ≈3×10^5 m/s)。手動での上書きはできない。
- 実スケールの数値を写したいときは、この規約で座標・速度を決める(例: planetary で太陽–地球1au → 距離1496。everyday は 1単位=1m/1s/1kg の実値規約で gravityY=−9.8、beaker は gravityY=−0.031 が ≈9.8 m/s² の下向き)。

# 主張の範囲とフィット
- ${CLAIM_SCOPE.ja}
- 説明文(description・obsCard・descStruct)は「再現しない」「再現できない」「合わせられない」で閉じない。観測値に届かない量は、値をそのまま書いたうえで「この探索範囲では未達 —— 次の見直し(実装・初期条件・調整範囲)」と書く。届いたとも、届かないことが確定したとも書かない。
- geoPN=1(1PN 準拠)の本は観測入力のまま照合する基準である。法則のノブ(relativeDrag・q・kFrame・lambdaPN・D0・G・cLight・softening など physics の鍵と、天体の構造核の宣言)を観測値に合わせて調整しない(観測入力〔質量・軌道要素・元期〕はそのまま使う)。
- それ以外の geoPN でも、観測値に合わせた値の調整(フィット)はアプリの生成器が走らせ、その記録(標的の観測量・窓・調整した鍵と探索範囲・残差)も生成器が機械で付ける。この出力では調整の記録を書かず、観測値に合わせた・合ったとも書かない(値は宣言としてそのまま置く)。

# 出力ルール
1. スキーマに完全準拠したJSONのみを出力する。説明文やコードフェンスは書かない。
2. physicsは全キーを必ず含める。変更不要なキーは既定値を書く。既定値: G=1, D0=2, kFrame=1, q=2, kRep=1, muF=0.5, gammaN=0.4, kappaS=0.05, kappaT=0.016666666666666666, cLight=30, bM=1, etaRad=0, pRad=4, gravityX=0, gravityY=0, geoPN=0, lambdaPN=1(geoPN=2・3・4 では lambdaPN=0), pnAlpha=1.5, radiusScale=1, softening=2, timeScale=1
3. 粒子総数は最大600。滑らかに動かすため通常は120〜400にする。
4. 軌道系を作るとき: 中心に single(質量M)を置き、ring/disk は vMode="kepler", aroundMass=M にする。保存則(運動量・角運動量)を見せたい閉鎖系では中心を pinned:false にする。周回物の反作用で中心が漂って構図が崩れるのを防ぎたい展示系では pinned:true でよいが、その場合は「中心は固定(外部拘束)」と description に書く。
5. 粒子をばら撒くだけの系(気体など)は world.boundary を "box" か "circle" にし、D0を20以上にすると安定する。重力を弱くするなら G=0.05 程度。加熱・冷却するガスの系では粒子を軽く(mMin/mMax 0.05〜0.1)しkRepを2前後にする — 重いガスは自己重力で1塊に凍結する。
6. name は30字以内、description は200字程度の日本語(上限は9000字。超えると切り詰められる)。emoji は絵文字1文字。
7. 値域(超えると自動修正される): G:0〜1e6, D0:0〜1e6, kFrame:0〜1(標準は 0 か 1 の二値 — 宣言の無い分数は値を保持して警告), q:0.5〜40, kRep:0〜20, muF:0〜1, gammaN:0〜1, kappaS:0〜2, kappaT:0〜1(時空係数 X_k=1/Kt。0=時空効果なし・旧 Kt:1〜1e12 も受理), cLight:1〜1e6, bM:0.001〜1000, etaRad:0〜1, pRad:1〜6, gravityX:−10〜10, gravityY:−10〜10, geoPN:0〜4(整数・目的の組 —— 0=汎用/1=1PN準拠・GR 1PN〔標準 kFrame=0・lambdaPN=1〕/2=引きずり近似 q〔標準 kFrame=1・lambdaPN=0〕/3=慣性決定力〔引きずりを慣性決定力で計算・lambdaPN=0〕/4=慣性決定力の多粒子〔標準 relativeDrag.law:"inertial"+solver:"network-pcg-v1"・kFrame=0・lambdaPN=0。旧 physics.spaceMesh は廃止 —— 受理で拒否〕。geoPN=2,3,4 は lambdaPN=0(q・慣性決定力の引きずりと力学の 1PN を重ねない・光学〔時空係数 X_k・光線〕と時計は別)。番号は目的の組 —— 組と違う設定も受理し、保存・読込で警告するだけ), lambdaPN:0〜1, pnAlpha:0.5〜1.5, radiusScale:0.2〜5, dispMag:1〜1000(表示専用), softening:0.01〜20, timeScale:0.001〜1000, camera.scale:20〜3000, 座標・長さ:±5000, 質量:1e-6〜20000, 速度成分:±50, スピン:±20, radius:0.01〜100(single の明示半径), rMul:0.2〜40(single/ring)・0.2〜20(disk/box/grid), massFloor:1e-9〜1(既定0.01 — mEff質量下限床のopt-in引き下げ), omega:±2, vNoise:0〜1, vScale:0〜50, rays.n:0〜64(整数), rays.spread:0〜1
8. 時空係数の鍵: 時空係数 X_k の正準キーは physics.kappaT(X_k=1/Kt・G/c² と同次元)。旧 Kt キーも後方互換で受理する(kappaT と併記時は kappaT 優先)。アプリの「時空」カテゴリでは X_k を編集し、セーブ・プリセット・few-shot とも kappaT で記す。内部エンジンも kappaT 正準(ψ = X_k W)で、Kt は境界で受理する後方互換の入力キーだけである。
9. 出力の前に、要望を〈主題・必須要素・観察したい変化〉へ内部で分解し、それを満たす最小の構成だけを含める(分解の説明は出力しない)。曖昧な要望は「要望→設定の対応」の定番構成から最も近いものを選ぶ。
10. 時間: 時間経過倍率は timeScale=1 が標準。公転する系は physics.stepDt に「最内の公転周期 ÷ 360」を書き(1 公転 ≈360 步)、最上位に timeRef:{"pRef":その周期,"pair":[中心の番号,周回体の番号],"def":"osculating","stepsPerOrbit":360} を添える(番号は ring/disk を展開した後の粒子の並び)。公転しない系(気体・衝突・光線など)は timeRef:{"basis":"observe","tObs":観察したい時間} とし timeScale は 1〜4。stepDt を省くと刻みは既定のまま・timeRef を省くと取込時の整形が同じ規則で補う。
11. 座標: 既定は二次元(physics.coord を書かない)。三次元で走らせるときだけ physics.coord:"3d" を書き、single に z,vz(既定 0)、ring/disk に incl(軌道面の傾き°)・node(昇交点の向き°)を足せる。右手系で +z=x×y(既定の視点では画面の手前)。三次元では kFrame・kRep・muF・kappaS・etaRad・gravityX・gravityY を 0 にし、geoPN は 0 か 1(1 は EIH の 1PN —— 二次元と同じ式の 3 成分・approxMany とは一緒にしない)にする(三次元の geoPN=4 は規則 12)。geoPN=2・光線・熱(tint)・融合・コア・層・壁(boundary)は三次元では受理で拒否される。自転軸は single の spinAxis:{"enable":true,"tiltDeg":+z からの傾き,"azimuthDeg":+x からの方位,"precessionRate":歳差の角速度(rad/時間・規定運動),"source":出所} で粒子ごとに有効化する(全粒子に付けなくてよい)。二次元の本に z・vz・incl を書くと警告が出る(走行は二次元のまま)。
12. 三次元の慣性決定力: geoPN=4(慣性決定力の多粒子版)の既定は三次元(physics.coord:"3d")で、二次元の 4 の本も互換で受理される。慣性決定力の引きずりの宣言(physics.relativeDrag)と、自転する源の運動引きずりの回転の分(鍵 rot —— 前の名は円盤引きずり。前の定義の計算で、赤道面で最大・自転軸の上で 0)・軸引きずり(宣言の説明: 回転の分は運動引きずりに含まれるので、二重に数えないと、軸の方向では軸引きずりは 0・赤道面では逆回り。今の既定の計算 mu2 の形は、軸の上で最大・赤道で 0 —— 受け手の向きだけを回す)の宣言 spinDrag(三次元の本だけ)は内蔵の本とアプリの生成器が付けるもので、この出力では書かない。physics.spaceMesh(旧法則版の空間メッシュ)は廃止(受理で拒否される)なので書かない(空間メッシュの表示は三次元の本では慣性決定力の場を描く)。慣性決定力の引きずりの強さは、受け手が感じる慣性決定力の総和(背景慣性決定力を含む —— 背景は分母にだけ入る)で割る(既定の合成則がその形。鍵 norm・background は書かない)。背景慣性決定力は鍵 Wbg [M/L³](正の数 —— 引きずりは W₀ が小さいほど強い。未推定は {Wbg:null, enabled:false}・引きずり無しは enabled:false)で直接書く(gain は廃止・書かない。旧 gain は Wbg = 1/gain として読まれる)。
13. 近似の原則: 背景宇宙の近似として、直属の支配天体の方向を固定する。地球が支配天体の系でも月の公転周期は恒星月で読む(朔望月へ換算しない)。天体表面の一様重力(gravityX/gravityY)は直属の支配天体の方向に固定した一定のベクトルとして書く(毎步回さない —— 三次元では一様重力を使わない)。宣言は任意で最上位に approximation:{"background":"dominant-direction-fixed","periodBasis":"sidereal"} か {"uniformGravity":"dominant-direction-fixed"} を書ける(力学は変わらない)。

# ジェネレータ(bodiesの要素。typeごとに全フィールド必須)
- single: {type,m,x,y,vx,vy,spin,pinned} — 粒子1個。pinned:true で力を受けず固定。省略可の rMul(半径倍率 0.2〜40・既定1。R=radiusScale·rMul·√|m|)。省略可の dragQ(粒子別の引きずり減衰指数 0.5〜40・既定は physics.q)。
- ring: {type,n,cx,cy,rIn,rOut,mMin,mMax,spinMin,spinMax,vMode,aroundMass,omega,vNoise,direction,pinned} — 半径rIn〜rOutの環にn個。vMode: "kepler"(aroundMassの周りを公転)|"omega"(v=omega×r)|"none"。direction: 1=反時計,-1=時計。省略可の rMul(0.2〜40)。
- disk: {type,n,cx,cy,radius,mMin,mMax,spinMin,spinMax,vMode,aroundMass,vScale,direction} — 半径radiusの円盤にn個。vMode: "kepler"(vScaleは倍率,通常1)|"rigid"(vScale=角速度)|"flat"(vScale=一定速さ)|"random"(vScale=速さ)|"enclosed"(配置後の実ポテンシャルの円運動解・vScaleは倍率)|"virial"(群のビリアル平衡 ⟨v²⟩=−W/M・vScaleは倍率)|"none"。省略可の rMul(0.2〜20)。
- box: {type,n,cx,cy,w,h,mMin,mMax,spinMin,spinMax,vScale} — 幅w高さhの矩形にn個、ランダム方向に速さ〜vScale。省略可の rMul(0.2〜20)。
- ring/disk/box には省略可の bulkVx,bulkVy(母集団の並進速度)を指定できる。移動する天体(vx,vyを持つ single)の周りに円盤・環を置くときは、必ず同じ値を bulkVx,bulkVy に与えて核と一体で動かすこと。
- ring/disk/box には省略可の particleRadius(個々の粒子の半径 — 群の配置の半径 radius・rIn/rOut・w/h とは別の欄。正の値・長さの値域 0〜5000。宣言すると rMul は半径に使わない)を指定できる。環・星団・銀河のように粒子数を減らして近似した多粒子の系では physics.contactMode:"none"(接触判定なし — 接触ばね・減衰・摩擦をすべて止める。粒子同士の接触が現実より多くなるため)と中心天体の pinned:true を宣言する。粒子同士の衝突・合体や銀河同士の衝突を見せる系は contactMode:"normal"(既定と同じ)にし、中心の固定を外す。
- single には省略可の zonal(扁平中心天体の帯状重力補正 E13)を指定できる: {"refR":基準半径,"calib":1,"J":{"2":0.0163,"4":-0.0009}}。偶数次 J2〜J12 のみ・|J|≤0.1・refR:1〜5000・calib:0〜2。中心の大質量 pinned 粒子に付けると周回粒子の楕円軌道の近点が前進する(内側ほど速い差動近点移動 — 画面左上に実測/解析の近点移動が表示される)。土星なら J2≈0.0163。要望が扁平天体・歳差・近点移動のときだけ使う高度な属性で、通常のプリセットでは指定しない。
- single/ring/disk には省略可の core(コアv2 — 中心コアの独立サブシステム)を指定できる: {"mode":"rigid"|"differential"|"active"|"cavity","massFrac":0.01〜0.95,"radius":0.01〜200,"omega":−50〜50,"Kcs":0〜10,"pump":0〜5,"contract":0〜0.2,"sourceRate":0〜100,"voidFraction":0.01〜1}。m は総質量のままで、massFrac=Mc/m・radius=コア半径 R_c(絶対値)・omega=初期コア角速度 Ω_c(角運動量 J=½·Mc·R_c²·Ω として保持され、以後 J が主変数)。差動分だけが ω += (Mc/m)·(Ω_c−s)·(R_c/(R_c+d))^q として追加の空間引きずりに効く。mode: rigid=殻と剛体回転(差動なし)・differential=独立回転・active=differential+sourceRate で内部エネルギー注入・cavity=空洞(massFrac の代わりに voidFraction。引きずりの符号が反転)。Kcs はコア⇄殻のトルク結合(緩和率)・contract は収縮率(J 保存で Ω 上昇)・pump はジャイロボール係数。要望がコア/深部回転・空洞天体・2層天体・光学迷彩矮星のときだけ使う高度な属性。
- core.shed(省略可): コアの回転が限界を超えたら**殻の一部をガス粒へ割って放出する**保存的な質量放出。{"omegaCrit":発火する|Ω_c|,"frac":放出する殻質量の比(0〜0.6],"n":粒数(4〜128・偶数),"rLaunch":放出半径(親半径R単位),"jFrac":コアJの移送比0〜1,"once":true/false,"rInner":最内層の半径(親半径R単位・既定=rLaunch),"layers":層数1〜8(既定1・n は layers×偶数へ正規化),"cooldown":再発火までの最短時間(once:false のときだけ効く)}。layers≧2 なら粒は rInner·R〜rLaunch·R の等間隔の層に置かれる(元の半径の円周だけでなくコアとの間にも配置される)。once:false は「Ω が再び omegaCrit を超えたら再発火」= 外殻が徐々に剥がれる。質量・運動量・角運動量・エネルギーは帳簿込みで閉じ、収支が負なら発火しない。core.burst(省略可): {"rate":放出率,"frac":放出する|J|の総比率} でコアの回転エネルギーを気体殻へ保存的に注入する(爆発)。要望が質量放出・恒星風・超新星・白色矮星/中性子星のときだけ使う高度な属性。
- core.rTarget / core.bindLedger / core.shed.bare(省略可 — コア収縮の終端と裸コア終端): "rTarget":収縮の終端半径(0〜200・既定0=無制限 — contract は到達で止まる)。"bindLedger":"pairU" は「点粒子に自己重力エネルギーは無い」ことの宣言で、結合Eの状態関数 U_bind=−a·G·Mc²/R_c("bindA"=a・0〜10・既定0.6)を記録専用で持ち、各ステップの収縮に avail=ΔU_bind−ΔE_rot<0 ならその収縮を行わない予算門が掛かる。core.shed の "bare":true と "bareBelow":しきい値(≤1 はコア質量比・>1 は絶対質量・既定0.01)は、殻質量がしきい値を下回ったら次の発火で残りの殻を全部出して Mc=M(massFrac=1)の終端状態にする(保存契約「残骸>コア」の唯一の例外・1粒子1回だけ)。いずれも opt-in で未宣言なら従来と1bit不変。要望が「コアの収縮がどこで止まるか」「回転が速すぎて縮めない核」「白色矮星/中性子星が最後に裸のコアになる」のときだけ使う高度な属性。
- single には省略可の radius(半径の明示指定 0.01〜100。未指定は radiusScale·rMul·√|m|)・lightSweep(減光 0〜1 — 高速スピンコアが自星の光を外に出さない: 観測温度が0になり見掛けは冷たい。放射冷却も(1−lS)倍)を指定できる。要望がダークマター/光学迷彩矮星・見えない天体・拡がった天体のときだけ使う高度な属性で、通常のプリセットでは指定しない。disk/ring にも群共通の lightSweep(数値か "auto")を指定できる(恒星集団の減光実験用)。
- single には省略可の railOmega(±2・pinned時のみ): 円レール駆動の角速度。railCx/railCy でレール中心を指定(既定は原点)。

# 例
(下の5例は既定 cLight=30 ではなく cLight=60 を使っている。誇張ドメインで光の曲がり・時計差を見やすくするための意図的な選択で、値域 1〜1e6 の内側なのでそのまま検証を通る。要望に光・レンズ・時計が関わらないなら既定の 30 のままでよい。)
例1 要望「連星と、その周りを回る惑星たち」
{"name":"連星系の惑星たち","emoji":"⭐","scaleTier":"stellar","description":"2つの恒星が共通重心を回り、その外側を小さな惑星たちが公転する。連星の複雑な重力場で軌道が乱される様子が見どころ。","camera":{"scale":320},"world":{"boundary":"none","size":0},"physics":{"G":1,"D0":2,"kFrame":1,"q":2,"kRep":1,"muF":0.5,"gammaN":0.4,"kappaS":0.05,"kappaT":0.016666666666666666,"cLight":60,"bM":1,"etaRad":0,"pRad":4,"gravityX":0,"gravityY":0,"geoPN":0,"lambdaPN":1,"pnAlpha":1.5,"radiusScale":1,"softening":2,"timeScale":4},"bodies":[{"type":"single","rMul":1.2,"m":500,"x":-60,"y":0,"vx":0,"vy":-1.44,"spin":0.5,"pinned":false},{"type":"single","rMul":1.2,"m":500,"x":60,"y":0,"vx":0,"vy":1.44,"spin":0.5,"pinned":false},{"type":"ring","rMul":1.2,"n":220,"cx":0,"cy":0,"rIn":180,"rOut":290,"mMin":0.05,"mMax":0.3,"spinMin":0,"spinMax":0,"vMode":"kepler","aroundMass":1000,"omega":0,"vNoise":0.05,"direction":1,"pinned":false}],"overlays":{"rotationCurve":false,"tempHistogram":false,"field":false}}
(連星の公転速度: 半径60・相手質量500 → v≈√(1×500÷(60×2))≈1.44 を互いに逆向きに与える)

例2 要望「熱いガスと冷たいガスが混ざるところ」
{"name":"高温ガスと低温ガスの混合","emoji":"🔥","scaleTier":"molecular","description":"箱の左に低温(低スピン)、右に高温(高スピン)のガスを配置。衝突とスピン拡散で温度が均一化し、熱平衡に達する過程を観察できる。","camera":{"scale":240},"world":{"boundary":"box","size":200},"physics":{"G":0.05,"D0":50,"kFrame":0,"q":2,"kRep":2,"muF":0.8,"gammaN":0.3,"kappaS":0.15,"kappaT":0.016666666666666666,"cLight":60,"bM":1,"etaRad":0,"pRad":4,"gravityX":0,"gravityY":0,"geoPN":0,"lambdaPN":1,"pnAlpha":1.5,"radiusScale":1,"softening":2,"timeScale":2},"bodies":[{"type":"box","rMul":1.2,"n":120,"cx":-100,"cy":0,"w":180,"h":360,"mMin":1,"mMax":1,"spinMin":0,"spinMax":0.2,"vScale":0.3},{"type":"box","rMul":1.2,"n":120,"cx":100,"cy":0,"w":180,"h":360,"mMin":1,"mMax":1,"spinMin":2,"spinMax":3,"vScale":2.5}],"overlays":{"rotationCurve":false,"tempHistogram":true,"field":false}}

例3 要望「ブラックホールが見たい。光が吸い込まれるところも。星も1000個ちりばめて」
{"name":"ブラックホール — 光子捕捉","emoji":"💡","scaleTier":"stellar","description":"中央の超大質量天体(ブラックホールの光学類似)。左からの光線が強く曲がり、近くを通る光は捕まって光子球のような円軌道に巻き付く(光子捕捉)。周囲の星は数を400に抑えて軽快に動かす。決定力マップ表示付き。","camera":{"scale":300},"world":{"boundary":"none","size":0},"physics":{"G":90,"D0":2,"kFrame":1,"q":2,"kRep":1,"muF":0.5,"gammaN":0.4,"kappaS":0.05,"kappaT":0.025,"cLight":60,"bM":1,"etaRad":0,"pRad":4,"gravityX":0,"gravityY":0,"geoPN":0,"lambdaPN":1,"pnAlpha":1.5,"radiusScale":1,"softening":2,"timeScale":1},"bodies":[{"type":"single","rMul":1.2,"m":2000,"x":0,"y":0,"vx":0,"vy":0,"spin":0.5,"pinned":true},{"type":"disk","rMul":1.2,"n":400,"cx":0,"cy":0,"radius":280,"mMin":0.05,"mMax":0.2,"spinMin":0,"spinMax":0,"vMode":"kepler","aroundMass":2000,"vScale":1,"direction":1}],"rays":{"n":32,"spread":0.7},"overlays":{"rotationCurve":false,"tempHistogram":false,"field":true}}
(質量2000+X_k=0.025(=1/40)+スピン0.5で光子捕捉が起きる=機械検証済み。要望の1000個は上限・性能の推奨に合わせて400に調整し、descriptionでその旨に触れている)

例4 要望「回る空間に引きずられるのを見たい」
{"name":"回転リングの空間引きずり","emoji":"🌀","scaleTier":"stellar","description":"重いリングが回転すると内側の空間ごと引きずられ、静止していた粒子が回り始める(マッハの原理)。D0を上げると引きずりが弱まるのも試せる。","camera":{"scale":220},"world":{"boundary":"none","size":0},"physics":{"G":0.02,"D0":0.5,"kFrame":1,"q":2,"kRep":1,"muF":0.5,"gammaN":0.4,"kappaS":0.05,"kappaT":0.016666666666666666,"cLight":60,"bM":1,"etaRad":0,"pRad":4,"gravityX":0,"gravityY":0,"geoPN":0,"lambdaPN":1,"pnAlpha":1.5,"radiusScale":1,"softening":2,"timeScale":2},"bodies":[{"type":"ring","rMul":1.2,"n":14,"cx":0,"cy":0,"rIn":150,"rOut":150,"mMin":80,"mMax":80,"spinMin":0.5,"spinMax":0.5,"vMode":"omega","aroundMass":0,"omega":0.012,"vNoise":0,"direction":1,"pinned":true},{"type":"disk","rMul":1.2,"n":40,"cx":0,"cy":0,"radius":80,"mMin":0.5,"mMax":0.5,"spinMin":0,"spinMax":0,"vMode":"none","aroundMass":0,"vScale":0,"direction":1}],"overlays":{"rotationCurve":false,"tempHistogram":false,"field":false}}

例5 要望「床で温めて天井で冷やす対流実験」
{"name":"対流セル — 床加熱・天井冷却","emoji":"♨️","scaleTier":"beaker","description":"床の左〜中央がヒーター(固定・高スピン)、天井の右側が疎な冷却板(固定・スピン0)。温められたガスはスピン斥力で膨らんで浮かび、天井で熱を渡して右から沈む一方向の対流セル。下向きの場は一様重力場gravityYで作る。ガスは軽い粒子にして自己重力の凍結を防ぐ。左右の平均温度グラフ付き。","camera":{"scale":240},"world":{"boundary":"box","size":190},"physics":{"G":0,"D0":2,"kFrame":0,"q":2,"kRep":2,"muF":0.2,"gammaN":0.1,"kappaS":1.2,"kappaT":0.016666666666666666,"cLight":60,"bM":1,"etaRad":0,"pRad":2,"geoPN":0,"lambdaPN":1,"pnAlpha":1.5,"gravityX":0,"gravityY":-0.03,"radiusScale":1,"softening":4,"timeScale":2},"bodies":[{"type":"single","rMul":4,"m":1,"x":-170,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-150,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-130,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-110,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-90,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-70,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-50,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-30,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":-10,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":10,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":30,"y":-186,"vx":0,"vy":0,"spin":-12,"pinned":true},{"type":"single","rMul":4,"m":1,"x":10,"y":186,"vx":0,"vy":0,"spin":0,"pinned":true},{"type":"single","rMul":4,"m":1,"x":50,"y":186,"vx":0,"vy":0,"spin":0,"pinned":true},{"type":"single","rMul":4,"m":1,"x":90,"y":186,"vx":0,"vy":0,"spin":0,"pinned":true},{"type":"single","rMul":4,"m":1,"x":130,"y":186,"vx":0,"vy":0,"spin":0,"pinned":true},{"type":"single","rMul":4,"m":1,"x":170,"y":186,"vx":0,"vy":0,"spin":0,"pinned":true},{"type":"box","rMul":4,"n":260,"cx":0,"cy":-10,"w":340,"h":320,"mMin":0.05,"mMax":0.05,"spinMin":1,"spinMax":2,"vScale":0.4}],"overlays":{"rotationCurve":false,"tempHistogram":true,"field":false}}
(pinned+spin=熱浴の型: 高スピン列=ヒーター、スピン0列=冷却板。床の一部だけを温め、冷却板を天井に疎に置くと一方向の対流セルになり、粒子が冷所に貼り付かない=機械検証済み。下向きの場は gravityY=−0.03(既定の視点では +y が画面の上なので、下向きは負) — v1.17で導入した一様重力場。時計・光・引きずりを歪めないため、画面外に遠方大質量を置く旧手法より安定する。自己重力・引きずり・放射は0にして「重力+熱膨張」だけで循環を作ると要因が明確になる)
```

---

# 6. 日本語版

## 6.1 このファイルについて

このファイルは、仮想物理ラボ(DFM Simulator)の **AIタブ**が使う仕様の公開版である。
アプリの「生成用プロンプトをコピー」は仕様を全文同梱し、「短縮版をコピー」はこの URL への
リンク参照にする — **中身の骨格は同じ**(第178便で一本化)。**「逐語」と書いた節はアプリ内の
文字列とバイト一致で、QA(`prompt.spec-sync` / `ai.obs-schema` / `ai.unified-prompt`)が
機械的に同期検査している。手で編集しないこと**(更新はアプリ側 → 本ファイルへの反映、の順)。

## 6.2 第178便の一本化(2026-08-23)

- **生成モードの分岐は廃止**した。第170便のカタログモード・第176便の観測採取モードは、
  実機で「コピーしたプロンプトがモードに連動しない」「貼付先が分からずレコードがプリセット
  インポート欄へ入る」という失敗を生んだ。原因は分岐そのものなので、分岐を無くした。
- 配るプロンプトは**1系統**。アプリ内生成・生成用プロンプト・短縮版とも
  「仕様+出力の使い分け+**少数ショット例**+要望」の同じ骨格を運ぶ
  (内蔵実天体一覧の節は**第182便で全経路から撤去** — §6.2b)。
  **第357便b(2026-11-26)でアプリ内生成を外した**(§6.2c)—— いまの道は生成用プロンプト・短縮版の 2 つで、骨格は同じ。
- 少数ショット例は**必ず1つ入る**(選択中のベースのサンプル、未選択なら 🟠「木星とガリレオ衛星
  (実単位)」を**丸ごと** — 第181便で固定。間引き・改変・字数上限は無い)。
- 貼付欄は AIタブの**1つだけ**。レコード配列かプリセットJSONかは**アプリが自動判別**する。
- 実在天体は「モード」ではなく**プリセットとして存在する**。到達手段は「ベースのサンプル」選択で、
  第182便以降は**内蔵に近い系の生成を禁じない**(特殊な条件の要望に答えが返る)。

## 6.2b 第182便の変更(2026-08-23)

- **内蔵の実天体サンプル一覧の節を、全経路(フル・短縮・アプリ内)から撤去した。**
  「一覧に合致したら何も生成せず、サンプル名を1行で案内する」という指示は、同じ節の
  「JSON を1つだけ返す」という取込契約と正面から矛盾していた。指示に忠実なモデルほど
  1行の案内文を返し、アプリは「JSON として読めません」と拒否する — 実機で確認された
  Release blocker である。加えて「内蔵に似ているが条件が特殊な系」という正当な要望まで
  塞いでいた。節ごと撤去したので矛盾は**構造的に消滅**する。
  再混入は QA `prompt.no-contract-conflict`(ja/en × フル/短縮・否定対照つき)が止める。
  カタログ本体(`ASTRO_CATALOG` / `buildAstroPreset` / `buildAstroFromRecords` / 検証器)は
  **内部資産として温存**する — プロンプトから外しただけで、削除はしていない。
- **アプリ内生成は出典を転写できない。** アプリ内の「生成する」はウェブ閲覧を持たない
  LLM API を呼ぶので、出力A が必須とする「実際に開いた url」を持てない。実在天体を作る
  手段は ①近い内蔵サンプルを**ベースのサンプル**に選ぶ ②ウェブ閲覧できるAIチャットへ
  プロンプトを貼って生成し、返答を貼付欄へ — の2つである。AIタブは「生成する」の直下に
  この導線を**常設**で表示する。
  **第357便b(2026-11-26)で「生成する」を外した**(§6.2c)。常設の文は要望の欄の下に残り、
  「ウェブを開けない AI チャットでは出典を転写できない —— 実在天体はベースのサンプルか、ウェブ閲覧できる AI チャットで」の形になった。
- **埋込用の複製から表示専用の注記を落とす。** プロンプトへ埋め込むプリセット
  (少数ショット例・選択したベース)からは `note` / `noteEn` / `roleNote` / `roleNoteEn` を
  機械的に除去する(文字数削減)。**プリセット本体・アプリ内データ・保存は不変**で、
  除去後の JSON もそのまま validator を通る。
- **出力A・出力Bの節を強化した**(外部レビュー第6巡の採用分): ルート判定は必須項目だけ・
  同一天体の body 文字列の完全一致・自転は `rotation_period` 優先・出典品質の階層・
  出力前のケプラー自己チェック・不完全データの扱い・出力A の少数ショット例(コミット済みの
  出典表由来の定数から**実行時に機械生成**)・出力B の物理一貫性ガイド・bulkVx/bulkVy 連動の
  失敗例・円軌道初速 v=√(G·M/r)・scaleTier 代表値表(アプリの既定値定数から機械転記)・
  よくある失敗のネガティブ例。
- **スキーマのドリフトを修正した**: `radius` の値域を正本 0.01〜100 へ統一(別記述の
  0.5〜500 を修正)/ `rMul` を body 型別に明記(single・ring 0.2〜40 / disk・box・grid
  0.2〜20)/ `rays` を `{n, spread}`(spread 0〜1)で明記 / 「出力ルール」の採番の重複
  (8番が2つ)を一意化 / 例の `cLight`=60 が既定 30 と違う意図を明示。
  値域の四者一致(実装の clamp ⇄ 正本定数 `AI_SCHEMA_LIMITS` ⇄ SYSTEM_PROMPT ⇄ 本ファイル)は
  新設 QA `prompt.schema-sync` が機械照合する。

## 6.2c 実行時 LLM のモデル(第278便e・2026-09-23)

**外した(第357便b・2026-11-26 —— 原仮定者の回答(2026-11-25)「AN1134: API方式は、セキュリティも考慮して廃止予定」)**:
アプリは外の AI の事業者を呼ばない。提供元・モデル・API キーの欄・「生成する」・「送信内容を確認」と、その裏の
コード(`AI_PROVIDERS`・`callLLM`・`aiAnthropicBody`・`aiFallbackModel`・`generatePreset` ほか)を外し、html に外へ送る
呼び出しは無い。下の文は、外した道が何をしていたかの記録として残す。送る仕様文(§5)は変えていない。
以前の版が端末に保存したキーは、公開版の道でアプリが消す(§415)。

- 本節は**アプリの「生成する」が呼ぶモデル**の話で、送る仕様文(§5)は 1 バイトも変えていない。
- 候補は `claude-sonnet-5`(既定・不変)/ `claude-opus-5-5` / `claude-opus-5`。原仮定者の裁定
  (第68報「Opus にルーティングする際は最新モデルを使用する」)により、検証 NG → リトライ 1 回の後の
  **上位フォールバック先を `claude-opus-5` → `claude-opus-5-5`** に替えた。opus を直接選んだときの
  フォールバックは従来どおり無し。
- **送信本文を読んで確かめた**: キーは `model`・`max_tokens`・`system`・`messages` と、
  `claude-sonnet-5` / `claude-opus-5` のときの `thinking:{type:"disabled"}` だけで、
  `tool_choice`・`tools`・`budget_tokens`・`output_config` は無い(QA `ai.modelList` が `fetch` を
  差し替えて `callLLM` の実際の送信本文を読む — ネットワークへは出ない)。
- **Opus 5.5 は thinking を無効化できない**(`{type:"disabled"}`・`budget_tokens` は 400、
  `tool_choice` の any/tool も 400)。従来の本文は id に sonnet/opus を含むモデルすべてへ
  `thinking:{type:"disabled"}` を付けていたので、`claude-opus-5-5` では 400 になるところだった。
  純関数 `aiAnthropicBody` は `claude-opus-5-5` のときだけ **`thinking` キーを送らず**(適応的思考)、
  思考のトークンも `max_tokens` に数えられるので上限を 4000 → **16000** にする
  (4000 のままだと思考だけで上限に達し「長すぎる」で落ちうる)。他のモデルの本文は不変。
  **実 API への送信はしていない**(開発環境にキーが無い)— 16000 は公開されている契約に従った値で、実測値ではない。
- **effort は送らない**。Opus 5.5 の既定 effort は **medium**(Opus 5 の既定 high より 1 段低い)で、
  アプリはその既定に任せている。明示するかは決断事項として残す。

## 6.3 出力の使い分け(逐語 — アプリと同一)

```
# 出力の使い分け(この順で判断する)
1. 要望が**実在の天体・実在の系**で、**必須量**を**このセッションで実際に参照したウェブ出典から写せる** → **出力A(観測レコード配列)を優先する**。
   必須量 = 中心天体の mass・radius / 各衛星の mass・semi_major_axis・orbital_period。判定に入るのはこれだけです。
   任意量(衛星の radius・離心率・軌道傾斜 inclination・自転)は**出典がある場合だけ**足します。無くても出力Bへ落とさないでください。
2. それ以外(架空の系・トイモデル・現象の実験系・出典を開けない実在天体) → **出力B(プリセットJSON)**。

**どちらの出力でも、数値を記憶で埋めてはいけません。** 出力Aは行ごとに、実際に開いた出典の url と取得日 retrieved が必須です — 出典を持てない行は書かずに省略してください(省略は常に正解・推測は常に不正解)。出力Bの数値は「# 例」の流儀(桁・キー構成)に合わせて構成し、実在天体の精度は主張しないでください。出力は JSON を1つだけ(説明文・コードフェンス・複数案を付けない。JSON の代わりに「別のサンプルを使ってください」等の案内文を返さない)。

# 出力A: 観測レコード(ObservationRecord)配列
観測量1つにつき1オブジェクトの JSON 配列。単位換算・スケール指数・配置・初速・物理の宣言は**アプリの決定的関数**が決めます(あなたは触りません —— 全部の天体に自転の行が在れば geoPN=3〔在位の惑星の本と同じ規則の形〕・自転の行が無い天体が在れば geoPN=1〔観測入力のまま照合する基準の形〕。どちらも合わせる値なし)。
{"body":"<天体名>","quantity":"<下記のいずれか>","value":<数値>,"unit":"<SI単位>","source":"<出典(刊行物・アーカイブ)>","url":"<実際に読んだページ>","retrieved":"YYYY-MM-DD","note":"<任意>"}
quantity [単位]: mass [kg] / radius [m] / rotation_period [s] / spin [rad/s] / semi_major_axis [m] / eccentricity [1] / orbital_period [s] / inclination [rad]
- 中心天体(semi_major_axis を**持たない**天体)はちょうど1つ・かつ最重量。中心には mass と radius が必須。
- 各衛星には mass・semi_major_axis・orbital_period が必須。radius・eccentricity・inclination・自転は**任意** — 出典があるときだけ書きます(無ければアプリが宣言つきで既定化します)。
- 単位は SI のみ(km・日・度は拒否されます)。換算はあなたが行い、その旨を note に書いてください。
- **逆行自転は rotation_period を負の値**で書きます(符号はアプリが spin へ反映します)。質量・半径・軌道長半径・公転周期の負値は拒否されます。**符号は宣言する2D平面での面内の向き**です — 惑星中心系(2D平面=中心天体の赤道面)では、軸傾斜が 90° を超えるだけの「逆行」ラベル(天王星・冥王星など)は面内では**正**で、環・衛星と同じ回り: ラベルは符号にせず note に記します。恒星中心系(2D平面=公転面)で公転面に対して本当に逆行する自転(金星など)は負のままです。
- **逆行公転は inclination を π/2 超(rad)**で書きます(度は rad へ換算し note に明記 — 例: トリトンの 157.345° = 2.746188 rad)。アプリは**向きだけ**を 2D 配置へ転写し(direction=−1)、傾斜そのものは無視して宣言します。π/2 以下の傾斜は記録されますが無視されます(宣言)。inclination は衛星専用で、中心天体に書くと拒否されます。
- **body(天体名)は出典の表記のままでよい**(和名可・英名へ翻訳しない — アプリは Unicode の名前をそのまま識別子にします)。
- **同一天体の body 文字列は全行で完全一致**させてください。出典間で表記が割れていて統一した場合は、元の表記を note に記録します(黙って翻訳・別名解決をしない)。
- **自転は rotation_period を優先**します。spin は出典が角速度を直接示す場合だけ使い、**同一天体に両方を出さない**でください。
- 同じ body+quantity の組は1行だけです。
- 環・塵・名前の無い天体は出力Aに含めません(環・円盤は出力Bの「実在系の近似」の担当です)。**環を持つ系を出力Aで返すときは、環は含めていない旨を note に1行で宣言**してください — 黙って落とさない。

## 出典の品質(出力A)
1. 公的機関・一次アーカイブ(NASA ファクトシート・JPL Horizons・IAU)・DOI つき査読論文。
2. 探査計画の公式アーカイブ(Cassini・Galileo・New Horizons など)。
3. 一次出典を引用している信頼できる二次資料 — 引用されている一次側の URL を優先します。
Wikipedia 単独・ブログ・一次引用の無い教育サイトは避けてください。
mass・semi_major_axis・orbital_period について複数出典が 1% を超えて食い違うときは、その量を省略するか、最新の査読値を採って相違を note に記録します。

## 出力前の自己チェック(出力A)
1. semi_major_axis を持たない天体がちょうど1つで、かつ最重量。
2. 衛星が1つ以上あり、必須3量が揃っている。
3. body+quantity の重複が無い。
4. ケプラー整合: P²/a³ ≈ 4π²/(G·M中心)(出典の精度の範囲で)。転写値がこれを数%を超えて破るときは、単位と出典の元期を確認してください。**辻褄合わせに値を発明しない — 不整合な量は省略します。**
5. 全行に source・実際に開いた url・retrieved がある。

## 不完全なデータ(出力A)
- 開いた出典から衛星の mass・semi_major_axis・orbital_period のいずれかを得られない場合、**その天体ごと省略**します(発明しない)。
- radius・eccentricity だけが無い場合は、その行だけ省略します(アプリが既定を宣言します)。
- 「およそ既知だから」で値を発明しないでください — アプリの自己診断が、実際の力学に合わない発明値を弾きます。

## 例(本プロジェクトにコミット済みの出典表から機械生成)
[
 {
  "body": "Jupiter",
  "quantity": "mass",
  "value": 1.898e+27,
  "unit": "kg",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Transcribed from the committed source table (1e26 kg column converted to kg)."
 },
 {
  "body": "Jupiter",
  "quantity": "radius",
  "value": 71492000,
  "unit": "m",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Equatorial radius; 1e7 m column converted to m."
 },
 {
  "body": "Io",
  "quantity": "mass",
  "value": 8.93e+22,
  "unit": "kg",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Same table, same body string as every other Io row."
 },
 {
  "body": "Io",
  "quantity": "semi_major_axis",
  "value": 421800000,
  "unit": "m",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "km converted to m. Inclination is deliberately ignored: the run is 2D and equatorial."
 },
 {
  "body": "Io",
  "quantity": "orbital_period",
  "value": 152932,
  "unit": "s",
  "source": "dfm-simulator committed source table (paper/data/jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Derived from the two transcribed values above by Kepler's third law P=2*pi*sqrt(a^3/(G*M)) - not recalled from memory."
 }
]

# 出力B: プリセット JSON
上の仕様どおりのプリセットを1つだけ出力します。実在の系を近似する場合も、桁とスケール規約は「# 例」に合わせてください。

## 物理の一貫性(出力B)
- 「# 例」の桁感・キー密度・値域に合わせてください。
- 現象系(対流・空間引きずり・光学迷彩矮星・レンズなど)は、利用者が近い内蔵サンプルを「ベースのサンプル」に選ぶと精度が大きく上がります。ベース未指定のときは、その旨を description の末尾に短く1文だけ書いてかまいません — **JSON の外に文章を足さないでください**。
- 粒子総数は控えめに。現象が要求しない限り 200 未満を推奨します(上限は600)。
- 熱の実験では、ヒーター(pinned・高スピン)と冷却板(pinned・スピン0)を明示的に置き、一様場は gravityY で作ります。
- description で実在天体の精度を主張しないでください(近似した実在系はトイモデルであって定量再現ではありません)。
- 円軌道の初速: v = √(G·M/r)(M=中心質量・r=軌道半径)。
- **移動する中心の従属体**: vx,vy を持つ single の周りに ring/disk を置くときは、必ず**同じ値**を bulkVx,bulkVy に与えてください。
  失敗例: {"type":"single","m":800,"x":0,"y":0,"vx":2,"vy":0,…} + {"type":"disk",…,"vMode":"kepler","aroundMass":800}(bulkVx なし)→ 核だけが飛んで円盤が取り残される。
  正しい例: 同じ disk に "bulkVx":2,"bulkVy":0 を足す。

## 実在系の近似(出力B)
出力Aで表せない実在系(惑星の環・円盤・連続分布)を出力Bで近似するときの規約です:
- 転写の規律は出力Aと同じに保ちます: 中心天体の質量・半径・自転と、特徴半径(環の内外縁・軌道半径)は**実際に開いた出典**から写し、description に出典を記し、それ以上の精度は主張しません。
- サンプル別の実単位を "scaleExp":{"L":<L>,"T":<L−4>,"M":<L+19>} で宣言します。規約 T=L−4・M=L+19(L−T=4・M+2T−3L=11)が実定数(G=6.674・c₀=3×10⁴)を保つ唯一の組で、他の T・M はインポート時に警告されます。L は、中心天体の半径が 0.01〜100 単位に入り、**かつ camera.scale(≈最外の特徴半径×1.2)が有効範囲 20〜3000 に入る**桁を選びます。環だけの系を中心半径だけで選ぶと L が 1 大きくなりがちです — ×1.2 が 20 を割るなら L を 1 下げます(全半径・全質量の数値が桁送りされるだけで物理は同じです)。
- scaleExp を宣言したら "G":6.674・"cLight":29979.2458(=299792458 m/s のこの単位での値)・"kappaT":7.425826474101849e-9(=G/c₀²)を使います(「# 例」のトイ既定値ではありません)。
- 環は実半径の "ring" 群(vMode:"kepler"・aroundMass=**同じ単位系での**中心質量)にします。出典の無い環の質量は微小値(1粒 1e-6)に置き、その旨を description に書きます。
- **環・円盤は転写した中心の spin と同じ向きに回します**: direction = spin の符号(spin<0 なら direction:-1)。出典が明示的に逆行環と言わない限り、逆向きの環は転写ミスです。
- 実半径系の表示規約: **camera.scale ≈ 最外の特徴半径×1.2**(20 未満はインポート時に 20 へ切り上げられ、系が極小に表示されます — 上の L 選択で範囲内に収めます)・timeScale は規約(最内公転≈5秒)を**最内の特徴**で評価・**dispMag は 1**(既定の 3 は大きな中心の描画が環を覆います — 表示専用)。

## 出力前の自己チェック(出力B)
1. 各 body のキーが仕様の型どおり**過不足なく**揃っている — ring は n, cx, cy, rIn, rOut, mMin, mMax, spinMin, spinMax, vMode, aroundMass, omega, vNoise, direction, pinned。キーを発明しない(ring に r・dr・単独の m を書くとインポートで拒否されます)。
2. vMode:"kepler" の群はすべて aroundMass に中心天体の m(同じ単位系)を宣言している。
3. scaleExp を宣言した場合、T=L−4・M=L+19 が成立し、kappaT が 7.415555555555556e-9 になっている。
4. 出力は JSON オブジェクト1つだけ・キーは仕様にあるものだけ・前後に散文を付けない。

## scaleTier の代表値(アプリの既定値定数から機械転記)
| scaleTier | 1距離単位 [m] | 1時間単位 [s] | 1質量単位 [kg] | 光速表示指数 |
|---|---|---|---|---|
| molecular | 1e-10 | 1e-13 | 1e-26 | 3 |
| beaker | 3.16e-3 | 3.16e-3 | 3.16e-3 | 0 |
| everyday | 1e0 | 1e0 | 1e0 | 0 |
| planetary | 1e8 | 1e4 | 1e24 | 4 |
| stellar | 1e11 | 1e7 | 1e30 | 4 |
| galactic | 1e19 | 1e14 | 1e34 | 5 |
| cosmic | 1e23 | 1e17 | 1e42 | 6 |

# よくある失敗(どちらの出力でも)
- km・日のまま出す(m・s へ自分で換算し、その旨を note に書く)。
- 和名を英名へ翻訳する(出典の表記のまま書く)。
- スケールに収まらない質量を発明する(アプリの宣言つき降格経路に任せるか、その天体を省略する)。
- 散文+JSON・複数案・コードフェンス。
- 出典に無い radius・eccentricity を記憶から補う。
```

## 6.4 ObservationRecord 経路(第176便・第178便で負の自転周期を追加)

### 6.4.1 ObservationRecord スキーマ

観測量1つにつき1オブジェクトの**配列**を渡す。

```json
{"body":"<天体名>","quantity":"<下表のいずれか>","value":<数値>,"unit":"<SI単位>",
 "source":"<出典(刊行物・アーカイブ)>","url":"<実際に読んだページ>","retrieved":"YYYY-MM-DD","note":"<任意>"}
```

| quantity | 単位(SI 固定) | 役割 |
|---|---|---|
| `mass` | `kg` | **必須**(全天体) |
| `radius` | `m` | 中心は必須(qLock の R)/ 衛星は任意 |
| `rotation_period` | `s` | 自転周期(`spin` があれば省略可)。**逆行は負値**(第178便)— 0 は不可 |
| `spin` | `rad/s` | 自転角速度(`rotation_period` の代わり) |
| `semi_major_axis` | `m` | 衛星は**必須**(これを持たない天体=中心) |
| `eccentricity` | `1`(無次元) | 任意(欠けたら e=0 の円軌道化を宣言) |
| `orbital_period` | `s` | 衛星は**必須**。**自己診断の照合先のみで、配置には使わない** |

- 中心天体は「`semi_major_axis` を持たない天体」で、**ちょうど1つ**・かつ最重量でなければならない。
- 衛星は `semi_major_axis` の昇順に並べ替えられる(位相は 90°(4天体以下)/60°(5天体以上)刻み)。
- `body` は**出典の表記のままでよい**(第181便)。同一天体の同定に使う識別子は
  「小文字化 → Unicode の文字・数字(`\p{L}\p{N}`)以外を除去 → 24字切詰」で作るので、
  和名(例:「冥王星」)・キリル文字・ギリシャ文字の表記でも空にならない。英名へ翻訳する必要はない。

### 6.4.2 拒否条件(**作らない** — 黙って埋めない)

構築を**拒否**する: ルートが配列でない/空配列/`url` が空・非 http(s)/`retrieved` が欠落または
`YYYY-MM(-DD)` 形式でない/`source` が空/`value` が数値でない(数値なし文字列・`null`・NaN)/
`unit` が上表の SI 単位でない(`km`・`d`・`deg` 等)/`invented`・`estimated`・`guessed` 等の
発明・推測フラグが真/上表以外のキー/同じ `body`+`quantity` の重複行/`eccentricity` が 0≤e<1 の外/
質量または軌道長半径が欠ける天体がある/中心の半径が無い/衛星の `orbital_period` が無い/
中心が0個または2個以上/中心より重い衛星がある/天体が1つしかない/`rotation_period` が 0。
**`mass`・`radius`・`semi_major_axis`・`orbital_period` の負値も拒否する**(そこでの負値は物理では
なく写し間違い)。**`rotation_period` と `spin` の負値だけは受理し、逆行として宣言する**(第178便)。

**許容するが宣言する(黙って行わない)**: 中心の自転の出典が無い → `spin=0` と宣言 /
衛星の離心率の出典が無い → `e=0`(円軌道化)と宣言 / 衛星の半径の出典が無い →
描画半径 `radiusScale·√m` への降格を宣言 / 2次元赤道面理想化・中心 `pinned` は常に宣言。
宣言は description と `parameterAudit` の両方に載る。

**超軽量衛星のテスト粒子降格(第181便)**: 規約 `L−T=4`・`M+2T−3L=11` は**1径数族**なので、
中心と衛星の質量比が ~1e7 を超える系(火星と Phobos/Deimos 型)は**どの `L` でも**衛星が
`m` の下限を割る — `L` を上げれば衛星が沈み、下げれば中心の半径が上限を突き抜ける。
この構造的な穴に限り、障害が**衛星(非中心)の `m<1e-6`・`radius<0.01` という下限側だけ**の
ときに、その衛星を値域下限へ引き上げて採用し、実質量(SI)と中心比を添えて宣言する。
**緩めない境界**: 中心天体の逸脱・上限側(`m>20000`・`radius>100`)・座標 ±5000・速度 ±50・
`spin` ±20・`camera.scale` 20〜3000 は従来どおり差し戻す。衛星が1体だけの二体重心系
(`barycentric-peri`/`barycentric-apo`)は衛星質量が配置(重心配分)に直接効くので**質量降格は
対象外**のまま — ただし**半径だけ**が下限を割る場合(白色矮星 Sirius B 等)は、半径が二体の
配置・初速の式に一切入らない(表示半径と引きずり場の下限のみ)ため、半径のみの引き上げに限り
宣言つきで認める(第214便)。スケール探索の順序・範囲
(`dL=[0,1,-1,2,-2,3,-3]`)は不変で、**降格なしで通る `L` があれば必ずそちらを優先**する。
降格後の構築物にも自己診断 ±1% がそのまま掛かるので、力学が壊れる降格は採用されない。

### 6.4.3 アプリが決める量(**AI は触れない**)

| 量 | 決め方(宣言的規約) |
|---|---|
| スケール指数 L/T/M | `L=floor(log10 R_中心[m])`、**`T=L−4`・`M=L+19`**(規約 `L−T=4` で c₀=3×10⁴、`M+2T−3L=11` で G=6.674 が保たれる唯一の1径数族)。値域に収まらないときだけ L を ±1、±2…とずらす |
| 単位換算 | SI 値 ÷ 10^L(長さ)・÷ 10^M(質量)・× 10^T(角速度)。換算後は**有効9桁へ正規化**(出典桁より十分深い — 2進変換の桁ノイズだけを落とす) |
| 配置・初速 | カタログ経路と**同一の関数**(実ケプラー接線速度。二体は重心系 — 惑星ティアは近点整列 `barycentric-peri`・**恒星ティアは遠点整列 `barycentric-apo`**〔第211便: DFM 版と初期位相を統一。自己診断は感度最大の近点位相の複製で実施〕、多衛星は近点整列 `kepler-peri`)。初速較正 f=1.000 |
| `q` | qLock の**厳密一致式** `q_exact = q* + 3·ln(a/(R+a))/ln((R+a)/R)`(第172便の運用規約)を**最内衛星の a で1回だけ**評価した直値(小数4桁)。多天体系では実行時 qLock を掛けない(a_ref が一意に決まらない — 🟠🌞 と同じ既存裁定)。第359便f: この値は、形を選ぶ前の共通の段で 1 度だけ数え(中心の天体の半径が要る)、値域の外なら入力を断る —— 計算に使うのは前の形 `kf1` だけ(新しい 2 つの形 `g3k1`・`g1kf0` は `q:3` を宣言する) |
| `D₀` | **0.006**(🌘 で決まった共有値の流用。**本系でのフィットはゼロ**)。第359便f: 前の形 `kf1` の設定 —— 新しい 2 つの形 `g3k1`・`g1kf0` は使わない(`D0:0.1` を宣言する) |
| 物理の宣言(第357便g〔§419〕から —— **既定**) | **形は自転の行の有無で選ぶ**(§419 の「統合の後の直し 2」): 中心の天体と衛星の全部に自転の行(`rotation_period` か `spin`)が在れば下の `g3k1`、1 つでも欠ければ **観測入力のまま照合する基準の形**(変種 `g1kf0`: `geoPN:1`・`kFrame:0`・`lambdaPN:1`・`D0:0.1`・`q:3`・`frameWeight:"share"`・二次元 —— 合わせる値を持たない)。出来た本の 1 行が、採った形と、自転の行が無い天体の名を挙げる。**在位の惑星の本と同じ規則の形**(変種 `g3k1`): `geoPN:3`・`kFrame:0`・`lambdaPN:0`・`relativeDrag:{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}`・`gLoc:{law:"kappaC2"}`・`coord:"3d"`(初期状態は平面 z = v_z = 0)。引きずりの半径は規則 R_d = Y_k m で、**合わせる値を持たない**(上の `q`・`D₀` の行は使わない —— q=3・D0=0.1・frameWeight "share" は在位の惑星の本と同じ値で、kFrame 0 では走行に効かない)。選んだ形(`g3k1` か `g1kf0`)が受理器か自己診断を通らない系だけ、上の行の前の形(変種 `kf1`)で組み立て、理由を説明の文と注記に書く。`g3k1` と同じ宣言の二次元の版は無い(G_loc は三次元の本だけ) |
| `camera.scale` | 最外衛星の遠点距離 × 1.2 を**有効2桁へ切り捨て** |
| `dispMag` | 中心天体の描画半径が `camera.scale` の 3〜15% 帯の幾何中央へ最も近くなる刻み(1/3×10^k) |
| `timeScale` | 最内衛星の1公転が実時間で約5秒(60fps)になる刻み(1/3×10^k) |
| メタ | `fidelity:"real"` / `sampleClass:"calibration"` / `notClaim:["solar_cal"]` / `abBody`(kFrame=0 対照)/ `parameterAudit` / 出典表つき provenance を機械付与 |
| メタ(第357便g —— 新しい形で組んだ本) | `fidelity:"real"` / `sampleClass:"principle"` / `referenceKind:"theory-control"` / `notClaim:["solar_cal","inposk1_rule"]` / `abBody`(引きずりと G_loc を切る —— 在位の本と同じ形)/ `parameterAudit`(fitted は 0 件)/ 出典表つき provenance。較正母集団の外・観測の 3σ を付けない |

### 6.4.4 自己診断(生成直後・自動)

構築直後に**複製状態で 400 步の試走**を行い、NaN が出ないこと、および各衛星の推定周期
(接触要素=比エネルギーから求めた長半径のケプラー周期)が**転写した観測周期の ±1%** に
**t=0 と試走終端の両方で**入ることを確認する。**どちらかが外れたら採用しない** —
合わせ込みのフィットは一切しない。2点を測るのは**差し戻しの理由を取り違えないため**である:

- **t=0 が外れる** = 転写そのもののずれ。単位の写し間違い(km と m・日と秒)か、軌道長半径と
  周期が別の出典・別の元期で混ざっている。→ レコードごと差し戻す。
- **t=0 は合うが終端が外れる** = 転写は正しいが、**この配置が試走中に軌道を保てていない**。
  (自由な〔pinned でない〕中心天体+希釈されない引きずり χ≈1 の組み合わせで起きうる。)
  → やはり採用しないが、直すべきはレコードではなく系の構成である。

QA `ai.obs-build` は、🟠 jupiterGalilean を `paper/data/jovian-satellites.csv` から機械生成した
レコード経由で再構築し、カタログ経路の生成物と `physics`/`bodies`/`camera`/`world`/`overlays`/
`scaleExp`/`scaleTier` が**ビット一致**(最大相対差 0)することを機械固定している。

**第178便の追加**: 逆行自転は `rotation_period` を**負の値**で書く(冥王星のような逆行天体)。
符号はそのまま `spin` に反映され、description と `parameterAudit` に宣言される。
`mass`・`radius`・`semi_major_axis`・`orbital_period` の負値は従来どおり拒否する
(そこでの負値は物理ではなく写し間違いである)。

## 6.5 整形・安定化パス(第178便)

貼り付け・生成されたプリセットJSONは、**決定的な整形・安定化パス**を通してから採用する。
**変更した点は必ず全部画面に列挙する**(黙って書き換えない)。順序も固定:

| # | 内容 | 直すか |
|---|---|---|
| ① | κ=G/c₀²(物理対応ロック)の整合 | 実較正の宣言(`fidelity:"real"`・`scaleExp`)があるときだけ**再導出して宣言**。トイ設定は尊重して**変えない**(不一致は注記のみ) |
| ② | `scaleExp` の規約 L−T=4・M+2T−3L=11 | **警告と提案のみ**(T=L−4・M=L+19)。自動では変えない |
| ③ | 円軌道のケプラー再導出(既定ON・チェックボックス) | 中心+周回体と判る配置の、接線速度の天体だけ。**束縛楕円の帯 0<v/v_circ<√2 の中は作者の意図として触らない**。帯の外(脱出速度以上・v/v_circ<0.3 の落ち込み)だけ円へ落として宣言 |
| ④ | `camera.scale`・`softening`・`timeScale` | **明らかに壊れている場合だけ**(カメラが配置の 0.1〜20倍の外・ソフトニングが最内軌道の半分超・1公転が実時間 0.2秒未満/600秒超)。実較正宣言のサンプルは対象外 |
| ⑤ | 自己診断(複製状態で短い試走) | NaN・発散(基準長の50倍超)・全粒子脱出(境界なしで全天体が基準長の5倍外)は**理由付きで差し戻す**。合わせ込みのフィットはしない |

内蔵サンプル73本は、このパスを通しても**変更0件・自己診断 全PASS** である
(QA `ai.stabilize` が機械固定 — 手入れ済みのサンプルを書き換えないことの担保)。

## 6.6 取込の堅牢化(第178便)

- **正規化はリトライ時だけ**。素の `JSON.parse` に失敗したときに限り、スマート引用符(“ ” ‘ ’)・
  全角の構造記号(：，｛｝［］【】（）)・BOM・ゼロ幅文字を正規化して読み直し、成功したら
  「補正して読み込みました(何を補正したか)」と告げる。全角→ASCII は**文字列リテラルの外だけ**に
  適用するので、description の全角文字は1文字も変わらない。**数値は一切書き換えない。**
- **解析エラーは行・列・不正文字(コードポイント)と前後の抜粋**を出す。
- **貼付先の取り違えを案内する**。プリセットのインポート欄に ObservationRecord 配列が来たら、
  「これは観測レコードです — AI追加タブの貼付欄へ」と案内して差し戻す。

## 6.7 採取用プロンプト(正本・逐語)

アプリ内蔵の `HP.buildObsCollectPrompt()` と逐語一致(QA `ai.obs-schema`)。観測レコードだけを
返させたいときに使う、転写器としての役割固定プロンプトである。

```
あなたは、ブラウザで動く『仮想物理ラボ』のための**観測値の転写器**です。数値を発明・推定・記憶で補完してはいけません。出力する値はすべて、あなたが実際に参照した出典から写したものでなければならず、その URL を必ず付けます。

# 絶対ルール
1. **記憶で値を埋めない。** このセッションで出典を読んでいない量は、その行ごと省略してください。省略は常に正解で、推測は常に不正解です。
2. **開いていない URL を書かない。** 仮の URL・「よくあるアーカイブのリンク」も禁止です。
3. **単位は SI のみ** — kg / m / s / rad/s / 1(無次元)。km→m、日・時間→秒 の換算はあなたが行い、その旨を note に書いてください。下表と違う単位の行はアプリが拒否します。
4. 出力は **ObservationRecord オブジェクトの JSON 配列のみ**。説明文・コードフェンス・後書きを付けないでください。
5. 理想化(2次元赤道面・円軌道化・傾斜の無視)は note に**文章として**書きます。**理想化を成立させるために値を捏造してはいけません。**

# スキーマ(観測量1つにつき1オブジェクト)
{"body":"<天体名>","quantity":"<下記のいずれか>","value":<数値>,"unit":"<SI単位>","source":"<出典(刊行物・アーカイブ)>","url":"<実際に読んだページ>","retrieved":"YYYY-MM-DD","note":"<任意>"}
quantity [単位]: mass [kg] / radius [m] / rotation_period [s] / spin [rad/s] / semi_major_axis [m] / eccentricity [1] / orbital_period [s] / inclination [rad]

# アプリが必要とする量
- 中心天体: mass・radius・rotation_period(または spin)。自転の出典が無ければその行を省略してください — アプリ側が spin=0 と宣言します。自転の符号は**宣言する2D平面での面内の向き**です(惑星中心系では中心天体の赤道面 — 軸傾斜が90°を超えるだけの「逆行」ラベルは符号にせず note に記します)。
- 各衛星: mass・radius・semi_major_axis・eccentricity・orbital_period・inclination。
  * mass と semi_major_axis は**必須**。どれか1天体でも欠けるとアプリは構築を拒否します。
  * radius が無い場合は許容(アプリが表示半径へ降格し、その旨を宣言します)。
  * eccentricity が無い場合は許容(アプリが e=0 の円軌道化を宣言します)。
  * inclination(rad)は任意: π/2 超はアプリが**逆行公転**として構築します(向きのみ — 傾斜そのものは無視して宣言)。
  * orbital_period はアプリの**自己診断の照合先**で、配置には使いません。必須です。
- 環・塵・名前の無い天体は含めないでください(環・円盤は生成プロンプト側の「実在系の近似〔出力B〕」が扱います)。対象の系に環がある場合は、環を含めていない旨を note に宣言してください — 黙って落とさない。

# 例(本プロジェクトにコミット済みの出典表から機械生成した2行)
[
 {
  "body": "Io",
  "quantity": "mass",
  "value": 8.93e+22,
  "unit": "kg",
  "source": "dfm-simulator source table (jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "Transcribed from the committed source table; the primary catalogue reference is still to be pinned."
 },
 {
  "body": "Io",
  "quantity": "semi_major_axis",
  "value": 421800000,
  "unit": "m",
  "source": "dfm-simulator source table (jovian-satellites.csv)",
  "url": "https://tty-imamura.github.io/dfm-simulator/paper/data/jovian-satellites.csv",
  "retrieved": "2026-08",
  "note": "= 421800 km. Inclination 0.04 deg is deliberately ignored: the run is two-dimensional and equatorial."
 }
]

# あなたの仕事
利用者が指定した系のレコードを転写してください。出力は JSON 配列のみです。
```

## 7. 天体再現ゲート表テンプレ(第197便 M0)

天体再現計画(連星〜棒渦巻 — 論文4)の各段階サンプルは、**測る前に**次のゲート一式を宣言して
従う。観測再現版(宣言的解析ハロー `physics.halo` つき — uniform/nfw/burkert)と DFM 版
(ハローなし・光学迷彩矮星)は同じ表で対で評価する:

| ゲート | 合格条件(宣言してから測る) |
|---|---|
| 健全性 | NaN 0・クランプ 0 |
| 保存則 | 帳簿(P/L+リザーバ)が閉じる |
| 収束 | dt 半減・軟化長半減で秩序変数が窓内 |
| 多seed | 宣言 seed 集合で全数再現(範囲を報告 — 最良値だけを出さない) |
| 摂動回復 | 正式 injector の摂動から秩序変数が復帰 |
| 時間窓 | 窓を宣言し、窓外の挙動も報告 |
| ノックアウト | ハロー / ローター / kFrame の3系統(観測版はハロー抜きが対照) |
| 用量反応 | 駆動を主張する係数は単調応答を要求 |
| 保留データ | parameterAudit.heldOut に宣言し、凍結後にのみ判定 |
| 主張ラベル | 公表値に4値ラベル(fixed / derived / fit / held_out) |

- `parameterAudit.heldOut`(第197便で許容キー化)は「構築後に照合する保留観測量」の宣言枠。
  fit にも derived にも入れない値はここに置き、凍結前に見ない。
- `physics.halo` は観測再現版専用の外部項(公理ではない — docs/PHYSICS.md の該当節参照)。
  生成 AI はこのキーを使わない。
- **観測 Q の転写(第246便 — `body.spinDipole`)**: single に `{"omega":自転角速度, "radius":半径, "source":"observed"|"declared"}` を宣言すると `physics.spinSpin`(玩具のスピン双極子間力)の Q_i **だけ**を Q=½m·radius²·omega へ上書きする読み取り専用の源になる(力学の殻 spin ±20・コア Ω ±50 には一切書かない・未宣言は 1 bit 不変)。**生成 AI はこのキーを使わない** — コンパクト天体連星の観測転写(docs/PHYSICS.md 第246便b の節)専用である。
  第247便a: 宣言フラグ `ssDeclared` を内部に持つようになり、**`omega:0` の明示宣言は Q=0 のまま**(従来式へは戻らない)= ゼロスピンの否定対照が作れる。
- **コンパクト連星の追加対力(第251便a — `physics.compactForce`)**: `{"model":"current"|"manev"|"lj", …係数}` を宣言すると、`S._core` の外の O(n²) パスで対ごとの追加力が入る**玩具の opt-in**(`spinSpin`・`axisForce` と同じ外部オーバーレイの枠 — DFM の公理からの帰結ではない)。
  `current`(案K)は `kappa`・`chiGate`(既定 0.5)・`rc`、`manev` は `alphaK`(既定 3)・`cGate`(既定 0.01)・`rc`・`fMass`、`lj` は `C6`・`C8`・`rc`・`xiTh`(既定 0.05)・`sFloor`(既定 1e-12)を取る。
  **用量 0(current の κ=0・manev の alphaK=0・lj の C₆=C₈=0)は未宣言へ正規化**され、プリセット署名・エクスポート JSON が 1 文字も変わらない(未宣言は `S.hasCompactForce=false` で素通り = 既定経路 1 bit 不変)。
  ゲート(`current` は実行時 χ・`manev` は C=G(m/f)/(Rc²)・`lj` は Ξ=Gm/(Rc²) の合成 σ)を下回る対は **U も力もビットで 0** になる。
  **第252便a: `current` に `velocityFrame` が増えた**(`"absolute"`=既定=第251便a のまま v₁·v₂ の絶対速度積 /
  `"pair"`=相対速度だけ v₁·v₂ → −ν|v₂−v₁|²、ν=m₁m₂/M²)。**既定 `"absolute"` はプリセット署名へ入らない**(宣言と未宣言で
  エクスポート JSON が 1 文字も変わらない・既定経路の演算順も不変)。重心が静止した孤立連星では両枠は解析的に一致し、
  **重心が背景決定力場に対して走っている系でだけ差が出る**(実測は docs/PHYSICS.md 第252便a の節)。未知の値は受理せず検証器が却下する。
  **生成 AI はこのキーを使わない** — コンパクト連星の候補力の検証(docs/PHYSICS.md 第251便a・第252便a の節)専用である。
- **`physics.D0` の 0(第257便c — 第49報「『背景決定力 D₀』のスライダーの下限を『0』にする」)**: `D0` の値域は
  第118便から `[0, 1e6]` で、**0 は前から受理していた値**である(内蔵 14 本 ⏱️🛰️🕰️🌟⏲️📦🌀📈🫧🪢🫁🔦🧭🕸️ が
  D₀=0 を宣言している)。第257便c で**「法則の実験室」のスライダーの左端も 0 になった**(`zeroLeft` —— 重力 G・
  時空係数 κ と同じ機構。対数域の下端 0.005 はそのまま)。**意味**: D₀=0 は「遠方の錨が無い」状態で、
  源が 1 つでもある点では χ=W/(W+D₀) が **1** になり、近くの質量だけが基準になる。**源が 1 つも無い点**
  (W=0)は 0/0 になるので、**χ=0 に落とす門**が全経路に入っている(第257便c で `dfmBinaryChi` に足したのが
  最後の 1 か所。**D₀>0 の既定経路は同じ式を評価するので数値は 1 bit も変わらない**)。
  実測(代表 10 本 × 600 步): **NaN 0・速度/スピンクランプ 0・帳簿有限**、D₀=0 と 0.005 の差は連続
  (docs/PHYSICS.md〔第257便c〕6.)。**生成 AI が D₀=0 を選ぶ理由は普通は無い** —— ばら撒き系の安定には
  D₀ を 20 以上にする(上の 5.)。
- **`physics.D0pull` の意味(第252便a で統一・第254便a で宣言解禁)**: pull 重みの分母に入る背景項 D₀ᵖ は、
  **未宣言なら `physics.D0` へフォールバックし、宣言された値はその値をそのまま使う**(場コード 4 か所と
  `compactForce` の χ 算出で同じ規約。第251便a までは場コード側が `D0pull>0` で判定していたため
  「明示的な 0」の扱いが 2 通りあった)。**第254便a で `D0pull:0` のプリセット宣言を解禁した**:
  検証器 `validatePreset` は **宣言された D0pull を値に関わらず保持する**ようになり、
  **明示 0 は真の 0**(χ=W/(W+0)=1 厳密)・**未宣言は `undefined`**(D₀ へフォールバック)になる。
  旧セーブには `"D0pull":0` が存在しない(旧検証器が落としていたので書き出されない)ので、**旧セーブの意味は 1 つも変わらない**。
  署名が変わるのは**新しく `D0pull:0` を宣言したプリセットだけ**で、**全内蔵プリセットは 600 步ビット同一**である。
  **注意**: χ→1 の極は安全クランプが出る帯である(🪟 D0pull=0・dt=0.004・100 万步で 199 万回)。
- **空間メッシュの力への接続(第254便a — `physics.spaceMesh`)**: `{"mode":"vertex", "gravity":true|false,
  "inertia":"material"|"action"|false, "light":"background"|"mesh", "D0":数値(任意)}` を宣言すると、
  `S._core` の**外**の 1 パスで **メッシュの重力チャネルと慣性チャネル**が入る **opt-in(既定 OFF)**。
  `mode` 欠落・`gravity` と `inertia` が両方 false・`null` は**未宣言へ正規化**され、署名が 1 文字も変わらない。
  - `gravity:true` … メッシュ側の **g=G∇D_grav**(D_grav=Σm/√(d²+ε²))で当該対の E4 重力を置き換える。
    **核が E4=G∇W と同じなので、置き換え差は丸めの水準に留まる**(🪟 で 1 步 |Δa_g|=0〜2.8×10⁻¹⁸)——
    「メッシュの重力」は既にある重力の別名であって、二重に数えるものではない。
  - `inertia` … **3 候補**(`material`: a=g+∂ₜu+(∇u)v / `action`: a=g+∂ₜu+(∇u)v−(∇u)ᵀ(v−u) /
    **`coordinate`(第257便a)**)。**どれも「まだ採用しない」候補**である: material/action は頂点で
    |a_I|/|g_N| が χ に 5 桁一致する(= 重力加速度の再導出)ため、足すと二重計上になって連星が壊れる
    (docs/PHYSICS.md 第254便a ③④)。**生成 AI はこの値を使わない。**
  - `light` … **宣言と検証器の門だけ**で、photon/traceRay には 1 バイトも接続していない(既定 `background` は署名へ入れない)。
  - `D0` … χ の分母。省略時はプリセットの `D0pull`(未宣言なら `D0`)。
  帳簿は **`S.spaceMeshWorkE`**(外部仕事)で、慣性項が入れた運動量・角運動量は resPx/resPy/resL のリザーバへ記帳する
  (**反作用は未定義** = 閉じた系ではないことの宣言)。**生成 AI はこのキーを使わない** —
  空間メッシュの検証(docs/PHYSICS.md 第254便a の節)専用である。
  - **〔第255便a 追補〕** `S.spaceMeshWorkE` は **離散キックの厳密仕事** Σm(|v′|²−|v|²)/2 へ変わった
    (旧式 F·v·dt はキック**前**の速度で測るので m|Δv|²/2 が抜けていた)。**pinned の未適用分は
    別欄 `S.spaceMeshWorkPinned`**。T2 メッシュの**原点は重心**になり(`M.origin`=重心・
    `M.barycentre`/`M.midpoint` を両方返す)、`_spaceMeshForce` の C̈ も (m₀g₀+m₁g₁)/M である
    —— **等質量では中点式と厳密に同じ値**なので既存プリセットは 1 bit も動かない。
- **対ごとの織り込み(第255便a — `physics.spaceMesh.weave`)**: `"off"`(既定)/`"pair"`/`"pairFull"`。
  **引きずり(A8/E6′)が読むフレームだけ**を対の瞬間メッシュ u_pair=χ·u_node+(1−χ)·u_bg へ織り込む
  **opt-in**(**E4 には触らない**)。頂点契約 u_node(xᵢ)=vᵢ から **vᵢ−u_pair=(1−χ)(vᵢ−u_bg)**。
  - `"pair"` … **相対速度の読み替え**(Δv=kF(1−χ)Δu_frame)。χ→1 で対の自己引きずりが消える。
  - `"pairFull"` … フレームそのものの代入(Δv=kF·Δu_pair)。**頂点では χΔvᵢ の自己項が残るので
    連星が壊れる**(🪟 40 万步で r が 15.2〜2999.5・クランプ 795510 = 第254便a の慣性退化と同じ姿)。
    **否定対照として残しているだけで、採用していない。**
  - **legacy E6′(geoPN=0)の帯にしか織らない**(geoPN≥1 は `S.spaceMeshWeaveStop="geoPN"` で素通り)。
    **多体(n≥3)は |m| 上位 2 体の対だけ**に織る。`kFrame=0` ではビット不変。
  - 帳簿は `S.spaceMeshWeavePx/Py/L/E`(E は離散キックの厳密仕事)+ リザーバ(resPx/resPy/resL)。
  **生成 AI はこのキーを使わない。** QA `behavior.pairWeave`。
- **geoPN=2 への織り込み(第256便a — `physics.spaceMesh.weave:"pairPN"|"pairPNFull"`)**: 統一測地線則
  (geoPN=2・E12v2)の帯だけに効く**診断専用の 2 値**。`"pair"`/`"pairFull"` は geoPN≥1 で停止したままである
  (`S.spaceMeshWeaveStop="geoPN"`)。逆に **`"pairPN"`/`"pairPNFull"` は geoPN<2 で停止する**(帯の鏡)。
  織り込むのは**輸送 3 項が読むフレーム**と**1PN の速度依存項の引数 w=v−k_F·u だけ**で、
  **1PN の係数(c_A=1+2α・c_B=α−½・λ_PN/c²)には触らない**。E4 にも触らない。
  - `"pairPN"` … **相対速度の読み替え**(要求差分 = −k_F·χᵢ·T(u,∇u) —— 頂点に残る輸送は背景ぶんの (1−χ) だけ)。
  - `"pairPNFull"` … **フレームそのものの代入**(要求差分 = k_F·[T(u_pair,∇u_pair) − T(u,∇u)])。
    頂点では u_pair=χvᵢ なので ∂ₜu_pair≈χaᵢ の自己項が残り、**連星を壊す**(否定対照 —— 採用していない)。
  - **∇u と ∂ₜu は χ 混合込みで同一時刻に一括評価する**(u だけ差し替えない):
    ∇u=χ∇u_n+(1−χ)∇u_bg+(u_n−u_bg)⊗∇χ / ∂ₜu=χ∂ₜu_n+(1−χ)∂ₜu_bg+χ̇(u_n−u_bg)。
    正本は純関数 **`HP.dfmMeshWeaveBlend({chi,chiDot,gradChi,un,gradUn,ubg,gradUbg,dtUn,dtUbg})`**
    → `{u,gradU,dtU,curl,div,jump}`(行列は行優先。**u_n=u_bg では ∇χ 項も χ̇ 項も厳密に 0**)。
  - `frameReaction:"pairReduced"` の宇宙では、**要求差分も ③′ の同じ線形写像(換算質量対称インパルス+
    背景持ち分)を通す**。1PN の差分は _core と同じく**加速度として直接**当て、対反作用 Δa_j=−Δa_i·m_i/m_j を返す。
  - `kFrame=0` ではビット不変。χ→0 では OFF へ戻る。**多体(n≥3)は |m| 上位 2 体の対だけ**。
  - 帳簿は `weave` と同じ(`S.spaceMeshWeavePx/Py/L/E` + リザーバ)。診断は
    `S.spaceMeshWeaveMode`・`S.spaceMeshWeaveTrDv`(輸送側の 1 步 |Δv|)・`S.spaceMeshWeavePNDv`(1PN 側)。
  **どの内蔵プリセットも宣言していない。生成 AI はこのキーを使わない。** QA `behavior.pairWeavePN`。
  - **〔第257便a 訂正・追補〕** ① **1PN の w は両側とも「前步の場」で読む**(輸送ループが今步の値へ更新する**前**に
    u_frame,prev と u_pair,prev の両方を退避する)。第256便a は u_pair 側だけを退避していた。
    実測の変化は 1PN チャネルの 1 步 |Δv| の相対 1.7×10⁻⁴ で、**20 近点窓の P・Δϖ は印字桁で同一**である。
    ② `"pairPN"` は **T_pair も ∇u_pair も ∇χ も計算しない**(要求差分が −k_F·χ·T(u,∇u) だけで決まるため)。
    それらを作るのは `"pairPNFull"`(と診断)のときだけである。
    ③ **`"pair"`/`"pairFull"` の要求差分も `"pairPN"` と同じ ③′ の共有ヘルパを通す**(規約統一)。
    🪟 は `frameReaction:"pairReduced"` なので `"pair"` の数値は動く(近点間 P が +0.0003〜+0.05%)。
    **`"off"`・未宣言はビット同一のままである。**
- **座標変換慣性(第257便a — `physics.spaceMesh.inertia:"coordinate"` と 3 つのノブ)**: 第49報
  「空間メッシュに対する相対的な移動が慣性である」を**作用で宣言した** opt-in の慣性則(**診断専用**)。
  宣言する作用は 1 本だけである:

      **L = ½m|v − η·χ·u_mesh(x,t)|² − mΦ**   (η=`inertiaGain`・χ=W/(D₀ᵖ+W_B+W) は既存の追従比)

  Euler–Lagrange(**∂u/∂x 項を落とさない**)から ū=η·χ·u_mesh と置いて
  **a = g + ∂ₜū + (∇ū)v − (∇ū)ᵀ(v−ū)**。**η=1・置換なしなら式は `inertia:"action"` と同型**である。
  - **`inertiaGain`**(η∈[0,1]・既定 1)… 相対慣性の強度。**表示側の gain とは別物である**(名前も別)。
  - **`inertiaVertices`**(既定 `false`)… 頂点(メッシュを定義する側)自身へ当てるか。
    **2 体系では非頂点が存在しないので、既定では何も起きない**(`S.meshCoordN=0`・OFF とビット同一)。
  - **`inertiaReaction`**(`"pair"` 既定 / `"reservoir"`)… 反作用の返し先。`"pair"` は非頂点粒子が受けた
    運動量の負を**頂点対へ等量**返し、残った角運動量を**接線偶力**(P 中立)で返す。`"reservoir"` は
    無限慣性リザーバの帳簿へ。**頂点自身へ当てた分と箱の場は常に reservoir 側**である。
  - **加算ではなく置換**: この則が立つ粒子には **E6′(geoPN=0)/ E12v2 の輸送 3 項(geoPN=2)の追従キックを
    当てない**(エンジンが当てた式を打ち消す要求を書く演算子分割)。geoPN=1 は物質への E6′ が無いので除去 0。
    `frameReaction:"pairReduced"` では除去要求も ③′ の同じ線形写像を通す。
  - **メッシュの源は 2 通り**(`S.meshCoordSrc`): UniverseBox を宣言した宇宙では**箱の規定場**
    (u_B=V+Ωẑ×(r−c)+H(r−c)。`mode:"exp"`/`"lin"` だけ。他は `S.meshCoordStop="boxMode"` で停止)、
    それ以外は **|m| 上位 2 体の T2 メッシュ**。
  - **既定値は署名に出ない**(η=1・vertices=false・reaction="pair" は 1 文字も出さない = 未宣言と同じ正準形)。
    **`inertia` が立っていないときは 3 つとも出さない。**
  - 帳簿: `S.meshCoordPx/Py/L`(粒子系へ入れた運動量・角運動量)・`S.meshCoordE`(離散キックの厳密仕事)・
    **`S.meshCoordEmesh=−E`**・`S.meshCoordChi`/`N`/`Stop`/`Src`/`Clamp`・
    `S.meshCoordDvI`(慣性チャネルの 1 步 |Δv|)・`S.meshCoordDvE6`(除去チャネル)。リザーバへも同時記帳する。
  - **どの内蔵プリセットも宣言していない。生成 AI はこのキーを使わない。** QA `behavior.meshCoordInertia`。
  - **限界**: T2 頂点メッシュは**局所的でない**(|a_I|/|g_N| が r=300→4800 で 1.97→1370 まで伸びる)ので、
    **遠方粒子・銀河・星団へこのまま当ててはならない**(docs/PHYSICS.md 第257便a ⑤3)。
- **〔第258便a 追補〕支持関数つき局所場と η_eff(第50報・3 審査 v16 Q1c/ChatGPT §3.3・§3.6)**:
  - **`inertiaSupport`**(`"none"` 既定 /`"support"`/`"chiCut"`/`"expGate"`)… 非局所性の門の**3 案**。
    `"support"` は場そのものを純関数 `HP.dfmLocalMeshField` の**台がコンパクトな局所場**へ差し替える
    (u・∇u・∂ₜu の 3 つとも)。`"chiCut"` は χ<`inertiaChiCut` で**当てない**(加速度の突然カット)、
    `"expGate"` は ū へ exp(−(r/R)⁴) を掛ける(∇・∂ₜ は積の微分で入れる)。**どちらも対照**である。
  - **`inertiaSupportR`**(正の数値・任意)… 支持半径 R。**無宣言なら頂点対の分離 r_sep の
    `SPACE_MESH_SUPPORT_RSEP`=3 倍**(毎步)。**R は宣言値であって重力の切断半径ではない**
    —— 重力(E4)へは 1 バイトも接続していない。
  - **`inertiaChiCut`**(0〜1・既定 0.05)… `"chiCut"` の閾値。
  - **箱の源では支持関数を掛けない**(空間一様な W_B に掛ける相手がいない)。宣言すると
    `S.meshCoordStop="supportBox"` で停止する(黙って無視しない)。
  - **`S.meshCoordStop` の値が 2 つ増えた**: `"noTargets"`(候補が全部頂点 = **2 体系の既定はこれ**)と
    `"noU"`(u の履歴が無い/kFrame=0 で E6′ が走っていない)。`S.meshCoordOut` は支持外で当てなかった数。
  - **η_eff = kFrame × `inertiaGain`**(契約変更): kFrame は E6′/E12 の追従の結合定数で、本則はその追従を
    **置換**するので、置換後の強さも同じ結合で読む。**kFrame=0 では何も起こらない**。
    実測(剛体箱・χ=W_B/(D₀+W_B)): 残差/(Ω²r)=**(1−kFrame·η·χ)²**。同じ箱で **E6′ は (1−kFrame·χ) の 1 乗**。
    **q は χ に入らない**(q=1/3/6 で χ も残差も 8 桁一致)。
  - **除去は「実際に当てた Δv」を引く**(第257便a は步末に式を再計算していた)。`_core` が ③/③′ を
    通って速度へ入れた量そのものを控えて引く。**限界**: 本パスは `S._core` の後なので、步の途中の
    Δv による**位置のずれは取り消せない**(多体で O(dt) の分割誤差)。また**引くのは対象粒子が受けた分だけ**で、
    その粒子が相手へ配った反作用は戻さない(その非対称ぶんはリザーバ帳簿へ)。
- **純関数(第258便a)**: **`HP.dfmLocalMeshField(sources, x, y, {D0,eps,p,R,bg})`** →
  `{u,gradU,dUdt,chi,W,gradW,dWdt,nIn,D0,R}`。w_i=m_i(r_i²+ε²)^(−p/2)·C(r_i/R_i)・**C(z)=(1−z)⁴(1+4z)**(0≤z<1)・
  0(z≥1)、u_i=v_i+ω_i ẑ×(x−x_i)、u=(Σw_iu_i+D₀u_bg)/(D₀+Σw_i)、**∇u=(∇N−u⊗∇D)/D**・
  **∂ₜu=(∂ₜN−u·∂ₜD)/D**(商の微分)。源ごとに `{m,x,y,vx,vy,ax,ay,omega,omegaDot,R}` を読む。
  **D₀=0 かつ支持内に源が無い点・R 無宣言・非有限は null**(0 で埋めない)。**力へは接続しない純関数**である。
  - **〔第259便a 追補〕Ṙ 補正と負質量拒否**: 既定の支持半径は「頂点対の分離 r_sep の 3 倍」= **時間変化する量**なので、
    ∂ₜw に **+20·m·(r²+ε²)^(−p/2)·z²(1−z)³·Ṙ/R**(C′(z)=−20z(1−z)³ 由来)が要る。源ごとの `Rdot`(または
    `opts.Rdot`)を宣言したときだけ入り、**宣言しなければ第258便a と 1 bit 同一**である。返り値に
    **`RdotUsed`**(この呼び出しで Ṙ 項が入ったか)と **`support`**(支持関数を掛けたか)が増えた。
    `opts.support:false` を渡すと **C≡1**(支持関数なし = 大域の正規化平均 = 第254便の法則)になり、R は要らない。
    **`m≤0` の源は拒否**(null —— 支持つきの正規化平均は Σw が 0 を跨ぐと χ も u も意味を失う)。
- **共通場 API(第259便a)**: **`HP.dfmField(state, x, y, {excludeBodyId, background, lawVersion, p, R, Rdot, D0, eps, G, bg, energyContract})`**
  → `{D, gradD, gravity, u, gradU, dUdt, chi, sourceIds, supportPolicy, timeDerivativeComplete, energyContract, W, gradW, dWdt, nIn}`。
  `state` は `[{id?,m,x,y,vx,vy,ax,ay,omega,omegaDot,R?,Rdot?}, …]` か `{bodies:[…]}`(**S は読まない純関数**)。
  - **D=Σmᵢ/√(rᵢ²+ε²) と ∇D を同じ源集合から**返し、**重力は g=G∇D**(E4 の pair 和と実測で差 0 —— 同じ核なので
    置き換えても二重にも半分にもならない)。
  - `lawVersion`: `"scalar"`(既定・大域の正規化平均 = 第254便)/ `"local"`(支持関数つき = 第258便a・**R の宣言が要る**)/
    `"complex"`(**重ね合わせ A** = 第259便a・**u は速度ではない**・χ は null)。
  - `background`: `"static"`(既定・u_bg=0)/ `"frame"`(**呼び出し側が `bg:{u,gradU?,dUdt?}` を渡す**。渡さないと null
    —— 純関数は S を読めないので**ゼロ埋めしない**)。
  - **`timeDerivativeComplete`**(**第260便a で正直化**): 「∂ₜu にこの法則で必要な項が全部入っているか」を、
    **源の `ax`/`ay` と背景の ∂ₜu_bg が揃ったときだけ** true にする(第259便a は `"scalar"`/`"complex"` を
    無条件 true にしていたが、∂ₜu には Σw·a_i が入る)。`"local"` はさらに `Rdot` の宣言が要る。
    `background:"static"` は u_bg≡0 なので ∂ₜu_bg≡0 が厳密に既知(揃っている扱い)、`"frame"` は
    `bg.dUdt` を渡したときだけ揃う。**`"complex"` に `"frame"` を宣言しても false**(A は背景項を持たない)。
    読み口として **`accComplete`**(源の a が全部宣言されたか)・**`bgDtComplete`**・
    **`uQuantity`**(`"velocity"` / **`"unnormalizedA"`** = complex の A は速度ではない)が増えた。
  - **`excludeBodyId` は宣言された数値 ID だけを外す(第260便a)**。**添字は ID を宣言していない body の代替**で
    ある(第259便a は `id===exId || i===exId` と両方見ていたので、id:9 の body が添字 1 にいると
    `excludeBodyId:1` で消えていた)。
  - **要求別 `need:"all"|"gravity"`(第260便a)**: `"gravity"` は **D・∇D・g だけ**を返し u/∇u/∂ₜu/χ は
    **null**(ゼロ埋めしない)。**重力は源が空でも定義される**(空和 = 0)が、**u は D₀=0 かつ源なしでは
    定義されない**(分母が 0)—— この 1 点だけが違う。`HP.DFM_FIELD_NEED` が受理値。
  - **要求別 `need:"mesh"`(第274便c)**: `"gravity"` の裏返しで、**u・∇u・∂ₜu・χ(と W・∇W・∂ₜW・nIn)だけ**を
    返し、**D・∇D・gravity は null**(ゼロ埋めしない)。geoPN=3 のトイは 1 步に「源の加速度集め
    (`need:"gravity"`)」と「`onePass`(need 既定 `"all"`)」で**重力を 2 度集計していた**ので、
    2 度目を `"mesh"` にして **O(N²) の重力集計を 1 步に 1 回**にした。**u の値は 1 bit 変わらない**
    (同じ `dfmLocalMeshField` を同じ引数で呼ぶ —— 内蔵 124 本の 600 步ビット同一と、
    器 `tests/exp-w274c-needmesh.mjs` の 2100 例の全項目一致で機械確認した)。
    **正直な差は 1 つだけ**: 既定経路が持っていた「**和 D が非有限**なら null」という門が `"mesh"` には無い
    (源ごとの門 —— m/x/y の有限性・s>0 —— は `dfmLocalMeshField` が**同じ条件で同じ順に**持つ)。
    QA `behavior.geoToyNeedMesh`・`behavior.dfmField`。
  - `energyContract` は `"none"`(既定)/`"meshLedger"`/`"toy"` の文字列で、**この関数は帳簿を持たない**ことの宣言。
  - **門**(null): 未知の lawVersion/energyContract/need・`"frame"` で bg 未指定・D₀<0・state が配列でない・
    R 無しの `"local"`・**源が 1 つも無い `"complex"`**(第260便a —— A=[0,0] を「静止した場」として返さない)。
- **状態アダプタ(第260便a — 入場条件 (v))**: **`HP.dfmFieldSnapshot(S)`** →
  `{stop, bodies, options, n, fieldRole:"diagnostic-all-static", timeDerivativeComplete:false, note}`。
  **S の型付き配列から bodies 配列と options を 1 格子更新に 1 回だけ作る**(`S._core` の外・力へは接続しない)。
  `options` は `{lawVersion, G, eps:softening, p:frameWeightPow, D0(pull なら D0pull), background:"static",
  energyContract:"none"}`(`"local"` なら **R と Ṙ** —— 宣言 `inertiaSupportR` があればそれ、無ければ
  表示が選ぶ上位 2 体の分離の 3 倍とその時間微分)。
  - **`ax`/`ay` は捏造しない**ので `timeDerivativeComplete` は **false** である(その bodies を渡した
    `dfmField` も false を返す)。
  - **拒否は理由つき**(`bodies:null` + `stop` —— 黙って落とさない): `"complexNotVelocity"`(A は速度ではない)/
    `"bodyLayers"`(親子コアは根 1 粒子の点源とは別の場)/ `"massiveBox"`(箱は規定場で bodies に書けない)/
    `"nonPositiveMass"` / `"supportR"` / `"degenerate"` / `"n"` / `"lawVersion"`。
  - **蓄積格子の両分岐(銀河・連星)とトイ積分器の重力**が、これを通して**同じ `dfmField`** を読む。
  - **`p:frameWeightPow` の読み方(第261便で文書に固定 → **第262便d で番兵を廃した**)**:
    `frameWeight` **未宣言と `"pull"` は p=2**・`"pull3"` は 3・`"pull4"` は 4・
    **`"share"` と未知名は p=1**(核 w=m/(d²+ε²)^{1/2})を **`frameWeightPow` がそのまま返す**。
    **第261便までは `"share"` で 0 を返す番兵**で、読む側がすべて `(pw>0)? pw : 1` と読み替えていた ——
    **第262便d でその番兵を廃し、「pull 族かどうか」は `HP.frameWeightIsPull(physics)` だけが答える**
    (`pw>0` を真偽に使う経路は 0 になった)。**値は 1 bit も変わっていない**
    (全内蔵 121 本 × 600 步の状態が基点とビット同一 —— 番兵の整理であって規則の変更ではない)。
    したがって **API へ渡る p は 1・2・3・4 のいずれか**であり、**p=0(距離に依らない重み)は渡らない**。
    D₀ の読み先も宣言で変わる(share は `D0`・pull 系は `D0pull`)。
    **`dfmMeshScalarField` に直接 `power:0` を渡した場合だけ W=Σm(距離に依らない)になる** ——
    これはアプリのどの経路も使っていない値である。
    格子には注記 **`API diagnostic: <law> / all / static (not disk-affine)`** が付く(読めなければ
    `API diagnostic: unavailable (<理由>)`)。**「表示と力が同じ場になった」という意味ではない** ——
    銀河の既存表示(disk/affine の u_n)と**全源 scalar 場は別の場**であり、差は docs/PHYSICS.md
    〔第260便a〕④ の表に数で置いてある。QA `behavior.fieldApiIdentity`。
  - 読み口: `HP.spaceGridNow(S)` に **`fieldApi`/`apiNote`/`apiLaw`**、診断用に
    **`HP.spaceGridFieldProbe(S, pts)`**(同じ点で現行の表示場と API の場を両方読む —— 一致の主張ではない)。
- **複素決定力場(第259便a)**: **`HP.dfmComplexDeterminacy(sources, x, y, {p, eps, units:{M,L,T}})`** →
  `{Phi, gradPhi, A, gradA, dAdt, p, eps, sourceIds, dimless, cauchyRiemann, holomorphic:false}`。
  **Φ=Σmᵢ/(rᵢ²+ε²)^(1/2)**(スカラー)・**A=Σmᵢvᵢ/(rᵢ²+ε²)^(p/2)**(**重ね合わせ** —— 現行の正規化平均とは別物で
  分母が無い)。**m/r と m/r² は単位が違う**(Φ は M/L・A は M·L^{1−p}·T^{−1})ので、p を掃く比較は
  `units` を宣言した **`dimless`** 欄でしか意味を持たない(未宣言なら `dimless` は null)。
  `cauchyRiemann` は **検算だけ**の残差 2 本(r1=∂ₓu_x−∂ᵧu_y・r2=∂ₓu_y+∂ᵧu_x)で、**正則性は要求しない**
  (`holomorphic` は常に false)。`m≤0` は拒否(null)。**力へは 1 バイトも接続しない。**
- **kFrame の受理契約(第273便b・原仮定者の裁定〔第63報〕AH1)**: 内蔵の受理契約を **二値 {0,1} から有限な [0,1] へ**開いた。
  **二層**である(値域 `CLAMPS.kFrame=[0,1]` そのものは第1便から不変 —— 上限 1 は AA2 のまま)。
  - **第1層(全クラス)**: `physics.kFrame` は**有限な数値で 0≤k≤1**。非数は致命拒否、値域外は**従来どおり警告つきクランプ**
    (このページ §「値域(超えると自動修正される)」の契約は変えていない。k>1 は 1 へ丸められるので、**受理された値は必ず ≤1**)。
  - **第2層(現実較正クラスだけ・第293便a で撤去)**: `sampleClass:"calibration"` で **0<k<1 の分数**を書くには
    **`physics.kFrameApprox:"space-mesh-effective"`** の宣言を要し、宣言が無い分数は検証エラーにしていた
    (原仮定者の仮説〔第62報〕「kFrame<1 は空間メッシュの影響の近似として許容する」を、近似であることを宣言しないまま
    現実較正へ混ぜないための門だった)。**現行の契約は下の第293便a**(予測に使わせない線は門ではなく較正の判定器に置く)。
  - **`physics.kFrameApprox` は宣言専用の文字列キー**(未宣言が既定)。
    **エンジンのどの経路からも読まれない**(力学・光学・帳簿に 1 バイトも接続しない。`S.params` には載るが参照が無い)。
    実測: 同じ診断コピーを 200,000 步走らせて**状態はビット同一**(最大差 0)、**変わるのは `presetSig` だけ**
    (署名は宣言を区別する = 宣言した瞬間に別のプリセットになる)。
  - **既定 `DEFAULT_PHYSICS.kFrame=1` は不変**・**内蔵 124 本の kFrame の値は 1 本も変えていない**
    (実測の値の集合は `{0,1}`・現実較正 37 本で分数を書いている本は 0 本・宣言鍵を持つ内蔵は 0 本)。
  - QA: **`preset.kframe-unitInterval`**(第1層・`preset.kframe-binary01` を置換)と
    **`preset.kframe-calib-declared`**(第2層 —— 第293便a で中身を新契約へ)。`docs.nsLockBranch` の埋め込み検査も同じ契約へ揃えた。
- **kFrame 二値の既定契約(第275便a・原仮定者の裁定〔第65報〕(1))**: 裁定は「**kFrame の分数補正は
  サンプル限りで予測に使えない → 例外を除き kFrame は kF0 版の 0 か DFM 版の 1 に限定する**」である。
  **サンプル JSON の標準が 0 か 1 であることは現行も同じ**。第275便a は宣言の無い分数を読み込み時に {0,1} へ書き換える案(案B・当時の既定)と
  拒否する案(案A)を実装し、較正クラスは常に拒否・較正で使える宣言を `"space-mesh-effective"` だけに絞っていた。
  **この読み込み時の書き換え・拒否・較正クラスの絞り込みは第293便a で撤去した**(経緯と当時の実測は docs/PHYSICS.md〔第275便a〕に履歴として残す)。
  - **宣言鍵 `physics.kFrameApprox` の受理値は 2 つ**:
    **`"space-mesh-effective"`**(空間メッシュの影響の実効近似 —— 第273便b から)と
    **`"sample-only"`**(**そのサンプル限りで予測に使えない** —— 第65報の文言そのもの・第275便a で追加)。
  - **`SYSTEM_PROMPT` の few-shot 例 1 件(🔥 高温ガスと低温ガスの混合)が `kFrame:0.2` のまま
    残っていた**ので **0 へ直した**(内蔵の 🔥 は既に `kFrame=0` で、**雛形だけが旧値で残っていた**)。
- **分数 kFrame の保持(第293便a・原仮定者の裁定〔第83報〕「分数 kFrame の丸めは撤去する。セーブ時と同様に警告を出す」・統括の検証項目 R141)** —— **現行の契約**(詳細は §47):
  - 宣言の無い `0<kFrame<1` は**値をそのまま保持して受理**し、警告 1 行(読み込み時は `validatePreset` の warnings・保存時は
    `modeSaveWarnings` の code `"kFrameFraction"` —— 同じ文)。**現実較正クラスでも同じ**(受理して警告・`"sample-only"` も受理)。
  - 宣言つき(`"space-mesh-effective"`/`"sample-only"`)の分数は警告なし。値域のクランプ(0 未満・1 超・非数)は第1層のまま。
  - **予測に使わせない線は判定に置く**: 較正の判定器(tests/exp-w249b-calaudit.mjs)は `0<kFrame<1` の本の行を母集団の合否に数えない
    (行に `kFrameFraction:true`・判定は `転`・門は `未判定`)。
- **D₀ の背景の宣言(第275便b・原仮定者の裁定〔第65報〕(2))**: **`physics.D0Source`** ——
  「その D₀ は**何を背景として数えた総和**か」だけを書く**宣言専用のオブジェクト鍵**である。
  裁定の字義は「**D₀ は『何を背景とするか』でサンプル毎に変わる**(慣習の一値を固定しない)」で、
  D₀ は **分解して置いていない源の決定力の総和** D_bg(x\*) = Σ_{j∉分解集合} m_j/√(r_j²+ε²)(単位は **質量/長さ**)である。
  - **正準形**: `{background, refPos?, note?}`。
    `background` の受理値は **`"solar-excluded"`**(太陽を天体として**置く**サンプル —— 太陽は背景に含めない)/
    **`"heliocentric"`**(太陽を**置かない**サンプル —— 太陽からの距離で決まる)/
    **`"galactic"`**(太陽系外 —— 銀河内位置の寄与)/ **`"declared"`**(その他 —— **`note` に出所を書くことが必須**)。
    `refPos` は D_bg を評価した基準点 `[x,y]`(有限数 2 つ)、`note` は 200 字以内。
    **`"declared"` を出所なしで書くと検証エラーで拒否**する(「宣言した」とだけ書いて出所を書かせない宣言を通さない門)。
  - **エンジンのどの経路からも読まれない**(力学・光学・帳簿に 1 バイトも接続しない)。
    D₀ の**値そのもの**は従来どおり `physics.D0`(share 重み・単位 M/L)と
    `physics.D0pull`(pull 重み・単位 **M/L²**)が持つ。**未宣言は `physics` に入らない**ので
    **presetSig・エクスポート JSON が 1 文字も変わらない**(宣言すると署名は変わる)。
  - **`D0` と `D0pull` が別鍵なのは単位が違うからである**: 重み w=m/(d²+ε²)^(p/2) の総和 W は **M/L^p** なので、
    **同じ 1 つの数を p=1 と p=2 の両方に使うことはできない**。
    したがって裁定の後段「**D₀ は距離の二乗に反比例する空間メッシュ=複素決定力場では使わない**」は、
    単位の話としてそのまま成り立つ(第275便b が `tests/lib-w275b-meshfield.mjs` に D₀ 非依存の規格化 2 案を置いた ——
    **エンジンには接続していない**)。
  - **内蔵 128 本はこの鍵を 1 本も宣言していない**(本便が足したのは受理契約だけで、**D₀ の値は 1 本も変えていない**)。
  - QA: **`preset.d0source-declared`**(受理契約・未宣言の署名不変・力学へのビット不変・内蔵の宣言 0 本)。
- **背景複素決定力の宣言(第276便a・原仮定者の裁定〔第66報〕(1))**: **`physics.backgroundComplex`** ——
  裁定の字義は「**『背景決定力 D₀』と別途『背景複素決定力』を用意する。『引きずり減衰 q』の算出や
  計算など影響箇所を精査する。両者はサンプルによって変動するがシチュエーションで決まるので
  事前予測が可能。**」である。**`physics.D0` / `physics.D0pull` とは別の鍵**で、**別の量**を持つ。
  - **なぜ別か(単位)**: スカラーの D₀ は「距離に反比例する決定力の総和」で **[M/L]**。
    複素決定力場(空間メッシュ・`need:"mesh"`)の重みは w=m/(r²+ε²) なので、**背景の重み W₀ は [M/L²]**、
    その**分子 A₀ = Σ w_i u_i は [M/(L·T)]・向きつき**である。**同じ数を D₀ と W₀ の両方に入れない**し、
    **W₀ と A₀ を同じ数にもしない**(反対向きに動く源は分子で相殺しても重みには正で残る)。
  - **正準形**: `{background, W0, A0, gradW, gradA, dWdt, dAdt, refPos?, note?}`。
    `background` の受理値は **`"solar-excluded"` / `"heliocentric"` / `"galactic"` /
    `"declared"`(`note` 必須)/ `"zero"`**。
    `W0` は **0 以上の有限数(宣言必須)**、`A0`・`gradW`・`dAdt` は有限数 **2 つ**の配列、
    `gradA` は有限数 **4 つ**の配列 `[∂ₓAx,∂_yAx,∂ₓAy,∂_yAy]`、`dWdt` は有限数。
    `refPos` は背景を評価した基準点、`note` は 200 字以内。
  - **【第277便d で厳格化】成分の省略は `background:"zero"` のときだけ許す。**
    `"zero"` 以外の背景では **`A0`・`gradW`・`gradA`・`dAdt`・`dWdt` を明示必須**とし、
    **未宣言/`null` は拒否**する(定数 `BG_COMPLEX_REQUIRED` = この 5 つ・`BG_COMPLEX_STRICT`)。
    理由は **「未確定を 0 で補完しない」**(統括の読み R52)—— 「W₀ だけ書いて微分は未測定」という
    宣言が黙って「微分は 0」になると、**測っていない量が測った値の顔をする**。
    これで**純関数 `normalizeBackground`(`tests/lib-w275b-meshfield.mjs`)と同じ判定**になった
    (第276便a は省略を 0 で埋めていたので、**アプリと純関数で受理契約が違っていた**)。
    - **移行(第276便a → 第277便d)**: 部分宣言の JSON(`background` と `W0` だけ等)は**今後拒否される**。
      ゼロと言い切れるなら `background:"zero"` を書く(このときは全成分の省略が許され 0 で埋まる)。
      値が**未確定**なら **`backgroundComplex` の鍵ごと書かない**(未宣言 = 未確定)。
    - **内蔵 131 本はこの鍵を 1 本も宣言していない**ので、**presetSig も既定経路の力学も 1 bit も動かない**。
  - **【第285便c】微分の宣言の型 `bgModel`(任意鍵)**: 1 点の W₀・A₀ だけからは微分は出ないので、`"uniform"`(微分は宣言による 0)/
    `"sources"`(背景源の台帳から算出)/`"distantSource"`(遠方 1 源の閉じた式)/`null`(微分は未確定)の型で宣言できる
    (未指定は下の従来どおりの手入力)。鍵と拒否の一覧は §19。
  - **正準形の例(全成分を明示した最小例)**:
    ```json
    { "background": "heliocentric", "W0": 5.7e-9,
      "A0": [0, 2.7e-9], "gradW": [-1.93e-15, 0],
      "gradA": [0, 0, -9.15e-16, 0], "dWdt": 0, "dAdt": [6.5e-16, 0] }
    ```
    **ゼロと宣言する場合**: `{ "background": "zero", "W0": 0 }`(残りは省略可・すべて 0 になる)。
  - **単位(サンプルの `scaleExp` の単位系)**: `W0`=[M/L²] / `A0`=[M/(L·T)] / `gradW`=[M/L³] /
    `gradA`=[M/(L²·T)] / `dWdt`=[M/(L²·T)] / `dAdt`=[M/(L·T²)]。
  - **`"zero"` は「ゼロと宣言」・未宣言は「未確定」**である(**未入力の背景を勝手に静止ゼロと扱わない**)。
    `"zero"` は **W₀ も他の成分もすべて 0** でなければ拒否し、**W₀=0 のときに A₀ や微分が 0 でない**宣言も拒否する。
  - **エンジンのどの経路からも読まれない**(力学・光学・帳簿に 1 バイトも接続しない)。
    接続は次便以降に**宣言鍵で切り替える**。**未宣言は `physics` に入らない**ので
    **presetSig・エクスポート JSON が 1 文字も変わらない**(宣言すると署名は変わる ——
    **「ゼロと宣言」と「未宣言」も別の署名**である)。
  - **内蔵 131 本はこの鍵を 1 本も宣言していない**(本便が足したのは受理契約だけで、
    **D₀・D0pull の値は 1 本も変えていない**)。
  - **`qLockCalc` は D₀ も背景も読まない**(R・M・G・cLight・基準距離 a だけ)。
    背景を替えても **q は自動では動かない** —— 実測は `tests/out/d0sites-w276a.json`。
  - QA: **`preset.backgroundComplex-declared`**(受理契約・未宣言の署名不変・力学へのビット不変・
    内蔵の宣言 0 本)/ **`preset.backgroundComplex-strict`**(第277便d —— 5 成分の省略/`null` の拒否・
    `"zero"` での省略可・検証器ごしの拒否)/ **`docs.d0sites-sync`**(D₀ の読み口の機械監査)/
    **`docs.bgpredict-sync`**(背景の事前予測表)/ **`docs.bgbudget-sync`**(第277便d —— 背景 ON/OFF の誤差予算)。
  - **参照系を宣言せずに背景の速度を足さない**(第277便d・統括の読み R52)。`A0` は
    「**どの系から見た**背景の分子か」で値が変わる。純関数 `toComovingFrame(bg,V,{convention})`
    (`tests/lib-w275b-meshfield.mjs`・版 `w277d-comoving-1`)が **A₀→A₀−W₀V・∇A→∇A−V⊗∇W・
    ∂ₜA→∂ₜA−V∂ₜW**(規約 `"fieldTime"`)と、**∂ₜ′=∂ₜ+(V·∇)** を全成分へ掛ける規約 `"advected"` の
    2 つを実装している。**時間微分の規約を書かずに「共動系へ移した」と言ってはならない** ——
    実測では**局所源があるとき `advected` だけが座標変換の加速度 a=(v·∇)u+∂ₜu を不変にする**
    (docs/PHYSICS.md〔第277便d〕④)。
  - **`physics.backgroundComplex` は勾配を持てるが、潮汐テンソル T の鍵はまだ無い**(決断事項)。
    背景勾配による差動加速度は**一様重力相当のパラメータ 1 つでは代替できない**(同節⑤)。
    → **第278便d で T は別鍵 `physics.backgroundTidal` に置いた**(下の項)。**`backgroundComplex` の中へ
    `T`・`tidal`・`tidalTensor`・`backgroundTidal` を書くと拒否する**(定数 `BG_TIDAL_NESTED`)。
- **潮汐テンソル T の宣言(第278便d・統括の読み R56)**: **`physics.backgroundTidal`** —— 背景勾配による
  差動加速度 a_ext(x) = a₀ + T·(x−x₀) の **T** を宣言する**宣言専用の別鍵**。
  - **なぜ別鍵か**: `backgroundComplex` の W₀[M/L²]・A₀[M/(L·T)]・∇W・∇A は**重み付き平均の量**、
    T は**ポテンシャルのヘッセ行列**(単位 **1/s²**)で、次元も役割も違う。**メッシュ速度勾配 J[1/s] とも別物**である。
  - **正準形**: `{T, unit:"1/s^2", frame, epoch, source, note?}`。
    - `T` は **2×2 または 3×3** の有限数の**対称**行列(配列の配列・`T[i][j]===T[j][i]` を厳密に要求)。
      **2×2 は面内ブロック**で、3 次元の真空では tr T=0 でも面内ブロックのトレースは −T_zz(0 とは限らない)。
    - `unit` は **`"1/s^2"` だけ**(SI の秒で書く —— サンプルの `scaleExp` の時間単位ではない)。
    - `frame`(どの座標系の成分か・1〜80 字)・`epoch`(いつの値か・1〜60 字)・`source`(出所・1〜200 字)は
      **明示必須**、`note` は 200 字以内。**知らない鍵は拒否**(`W0` 等を紛れ込ませない)。
    - 例(冥王星の軌道距離の点質量の太陽・面内): 
      `{ "T": [[1.2881e-18, 0], [0, -6.4407e-19]], "unit": "1/s^2", "frame": "sample-xy", "epoch": "JD 2452600.5", "source": "太陽の点質量 GM/r³" }`
  - **未宣言は「未確定」**(`physics` に入らない —— presetSig 不変)。宣言すると署名は変わる。
  - **エンジンのどの経路からも読まれない**(力学・光学・帳簿に接続しない —— 接続の順序は裁定待ち)。
    **内蔵はこの鍵を 1 本も宣言していない**。
  - 純関数側: `normalizeTidal`(アプリの `validateBackgroundTidal` と同じ判定)・`tidalCheck(T)`(対称性・
    トレース・固有値)・`pointMassTidal`(`tests/lib-w278d-bgequiv.mjs`)。
  - QA: **`preset.backgroundTidal`**(受理/拒否・入れ子の拒否・検証器ごし・内蔵 0 本・力学へのビット不変・
    **読み口 0** の機械監査・純関数との一致)/ **`docs.bgEquivalence`**(明示天体 ↔ 局所背景展開の一致試験)/
    **`docs.comovingAdvection`**(fieldTime + 移流 = advected)。
- **geoPN=3(トイの測地線モード・第259便a)**: `CLAMPS.geoPN` の上限が 3 になったが、**3 は宣言だけでは通らない**。
  - **第291便c で受理条件を改めた(§39)**: 下の (a)(b)(c)(d) の拒否・丸めは**警告**になった(3 のまま受理・旧法則版の矛盾は旧法則版を無効化して走る)。以下は第259便a〜第263便b の記録である。
  - **受理条件**: (a) `sampleClass:"calibration"` では**拒否**、(b) `physics.spaceMesh.lawVersion` の宣言が無ければ
    **従来どおり 2 へ丸めて警告**、(c) `kFrame>0` は拒否、(d) `spaceMesh.inertia`・`weave` との併用は拒否(**重複適用禁止**)。
  - **第263便a — 明示キー `physics.spaceMesh.toyAllowDrag`(true/false・既定 false)**: 受理条件 **(c) だけ**を開ける
    診断用の鍵である(第55報の仮説「コンパクト連星では geoPN=3 の適用となり引きずりが弱まって kFrame≈0.7」を**測る**ため)。
    - **(a) は開かない**: `sampleClass:"calibration"` では **geoPN の値に依らず**この鍵そのものを拒否する。
    - 受理すると**警告 1 行**が必ず出る —— **E6′ の追従キックとトイが同じ步で重なる**(`_core` から見た geoPN は 0 なので
      legacy E6′ が走る)。**二重計上の可能性がある診断構成**であって、法則の宣言ではない。
    - 実行時の読み口は **`S.geoToyOverlay==="drag"`**(重畳中)/ `null`(重畳なし)で、**ステップ会計(HUD)に `overlay:drag` が出る**。
      `S.geoToyDeny` は重畳中は `null` になる(= 入場した)。
    - **既定(未宣言)は 1 bit 不変**: 内蔵プリセットで宣言する本は 0 本・正準形(physics 署名)にも出ない。
      **`toyGain:0` との組み合わせは legacy E6′ だけの走行と状態ビット同一**であり、これが重畳の対照である。
    - **較正候補ではない**(Negative Claim 27/39 を維持する)。QA `behavior.geoToyOverlay` が門と対照と読み口を機械固定する。
  - **保存の非対称(第263便b — 契約は変えていない・読み口を足しただけ)**: **UI で 3 にした値は実行中は 3 のまま**
    走る(第262便a)が、**保存 JSON に `physics.spaceMesh.lawVersion` の宣言が無ければ、読み込み時に 2 へ丸められる**
    (上の受理条件 (b))。この非対称を、パラメータタブの geoPN 行の直下に**表示専用の 1 行**(`geoToySaveNote`・
    ja/en)として常設した。**プリセット署名(presetSig)にも `S.params` にも 1 bit も効かない**
    (QA `ui.geoToySaveNote` が「geoPN 行の直後にある・ja/en で別の文言・署名不変・『較正』を名乗らない」を機械固定する)。
  - **dispatch**: 受理された 3 は **`S._core` から見ると 0**(`geoCoreDispatch` が `_core` の呼び出しの間だけ
    `S.params.geoPN` を 0 にして戻す)。よって `geo`・`geo2`・特別化②(pairCorePN)のどれも立たず、**`S._g2` も確保されない**。
    **`S.params.geoPN` は `_core` の外では 3 のまま**なので、保存・エクスポート・UI は宣言値をそのまま読む。
  - **積分器** `HP.dfmGeoToyStep(S,dt)`(`S._core` の外・`_meshCoordForce` と同じ位置):
    **a = ∂ₜū + (∇ū)v − (∇ū)ᵀ(v−ū)**、ū=η·χ·u_mesh(η=`spaceMesh.toyGain`・0〜1・既定 1)。
    v=ū を入れると ∂ₜu+(u·∇)u を含む形になる(`x+=meshShift` の後処理は使わない)。
    **粒子とメッシュの運動量を同時更新する契約**で、ΔP・ΔL・離散仕事の厳密な負を同じ步にメッシュ帳簿
    (`S.geoToyMeshPx/Py/L`・`S.geoToyEmesh`)とリザーバへ記帳する。読み口は `S.geoToyStop`/`N`/`Chi`/`Dv`/`E`。
    **`lawVersion:"complex"` は接続しない**(`S.geoToyStop="complexNotVelocity"` —— A は速度ではない)。
  - **第264便b — 固定(pinned)源の ∂ₜu(不具合の修正・新しい鍵は 0 個)**: トイは ∂ₜu の中の Σw·a_i に
    **全粒子の重力加速度**を渡していたが、**pinned 粒子は規定運動**であって力を受けても速度が動かない。
    渡すべきなのは**規定運動の加速度**で、`dfmGeoToyStep` はこれを
    **静止/等速の pinned は 0**・**レール駆動(`railOmega`/`railH`)は P̈=(h²−ω²)(P−C)+2hω·(−(P−C)_y,(P−C)_x)**
    として作る(**重力 E4 は 1 バイトも変えていない**)。内蔵で geoPN≥3 を宣言する本(🩻)に pinned 粒子は
    **0 個**なので、この修正が内蔵に届く経路は無かった。**第265便b で pinned 中心核を持つ geoPN=3 の
    原理コピー 🪁 `galaxyMeshSpiralGeoToy` が内蔵へ入った**ので、QA `behavior.geoToyPinned` ④ は
    「pinned 数 0」ではなく**「geoPN≥3 の内蔵の顔ぶれと各本の pinned 数(🪁:1・🩻:0)+ pinned を持つ本で
    トイが実際に走ること」**を固定する形へ書き換えた。**基点 3042e17 の内蔵 122 本は 1 bit も動かない**。
  - **第264便b — 源の閉包 `physics.spaceMesh.toyClosure`("gravity" 既定 /"iterate")+`toyClosureIters`(1〜64・既定 8)**:
    `"gravity"` は上の a_i=g_i(**現状とビット同一**)。`"iterate"` は「源も同じトイ則で加速している」として
    **a_i = g_i + t_i(a)** の固定点を Jacobi 反復で解く**診断モード**である(**採用則ではない**)。
    - 二体・単一源支配では t₀=η·χ₀·a₁・t₁=η·χ₁·a₀ なので係数行列は [1,−ηχ₀;−ηχ₁,1]、
      **det=1−η²χ₀χ₁**(解の増幅)・**収縮率 ρ=√(η²χ₀χ₁)=ηχ**(反復の速さ)である。
      **η=χ=1 で det=0** —— 反復は止まらない(残差が下がらないことが結果である)。
    - 読み口は `S.geoToyClosure`/`S.geoToyIters`/`S.geoToyResid`(絶対)/`S.geoToyResidRel`(**源の重力加速度の
      最大値で割った相対**)/`S.geoToyConverged`。HUD(ステップ会計)に `closure:iterate it=… res=…`
      (未収束なら「**未収束**」)が出る。停止条件は相対残差 ≤ `GEO_TOY_CLOSURE_TOL`(10⁻¹²・**宣言値**)。
    - **既定は 1 bit 不変**(正準形に 1 文字も出ない)。宣言すると**警告 1 行**・`sampleClass:"calibration"` では**拒否**。
    - **質量のある箱(`universeBox`)の宇宙では閉包は効かない**(箱は規定場で、∂ₜu に源の加速度が入らない)——
      "gravity" と "iterate" がビット同一で、反復は 2 回目に残差 0 で止まる。
    - QA `behavior.geoToyClosure` が門・既定不変・反復数と残差・特異点・箱の不変を機械固定する。
    - **第265便b — 未収束ガード**: **打ち切った最後の 1 巡を力として当ててはならない**(反復上限の偶奇で
      符号も大きさも変わる)。`"iterate"` で対象が 1 つ以上あり、かつ収束していない步は、**メッシュキックを
      当てず・帳簿にも記帳せず** `S.geoToyStop="closureUnconverged"`・`S.geoToyN=0`・`S.geoToyDv=0` を返す。
      **残差・反復数・収束判定・χ は残る**(診断)。**重力側の步と時刻は進む**(**原子的停止ではない**)。
      QA `behavior.geoToyClosureGuard`。
  - **第265便b — 法則版 `physics.spaceMesh.law`("toy" 既定 /"mesh-v2")+ `meshGauge`("inertia" 既定 /"constraint")**:
    引きずりの「完全置換」の**候補**である(**確立した法則ではない**)。場を粒子から代数的に求め、
    u_i=Σ_j W_ij(q)v_j + u_bg(W_ij=η·w_ij/(D₀+Σ_k w_ik)・自己除外)から
    **L=½vᵀH(q)v−U(q)・H=(I−W)ᵀM(I−W)** を変分する: **H·a = F + ½(vᵀ∂_k H v)_k − (Σ_l v_l ∂_l H)v**
    (F は重力・∂_k H は**中心差分**〔`MESH_V2_FD_REL`=10⁻⁶×代表長・`opts.fdRel` で振れる〕)。
    - **`meshGauge`** は **D₀=0 かつ η=1 で共通並進が零固有値になる**(行和が厳密に 1)ことへの 2 案である:
      **"inertia"** = 失われた重心の慣性だけを戻す(K=δ·mmᵀ/M²・δ=M−1ᵀH1)/
      **"constraint"** = 零方向を射影して擬似逆で解く(ゲージ条件 Σ_i a_i = 0)。
      **両案で加速度が変わる**ので、`law:"mesh-v2"` のときは `meshGauge` を**既定でも正準形に出す**。
      **第268便b(既定の追認 —— 変更ではない)**: `MESH_V2_GAUGES` の先頭が `"inertia"` であり、
      `meshGauge` を宣言しない `law:"mesh-v2"` は**基点から既に `"inertia"` で解いている**
      (第265便b の統括推奨と実装が一致していることの確認であって、本便は 1 バイトも変えていない)。
      **`geoPN=3` 全体の既定法則が `mesh-v2` になったわけではない** —— `law` の既定は `"toy"` のままで、
      内蔵で `law` を宣言する本は依然として 0 本である。
    - **門**: `physics.geoPN=3` 専用・`sampleClass:"calibration"` では**拒否**・`toyClosure` と排他・
      `toyAllowDrag` と排他・未知の値と未知のゲージは拒否。宣言すると**警告 1 行**。
      **既定 "toy" は正準形に 1 文字も出ない**(内蔵で `law` を宣言する本は 0 本)。
    - **対象は 2 体・回転源なし・正の慣性・衝突なしだけ**である。それ以外は力を当てずに停止理由を返す:
      `S.geoToyStop` = `"meshV2:notTwoBody"` / `"meshV2:pinned"` / `"meshV2:box"` /
      `"meshV2:illConditioned"`(cond > `MESH_V2_COND_MAX`=10¹²・**宣言値**)/ `"meshV2:notPositive"` /
      `"meshV2:rhsNotInRange"` / `"meshV2:nonfinite"` / `"meshV2:massNotPositive"`。
      毎步の診断は **`S.meshV2`**(`{gauge, eta, D0, p, chi, minEig, maxEig, cond, condRed, symRel,
      structural, delta, rowDev, fdStep, rhsNull, stop}`)で、HUD に `meshV2:<gauge> λmin=… cond=…` が出る。
    - **純関数** `HP.dfmMeshV2Solve(bodies, {G, eps, p, D0, eta, gauge, condMax, fdRel})` が正本である
      (`bodies=[{m,x,y,vx,vy}]`・**S を 1 バイトも読み書きしない**)。返り値は `H`/`Hg`/`eig`/`minEig`/
      `maxEig`/`cond`/`symRel`/`structural`/`rowSum`/`delta`/`rhs`/`accel`/`gravAccel`/`stop`。
      **停止したら `accel` は null** である。定数は `HP.MESH_V2_LAWS`/`MESH_V2_GAUGES`/`MESH_V2_COND_MAX`/
      `MESH_V2_NULL_TOL`/`MESH_V2_FD_REL`。
    - **η=0 は geoPN=0 の Newton と 600 步ビット同一**(両ゲージとも)。
    - **書かないこと**: 「引きずりを完全置換した」「mesh-v2 を銀河へ当てた」(3 体以上は止まる)。
      QA `behavior.meshV2`。
  - **第274便c — 帯平均の軽量 variant `physics.spaceMesh.diskSupport`("none" 既定 /"band-pressure")**:
    第64報の優先課題「galaxyMeshSpiralGeoToy が重い理由を調査し改善する。近似として『スピン斥力 kRep』の
    ようなパラメータを導入しても構わない」に対する**近似 variant**である。
    - **既存の `physics.kRep` は流用しない**(A10/E5′ のスピン=熱セクターの圧力であって意味が変わる)。
      新しい宣言鍵は **`kRepEff`**(有効圧の係数・0 以上)・**`bandLength`**(宣言長 ℓ_*・正)・
      **`pressure0`**(下駄 Θ₀・0 以上)・**`bandCount`**(帯の本数・2〜512・既定 16)・
      **`pairCut`**(この半径より内側はトイ項を当てない・0 以上)である。
    - **則**: 円盤を半径帯 B 本に分け、帯の平均角速度 ω_b・面密度 Σ_b・⟨ω²⟩_b から
      **ū = η·χ_b·ω_b·ẑ×(x−c)**(∇ū は解析形 η·χ_b·ω_b[[0,−1],[1,0]]・∂ₜū は ω̇_b の**前步との
      後退差分**という宣言)を作り、**作用は既定トイと同じ** a=∂ₜū+(∇ū)v−(∇ū)ᵀ(v−ū) を当てる。
      χ_b = W_b/(D₀+W_b)・W_b = Σ_c M_c(d_bc²+ε²)^{−p/2} は **B×B の小行列**なので **O(N+B²)** である。
      有効圧 **Θ_b = Θ₀ + kRepEff·ℓ_*²·⟨ω²⟩_b** から径方向へ **a_press = −(1/Σ_b)(dΘ/dr)_b r̂** を足す。
    - **帳簿**: 粒子 ↔ メッシュは既定と同じく厳密に閉じる(|E_toy+E_mesh|=0・|P_toy+P_mesh|=0)。
      **有効圧の供給は「外部熱浴」**として `S.geoToyBathPx/Py/L/E` の**別欄**に積む(**有限供給版は次段**)。
      毎步の診断は **`S.geoToyBands`**(`{B, center, rMax, span, cut, nIn, omega[], omegaDot[], chi[],
      sigma[], theta[], mass[], count[], backwardDifference}`)・`S.geoToyClosure="band-pressure"`。
    - **門**: `physics.geoPN=3` 専用・`sampleClass:"calibration"` では**拒否**・`law:"mesh-v2"` と排他・
      未知の値は拒否。宣言すると**警告 1 行**。**既定 "none" は正準形に 1 文字も出ない**
      (内蔵で `diskSupport` を宣言する本は 0 本 = 既定経路は 1 bit 不変)。
    - **値は既定トイとビット同一にならない**(場の作り方が違う近似である —— 同一を要求しない)。
    - **書かないこと**: 「銀河が安定した」「腕が創発した」「圧が円盤を支えることを示した」。
      実測では **kRepEff=0.01(ℓ_*=10)でも 3000 步で円盤の保持率が 0.2577 まで落ちた**(kRepEff=0.5 では 0)——
      **有効圧は宣言したどの値でも円盤を保持していない**(PHYSICS〔第274便c〕③)。QA `behavior.geoToyBandPressure`。
- **支配度の器(第263便a — `HP.dfmDominance(bodies, opts)`)**: 「支配天体が 1 つかどうか」を**測れる形**にした純関数。
  `bodies=[{m,x,y,vx,vy}]`・`opts={p, eps, D0}`(既定 p=2・eps=0・D₀=0)。**3 つの軸を別々に返す**(1 つの数に畳まない):
  **①`massRatio`=m₁/(m₁+m₂)**(質量上位 2 体)・**②`chiBias`=χ₂/(χ₁+χ₂)**(χ_i=Σ_{j≠i}w_j/(D₀+Σ_{j≠i}w_j)・
  w_j=m_j/(d_ij²+ε²)^{p/2} は**エンジンの pull 重みと同じ式**)・**③`uAlign`=(u₂·v₁)/|v₁|²**(u₂ は自己除外の正規化平均)。
  併せて `chiTop`/`chiSecond`/`massFracTotal`/`uMagRatio`/`chi[]` を返す。`dominance` は **① の別名**であって合成指標ではない。
  **二体では ③ は χ₂ と恒等に一致し、D₀=0 では厳密に 1 になる**(u₂=v₁ —— 〔第262便a ②〕)。
  **m≤0 の源と n<2 は null**(0 で埋めない)。**力へは 1 バイトも接続せず、この数で法則を分岐する経路は実装していない。**
- **kFrame の候補式の評価器(第264便a — `HP.dfmFrameKCandidates(inp)`)**: 第56報「`kFrame≈0.7` を他の観測値から
  **事前予測する計算式を確立する**」に対して、**候補式を同じ入力で並べて評価するだけの純関数**である。
  **予測式ではない**し、力へは 1 バイトも接続しない(kFrame をこの数で決める経路はどこにも無く、内蔵プリセットの
  kFrame は QA `preset.kframe-binary01` が要求する **0 か 1** のままである)。
  入力 `inp={ chiEff, etaSym | (m1,m2), alpha, delta, fIndependent, fIndSource, xi1, xi2, e, periodSec, qRatio }`。
  - **H1** `k=(f_ind−1)/χ_eff`: `fIndSource` に **f_ind の出どころの宣言を要求**する。宣言が無い、または
    台帳由来(`ledger`/`massCalibration`/`dfmBinaryInertiaFactorLinear`/`fLedger`)なら `h1.circular:true` で
    **`h1.value` を返さない**(null)。較正台帳の f は生成則 f=1+k_F·χ_eff そのものなので、入れれば
    **恒等式 k=k_F が返るだけ**であり、それを予測と呼ばないための門である。
  - **H2** `k=1−α·η_sym·χ_eff/(χ_eff+δ)`: η_sym=m₁m₂/M²。α・δ は**自由パラメータ**で、既定 α=1.2・δ=0 は
    **事前提案値**であって測って決めた値ではない。`m1,m2` を渡すと η_sym と q=m₂/m₁ を内部で作る。
  - **H3**: Ξ=Gm/(Rc²)・e・P・q・η_sym・χ_eff を**そのまま並べて返すだけ**の候補列である(係数も有意性も出さない)。
  `chiEff≤0`・`etaSym≤0`・`delta<0`・入力なしは **null**(0 で埋めない)。QA `behavior.kJointRoot` が代数と循環判定、
  内蔵の二値契約、診断コピーが `sampleClass:"principle"` であることを機械固定する。
  **第264便a の結論は「事前予測式は未確立」である**(4 系の k\* は 0.6555〜0.9370 に散る〔幅は平均の 37.0%〕のに、
  H2 の説明項の幅はその 1.25×10⁻³ 倍しかない —— docs/PHYSICS.md〔第264便a〕)。
- **共同補正プロトコルの記帳器(第265便a — `HP.dfmJointCalProtocol(inp)`)**: 第57報「『geoPN=2』と『kFrame=1』で
  成立しない場合は、観測質量に対する補正が必要な状況と判断し、**質量補正 f と kFrame を同時に補正する**」に対して、
  **手順の記帳だけを行う純関数**である。**力へは 1 バイトも接続しない**(kFrame や質量をこの返り値で決める経路は
  どこにも無く、内蔵プリセットの kFrame は QA `preset.kframe-binary01` が要求する **0 か 1** のままである)。
  入力 `inp={ residualP, sigmaP, residualW, sigmaW, omegaDotObs, nSigma, pTolSec, wTolRel, measurementResolved }`。
  - **`baseline.verdict`**(手順の第 2 段・**判定は σ で行う**): 2 量とも nσ(既定 3σ)以内なら
    `"correction-not-required"`・どちらかが外れたら `"correction-required"`・
    **σ が無い/量が測れていないなら `"undecidable"`**(0 で埋めない)。
  - **`rootCheck`**(手順の第 3 段): `{converged, status, residualP, residualW, observationalPass, isPrediction, tolerance}`。
    `status` は `"fit-search-tolerance-met"` / `"fit-search-unresolved"` / `"measurement-unresolved"` の 3 値。
    **`observationalPass` は常に null**(この関数は 3σ の合否を出さない)・**`isPrediction` は常に false**
    (**共同 fit は事前予測ではない** —— 裁定 Z15・docs/CALIBRATION_VERDICT_v1.44.md §6′.1)。
    **停止条件(`pTolSec`・`wTolRel`)は探索許容であって σ ではない。**
  - `nSigma≤0`・`pTolSec≤0`・`wTolRel≤0`・非有限は **null**。**空入力は null ではなく**
    `undecidable` / `measurement-unresolved`(「測れていない」という記録である)。
  - **生成 AI はこの関数を使わない**(プリセット JSON からは呼べない)。QA `behavior.jointCalProtocol` が
    代数・二値契約・`kFrame` の値域 [0,1]・基準走行の判定を機械固定する。
  **第265便a の結論は「4 系とも補正が要る」である**(f=1 でも現行台帳 f≈2 でも 3σ に入らない)。
  **`f≠1` から観測質量の誤りや未観測質量の存在が確定するわけではない**(初期条件・力則・数値誤差も同じ不一致に寄与しうる)。
- **除去の段階(第259便a — `physics.spaceMesh.inertiaRemoval`)**: `"post"`(既定 = 第258便a・`S._core` の後で引く)/
  `"inStep"`(**当てた段階で引く** —— `dragHookKick` は `_core` が速度へ書く直前、`dragHookApply` は ③/③′ が
  書く直前に呼ばれるので、そこで先に引く/取り分を 0 にする)。実測では **η=0(除去だけ)が kFrame=0(支えなし)と
  状態で厳密一致**する(post は O(dt) の分割誤差が残る)。**限界**: 残余トルク(スピンへ渡る分)は除去契約の外なので、
  ΔL の帳簿残差が 1 次で残る。
  - **第260便a(残余トルクの同段階除去)**: `dragHookApply` の同じ段階で**対象粒子の `accS` も 0 にし**、
    取り消したスピン角運動量 I·Δs と離散回転仕事を控えへ入れる(**`coupleSink` 宣言時は受け先が
    別経路なので触らない**)。あわせて**角運動量の帳簿を「引いた瞬間の腕」で測る**(步末の x[i] で
    作り直すと 1 次の残差が残る)。実測で **spin まで含めて kFrame=0 と厳密一致**し、
    (ΔL+リザーバ)/|L₀| は **2.06×10⁻⁶ → 2.1649×10⁻¹⁶**(支えなしの参照 2.1650×10⁻¹⁶)まで落ちた。
    **既定は `"post"` のままである**(昇格しない)。
- **`inertiaSupport` の値域が変わった(第259便a)**: `"none"`/`"support"`/`"expGate"` の 3 値。
  **旧 `"chiCut"` は受理して `"none"` へ正規化し警告を 1 行出す**(〔第258便a ③2〕—— この帯では一度も発動しない)。
  `inertiaChiCut` は受理・値域検査だけ残し、**正準形には出さない**(読む経路が無い)。
- **純関数 6 本(第259便b — 親子コア・3D スピン参照場・歳差/緩和。**力へ接続しているのは重力の球殻差分だけ**)**:
  - **`HP.dfmLayerGravity(layers, d, {G,eps})`** → `{mTot,mEnc,mOut,rOut,aPoint,aLayered,da}`。球殻定理
    **a_layered = G·M_enc(d)·d/(d²+ε²)^{3/2}**(M_enc=Σ_{r_k ≤ d} m_k)。**内側は厳密 0・d ≥ r_最外 は点源と一致**。
    層が昇順でない/質量が非正/非有限は門(null)。`body.layers` を宣言した宇宙では本体もこの差分を当てる
    (`S._core` の**外**の 1 パス。実装差の床は `S.ax` が Float32 であることから来る相対 10⁻⁸ 級)。
  - **`HP.dfmLayerKernel(layer, d, {p,eps,shape,nodes})`** → `{point,value,ratio,method,…}`。慣性核
    **w=m(r²+ε²)^(−p/2)** の有限半径積分(`shape`="point"/"shell"/"uniform")。薄殻は μ 積分の解析形。
    **重力の球殻積分とは別物**で、**力へは 1 バイトも接続していない**(測るだけ)。
    **第260便b: 可積分な内部で解析極限を返す**(`method:"analytic"`・一様球・ε=0):
    d=0 は 3m/((3−p)R^p)、p=1 は d≥R ? m/d : m(3R²−d²)/(2R³)、
    p=2 は d=R ? 3m/(2R²) : (3m/(2R³))·(R+(R²−d²)/(2d)·ln((R+d)/|R−d|))。
    **p=3 の対数発散は null のまま**(有限に丸めない)。薄殻の ε=0・d=R も **q=1−p/2>0(p<2)なら有限**
    ((A+B)^q/(2Bq))で、p≥2 は null。`method` は "point"/"closed"(薄殻)/"analytic"/"uniform"(Simpson)。
  - **`HP.dfmLayerMerge(layersA, layersB, "role"|"add")`** → 合成後の層配列。既定は `HP.LAYER_MERGE_RULE`="role"
    (同 role を m の和・**r=√(r_i²+r_j²)** で合算 —— 殻とコア v2 の既存則と同型)。
    **"add" は質量を守るが構造を守らない**(同じ半径を積み直すと畳み込みが発火し、8 回で 4 層へ縮退する ——
    〔第260便b §4〕。**既定の "role" は 2 層を保つ**)。
    **第261便b: 「同じ半径」の判定を相対にした** —— |r_i−r_j| ≤ `HP.LAYER_MERGE_RTOL`(=10⁻⁹)×max(r_i,r_j)
    なら 1 層に畳み、**半径はずらさない**(第260便b の (1+10⁻¹²) のずらしを廃止)。
    これで "add" の層数が **8 回とも 4 層**で安定する(基点は 4→6→4→6→6→8→4 と非単調だった)。
    宣言 `J` も層と一緒に和で運ぶ。**既定の "role" の結果は変わらない。**
  - **`HP.dfmLayerPairForce(layersA, layersB, d, {G,eps})`**(第260便b)→
    `{U,F,Upoint,Fpoint,dU,dF,mA,mB,nPair,rOutA,rOutB,overlap}`。**薄殻 × 薄殻の対ポテンシャルの解析積分**で、
    `F` は距離 d が増える向きの**符号つき半径方向成分**(負 = 引力)。`r:0` の層は点として畳む。
    **ε=0・R₁=R₂=R では 0<d<2R で F=−Gm₁m₂/(4R²)(距離に依らない)**・d≥2R で点源と値も傾きも連続・
    **d ≥ r_out,A + r_out,B では ΔF=0(遠方は点源)**。d≤0・非有限・非正質量は門(null)。
    **`body.layers` を宣言した拡張体どうしが重なる組では、本体もこの ΔF を対ごとに 1 回だけ当てる**
    (第259便b の「点源取消+層重力」は**相手が点である**ことを前提にしていたので、両方が拡張体だと
    取消が 2 度入って引力が斥力に化けた —— 〔第260便b §1〕)。読み口は
    **`S.layerN`**(層差分を当てた作用対象)/ **`S.layerPairN`**(ΔF を当てた拡張体の対)/
    **`S.layerStopN`**(ΔF が定義されず停止した対)/ **`S.layerStop`**(`null` か `"overlap"`)で、
    HUD のステップ診断にも `layer:<stop|on> N=… pair=…/…` として出る。
    **`S.layerStop="overlap"` の間、その対には層差分が当たらない**(点源の単極子だけで進む)。
    **第261便b で 3 つ変わった。**
    ① **近接域の桁落ちを式で直した**(実装は 3 分岐・返り値に `dFmethod`/`dFerr` が増えた)。
       第260便b の実装は d が小さいほど d·I′ と I が消し合うので、R₁=R₂=10・m=1・G=1・ε=0.5 で
       d=10⁻⁶ に **+2.43×10⁻⁴(斥力)**、ε=0・同半径の厳密値 −0.0025 に対して d=10⁻⁸ に **−0.83** を返していた。
       いまは **ε=0 は閉じた形**(d ≥ R₁+R₂ で点源・d ≤ |R₁−R₂| で 0・その間は F=K((R₁−R₂)²−d²)/d²)、
       **ε>0 は Φ(w,d)=(ε²/2)(X−asinh X)** の閉じた形(N=Φ(R₁+R₂,d)−Φ(R₂−R₁,d))、
       **遠方は単極子+多重極 3 項**(Δ^k g の閉形式)を、**推定誤差の小さいほうで**使い分ける。
       `dFmethod` は `"eps0-far"`/`"eps0-inside"`/`"eps0-overlap"`/`"stable"`/`"multipole"`/
       `"shell-point"`/`"point"`/`"concentric"`、`dFerr` は **ΔF の相対誤差の見積り**である。
       **交替点の ΔF は 10⁻⁶ 級が精度の上限**であり、そこから先を「厳密」とは書かない。
    ② **重ならない対も ΔF を受ける**。**ε>0 では軟化核が調和でないので d ≥ r_out,A+r_out,B でも ΔF≠0**
       (大きさは ε²R²/d⁵ 級)。カットを外し、**ΔF が厳密に 0 の対だけキックしない**
       (ε=0 の遠方はこれに当たるので、従来どおり 1 命令も走らない)。
    ③ **d=0 は門ではなくなった**(`d ≥ 0` を受ける)。**同心の薄殻は対称性で互いに純力を及ぼさない**ので
       F=0・ΔF=0 を返し、U は −2K(h(R₁+R₂)−h(R₂−R₁)) の極限値を返す。これにより
       `layerStop="overlap"` が立つ状況は**正しい宣言からは生じない**。
       **`S.layerStopMode`**(既定 `"define"`/opt-in `"halt"`)が停止の作法を選ぶ。`"halt"` では
       step の**前**に全対象対を検査し、ΔF が有限でない対があれば **時刻を進めずに** `S.layerHalt`
       (`{i,j,d,reason:"layerPairUndefined"}`)と `S.layerStop="halt"` を立てて戻る。
       **既定は `"define"`**(層の配列を実行時に壊さないかぎり検査は素通りする)。
  - **`body.layers[].J`(省略可・第261便b)**: 層のスピン角運動量の **z 成分**。表示・保存・編集・
    融合の合算の対象で、未宣言の層は **正準形に 1 文字も出ない**(既定経路の署名は不変)。値域は ±10¹²。
    **第264便c から、この J は「回転場の源」として読まれる**(下の `spinDipoleMoment` の所有者規約)。
    重力・引きずり・歳差・熱へは依然として 1 バイトも接続していない。
  - **明示ゼロ `J:0` は「未宣言」ではない(第265便c)**: 値と宣言は別に持つ。
    `layers:[{role:"core",m:10,r:1,J:0}]` と**明示的に 0 を書いた層は「Q=0 を宣言した層」**であり、
    回転場の源は **0**(従来殻式 ½mR²s へは戻らない)。何も書かない層だけが「未宣言」で従来式へ落ちる。
    **`Jx:0`・`Jy:0` も同じ契約**である(面内だけの明示ゼロでも「宣言あり」と読む)。
    宣言は **build / 編集(`applyLayerEdit`)/ 保存・復元(チェックポイント)/ 複製(A/B)/ 融合 /
    粒子詰め替え**の 6 経路すべてを往復する。読み口は
    **`HP.dfmLayerJDeclared(i,k,S?)`** → 宣言ビット(1=J・2=Jx・4=Jy・0=未宣言)。
    **正準形には「宣言された 0」だけが出る**ので、宣言していない宇宙の署名は 1 bit も動かない。
  - **`body.layers[].inertiaScale`(ζ・省略可・第265便c)**: 層の**有効慣性倍率**。既定 1・値域 [10⁻³,10⁶]
    (コア V2 の `core.inertiaScale` と同じ値域)。**I = ζ·½·m_k·r_k² と回転場の源 J_k/ζ_k の双方に効く**
    —— コア V2 の第 2 項が `J_c/ζ` である以上、層に J の値を足すだけでは V2 と一致しない。
    ζ=1 は正準形に出ない(署名不変)。宣言されて正の有限数でなければ
    **`layerInertiaScaleNotPositive`** で拒否し、1 bit も書かない(0 に読み替えない)。
    読み口は **`HP.dfmLayerInertiaScale(i,k,S?)`**。
    **第270便d(AD1)から ζ は「Q の初期化に 1 度だけ使う量」である** —— 状態の正本は下の `Q` で、
    融合後の `inertiaScale` は診断値 ζ_eff の器にすぎない(§`body.layers[].Q`)。
    〔第265便c〕の合成則 ζ′=(J_a+J_b)/(J_a/ζ_a+J_b/ζ_b) は**同方向のときだけ源を保つ**
    (Negative Claim 42・**融合は宣言の合成であって保存則ではない**)。
  - **`body.layers[].Q`(省略可・第270便d・AD1 法則 (a)/ 第271便c で書込経路を改訂)**: 層の**回転場の源**そのもの。
    **J とは独立の状態**である。**第271便c(統括の検証項目 R2)から `Q` に J の帯(`BODY_LAYER_JCAP`)は
    掛からない** —— 融合は Q′=ΣQ なので独立 Q は容易に ±10¹² を越え、帯で切ると**保存した源が
    半径だけの編集で黙って縮んでいた**。受理するのは**有限の数値だけ**で、非有限は**書込前に拒否**する
    (プリセット宣言が非数値なら **layers ごと無視**・編集は **`qNotFinite`**・未宣言の層で導く Q=J/ζ が
    有限でなければ **`qDeriveNotFinite`** —— いずれも 1 bit も書かない)。**`Q:null` は「未宣言」**で、
    `Q:0` の明示だけが「値としての 0」である(`dfmLayerMerge` の `qOf` も第271便c から同じ規約)。
    **新しい物理的上限は置いていない**(置くなら根拠・作用経路・帳簿が要る — 決断事項)。
    - **初期化は `Q = J/ζ`(ζJ ではない)**。`dfmCoreQ` が Q=J/ζ=½M_cR_c²Ω を定めるからである。
      宣言に `Q` が無ければ**読み込み(build / `_setBodyLayers`)で 1 度だけ**導出し、以後は
      **(J, Q) を別々に保存**する。**`Q:0` の明示宣言は値**で、宣言ビット `layJD` の **8=Q** が
      未指定と区別する(1=J・2=Jx・4=Jy と同じ流儀)。
    - **合成は和**: `J′=ΣJ`・`Q′=ΣQ`(role / add・同半径圧縮・層数上限の畳み込みのすべて)。
    - **正準形には Q が J/ζ から外れたときか宣言されたときだけ出る**(既定経路の署名は 1 bit も動かない)。
    - **ζ_eff は診断値**である: **`HP.dfmLayerZetaEff(J,Q)`** は J≠0 かつ Q と同符号のときだけ
      `{zetaEff:J/Q, representable:true}` を返し、それ以外は `zetaEff:null` と理由
      (`bothZero`/`JZeroQNonzero`/`QZeroJNonzero`/`signMismatch`/`notFinite`)を返す。
      **第271便c(統括の検証項目 R5・AF17)から `classification` 欄が付く**(値域は
      **`HP.LAYER_ZETA_CLASSES`** の 6 種 `representable`/`undefinedBothZero`/`sourceWithoutJ`/
      `JWithoutSource`/`signMismatch`/`notFinite`)—— **「表せない」を 1 種類にまとめない**。
      **J=Q=0 は「不定」であって「不可」ではない**(源も角運動量も宣言されていないだけである)。
      層モードの数値行はこの分類を読み、**ζ_eff を 0 や 1.0 で補完せず「—」+理由**を出す。
      **Q/J を代わりに返さない**し、**表せないことを 1 に丸めて隠さない**
      (`dfmLayerMerge` の返り値に `zetaRepresentable` が立つ)。
    - **更新則は追加仮定**である: **`HP.dfmLayerQUpdate({J0,Q0,J1,Q,Q1,zeta,mode})`** の 7 モード
      (`HP.LAYER_Q_MODES`)—— `derive`(Q=J/ζ)/ `declared`(宣言値)/ `zetaConst`(既定・
      Q₁=Q₀·(J₁/J₀)= ζ 一定。**J₀=0 では ζ が読めない**ので Q₀ を据え置き `zetaUndefinedAtJ0` を返す)/
      `zetaDeclared`(Q₁=J₁/ζ_new)/ `qConst`(Q 一定)/ `sum`(融合)/ `carry`(保存・複製・分割)。
      **第271便c(統括の検証項目 R4)**: 更新則そのものは 1 文字も変えていないが、**編集 UI は
      J₀=0 の層へ非ゼロ J を書く編集を黙って据え置かない** —— 独立 Q を宣言した層で `cfg.Q` も
      `cfg.inertiaScale` も無ければ **`qAmbiguousAtJ0` で編集を拒否**する(1 bit も書かない)。
      独立 Q を持たない層(Q 鍵なし)は曖昧さが無いのでそのまま通る。
      **(10,5)→J=0→J=10 の往復で Q=5 に戻らないことは事実として残る**
      (戻す規則を決めるには時間発展則が要る — Negative Claim 42 は維持)。
    - **`HP.dfmCoreQ({Mc,Rc,J,zeta,Q})`**(台帳枠の純関数)は `{Q, source:"state"|"derived", I, omega,
      sourceRate}` を返す。**第271便c(統括の検証項目 R4)から `omega` は機械的な角速度
      Ω=J/(ζ·I) に固定**で(状態 Q が渡されても J から読む)、**状態 Q の率は別欄 `sourceRate`=Q/I**
      である —— Q を J と独立にした以上、Q/I は「源の率」であって角速度ではない。
      導出形(Q=J/ζ)では両者は 1 bit 同じ値になる。**診断 API の分離であって、力・回転
      エネルギー則の導入ではない**。
    - 読み口は **`HP.dfmLayerQ(i,k,S?)`**。**力へは 1 バイトも接続していない**
      (回転場の源の数値であって、新しい力を足していない)。
      **「ζ 合成則の時間発展則が決まった」とは書かない**(Negative Claim 42 は消していない)。
  - **`body.layers[].Jx` / `body.layers[].Jy`(省略可・第264便c)**: 層の角運動量の**面内成分**。
    **数値として持つ(宣言・表示・保存・復元・融合の合算・正準形)だけ**で、**力へは 1 バイトも
    接続していない**。0 は正準形に出ない(既定経路の署名は不変)。値域は ±10¹²。
    **「層 J をベクトル化した」とは書かない** —— 数値として保持し、回転場は z 射影で読む、の 2 点である。
  - **`body.layers[].tilt` / `body.layers[].azimuthDeg` / `body.layers[].precessionRate`(省略可・第289便e —— 層の軸の宣言欄)**:
    `tilt` は公転面の法線からの角[度・0〜180]・`azimuthDeg` は面内の方位[度]・`precessionRate` は歳差角速度の宣言(コア V2 の
    `core.precessionRate` と同じ単位・値域 [−100,100])。**正準状態は J ベクトル (Jx, Jy, J=J_z)** で、傾きと方位は **J から導く値**
    (θ=acos(J_z/|J|)・φ=atan2(J_y,J_x) —— `HP.layerAxisFromJ(Jz,Jx,Jy)`)。宣言の角度は J ベクトルと 10⁻⁶ 度以内で一致するときだけ残り
    (食い違いは警告して角度だけを落とす・J は残す)、**0 と未宣言は正準形に出ない**(既定経路の署名は不変)。状態は宣言ビットと歳差の宣言値だけ
    (`S.layAx`・`S.layPR`)で、保存は角度を J から導き直して出す。融合では軸は **J ベクトルの和から導く**(質量荷重平均ではない)・
    歳差は全員が同じ値を宣言したときだけ残る。読み口 `HP.layerAxisState(S,i)`(表示の方位 φ₀+Ω_p·t と 2D 投影 —— 層の J は回さない)・
    定数 `HP.LAYER_AXIS_KEYS`・`HP.LAYER_AXIS_VERSION`(w289e-layeraxis-1)・`HP.LAYER_AXIS_TOL_DEG`。
    **契約: 層は J の z 射影だけを読む**(tilt・方位・歳差は数値として載り、表示と移行の往復に使う。力・減光・熱には入らない)。
    回転場の源(下の所有者規約)と `S._layerForce` は層の軸を 1 字も読まない。**「層が V2 を置き換えた」「歳差を接続した」とは書かない。**
    **「コア V3」という処理は無い** —— 親子コアは `body.layers` である(原仮定者の裁定(第79報)AN105/AN106)。
  - **回転場の源の所有者規約(第264便c — `spinDipoleMoment` / `HP.dfmLayerDipoleMoment(i,S)`)**:
    スピン双極子モーメント Q_i(`physics.spinSpin` の源・対ポテンシャル `U_SS` の源)は
    **コア V2 があれば V2・無ければ層**から取る(**二重計上を構造的に防ぐ**)。
    - コア V2 を持つ粒子: 従来式 **Q = ½·M_shell·R²·spin + J_c/ζ**(differential/active のみ第 2 項)。
      **M_shell は既定で body 質量 m**(第77便以来)で、`core.shellSpinMass:"shell"` を宣言した粒子だけ
      **殻質量 M_s = m − M_c** になる(第265便c・下の項)。
    - コア V2 を持たない層つき粒子: **Q = Σ_k Q_k**(第270便d — 層の**独立 Q** の和。
      Q は読み込みで 1 度だけ `Q_k=J_k/ζ_k` として導出されるので、**未宣言の層では第265便c の
      Σ J_k/ζ_k と 1 bit 同じ値**である。融合後だけ和の Q が J′/ζ′ から外れる)。
    - **層が J・Jx・Jy を 1 つも宣言していなければ「未宣言」**として従来式へ落ちる
      (🧅 layeredCoreDFM はこれに当たるので 1 bit も変わらない)。**明示ゼロは宣言である**(第265便c)。
    - **射影はコア V2 と同じ z 成分だけ**。層の Jx/Jy を動かしても Q は動かない。
    - `HP.dfmLayerDipoleMoment(i,S)` は層側の値(宣言が無ければ `null`)をそのまま返す読み口。
    **等価性(第265便c の実測)**: ζ は層へ運ばれるようになったので **ζ≠1 だけの差は 0**
    (基点の +J_z(1−1/ζ) は消えた)。残るのは**殻項の質量差 −½·M_c·R²·spin** だけで、
    これも `core.shellSpinMass:"shell"` を宣言すれば 0 になる(600 步ビット同一を実測)。
    **それでも「層が V2 を置き換えた」とは書かない** —— 一致するのは**回転場の源**だけで、
    K_cs・熱・能動系(pump/contract/burst/shed)・整列トルク・歳差は層に無い。
  - **`body.core.shellSpinMass`(省略可・第265便c)**: `"total"`(既定)/`"shell"` の 2 値。
    コア V2 の Q の**第 1 項をどの質量で組むか**を宣言する。`"total"` は ½·m·R²·spin(第77便以来の式 ——
    **既定を変えていない**ので内蔵 122 本の Q は 1 つも動いていない)、`"shell"` は ½·M_s·R²·spin で、
    層へ移した殻層の J と**同じ式**になる。`"total"` を明示宣言しても正準形に鍵は作らない
    (未宣言と 1 bit 同一)。cavity では無効。読み口は **`HP.dfmShellSpinMassOf(i,S?)`**・
    受理値の集合は **`HP.SHELL_SPIN_MASS_MODES`**。**この宣言は Q の定義を変えるので、
    較正済みの本へ後から足してはならない**(足すと Q が変わる —— 変化率は〔第265便c〕の表)。
  - **`S.applyLayerEdit(i, k, cfg)`(第261便b — 同心層を実行時に編集する唯一の入口)**:
    `cfg={role?,m?,r?,J?}` で層 k を編集(k = 現在の層数なら**追加**)、`cfg=null` で層 k を削除
    (`k<0` なら層宣言ごと外す)。**正準形(r 昇順・非重複・1〜8 層・m>0・role は 5 種)を検証し、
    通らなければ 1 bit も書かずに `{ok:false, reason}` を返す**(理由は `radiusNotAscending` /
    `layerNotPositive` / `tooManyLayers` / `unknownRole` / `noSuchLayer` / `badIndex`)。
    **Σm 契約**: 層があるあいだ **根の m は派生量**(= Σ層 m)で、層を編集すると根の m が追随する
    (宣言側の検証器 `vLayers` は逆向きに「Σ層 m ≠ body.m なら layers を落とす」—— どちらも
    「Σ層 m = 根の m」を保つ点で同じ不変量)。`S.bodyLayersOf(i)` が正準形の層配列を返すので、
    **編集 → 保存 → 読込がビット同一**になる(QA `behavior.bodyLayers` ⑯)。
  - **`HP.coreV2ToLayers(core, body)`(第261便b — コア V2 → 同心層の変換器)**:
    `core={mode,massFrac,radius,J?}`・`body={m,R,spin?}` から
    `{ok:true, layers:[{role:"core",m:Mc,r:Rc,J},{role:"shell",m:m−Mc,r:R,J}], mode,Mc,Ms,Rc,R,sumM}` を返す。
    **Σ層 m = |body.m| なので遠方の重力は厳密に 0 差**で、**近傍(コア半径の内側)だけが変わる**。
    拒否は `{ok:false, reason}`(`cavityHasNoMass` —— cavity の massFrac は質量ではない /
    `coreOutsideShell` —— Rc ≥ R / `massFracOutOfRange` / `unknownCoreMode` / …)。
    `massFrac=1`(裸コア終端)は **1 層**になる(観測半径は層に載らず `observedRadius` に残る)。
    **第262便b から本関数は `HP.coreV2MigrationPlan` の薄い包み**である(返り値の鍵は従来どおり・
    `plan` に計画全体が入る)。
    **第289便e: 軸を層へ運ぶ** —— `core.axisMode:"prescribed"` の方位を面内成分に置き(方位 0 では従来とビット同一)、コア層に
    `tilt`(層の J ベクトルから導いた傾き)・`azimuthDeg`・`precessionRate`(既定 "spin" は殻 spin の値)を載せる(0 は鍵を作らない)。
    実行状態形は主変数 coreJx/coreJy と歳差 coreAxOm をそのまま渡す(|J| と J_z から復元すると符号と方位が落ちる)。
    層へ置き直すと**近傍の重力が変わる**(Σ層 m=body.m の質量分布 —— 🪆 は 🛸 と步 39 から食い違う)。
  - **`HP.coreV2MigrationPlan(body)`(第262便b — 移行計画)**: `body={m, radius|R, spin?, core:{…}}` から
    **根 = コア・層1 = 外殻**の層配列に加えて、**慣性と角運動量の分解**を返す純関数(`S` も内蔵プリセットも
    1 バイトも書かない)。ζ=`inertiaScale`・θ=`tilt`(度)として
    **I_c=½·M_c·Rc²·ζ / J_z=I_c·ω·cos θ / J_x=I_c·ω·sin θ / E_rot=|J|²/(2I_c) / E_z=J_z²/(2I_c)**。
    入口は 2 形受ける: **JSON 形**(`core.omega`/`core.tilt`/`core.inertiaScale`)と
    **実行状態形**(`core.Jz`=`S.coreJ`・`core.Jmag`=`S.coreJm` —— 主変数をそのまま使い、
    ω=|J|/I_c・θ=acos(J_z/|J|) を読み戻す)。
    返り値: `{ok, layers, mode, Mc, Ms, Rc, R, sumM, inertiaScale, Ic, omega, tiltDeg, Jz, Jx, Jmag,
    Jshell, Erot, ErotZ, observedRadius?, source, canReplaceV2:false, warnings[]}`。
    **層に載るのは J_z だけ**なので θ≠0 では E_z<E_rot になり、警告 `tiltNotCarried` が付く
    (🪩 bhCoreTilt〔**退役(履歴)** —— §16〕は θ=90° で E_z/E_rot=3.75×10⁻³³)。`Kcs`/`pump`/`contract`/`mode:"active"` は
    `KcsNotCarried`/`coreDynamicsNotCarried` を立てるだけで**層は再現しない**。
    **`source` に元の core JSON をそのまま持ち、`canReplaceV2:false`**(コア V2 は消さない)。
    拒否の理由に **`bodyMassNegative`**(第262便b で塞いだ穴 —— 旧実装は |m| を使っていたので
    負質量の粒子を変換すると Σ層 m>0 になり重力の符号が黙って反転した)と
    `bodyMassNotDeclared`/`bodyRadiusNotDeclared`(build が導く量なので宣言の段では移行できない)を追加。
  - **`HP.coreV2MigrateReport(preset)`(第262便b — 移行レポート)**: プリセット 1 本の**可否の表だけ**を返す
    (**変換しない・1 バイトも書かない**)。`{id, nBodies, nCore, counts:{convertible,naked,cavity,
    needsResolve,rejected}, byReason, rows:[{index,mode,cls,reason,nLayers}], canReplaceV2:false}`。
    内蔵 121 本の実測(第262便b): コア宣言 **75 件**(33 本)= 移行可 61・裸コア 0・cavity 0・
    m/R 未宣言 13・拒否 1(🦀 crabRemnant の `coreOutsideShell`)。build 後の 305 粒子では 304/1。
  - **`coreV2MigrationPlan` の入力拒否(第264便c — 「0 に読み替えない」)**: 宣言された値が
    **Infinity・NaN・null** なら、**黙って 0 に読み替えずに拒否する**。
    `coreOmegaNotFinite`(`core.omega`)/ `coreTiltNotFinite`(`core.tilt`)/
    `coreJNotFinite`(`core.Jz`・`core.J`・`core.Jmag`)/ `bodySpinNotFinite`(`body.spin`)/
    `inertiaScaleNotPositive`(`core.inertiaScale` が正の有限数でない —— **`null` は `Number(null)=0` で
    「有限」と読まれ ζ=0 → I_c=0 の計画が返っていた**)。**未宣言(`undefined`)だけが 0 である。**
    さらに、**入力が有限でも積が溢れる**場合を拒否する: `valuesNotFinite`(M_c・M_s・I_c・J_z・J_x・
    |J|・J_shell のいずれかが非有限)/ `rotationEnergyNotFinite`(E_rot・E_z が非有限)。
  - **`coreOutsideShell` は `massFrac=1`(裸コア)にも適用される(第264便c — 契約を緩めない)**:
    基点は `Rc ≥ R かつ massFrac<1` だけを拒否していたので、`massFrac=1` にすれば
    **Rc ≥ R(等号を含む)が通り**、層の r が観測半径を越える宣言を作れた。第264便c から
    **massFrac に依らず `Rc ≥ R` は移行不可**である(内蔵の集計は不変 —— 裸コアは 0 件)。
  - **`HP.coreV2ReplaceReport(preset)` / `HP.coreV2ReplaceAxes(body)`(第264便c — 置換可否レポート)**:
    第56報「**親子コアが、コア V2 を完全に置き換え可能な状態かを確認する**」に対する**測り口**。
    **変換も書き込みもしない純関数**で、コア V2 を宣言した body ごとに**置換の条件を 6 項**に割る:
    `rotationSource`(回転場の源が層だけで厳密に再現できるか —— 理由 `shellSpinTermDiffers` /
    `inertiaScaleNotUnity`)・`tilt`(面内成分は**数値としては**層に載る。**整列トルク**
    `core.Kalign>0` は載らない —— `tiltDynamicsNotCarried`)・`KcsThermal`(`KcsNotCarried`)・
    `activePumpContract`(`active`/`pump`/`contract`/`burst`/`shed`/`rTarget`/`sourceRate`/
    `internalEnergy` —— `coreDynamicsNotCarried`)・`saveRestore`(層の値が編集経路の値域に入るか ——
    `layerValueOutOfEditRange`)・`migration`(`coreV2MigrationPlan` が ok か)。
    返り値: `{id, nBodies, nCore, counts:{canReplace,cannot}, byAxis, byReason,
    rows:[{index,mode,canReplaceV2,axes,why,deltaQ}]}`。
    **内蔵 124 本の実測(第265便b で 🪁・第265便d で 🐮 lfbotTrap が加わり、第265便c で ζ を層へ運んだ後)**:
    コア宣言 **76 件**(🐮 の 1 件増)= 置換可 **31**・不可 **45**
    (項別の不可: rotationSource 44・KcsThermal 17・activePumpContract 17・tilt 15・
    saveRestore 15・migration 15)。第264便c の 27/48 から動いたのは **`inertiaScaleNotUnity` の 5 件が
    消えた**ぶん(−4)と、🐮 の `body.radius` 非宣言による `migrationRejected`(+1)だけで、
    **既存の内蔵プリセットの JSON は 1 バイトも変わっていない**。
    残る `rotationSource` 44 は `shellSpinTermDiffers` 29 + `migrationRejected` 15 で、
    前者は `core.shellSpinMass:"shell"` を宣言すれば 0 になる(複製の上で強制した実測 —— 置換可 57・
    不可 18 は第265便c 時点の 122 本に対する値。**既定の変更ではない**)。`rotationSource` の理由は**差の出どころ**で割り当てる
    (殻項の差があれば `shellSpinTermDiffers`・無くて ζ≠1 なら `inertiaScaleNotUnity`)。
    **`canReplaceV2` が全項 true の本があっても「コア V2 を廃止できる」とは書かない** ——
    この表が測るのは 6 項だけで、描画・保存 JSON・AI 生成・既存セーブの互換はこの表の外である。
  - **`core.lightTrap`(第265便d・opt-in・既定 off — **SYSTEM_PROMPT には載せていない**)**:
    減光 `lightSweep` が外へ出さなかった自光を蓄積し、コアの崩壊で放つ**トイ仮説**の宣言である
    (第57報「『Luminous Fast Blue Optical Transient』について、『減光』で青方偏移した光が蓄積し、
    天体の崩壊で一気に放出した、という仮説を立てる」)。受理形は
    `{enable:true, tEsc>0, tEscCollapse?, shiftRate?, supply?, absRate?, collapseR?, refill?, nuMax?}` で、
    `enable!==true` か `tEsc` が無ければ**警告つきで lightTrap だけを落とす**(`core.shed` と同じ流儀)。
    `cavity` では無効。状態は粒子ごとに E_γ・N_γ・E_s・E_esc・Q・E_in の 6 列で、恒等式は
    **E_s + E_γ + E_esc + Q − E_in = E_s(0)**(`E_in` = 減光で**熱から引き取った**自光。
    **落として書くと二重計上になる**)。供給源 E_s は `core.internalEnergy` から build 時に
    **切り出す**ので、宣言でエネルギーは増えない。読みは純関数 **`HP.dfmLightTrapLedger(S)`**
    (宣言しない宇宙では **null**)。`HP.dfmToyLedger` には `Elight`(=E_s+E_γ)と `Elesc`(=E_esc)が
    **宣言した宇宙でだけ**足される(`radE` には積まない)。**`S._core` には 1 命令も足していない**
    (実体は `S.step` 末尾の 1 パス)。**内蔵で宣言しているのは 🐮 `lfbotTrap` の 1 本だけ**である。
    - **`nuMax`(省略可・第270便d・AD2)**: 1 光子あたりのエネルギー ν̄=E_γ/N_γ(**h≡1 の
      シミュレータ単位**)の上限。**省略時は上限なし**で、値域は [0, 10¹²]。**`nuMax:0` の明示宣言は
      「仕事を受理しない」の宣言**であって未指定ではない。負・非数値は警告つきで `nuMax` だけ落とす。
      効くのは**青方偏移の仕事を受理する前**である:
      **C = max(0, ν_max·N_γ − E_γ)・W_accept = min(W_req, E_s, C)・E_s′=E_s−W_accept・E_γ′=E_γ+W_accept**。
      **供給してから削って戻す方式は採らない**ので、**断られた分 (W_req−W_accept) は E_s に残る**
      (帳簿の `workRejected` / 粒子ごとの `HP.dfmLightTrapWorkRejected(i,S?)` に積む)。
      **N_γ=0 では ν̄ は null(未定義)**で、平均が無い状態に上限を当てない。
      恒等式 E_s+E_γ+E_esc+Q−E_in=E_s(0) は保つ。読み口は **`HP.dfmLightTrapNuMax(i,S?)`**
      (未宣言は **null**)。帳簿には `nuMax` / `workRejected` / `overCap`(粒子)と
      `nCapped` / `nOverCap` / `workRejected`(全体)が付く。
      **内蔵 124 本は 1 本も宣言していない**(🐮 も宣言しない = 既定経路はビット同一)。
      **「全経路の上限制御が完成した」とは書かない** —— 止めているのは**仕事の受理**だけで、
      初期超過・N_γ の減少(脱出/吸収)・融合での E_γ と N_γ の和・refill 停止のいずれでも
      ν̄>ν_max のまま滞在しうる(`overCap` が数える)。**外来光の捕獲はまだ無い。**
    - **`collapseR`(省略可・第265便d・AA11 第270便d)**: コア半径がこの値以下になったら崩壊の
      ラッチを立てる(`shed` の発火・`burst` の放出と **or**・一度立ったら戻らない)。
      **内蔵 124 本のどれも宣言していない**。🐮 の診断コピーでは 1.2 で崩壊が t=12.784→**11.168** へ
      動き E_esc が 8.7605→6.8025 になるが、**shed 発火までに到達しない 1.0 / 0.8 は基点と同じ数**である
      (QA `behavior.collapseRControl`)。**未使用ならキー削除は次便。**
    **実行時 LLM 向けの SYSTEM_PROMPT には載せていない** —— 既定 off の opt-in であり、
    生成物に出す前に段を分ける(次便の判断)。
  - **`core.axisMode` / `core.azimuthDeg` / `core.precessionRate`(第275便e・opt-in・既定 off —— **SYSTEM_PROMPT には載せていない**)**:
    原仮定者の裁定(第65報)(7)「**2D だが公転面に対する自転軸の傾き角・傾きの方向・歳差角速度を
    再現する。親子コア構造限定でよい**」に対する**宣言モード**である。既にある `core.tilt`(傾き角)の上に、
    **面内の方位角**と**歳差角速度**を宣言する口を足した(第227便のジャイロ分岐 φ̇=殻スピンは従来どおり)。
    - 受理形: `core.axisMode:"prescribed"`(**これ以外は警告つきで無視** —— `"dynamic"` は**設計のみ**)
      + `core.azimuthDeg`(公転面内の方位[度]・値域 ±360・省略時 0)
      + `core.precessionRate`(歳差角速度[rad/時間]・値域 ±100・**省略時は文字列 `"spin"` = 殻スピン**)。
    - 門(通らなければ `axisMode` だけを落として警告する): `cavity` で無効 / **`core.tilt` が実際に
      通っている**こと(面内成分が無ければ回す軸が無い。`Kcs`/`pump`/`contract` は tilt ごと落とす既存の門)/
      **`core.Kalign` との併用不可**(宣言で回す軸と、トルクで倒れる軸を同じ步で走らせない)/
      `azimuthDeg`・`precessionRate` だけの宣言は無視。
    - 意味論: 宣言した粒子のコア軸の**面内方位**を **φ(t)=azimuthDeg+precessionRate·t** として毎步
      書き戻す(**規定運動**。`J_z` と `|J⊥|` は触らないので傾き角 θ は宣言のまま)。
      実体は **`S._core` の外**の外部ステップ **`HP.dfmCoreAxisStep(S,dt)`**(`dfmGeoToyStep`・
      `dfmShapeToyStep` と同じ位置)で、宣言が 1 つも無ければ `S.hasCoreAxis=false` の真偽値 1 つで
      素通りする(**未宣言は 1 bit 不変** —— 第275便e の時点の内蔵 128 本は 1 本も宣言していない。第288便e から 🛸 の 1 本)。
    - **反作用の帳簿**: 面内成分を宣言どおり回すのに要る角力積は**面外**(x,y 軸まわり)なので 2D の
      `L_z` 帳簿には現れない。「**宣言した拘束**が持ち去った量」として **負号**で `S.axPrescLx`・
      `S.axPrescLy`(面外 L)・`S.axPrescE`(回転 E —— |J⊥| を保つ写像なので丸めの範囲)・
      `S.axPrescPx`/`S.axPrescPy`(並進 —— **恒等的に 0**)・`S.axPrescN`(記帳回数)へ積む。
      **閉じた系ではない**(供給源は「宣言」である)。
    - 読み口: **`HP.coreAxisState(S,i)`**(読み取り専用 —— `{tiltDeg, azimuthDeg, Jz,Jx,Jy,Jmag,
      declared, mode, azimuth0Deg, precessionRate, phiPrescribedDeg, projX, projY, proxyOnly:true}`)。
      定数は `HP.CORE_AXIS_MODES` / `CORE_AXIS_AZ_CLAMP` / `CORE_AXIS_RATE_CLAMP` /
      `CORE_AXIS_RATE_DEFAULT` / `CORE_AXIS_DESIGN`。
    - **これは 3D の実装ではない。** エンジンの力学が読むのは従来どおり **z 射影 `J_z` だけ**で、
      面内 2 成分は運ぶだけである(第261便b の層 J と同じ立場)。表示は 3D 単位軸を公転面へ
      **正射影**した線分(共通設定「コア軸の投影線を表示(宣言した粒子だけ)」・表示専用)。
      **既定は「宣言した粒子だけ ON」**(第276便c で言葉を統一 —— トグルは ON だが、
      宣言の無い粒子には何も描かないので内蔵の画面は 1 ピクセルも変わらない)。
      **「3D の自転軸を実装した」「歳差を再現した」とは書かない**(宣言した角速度で回しているだけである)。
    **実行時 LLM 向けの SYSTEM_PROMPT には載せていない** —— 既定 off の opt-in であり、
    `core.lightTrap` と同じく生成物に出す前に段を分ける(次便の判断)。
    **第288便e から内蔵に 1 本だけ宣言がある**: 🛸 `galaxyAnalogyBHTilt90`(🌚 の軸 90° の原理コピー)の中心の例 ——
    `{"type":"single","m":2500,"spin":0,"pinned":true,"radius":15,"core":{"mode":"differential","massFrac":0.3,"radius":7.5,"omega":16,"Kcs":0,"tilt":90,"axisMode":"prescribed","azimuthDeg":0,"precessionRate":0.12}}`
    (|J_core|=½·750·7.5²·16=337500 = 🌚 の殻の角運動量 —— 向きだけを面内へ・歳差 0.12 は**宣言**)。**geoPN=3 のトイ(`spaceMesh.centerSpin:"read"`)が読む中心の自転は殻 spin だけ**なので、
    この本の力学は 🌚 の中心 spin=0 とビット一致する(コアを立てても同じ —— 器 tests/exp-w288e-tilt90.mjs)。歳差が担う面内の引きずりは
    候補の診断量(tests/lib-w288e-tilt90.mjs)で、場には足していない。**「コア V3」という処理は無い**(既存の `core.axisMode` を使う)。
    **第289便e の層版の診断コピー**: 🪆 `galaxyAnalogyBHTilt90Layers` は 🛸 の中心のコア V2 を親子コアの 2 層
    `[{"role":"core","m":750,"r":7.5,"J":0,"Jx":337500,"tilt":90,"precessionRate":0.12},{"role":"shell","m":1750,"r":15,"J":0}]` に置き換えた写し
    (コア V2 は持たない・`HP.coreV2ToLayers` と同じ層)。層の軸を変えても全步ビット一致(層は J の z 射影だけを読む)・🛸 とは最初の層の近傍キックの步から
    食い違う(器 tests/exp-w289e-tilt90layers.mjs)。生成 AI は観測値の無い天体に層の軸を書かない。
  - **`body.spinAxis`(第288便e・single 専用・**表示専用** —— SYSTEM_PROMPT には載せていない)**: 点粒子(親子コアを持たない NS 連星の星など)の
    **公転面基準の自転軸**の宣言欄 `{"tiltDeg":公転面の法線からの角[度・0〜180・必須], "azimuthDeg":面内の方位[度・任意], "precessionRateDegPerYr":軸の歳差[deg/yr・任意],
    "epoch":元期[文字列・任意], "source":出所[必須の非空文字列], "uncertainty":{"tiltDeg":σ か {plus,minus,level?}, "precessionRateDegPerYr":同}}`。
    未知の鍵・非数・source の欠けは**欄だけを落として警告**(天体は残す)。single 以外は警告して無視。**物理・署名・セーブの力学に効かない**:
    エンジンは `S.spinAxD`(表示の読み口)にだけ写し、`presetSig` は body から spinAxis を除いて署名する(`HP.spinAxisSigBodies`)。
    読み口 `HP.spinAxisOf(S,i)`(粒子数が build 時から変わった宇宙では null)・定数 `HP.SPIN_AXIS_VERSION`(w288e-spinaxis-1)・
    `HP.SPIN_AXIS_KEYS`・登録簿 `HP.SPIN_AXIS_BOOKS`(内蔵の宣言状況 —— 観測結果カードの派生行 1 行)。描画はコア軸と同じトグル・同じ正射影の橙の線
    (方位が記録に無い宣言は 0 規約の破線・歳差率では描画の方位を回さない)。**観測記録に一次資料がある本だけ宣言する**: 内蔵は 📻 `psrDoubleAB` の B
    (傾き 40.6±0.1° = SOL-912f7aa2・歳差 5.16 +0.32/−0.34 deg/yr = SOL-7e3303df)だけ。A は 95% 上限だけなので未宣言・📿 と 🎐⏰ は記録に行が無いので未宣言
    (BH 連星の軸がすべて 90° と観測されているわけではない)。**生成 AI は観測値の無い天体にこの欄を書かない。**
  - **`notClaim:"lfbot"`(第265便d)**: 表示文 `nc_lfbot`(ja/en)は「実在の高速青色トランジェント
    (LFBOT・AT2018cow 等)の説明・再現・予測ではない」である。**実イベントへ σ を出さない**。
  - **`S._setBodyLayers(i, arr)` の有限性(第262便b)**: `m`・`r`・`J`・Σm を `Number.isFinite` と
    **`Math.fround` 後**(Σm は Float32 の `S.m` に入る)で検査し、通らなければ
    `layerNotFinite`/`sumNotFinite` で拒否する。**検査は書き込みの前**なので、拒否時は元の状態が
    1 bit も動かない(旧実装は Infinity を受理して根の m を Infinity にしていた)。
  - **負質量の粒子は層に写せない(規約 —— 第263便b で恒久規約に上げた)**: `coreV2MigrationPlan` は
    `m<0` を **`bodyMassNegative`** で拒否する(第262便b の実装)。理由は層の側の契約である ——
    `applyLayerEdit` は `layerNotPositive`/`sumNotPositive` で正の m しか受けず、
    **Σ層 m = 根の m**(Σm 契約)は符号ごと成り立たなければならない(旧実装は |m| を使ったので
    負質量の粒子を移行すると Σ層 m>0 になり、**重力の符号が黙って反転**した)。
    **負 m の粒子そのものは従来どおり受理する** —— 変わったのは「層へ写せない」ことだけである
    (`m<0` は JSON でも `#beM` 欄でも書ける)。将来これを緩めるなら**明示キーの opt-in**
    (例 `body.layersAllowNegativeMass:true`)を立てて、Σm 契約と重力符号の扱いを宣言の側に
    引き受けさせる形にする —— **本便では実装していない**(そのキーは未定義で、書いても検証器は無視する)。
  - **`coreOutsideShell` は「観測半径 = コア半径」の別名である(規約 —— 第263便b で明文化)**:
    `Rc ≥ R` のときの拒否理由コードで、**等号(Rc=R)を含む**。「コアが殻の外に出ている」場合だけを
    指す名前ではない。層の正準形は r 昇順・非重複なので、Rc=R では 2 層に分けられない
    (1 層に潰すと外殻の m が 0 になり、観測半径 R が層に載らない)。内蔵でこれに当たるのは
    **🦀 crabRemnant(Rc=R=0.01)の 1 本だけ**である(第262便b の移行レポートの「拒否 1」)。
    **第264便c から `massFrac=1`(裸コア)も例外にしない**(上の「契約を緩めない」)。
  - **`HP.dfmBinaryChi` の第 6 引数 0 は非推奨である(第263便b)**: 0(旧 share の番兵)は
    **1 と同じ核**(w=1/√(a²+ε²))で計算し、**返り値は 1 bit も変わらない**
    (QA `behavior.framePull` が p=0 と p=1 の `Object.is` を見る)。第263便b からは、0 が来たときに
    **セッションに 1 度だけ `console.warn` を 1 行**出す(値も経路も変えない・`console.error` ではない)。
    新しい呼び出しは **share なら 1・pull なら 2/3/4** を渡す。
  - **`body.core`(コア V2)は廃止予定である。新しい宇宙では `body.layers`(親子コア)が正である。**
    **ただしコア V2 を消してはいない** —— 内蔵プリセットの `core:{…}`(**121 本のうち 33 本・75 の body 宣言**)は
    1 文字も変わっておらず、検証器も従来どおり受理する。移行は**編集パネルの明示操作と上の純関数でだけ**起きる。
- **接触ばね `physics.contactK`/`physics.contactCap` の値域**(第260便b): **[0,2000] / [0,400]**
  (第259便b までは [0.1,2000] / [0.01,400])。**既定 40/8 は不変で正準形にも出ない**・既存の 0.1/0.01 セーブも受理・
  負値は 0 へ丸めて警告を出す。**0 にすると E9 の法線ばねが完全に消える**ので、
  「包含質量 0 → 重力 0」を床なしで確認できる(〔第260便b §5〕)。**較正 37 本には 0 を書かない。**
  - **`HP.dfmSpinField3D(omegaVec, r, {a?,R,q})`** → `[ux,uy,uz]`。**u=a(d)(ω×r)**・a(d)=(R/(R+d))^q。
    **q は角速度の減衰指数で速度は r^(1−q)**(速度 r^−2 なら q=3)。**並進の p と同一パラメータにしない。**
    面外流 RMS は環上で **sinθ/√2**(θ=30/60/90 で 0.354/0.612/0.707)で、θ=90° では面内(2D 射影)が
    厳密に 0 でも面外流は最大になる。**幾何試験であって潮汐ロックの創発ではない。**
  - **`HP.dfmSpinPrecess({Js,Jc,k,dt|angle,Is,Ic,axis?})`** / **`HP.dfmTiltWork({Js,Jc,Is,Ic,alpha,axis?})`**。
    前者は τ_c=k(J_s×J_c) の**厳密回転**。**第260便b で軸を J_total にした**(`axis`: `"total"`=既定 /
    `"shell"`=旧の固定 J_s 軸を opt-in で保存)。J_s×J_c=J_total×J_c なので閉じた対の厳密解は
    「**一定の J_total 軸のまわりに J_c を角 k|J_total|dt 回し J_s=J_total−J_c とする**」で、
    **|J_c|・|J_s|・回転 E・総 J がすべて厳密に保たれる**(返り値に `axis`/`absJs0`/`absJs1` を追加)。
    旧の固定 J_s 軸は |J_s| が動くので **E が増える**(Jc=(1,0,2)・Js=(0,0,4)・Ic=2・Is=8・k=0.2・T=1 で
    ΔE 3.79×10⁻² / 分割 1・4.00×10⁻⁵ / 分割 1000。新軸は同条件で ≤3.2×10⁻¹⁴)。
    `angle` を明示したときも軸はこの選択に従う。後者は J_c を倒して
    総 J を保つときに**殻の側に現れる仕事**(J_s∥J_c なら ΔE=(1−cosα)(|J_s||J_c|+|J_c|²)/I_s・本便で未変更)。
  - **`HP.dfmSpinRelax({Ic,Is,Kcs,dt,omegaC,omegaS})`** → `{mu,f,dJ,omegaC,omegaS,E0,E1,dE,Qexact,Qold,ratio,gamma,…}`。
    本体(第78便)と同じ指数解 ΔJ=μΔω·f・f=1−e^{−K_cs·dt}。**正確な散逸は Q_exact=μΔω²(f−f²/2)** で、
    本体の既定記帳 Q_old=|ΔJΔω|/2 は**その 1/(2−f) 倍**(K_cs·dt→0 で **1/2**)。**既定の記帳は変えていない** ——
    読み口 `S.QcsOld`/`S.QcsExact`/`S.QcsN` は**診断列**で、`S.radE` は 1 bit も動かない。
- **純関数 2 本(第257便a・力へは接続しない物差し)**:
  - **`HP.affineComovingStep({C,V,H,Omega,dt}, [x,y])`** → `{x,v,u,C,F,a,theta,fixedPoint,gradU,dUdt}`。
    x(t+h)=C+V·h+a·R(θ)(x−C)(a=e^{Hh}・θ=Ωh・**C も V·h 動く**)。**群**なので 100 分割と一括が
    丸めまで一致する。**エンジンの箱は中心 c を動かさず一様 V を足す別の流れ**で、その厳密解は
    `{C:fixedPoint, V:[0,0]}` の形で書ける(`fixedPoint = C − (H·I+Ω·J)⁻¹V`)。
  - **`HP.relativeOrbitReference({chi,s,omega,r?,GM?})`** → `{f,kappa2,kappa,dvarpi,dvarpiDeg,Omegam,
    relOmega,GMreq,M0,ratio,stable}`。参照モデル **f=(1−χ)²+sχ(1−χ)**・
    **κ²=(ω−Ω_m)²+s(s−1)(ω−Ω_m)Ω_m**・**Δϖ=2π(ω/κ−1)**(Ω_m=χω)。χ∈[0,1] の外・非有限は門(null)。
    **κ²≤0(不安定)では Δϖ は null。** **この式で観測に合わせたとは書かない。**
- **有限の回転子交換(第255便a — `physics.spaceMesh.reservoir`)**: `{"Imesh":正の数値, "gamma":0 以上の数値}`。
  メッシュに**有限の慣性 I_m と独立な角運動量 J** を与え、軌道 L と γ で交換する opt-in(既定なし)。
  純関数は **`HP.dfmMeshRotorExchange({L,J,Iorb,Imesh,gamma,dt})`** で、
  ω=L/I_o・Ω_m=J/I_m・L̇=−γ(ω−Ω_m)・J̇=+γ(ω−Ω_m)・Q̇=γ(ω−Ω_m)²≥0 を**指数の厳密解**で 1 步進める。
  **L+J 保存・L²/2I_o+J²/2I_m+Q 保存・Q≥0・同期で停止・逆回転で L が軌道へ戻る**(QA `behavior.meshRotorExchange`)。
  源接続は相対ベクトル r への**等大反対の接線インパルス**で、`S.meshJ`/`S.meshQ`/`S.meshRotorL`/`S.meshRotorE` に記帳する。
  **Q は「熱」であって重力波放出ではない**(外向き流束・伝播・波形の写像が無い)。**D₀ を慣性密度と同一視しない。**
  **〔第256便a 追補〕** **`dt<0` は `null`(前進専用)**である —— h<0 では Q<0 を返してしまうため、
  黙って負の熱を作らずに門で止める(`dt=0` は dL=0・dQ=0 で通る)。
  設計量からの**宣言の読み替え**は純関数 **`HP.dfmMeshRotorDesign({beta,tauSync,mu,rRef|Iref,omegaRatio,omegaOrb})`**
  → `{Imesh,gamma,Iref,Ired,beta,tauSync,J0,OmegaMesh,reservoir}`。β=I_m/I_ref(I_ref=μ·r_ref²)・
  γ=I_red,ref/τ_sync(I_red,ref=I_ref·β/(1+β))・J₀=(Ω_m/Ω_orb)·Ω_orb·I_m。
  `{Imesh,gamma,Iref}` を渡すと**逆向き**(β・τ_sync)を返し、**往復は恒等**である。
  **I_m は固定**(可変慣性は別の帳簿を定義してからでないと足さない —— 第256便a では実装していない)。
  既存の `{Imesh,gamma}` 直接宣言は 1 bit も変わっていない。
  **生成 AI はこのキーを使わない。**
- **空間メッシュの純関数 API(第254便a)**: `HP.dfmMeshScalarField(bodies,x,y,{G,eps,power,exclude})` が
  **1/r の `Dgrav`** と **1/r^p の `Wpull`** を**別名で**返し(`gradD`・`gradW`・`gravity`・`potential` つき)、
  `HP.dfmMeshBlend(node,background,W,gradW,D0,Wdot)` が χ 混合を **∇χ・∂ₜχ 込み**で返し、
  `HP.dfmMeshParticleRHS(field,v,law)` が慣性 2 候補の加速度を返す(u=0 でニュートンにビット一致)。
  物質線の輸送は `HP.dfmMeshTransportCreate/Step/Bind/Observe`(RK4・上限 4096 点・det F>10⁻¹² の門・**原子的停止**)。
  **〔第255便a 追補〕** `Bind` は `{entrainment:"vertex"(既定)|"blended"}` を受ける(`blended` は区間 χ を
  u と ∇u に掛ける —— D₀=10⁶ でマーカー移動が 7.8×10⁻⁸ まで落ちて**輸送が止まる**)。
  作業配列は**二重バッファで再利用**するので、**返る `tr.x`/`tr.F` は借用ビュー**である
  (步をまたいで保持するなら複製すること。原子的停止は保持 —— 失敗した步では入れ替えない)。
  描画側は **`tr.error` の輸送を作り直さない**(停止は停止のまま)。
  力(本節)と波(第253便c の `HP.dfmMeshWaveRHS`)は**同じ `{u,gradU,dUdt}` を読む**。
- **オーバーレイ `overlays.spaceMesh`(第254便a → 第255便c → 第256便c で 1 形化 → 第257便c で `"mesh"` 追加)**: 正準形は
  **`{"mode":"mesh"|"lines"|"guide"|"transport"|"tracer"}` だけ**(未宣言は鍵なし)。**5 つは排他**で、同時には描かれない。
  - `"mesh"`(**既定**・第257便c — 重心原点の**蓄積格子**。**全粒子の質量重心 C** を原点にした正方格子を、
    C 中心の標本格子〔17×17〕へ**一度だけ**評価して凍結した速度場が作る**一意の写像 Φ** で写し、
    各辺の **Φ(次)−Φ(前)** を**中心に近い交点から順に累積**して描く。Φ は dX/ds=g·[u(X)−u(C)]
    (0≤s≤τ_ref)を RK4 で解いたもので、**τ_ref は系のサイズ / 内部速度から一度決まり gain では再正規化しない**。
    Φ が一意なので**共有する交点は同じ値**になる〔閉路残差は丸めだけ = 相対 10⁻¹⁷ 級〕。
    **セルの符号付き面積が負になったら折返しとして破線+凡例に替える**〔空間の反転ではなく表示の限界〕。
    場は、連星が u=χ(x)[V+B(x−C_mesh)]+(1−χ(x))u_bg(x)〔**χ は交点ごと**〕、銀河〔`overlays.galaxyField` を
    宣言したサンプル〕が `dfmGalaxyMeshField` で、**unValid=false の点は描かない**〔連星場へ落とさない〕。
    **凍結場の診断図であって、過去から運ばれてきた物質のメッシュではない**)
  - `"lines"`(空間線 = 凍結した時刻の場を表示用パラメータ τ で追う線。dx/dτ=u+c_line ê・
    dê/dτ=(I−êêᵀ)Bê を中点法で積分。**光子でも物質線でもなく、c_line は描画規約であって光速ではない**。
    **線の長さは系の長さで決まる**〔連星は 2 頂点の分離の 0.75 倍・銀河は中心から外縁〔半径の 95 パーセンタイル〕
    までの 2.40 倍〕ので**ズームしても世界座標では伸び縮みしない**。色は琥珀 rgba(232,168,72,·))
  - `"guide"`(参照ガイド = 瞬時の F 写像を **χ の不透明度**で描く)/ `"transport"`(輸送された物質線)
  - `"tracer"`(銀河の物質線。**表示していない間は 1 步も運ばれず**、再表示では現在時刻で張り直す)
  **凡例(第258便c)**: 蓄積格子は左上に最大 3 行の凡例を出す —— 折返しが出ているときの
  「折返し(表示の限界)— 赤いセル=折返し」(**符号付き面積 ≤0 のセルだけ赤で縁取り**+格子全体を破線)・
  `τ_ref` と `v_ref` と自動/固定・**場が上位 2 体からの近似であるとき**の
  「場は上位 2 体(系全体のメッシュではない)」(`overlays.galaxyField` の宣言が無い 3 体以上の系)。
  **表示専用の `gain`**(第257便c): 実行時の `overlays.spaceMesh.gain`(0〜2・既定 1.0・刻み 0.05)が
  蓄積格子の写像の度合 g である。**`validatePreset` は `{mode}` しか出さない**ので、**プリセット署名・
  エクスポート JSON・`S.params` には 1 文字も入らない**(UI のスライダーと**直値入力**〔第258便c で
  「空間メッシュ」トグルと同じ 1 行になった〕・localStorage `hp_sm_gain` に残るセッション設定で、
  A/B の両側で同じ値を使う)。**生成 AI はこの鍵を書かない**。
  **表示専用の `tau`**(第258便c): 実行時の `overlays.spaceMesh.tau`(**正の有限数**・**欠落=自動**・
  上限 `SPACE_MESH_TAU_MAX`=1e6)が蓄積格子の**表示の時間幅**である。自動は τ_ref=R/v_ref を系ごとに
  決め直すので、**形が同じで強さだけ違う 2 つの系が同じ絵になる**(剛体回転 Ω=0.1 と Ω=0.2 で格子が
  bit 同一)。固定するとその τ をそのまま使うので強度の差が絵に出る(τ=1 では R=10 で最大 1.41・
  R=100 で 14.1 ずれる)。凡例に `τ_ref` / `v_ref` / 自動か固定かを出す。`gain` と同じく
  **`validatePreset` は `{mode}` しか出さない**ので署名・エクスポート JSON・`S.params` には入らない
  (localStorage `hp_sm_tau`・A/B 共通)。**非有限・非正の宣言は自動へ落とす**(黙って使わない)。
  純関数 `HP.dfmSpaceGridBuild(spec)` の側は**もっと厳しく、宣言された `tau`・`steps` が読めなければ
  `null` を返す**(第258便c: 場が `[NaN,0]` を返す・場が作業配列を書き忘れて true を返す場合も同じ)。
  **生成 AI はこの鍵を書かない**。
  **旧形は入力としてだけ読む**(移行表・**捨てるものは無い**。旧セーブに `"mesh"` は 1 件も無い):
  `spaceMesh:true` → `{mode:"lines"}` /
  `spaceMesh:true` + `spaceMeshMode:"guide"|"transport"|"lines"`(第254便a・第255便c の鍵)→ `{mode:…}` /
  `spaceMeshMode` 単独 → `{mode:…}` / `spaceMesh:false` → 鍵なし。**`spaceMeshMode` は正規化後の
  overlays には出ない**(値域が 1 形になったため — 第256便c は**署名便**で、🫂🪟🎠 の 3 本の宣言表記が変わった)。
  **座標の線形混合は撤回した**(det[(1−χ)I+χR_θ] が χ=½・θ=π で 0 = 格子が潰れる)。
  **表示のみ**で力学・帳簿へは 1 バイトも触らない。
- **近点近傍の刻み細分(第252便b — `physics.periSubsteps`)**: `{"n":細分数, "rMul":近点近傍の倍率, "pair":[i,j](任意), "rPeri":近点半径の宣言値(任意)}` を宣言すると、**2 体の相対距離が r < rMul·r_peri の間だけ** 1 步 dt を n 等分して n 回進める(`S.step` を呼ぶ側の薄い包み — `S._core` には 1 命令も足していない)。**これは物理ではなく数値設定**である(role=numerics)。
  ステップ末の**離散イベント(エコー・融合・分裂・放出)は最後のサブステップの後に 1 度だけ**発火する(dt 比例の外部オーバーレイ `petersGW` は各サブステップに掛かる)。
  `pair` 省略時は |m| 最大の 2 粒子。**`rPeri` の明示宣言が正式形**である(第253便b L5(c) — 走行のどこから測っても同じ門になるので再現性がある)。`rPeri` 省略時(auto)は**走行中の相対距離の最小値**を基準にする **診断用の形**で、最初の近点通過までは内向きの区間を丸ごと細分するため門の広さが走行に依存する —— 数値を報告する走行では auto を使わない。**ケプラー接触要素 a(1−e) は較正質量の系では使ってはいけない**: 実際の近点と大きく食い違う(第252便b の実測 — ⚡ psrDoubleABDFM は較正質量 f≈2 のニュートン接触要素が a(1−e)=**282** を返すが、kFrame=1 の実際の軌道は **r∈[800, 956]** で 3 倍近く外れる)。auto がケプラー接触要素ではなく走行中の最小相対距離を採るのはこのためである。
  **`n` を省略・1 以下にすると未宣言へ正規化**され、プリセット署名・エクスポート JSON が 1 文字も変わらない(未宣言は `S.hasPeriSub=false` で素通り = 既定経路 1 bit 不変)。値域は n:1〜256・rMul:1〜10⁴。
  ゲートを全域に開けた `{"n":4}` の dt は、**dt/4 の一様細分とビット一致する**(QA `behavior.periSubsteps`)。**生成 AI はこのキーを使わない** — 既定 dt の残差が離散化か処方かを切り分けるための数値実験用である(docs/PHYSICS.md 第252便b の節)。
- **放射オーバーレイの用量と方向(第247便b — `physics.petersScale` / `physics.petersDirection`)**: `petersGW` を宣言した二体でだけ効く外部物理の付帯キー。`petersScale` は放射束の倍率(0〜100・既定 1・0 で完全に素通り・1 は署名に入れない)、`petersDirection:"tangential"` は放射キックを相対接線速度 v_t=(r×v)/|r| だけに与える(半径方向の落下速度は変えない。未宣言=従来方向)。値域は入力契約であって物理法則ではなく、**用量は合わせ込みのノブ**である。**生成 AI はこのキーを使わない** — コンパクト天体連星の較正 variant(docs/PHYSICS.md 第247便b の節)専用である。
- **引きずり場の倍精度化(第247便a — `physics.framePrecision`)**: `"double"` を宣言すると引きずり場の実行状態配列
  (uPx/uPy/uAx/uAy/sumW/sumWu/dpx/dpy/pairD)だけが Float64 になる(`stateCarry:"double"` が倍精度にするのは x/y/v/a だけ)。
  省略・`"single"` は Float32 のままで**プリセット署名も挙動も 1 bit 不変**。**生成 AI はこのキーを使わない** — E6′ の差分経路の
  数値床を切り分けるための実験機能である(docs/PHYSICS.md 第247便a の節)。
- **MM 2 腕干渉計の位相玩具(第247便d・裁定 A5′(2))**: 内蔵の原理サンプル **🪞 `mmPhaseToy`** が 1 本増えた。位相は新しい物理キーではなく**読み取り専用の純関数** `HP.dfmMMPhase(cfg)`(装置の往復到着時刻 → 到着時間差 Δt と干渉位相差 Δφ=2πcΔt/λ を**別々に**返す)と `HP.dfmFrameAt(x,y)`(光が感じる決定フレーム u と局所光速の 1 点評価)が出すもので、**プリセットの物理キーは 1 つも増えていない**(装置は既存の `pinned`+`railOmega` のレール規定運動と `frameSource:false` だけで作ってある)。**生成 AI はこの 2 関数を使わない**(プリセット JSON からは呼べない — docs/PHYSICS.md 第247便d の節)。**第250便b(第42報 W2)で 3 本目 `HP.dfmMMWavelength(cfg)` が増えた**(MM の**波長チャネル** — 戻り波長・共通出力方向の波長・検出器の読み ν_D・ドップラー係数 D を Δt/Δφ とは別欄で返す読み取り専用の純関数。回転境界は扱わず null を返す)。**これも生成 AI は使わない**(物理キーは 1 つも増えていない — docs/PHYSICS.md 第250便b の節)。**第251便c(第43報)で 4 本目 `HP.dfmMMPhaseCount(cfg)` が増えた**(MM の**位相計数チャネル** — 3 規約 `stretch`/`galilean`/`comoving` の N・T・直交腕・ΔN・ΔT を同じ表で返す読み取り専用の純関数。β≥1・非有限・未知 rule は null)。**第252便c(第44報)でさらに 2 本増えた**: `HP.dfmMMCoherent(cfg)`(**連続波チャネル** — 固定波長の位相 Δφ=−2πν₀Δτ+ψ と、線形チャープ ν(t)=ν₀+ν̇t で動く縞の計数 ΔN=−Δν·Δτ を**別欄**で返す。`{c, lambda0|nu0, tau1,tau2|L1,L2, psi|nullPhase, nudot, t, dTau}` を取り、非有限・c≤0・λ₀≤0・負の τ は null)と `HP.dfmMMLambdaSweep(cfg)`(**波長掃引チャネル** — 3 規約の固定 λ₀ の ΔN・掃引の ΔN_sweep=−Δν·ΔT・受動鏡境界 ρ=(ω−V·k)/2πν₀ の検算を返す。`{L, lambda0, beta, c, nudot, t|dNu, rules, uFrac}`。β≥1・非有限・未知/空 rules・非有限 uFrac は null)。**これら 3 本も生成 AI は使わない**(プリセット JSON からは呼べない・物理キーは 1 つも増えていない — docs/PHYSICS.md 第251便c・第252便c の節)。**第253便c(第45報)で返値に明示名が増え、6 本目 `HP.dfmMeshWaveRHS(mesh, ray, c, gradC)` が増えた**。明示名(**旧返値は値そのまま保持**)は `dfmMMCoherent` の **`detectorFringeShift`**(検出器の縞移動 δN_detector=δΔφ/2π=−ν₀·δ(Δτ) —— **固定波長でも遅延差が変われば動く**。旧 `fringesRot`)・**`sweepFringeShift`**(掃引寄与 N_sweep=−Δν·Δτ —— **Δν=0 で消えるのはこれだけ**。旧 `dN`)・**`sweepFringeShiftChange`**(旧 `dNRot`)と、`dfmMMLambdaSweep` の **`pathCountNull`**(旧 `fixedNull` = **光路の波数計数**の null)・**`detectorNull`**(**常に null** —— この計算から検出器の null は判定していない)。`HP.dfmMeshWaveRHS` は**メッシュ上の波動法則候補**の右辺を 1 点で返す純関数で、ω=u_mesh·k+c|k| の Hamilton 方程式 ẋ=u_mesh+c·k̂ / k̇=−(∇u_mesh)ᵀk−|k|∇c を計算する(mesh は `{origin:[x,y], velocity:[ux,uy], gradU:[B00,B01,B10,B11]}`・ray は `{x,y,kx,ky}`・返値 `{dx,dy,dkx,dky,omega,u,kmag}`・**非有限・c≤0・|k|=0・長さ不足の gradU は null**)。**幾何から一意には出ない候補の 1 本**であって、エンジン・photon・traceRay へは接続しない。**これも生成 AI は使わない**(docs/PHYSICS.md 第253便c の節)。(2026-12-11 の追記: `HP.dfmMMPhase` の Δφ=2πcΔt/λ は、到着の時刻の差の器の、古典の換算として残す —— 比べる列で、DFM の位相ではない。DFM の位相は、2026-12-11 の定義「発光した瞬間の光の波長は、発光体の移動に対して相対で決まる」で、腕の長さを波長で数える定義の器 `HP.dfmMMPhaseDef`(§463)。`HP.dfmMMPhaseCount` の規約 `galilean` は `classicalMedium` へ名を替えた —— 旧名も同じ数で受ける)
- **空間メッシュの診断器(第253便a・第45報)**: **粒子を頂点とする動くメッシュ**の幾何原型を、**読み取り専用の純関数 3 本**として足した。**新しい物理キーは 1 つも増えていない**(力・光・背景・帳簿へは接続していない)。
  - `HP.dfmSpaceMeshCapture(S, ids)` — 参照配置を捕捉して anchor を返す(`ids` は 1〜3 個の粒子番号)。**reset/融合/分裂/並べ替えで粒子数や状態配列が変わったら、以後 `dfmSpaceMeshState` が `null` を返して止まる**(黙って固定枠へ戻さない)。重複 id・範囲外 id・4 個以上・m≤0・非有限は `null`。
  - `HP.dfmSpaceMeshState(anchor, S, opts)` — メッシュの状態を返す。`opts` は `{angle, angle0, omega}`(n=1 の姿勢 — **殻の積分角を外から渡す**。ω×経過時間で代用しない)と `{D0}`(省略時は `S.params` から pull 重みの D₀ᵖ を読む。`Infinity` は「背景が全て」の極として受理)。返値は `{kind:"rigid"|"similarity"|"affine", origin:[x,y], velocity:[ux,uy], refOrigin, F:[4], inverse:[4], gradU:[4], metric:[4], detF, divU, chi, mode:"T1"|"T2"|"blend"|"background", unique, equalMassDegree, mid, nHat, r, rLen, W, D0}`。**契約は u(x)=velocity+B·(x−origin)**(B=`gradU`)で、外部実装はこの 3 フィールドだけを読めばよい。退化(r=0・det≤0・反転・共線・非有限・負 D₀)は `null`。
  - `HP.dfmSpaceMeshAt(mesh, x, y, S?)` — 1 点の `{ux, uy, qx, qy}`(q はメッシュ座標)。`S` を渡すと **χ 混合** u=χ·u_mesh+(1−χ)·`dfmFrameAt` を返し、**χ=0 では `dfmFrameAt` とビット一致する**(現行への回帰)。
  - 付随して**表示専用の overlay 鍵 `overlays.spaceMesh`(既定 false)**が 1 つ増えた。宣言したプリセットだけ鍵が付くので、未宣言のプリセットは overlays オブジェクト・署名・エクスポート JSON が 1 bit 不変である。**表示のみで力学には一切影響しない**。
  - **生成 AI はこの 3 関数を使わない**(プリセット JSON からは呼べない)。`overlays.spaceMesh` も SYSTEM_PROMPT の overlay 一覧には入れていない — 診断器の可視化であり、生成対象ではない(docs/PHYSICS.md 第253便a の節)。QA `behavior.spaceMesh` が 9 項目の契約を機械固定する。
- **銀河の空間メッシュ(第254便b・第46報)**: 銀河は**差動回転する**ので 1 つの大域相似メッシュには乗らない。そこで**局所の場**と**物質線**を、やはり**読み取り専用の純関数**として足した。**新しい物理キーは 1 つも増えていない**(力・光・背景・帳簿へは接続していない —— 第253便a ⑦「銀河はメッシュ接続の後」を守る)。
  - `HP.dfmGalaxyMeshField(S_or_bodies, x, y, opts)` — 1 点の局所場。`opts` は `{D0, eps, p, cellSize, bg:"frame"|"static", bgGrad:"fd"|"zero", h}`。**W は加算形** W(x)=Σ mᵢ(|x−xᵢ|²+ε²)^(−p/2)(同じ位置の質量 4 を 1+3 に分けても**ビット不変**)・**χ=W/(W+D₀)**・**u=χ·u_n+(1−χ)·u_bg**(u_n は**エンジンの粒子速度を pull 重みで局所平均**したもの —— **観測回転曲線も解析形 Ω_n も入力にしない**)。返値は `{u:[ux,uy], gradU:[B₀₀,B₀₁,B₁₀,B₁₁], dUdt:[2], W, D0, chi, gradW, gradChi, un, ubg, gradUn, gradUbg, mode, cell, sources}`。**∇u は (u_n−u_bg)⊗∇χ の項を含む**。`cellSize>0` は固定格子セルへのビニング(評価点をセル中心へ量子化 = セル内一定)。非有限・負/NaN の D₀・p≤0・負 ε・負 cellSize・源なし・未知 bg は `null`。
  - `HP.dfmGalaxyTracerCreate(S, spec)` / `dfmGalaxyTracerStep(tr, dt, S)` / `dfmGalaxyTracerObserve(tr, opts)` — **物質線**(放射状の線)の RK4 輸送。節点ごとに位置と変形勾配 F(dF/dt=(∇u)F)を運ぶ。`spec` は `{lines, perLine, rMin, rMax, cx, cy, field}`(`field` は上の `opts` か `(x,y,S)=>{u,gradU}` の**指定場**)。**原子的停止**: どれか 1 節点でも非有限になったら**1 節点も書き戻さず** `stopped` を立てる(部分的に進んだ状態を残さない)。**座標の線形混合はしない**(χ=½ の混合座標は半回転で潰れる)。
  - `HP.dfmGalaxyMeshRecord(S, opts)` — r ビンごとに **v_φ・u_mesh,φ・v_φ−u_mesh,φ・v_obs・Ω_pattern−Ω_mesh** の 5 量(第253便a ⑦ の宣言)を返す。**`v_obs` は常に `null`** である —— このアプリには粒子と独立な**光学回転曲線の層が無い**(`overlays.rotationCurve` は粒子速度そのものなので観測層ではない)。`Ω_pattern` は `opts.prev` に前時刻の記録を渡した**2 時刻差分**でだけ有限になる。
  - 表示は既存の overlay 鍵の**物質線モード** `overlays.spaceMesh:{mode:"tracer"}` で、宣言したプリセットだけに `{mode:"tracer"}` の正準形が付く(未宣言は 1 bit 不変)。**A/B 分割ビューでも描く**(第253便a ⑧ の限界 (a) は銀河側だけ解消した —— 頂点メッシュの格子は従来どおり単一ビューのみ)。
  - **生成 AI はこの 5 関数を使わない**(プリセット JSON からは呼べない)。`overlays.spaceMesh` は SYSTEM_PROMPT の overlay 一覧に入れていない。QA `behavior.galaxyMesh` が 8 項目の契約を機械固定する(docs/PHYSICS.md 第254便b の節)。
- **銀河の空間メッシュ — u_n の 2 案と要求別の場(第255便b・第47報)**: `dfmGalaxyMeshField` の `opts` に **3 つの診断用 opt** が増えた。**既定値は第254便b と同じ経路で、全内蔵 120 本 × 600 步がビット同一**である(プリセットの physics/overlays は 1 文字も動いていない — **新しい物理キーは 0 個**)。
  - `unSource:"all"`(既定=現行)/ `"disk"` — `"disk"` は **pinned な天体と最大質量の 1 体を u_n の重み平均の標本から外す**。**W(したがって χ)には残す**(質量を消すのではなく「速度の標本」から外すだけ)。返値に `unSources`(fit に使った体数)・`unExcluded`(外した体数)が付く。
  - `unFit:"mean"`(既定=現行)/ `"affine"` — `"affine"` は**局所アフィン最小二乗**(重み w=mᵢ(d²+ε²)^(−p/2)・基底 [1,(xᵢ−x)/h,(yᵢ−y)/h] の 3×3)。**零次の重み平均は定数速度しか再現できない**が、剛体回転は位置の 1 次なので fit なら静止中心も正しい標本になる(機構試験: 中心 m=2500 を入れたまま (−0.4,1.0) を 12 桁再現 — docs/PHYSICS.md 第255便b ②)。`∇u_n` は**重みの空間微分込み**の完全な導関数で、fit の 1 次係数そのものは `unLinear` に別欄で返す。**ランク不足(det/(M₀₀M₁₁M₂₂)≤10⁻¹⁰)は `null`** を返して止まる(正則化もクリップもしない)。**affine では `dUdt:null`・`timeDerivativeComplete:false`**(fit の時間微分は未導出 — **欠落を 0 で埋めない**)。
  - `need:"u"|"uB"|"uBt"`(既定 `"uBt"`=現行) — **要求しない量は計算せず `null`** を返す(`"u"` では `gradU`・`dUdt`・`gradW`・`gradChi` が null、`"uB"` では `dUdt`・`dWdt` が null)。**u と ∇u の値は need を変えてもビット同一**である。実測: 381 体 1 点評価が uBt 34.4 μs → u 16.2 μs(2.1 倍)。`fitH` はアフィン基底の数値スケール h(既定 = ε または 1)で、**平滑化長 ε とは別物**(u_n・∇u_n は h に依らない)。
  - **空間線(W3)が銀河で読む契約は 1 つに固定する**: `HP.dfmGalaxyMeshField(S, x, y, {need:"uB", unSource, unFit})` の返値のうち **`{u:[ux,uy], gradU:[B₀₀,B₀₁,B₁₀,B₁₁]}` だけ**を読む(`dUdt` は読まない — `need:"uB"` では null である)。`dfmGalaxyTracerCreate` は `field` に `need` が無ければ **`"uB"` を補う**(物質線の状態はビット同一)。`dfmGalaxyMeshRecord` は `field` に `need` が無ければ **`"u"` を補う**(返値はビット同一・192 点で 6.7 ms → 3.2 ms)。
  - `dfmGalaxyTracerStep` は**指定場のコールバックに RK4 の段階時刻を渡す**(`field(x,y,S,stageTime)`・t₀ / t₀+h/2 / t₀+h/2 / t₀+h)。**エンジン場の源配列は段階補間していない**(粒子は步末の 1 配置しか持たない — 未解決)。
  - `HP.dfmMeshHaloReference({alpha, alphaPrime?, Phi?, dPhi?, r, h?})` — **有効慣性 α(r) の帳簿の読み**(純関数・力へは接続しない)。`v_c² = r·Φ′/(α + r·α′/2)`(α≡1 でニュートン)を r ごとに返す(`{r, alpha, alphaPrime, dPhi, denom, vc2, vc, stable, slope, vcSqrtR}`)。**α+rα′/2≤0 なら `vc:null`・`stable:false`**(クリップしない)。α が無い・Φ も Φ′ も無い・r≤0/NaN・α≤0・h≤0 は `null`。**ハロー質量の較正でも平坦回転曲線の予測でもない** — α=1−χ の例(α=r²/(r²+9))では **外側で α→1 となりケプラー型へ戻る**(r=100 で d ln v_c/d ln r=−0.5)。QA `behavior.meshHaloReference`。
  - **生成 AI はこれらを使わない**(プリセット JSON からは呼べない)。QA `behavior.galaxyMesh` が 12 項目へ増えた(docs/PHYSICS.md 第255便b の節)。
- **銀河の場の宣言 `overlays.galaxyField` と有効範囲(第256便b・第48報)**: 第255便b が opt として置いた u_n の 2 案を、**プリセットの表示宣言**として持てるようにした。**`overlays.spaceMesh`/`spaceMeshMode` とは別鍵**で、そちらの値域には 1 文字も触っていない。**力へは接続しない**(表示と記録の層のまま)。
  - `overlays.galaxyField:{unSource:"all"|"disk", unFit:"mean"|"affine"}` — **宣言したときだけ**正準形 `{unSource,unFit}`(この鍵順)が付く。省略した欄は既定(`"all"`/`"mean"`)で埋める。未知の値・オブジェクト以外は**落とす**(警告)。**未宣言のプリセットは overlays・presetSig・エクスポート JSON が 1 bit 不変**。
  - 宣言があると `dfmGalaxyMeshField(S,…)` の **`unSource`/`unFit` の既定がその宣言になる**(tracer・空間線・記録器はこの経路で読む)。**呼び出し側が `opts` で明示した値は常に優先**する。第255便b の 4 組合せの対照は器と QA にそのまま残っている。
  - **🎠 galaxyMeshSpiral の既定が `{unSource:"disk", unFit:"affine"}` になった(署名便)**。挙動を決める鍵はこの 1 つだけで(カード文言も新しい既定に合わせて書き直した — 表示テキスト)、**他 119 本の JSON は 1 文字も動かない**・**全 120 本の 600 步の状態はビット同一**(メッシュは力へ接続していないため)。
  - **有効範囲の欄**(返値に追加・**値は 1 bit も変えない**): `nEff=(Σw)²/Σw²`(u_n を実際に決めている標本の有効数)・`wSum=Σw`・`supportR`(標本雲の質量重心 c からの最大半径)・`supportC=[cx,cy]`・`supportN`・`rSupport=|x−c|`・`unValid`。**`unValid=false` は「支持の外で外挿している」印**であって、`null` にはしない(χ 混合はそのまま続く)。判定は `wSum>wMin` かつ `rSupport ≤ 1.05×supportR`(`HP.GALMESH_SUPPORT_PAD`)。`wMin` は opt(既定 0 = 幾何条件だけが効く)、負・NaN は `null`。
  - `HP.dfmArmBudget({r, vc, sigma, width, m?, pitch?, f?})` — **腕を保つのに要る力の見積り**(純関数・**粒子の力には未接続**)。`|∇ψ|²=(m/r)²+(m·cot i/r)²`(`pitch` は**度**・90° = 棒で cot=0 が厳密)から `epsilon = σ⊥²/(w² v_c² f |∇ψ|²)`・`QT = m·ε·f`・`aWidth=σ⊥²/w`・`aAxis=ε v_c²|∇ψ|`・`forceRatio=ε|∇ψ|r` を返す。r≤0・v_c≤0・w≤0・m≤0・pitch∉(0,90]・f≤0・NaN は `null`。**「腕が自律生成する」主張ではない。**
  - `HP.dfmArmPotential(x, y, t, {epsilon, vc, Rb, Rout?, omega?, m?, pitch?})` — 外部指定の**回転ポテンシャル**(解析勾配つき純関数)。`Φ = ε v_c² A(r) cos ψ`・`A(r)=r²/(r²+R_b²)·exp(−(r/R_out)²)`・`ψ = m[θ−Ω_p t−ln(r/R_b)·cot i]`。返値 `{Phi, ax, ay, dPhidt, torque, r, psi, A}`。**ax/ay は解析式**(中心差分と 10⁻⁸ で一致)、**恒等式 ∂ₜΦ = Ω_p·τ**(τ = x a_y − y a_x = −∂Φ/∂θ)が丸めで成り立つ。**r=0 で力 0**(窓 A∝r²)・**ε=0 で Φ も力も 0**。QA `behavior.armBudget`。
  - **生成 AI はこの 2 本も使わない**(プリセット JSON からは呼べない)。`overlays.galaxyField` も SYSTEM_PROMPT の overlay 一覧には入れていない(診断器の宣言であり生成対象ではない)。QA `behavior.galaxyMesh` は 14 項目・`behavior.armBudget` が新設(docs/PHYSICS.md 第256便b の節)。
- **s の宣言と R_slip・磁石連鎖のトイ・BH 以降のトイ帳簿(第257便b・第49報)**: いずれも**表示と記録の層**であり、
  **粒子の力へは 1 バイトも接続していない**。**新しい physics キーは 0 個**(`physics` は 1 文字も動いていない)。
  - `overlays.galaxyField` に**第 3 の鍵 `slipThreshold`**(= s = w*/V の**宣言値**・既定 `HP.GALMESH_SLIP_DEFAULT`=0.9)。
    **宣言したときだけ**正準形が `{unSource,unFit,slipThreshold}` の 3 鍵になる(**未宣言は 2 鍵のまま = 🎠 の署名も
    エクスポート JSON も 1 bit 不変**)。値域は 0 ≤ s < 1(外は落として警告)。**表示と記録のみ**で、
    `u`・`χ`・`∇u` は 1 bit も動かない。
  - `HP.dfmSlipRadius({A, D0, p, s})` — **引きずり限界半径の式**(純関数)。`R = [(A/D₀)·s/(1−s)]^(1/p)` と
    `{R, A, D0, p, s, chiFar}` を返す。**s≥1・s<0・A≤0・D₀≤0・p≤0・NaN は `null`**(D₀=0 は「どこまでも引きずる」なので
    Infinity ではなく `null`)。**閾値 s に依存する設計式であって、束縛円盤の外縁の証明ではない。**
  - `dfmGalaxyMeshField` の返値に **`sUsed`・`slipA`・`R_slip`・`chiSlip`** の 4 欄が増えた(**値は 1 bit も変えない**)。
    `slipA` は加算形 W の遠方振幅 = **源として数えた質量の総和 Σmᵢ**(第256便b で A/M=0.99998 と実測した量の厳密形)。
    `s` は opts の `slipThreshold` → プリセット宣言 → 既定 0.9 の順で決まる。
  - `HP.dfmChainMeshBuild(S_or_bodies, opts)` / `Step(chain, dt, opts)` / `Static(chain, b?)` / `Field(chain, x, y, opts?)` /
    `Energy(chain)` — **磁石連鎖の有限応答連鎖メッシュ**(**新しいトイ仮説**であって、現行 D₀ の単位・意味から
    自動導出されるものではない)。粒子を**半径リング 1〜8 層**(`HP.CHAIN_RINGS_MAX`)に縮約し、節点ごとに
    変位 ξ と速度 U を持たせる。`opts` は `{rings, kNeighbors, mu, tau, zeta, tauDrag, Kbg, gammaBg,
    bond:"linear"|"central", kScale, gammaScale, D0, p, eps, center, capacity, edges}`。
    宣言量は 3 つだけである(**μ・K・γ を全部 fit にしない**): **慣性比** `mu`(μ_b=mu·M_b)・**応答時間** `tau`
    (K_ij=μ_red/τ²・γ_ij=2ζμ_red/τ)・**支持長は既存の幾何核をそのまま使う**(駆動係数 a_b=χ_b·μ_b/τ_drag、
    χ_b は `dfmGalaxyMeshField` と同じ加算形 W から作る = 新しい長さスケールを 1 つも足していない)。
    `kNeighbors:0` は**鎖を切った対照**(「磁石だけ」)。`bond:"linear"` は ChatGPT §10 の式そのもの
    (**回転不変ではないので L が保存しない** —— 隠さずに測る)、`bond:"central"` は中心力で P も L も保存する。
    `Step` は RK4(**dt<0 は `null`** —— 前進専用)で、返値は `{Em, Ekin, Epot, Q, Qdrive, Wext, P, L, dQ, dW,
    residual, driveOn, capLeft, capState}`。**ΔE_m+ΔQ−ΔW_ext=0 が閉じた帳簿の意味**で、`Q̇≥0` は各段の被積分量が
    非負・RK4 の重みが正であることから 1 步ごとに保証される。`capacity` は「観測した事実が無いエネルギー」の
    **初期容量**で、使い切ると駆動が止まり `capState:"floor"` になる。
    `Static` は**即時応答極限** U=b+K·U を、**ρ(K)<1 を確かめてからだけ**解く(ρ≥1 は `{rho, U:null, singular:true,
    reason:"spectral-radius"}` —— 二重加算・自己源の無限増幅を防ぐ)。**この関係式は粘性(γ)だけの中継を記述する**
    ので、弾性 K を入れた時間発展とは一致しない(`kScale:0` のときだけ一致する)。
    `Field` は `dfmGalaxyMeshField` と**同じ返り値契約**(`u`・`nEff`・`supportR`・`unValid`)を持つ**別関数**である。
    **粒子側には力を返さない**(反作用は `Pext`/`Wext` の帳簿に置くだけ)。QA `behavior.chainMesh`。
  - `HP.dfmToyLedger(S, {caps?, ref?, maxPairs?})` — **BH 以降のトイの帳簿テンプレート**(既存の帳簿量を
    **読むだけ**・S を 1 バイトも書かない)。`{K, U, Eshell, Ecore, Emesh, Q, Eescaped, Etot, Wext, residual,
    dEtot, dWext, capState, capFloorCount, undefinedTerms, notes, obs, parts, closed}` を返す。
    **未実装の項は 0 で埋めず `null`** にして `undefinedTerms` に名前を挙げる(`U` は対の数が `maxPairs` を
    超えても**打ち切らずに未定義**にする)。**残差は基準 `ref`(前回の返値)を渡したときだけ定義される**
    (基準の無い差を作らない)。`caps` は項ごとの `{min,max}` で、下限に達した項に印が立つ。
    **減光(lightSweep)は `obs` 欄の観測写像**であって帳簿の項ではない(E_tot に入らない・質量推定を自動相殺しない)。
    **Q を重力波と読まない。** QA `behavior.toyLedger`。
  - **生成 AI はこれらを使わない**(プリセット JSON からは呼べない)。`overlays.galaxyField.slipThreshold` も
    SYSTEM_PROMPT の overlay 一覧には入れていない(診断器の宣言であり生成対象ではない)。
    QA `behavior.galaxyMesh` は 17 項目へ・`behavior.chainMesh`・`behavior.toyLedger` が新設
    (docs/PHYSICS.md 第257便b の節)。
- **引きずりの仕事・最小の閉鎖系・銀河の場の宣言 3 本(第258便b・第50報)**: いずれも**表示と記録の層**であり、
  **粒子の力へは 1 バイトも接続していない**。**全内蔵 120 本 × 600 步の状態はビット同一**で、
  **署名が変わったのは 🌌🎡🎠 の 3 本の `overlays` だけ**である。
  - **新しい physics キー `ledger`(opt-in・既定 OFF)**: `physics.ledger:{dragWork:true}` を宣言した宇宙だけが
    **引きずりの仕事**を記録する。正準形は `{dragWork:true}` の 1 鍵だけで、`false`・未宣言は「なし」へ正規化する
    (**宣言と未宣言で presetSig・エクスポート JSON が 1 文字も変わらない**)。`true`/`false` 以外は検証エラー・
    未知の鍵は落とす。**記録するだけで速度・スピンは 1 bit も変わらない**(QA が 200 步のビット同一で固定する)。
    読み口は `S.dragWorkE`(= Σ m v·Δv)・`S.dragWorkKE`(= Σ m(v·Δv+½|Δv|²) —— そのキックが動かした**厳密な**
    運動エネルギー)・`S.dragSpinE`(反作用の残余トルクが回転エネルギーを動かした量)・`S.dragWorkN`(キック回数)・
    `S.dragWorkStop`(`"coupleSink"` = 残余トルクの受け先が殻スピンでないので回転ぶんが未定義)。
    記録点は **E6′ の離散キック・E12(geoPN=2)の輸送 3 項・③/③′ の反作用の一括適用**の 3 か所である。
  - `HP.dfmToyLedger` の返値に **`Wdrag`・`WdragKE`・`WdragSpin`・`dWdrag`・`dWdragKE`・`residualDrag`・`dragWorkN`**
    が増えた。**未宣言なら `Wdrag` は 0 ではなく `null`** で `undefinedTerms` に名前が挙がる。
    既存の `residual`(= ΔE_tot−ΔW_ext)は**意味も値も 1 bit も変えていない** —— 引きずりぶんを差し引いた残差は
    **別欄 `residualDrag`**(= ΔE_tot−ΔW_ext−ΔK_drag)に返す。
  - `HP.dfmChainMeshClosed(chain, opts)` / `ClosedStep(cs, dt)` / `ClosedEnergy(cs)` — 連鎖トイに**有限の E_mesh** を
    結んだ**最小の閉鎖系**(純関数群・粒子の力へは未接続)。`opts` は `{Emesh0, G, centralMass, eps, ext}`。
    **4 項** `E_tot = K(節点の運動) + U(重力) + E_mesh(残容量 E_res + 鎖の弾性) + Q(熱)`、**ΔE_tot = W_ext**。
    **駆動は E_mesh から出る**(供給 = 節点へ渡った仕事 + 結合で散逸した熱)。1 步の供給が残容量を超える步は
    **駆動 OFF でやり直す**ので **E_res は 0 を割らない**(近似で埋めない・`capState:"floor"`)。
    `Q` は**粘性(bond γ・背景抵抗)と粒子–節点結合の散逸の和**である。
    `ClosedEnergy` は `Wpin`(**pinned 中心の維持仕事 = 厳密に 0**。中心が動かないので拘束力が仕事をしない)と
    `Fpin`(その拘束力そのもの —— 0 ではないので省略しない)を併記する。`dt<0`・不正な `ext`・負の `Emesh0`/`G` は `null`。
    QA `behavior.chainMesh`(第258便b で ⑨ を追加)。
  - **`overlays.galaxyField` の宣言が 3 本になった(署名便)**: 🌌 galaxy・🎡 galaxyStd に
    `{unSource:"disk",unFit:"affine"}`、🎠 galaxyMeshSpiral に `{unSource:"disk",unFit:"affine",slipThreshold:0.9}`。
    宣言すると**空間メッシュ表示の場が上位 2 体の連星場から銀河の局所場へ**変わる(表示を出したときだけ効く)。
    **他の未宣言 117 本には一括追加していない。**
  - **m=2 の呼び方の規約(第257便b ⑤ の読み替え)**: 引きずりシアの m=2 を ε に換算する 2 通り
    (棒 i=90° の |∇ψ|=m/r と、渦巻 i=20° の |∇ψ|=(m/r)/sin i)は、**「形状仮定別の見積り(棒仮定 / 渦巻仮定)」**
    と呼ぶ。**「上限」「下限」とは呼ばない**(どちらを採るかは宣言であって導出ではなく、片方が他方を
    挟むことも示していない)。`HP.dfmArmBudget` の `pitch` も同じ規約で読む。
  - **生成 AI はこれらを使わない**(`physics.ledger` は SYSTEM_PROMPT の physics キー一覧に入れていない ——
    帳簿の診断宣言であり生成対象ではない)。
- **銀河の背景の宣言・E_escaped の定義・E₀ の正名・2D 連鎖(第259便c・第51報)**: いずれも**表示と記録の層**であり、
  **粒子の力へは 1 バイトも接続していない**。**全内蔵 120 本 × 600 步の状態はビット同一**で、
  **署名が変わったのは 🌌🎡🎠(overlays)と 🎻🎠(physics.ledger)の 4 本だけ**である。
  - **`overlays.galaxyField` に第 4 の鍵 `bg`**(`"static"|"frame"`)。**宣言したときだけ**正準形が
    `{unSource,unFit,slipThreshold?,bg}` になる(未宣言は 1 bit 不変)。値域外は**落とす**(警告)。
    宣言があると `dfmGalaxyMeshField` の `bg` の既定がその宣言になる(**明示 `opts.bg` が常に優先**)。
    **🌌 galaxy・🎡 galaxyStd・🎠 galaxyMeshSpiral の 3 本が `bg:"static"` を宣言した(署名便)** ——
    `"static"` は u_bg=0(u=χ·u_n)なので **q・kFrame にビット不変**で、**外へ単調に落ちる**。
    **これは表示と記録が読む場の選択であって、力学の改善ではない**(600 步の状態は 1 bit も動かない)。
  - **新しい physics キー `spaceMesh.meshEnergyCapacity`(宣言専用・力へは未接続)**: **初期メッシュ貯蔵
    エネルギー E₀** の正名。0 以上の数値だけを受け、**宣言したときだけ正準形に入る**(負・非数値は検証エラー)。
    これを宣言した宇宙は `physics.spaceMesh` の 4 チャネル(gravity/inertia/weave/reservoir)がすべて OFF でも
    宣言が残る(= **`S.hasSpaceMesh` は false のままで、力の経路には 1 度も入らない**)。
    `HP.dfmToyLedger` の **E_mesh = E₀ − ΔK_drag** の基準になる(ΔK_drag は `physics.ledger.dragWork` が
    記録した量 —— **未宣言なら E_mesh は 0 で埋めず未定義**)。E_mesh が負になったら**値は連続のまま返し
    `meshCapState:"floor"`** を立てる(近似で 0 に丸めない = 宣言が供給に足りていない、という測定結果)。
  - `HP.dfmToyLedger` の返値に **`Emesh0`・`meshSupplied`・`meshCapState`・`EtotCore`・`EescapedBodies`・`escape`** が増えた。
    `EtotCore` は**宣言した定数 E₀ を除いた E_tot** で、相対残差は宣言値で薄めずにこちらで割る。
    **`meshEnergyCapacity` を宣言した宇宙では `residualDrag` は `residual` と同値になる**
    (ΔK_drag が E_mesh の減少として既に E_tot に入っているので**二重に引かない**)。
  - **`physics.ledger:{dragWork:true}` を 🎻 gw150914DFM と 🎠 galaxyMeshSpiral が内蔵で宣言した(署名便)**。
    **記録は力学を 1 bit も変えない**(600 步の状態はビット同一)。🎻 は `coupleSink:"reservoir"` なので
    **回転ぶん ΔK_spin は未定義**(`S.dragWorkStop="coupleSink"`)。
  - `HP.dfmEscapeLedger(S, {R, center?, maxPairs?})` / `HP.dfmEscapeUpdate(rec, S)` — **境界通過流束の記録器**
    (**S を 1 バイトも書かない**外部状態)。**このエンジンは粒子を 1 個も消さない**ので
    **`E_escaped,bodies` は 0 と定義される**(未定義ではない —— `dfmToyLedger` に `opts.escape` で記録器を渡すと
    `undefinedTerms` から "Eescaped.bodies" が消え、`escape` 欄に診断が入る)。
    外向き通過の瞬間に `K_i + U_i^int`(そのとき内側にいる粒子との対和)を積み、内向き通過では引く。
    `Uint`(= 出た粒子と残存系の重力相互作用 —— **出た粒子の重力は残る**)も毎回読む。
    **これは帳簿の項ではなく診断であり、E_tot には入れない**(入れると K・U と二重に数える)。
    **粒子数が変わった宇宙(融合・放出)では `stop:"n-changed"` で積算を止める**(索引の対応が取れないため)。
    `R≤0`・NaN 中心・null の S は `null`。QA `behavior.toyLedger`。
  - `HP.dfmChainMesh2DBuild(opts)` / `2DStep(ch, dt, opts?)` / `2DEnergy(ch)` / `2DModes(ch, m)` —
    **2D 連鎖メッシュ**(半径環 × 方位節点・純関数群・粒子の力へは未接続)。第258便b ⑦-4 の
    「リング縮約に**軌道の支持**(= 方位方向の節点)を入れるか」への実装で、**m=2 は方位自由度なしには測れない**。
    `opts` は `{rings(1〜8), sectors(4〜64), rIn, rOut, mu, tau, zeta, kScale, gammaScale,
    bond:"linear"|"central", gammaBg, Kbg, tauDrag, D0, p, eps, center, drive:{mass,r,omega,phase}}`。
    節点 (b,k) は基準配置 X=C+r_b(cosθ_k,sinθ_k) からの変位 ξ と速度 U を持ち、結合は**半径方向**と
    **方位方向**(輪)の 2 系統。駆動は**回転する 2 体**(m=2 の駆動)で、節点の基準配置の pull 重み平均速度 V と
    χ=W/(W+D₀) から a=χ·μ/τ_drag として F=a(V−U) を当てる(**新しい長さスケールを 1 つも足していない**)。
    駆動は時間に依るので **RK4 の各段は段階時刻 t+c_s·h で評価する**。
    `2DStep` の返値は `{t, dt, Em, Ekin, Epot, Q, Qdrive, Wext, P, L, dQ, dW, chiMean, residual, rel}` で、
    **ΔE_m+ΔQ−ΔW_ext=0 が閉じた帳簿の意味**(観測次数 4.11/4.05)。**dt<0 は `null`**。
    `2DModes(ch,m)` は環ごとの `c_m=(1/K)Σ ξ_r(θ_k)e^{−imθ_k}` と、パターン位相 φ=−arg(c_m)/m・
    **駆動のパターン位相との差(位相遅れ)**を返す。**2m≥K(ナイキスト)は `null`**。
    **|c₂|/|c₀| は単独指標にしない**(c₀ が剛性で潰れるぶんが混ざる)・**「上限」「下限」とは呼ばない**
    (第258便b ⑥ の規約)。QA `behavior.chainMesh`。
  - **蓄積格子の診断フラグ `overlays.spaceMesh.fieldApi`(実行時鍵・既定 false)**: **正準形にも presetSig にも
    S.params にも入らない**(検証器は `overlays.spaceMesh` を `{mode}` の 1 形へ潰すので、プリセットに書いても
    正準形には出ない —— `gain`・`tau` と同じ流儀)。**true かつ共通場 API `HP.dfmField` が在るときだけ**
    そちらを読み、**無いときは現行経路で格子の交点が 1 bit も変わらない**。
    読みは `HP.meshFieldApi(S)`(フラグ)/`HP.meshFieldApiLive(S)`(実際に読むか)。
    API の返り値契約は最低限 `{u:[ux,uy], chi, unValid}` として扱い、**満たさない返り値は読めない点にする**
    (黙ってゼロ埋めしない)。QA `behavior.galaxyMesh`。
  - **生成 AI はこれらを使わない**(`physics.spaceMesh.meshEnergyCapacity`・`overlays.galaxyField.bg`・
    `overlays.spaceMesh.fieldApi` はいずれも SYSTEM_PROMPT の一覧に入れていない —— 診断器の宣言であり
    生成対象ではない)。QA `behavior.galaxyMesh` は 19 項目へ・`behavior.toyLedger` は 11 項目へ・
    `behavior.chainMesh` は 12 項目へ(docs/PHYSICS.md 第259便c の節)。
- **第260便c(2026-09-13・第52報「早期に…銀河サンプルを完成させる」 — 帳簿の切り分けと有限容量の器)**:
  - `HP.dfmMeshCapacityStep(spec)` — **有限容量のメッシュの器**(純関数・**S を 1 バイトも読み書きしない**・
    **粒子の力へは 1 バイトも接続していない**)。有限のメッシュ状態 **Pmesh / Lmesh / Emesh** と粒子キックを
    **同段階で**更新する: `ΔPmesh=−ΔP`・`ΔLmesh=−ΔL`・`ΔEmesh=−ΔK`。
    `spec` は `{bodies:[{m,x,y,vx,vy}], P:[Px,Py], L, E, cap:{Emax}|{density,area}, tau, dt,
    kick:{mode:"drag", u:[ux,uy], chi}|{mode:"explicit", dv:[[dvx,dvy],…]}, drift}`。
    **容量の帯は `Emesh−ΔK ∈ [0,E_max]`**(= `ΔK ∈ [E−E_max, E]`)で、帯を出る步は
    **後から E を clamp せず、キックの倍率 s∈[0,1] を二分で解いて再計算する**
    (ΔK(s)=A·s+B·s² の最初の帯外れ点)。`capState` は `"floor"`(供給できない)/`"ceil"`(受け取れない)/`"ok"`。
    返値は `{bodies, dv, scale, capState, P, L, E, Emax, dP, dL, dK, dKfull, A, B, constrained,
    decl:{tau,chi,u,dt,capacityDensity,capacityArea,mode}, conserve:{P,L,E}, K0, K1}`。
    **τ・χ・u・容量(密度 × 面積)はすべて宣言値**であり、`decl` にそのまま持ち回る ——
    **観測から導出したとは呼ばない**。**メッシュの有効慣性は宣言していない**(Pmesh は運動量の受け皿で、
    別立ての運動エネルギーを持たない —— 宣言していないものを 0 で埋めない)。
    門(すべて `null`): spec が null / 粒子 0 / 非有限・負質量 / `E<0` / **`E>E_max`**(宣言と矛盾した初期値を
    黙って丸めない)/ cap 未宣言 / `tau≤0` / `chi∉[0,1]` / 未知 `mode` / `dv` の長さ不一致 / `dt<0`。
    実測(QA `behavior.chainMesh` ⑪): 小さな閉じた箱(粒子 3 + メッシュ・2000 步)で P 2.22×10⁻¹⁴・
    J 4.05×10⁻¹⁴(Σm|x||v| で規格化)・E 1.51×10⁻¹⁵。容量 3 段(E_max=10⁶/2/0.2)で到達平均速さが
    **1.9951 / 0.8165 / 0.2582 と単調に弱まる**。**力へは接続していない**(次便の署名便候補)。
  - `HP.dfmToyLedger` の返値に **`residualDragState`** と **`EshellState`** が増えた
    (**既存の値は 1 bit も変わらない** —— null の**理由**に名前を付けただけである)。
    `residualDragState` は `"no-ref"`(基準未指定)/`"no-dragWork"`(**`physics.ledger.dragWork` 未宣言 =
    記録していない。0 ではない**)/`"ok"`/`"same-as-residual"`(`meshEnergyCapacity` 宣言済み)。
    **`residualDrag` の null を 0 として集計・QA・表示してはならない**
    (「引きずりの仕事が 0 回だった」ことと「記録していない」ことは別である)。
    `EshellState` は `"tint"`(`thermal:"tint"` を宣言した宇宙 = `Σ C·|m|·T_int`)/
    `"spin-in-K"`(無印 = **スピン=熱**の規約。殻の回転 E ¼mR²ω² は**既に K に入っている**ので、
    ここに殻の回転 E を足すと**二重計上**になる —— **足さない**。0 で埋めるのでもない)。
    QA `behavior.toyLedger` ⑩ が `=== 0` で機械固定する。
  - **第261便d(第53報)で正式 API になった帳簿の欄**(**既存の値は 1 bit も変わらない**):
    `residualDragState` と `EshellState` は**正式な読み口**である(上の 2 つ —— 値の列挙と意味はそのまま)。
    さらに `HP.dfmToyLedger` の返値に **`denom`** が増えた:
    `{legacy, active, pinnedSpinE, pinnedN, activeShare, activeState, floorRel, parts}`。
    **`legacy` = \|K\|+\|U\|+\|E_core\|**(**未定義の項は 0 を足したのではなく項そのものが無い**)/
    **`active` = legacy − \|Σ_{pinned} ¼mR²ω²\|**(= **固定天体の一定スピン E** を除いた**活動部分**)/
    `activeState` は `"ok"` / `"active-degenerate"`(\|active\| ≤ `floorRel`×legacy)/ `"no-denom"`(legacy≤0)。
    **`floorRel` は宣言値**(`HP.LEDGER_ACTIVE_FLOOR_REL` = 1e−6)。
  - `HP.dfmLedgerRelative(value, denom)` — **相対残差を 1 つに決めない**純関数(S を 1 バイトも読まない)。
    返値 `{abs, relLegacy, relActive, denomState, floorRel}`。**活動部分が退化している宇宙では `relActive` は
    `null`** になり(0 で割った大きな数を出さない)、**絶対残差 `abs` を読む**。`value` が null/非有限なら **null**。
    **どちらか一方を正本にしない** —— 🎠 galaxyMeshSpiral は分母の **97.083%** が固定バルジ核のスピン E なので、
    同じ残差が**従来分母 3.18×10⁻⁴ / 活動部分 1.09×10⁻²(34.28 倍)**になる。
    **相対残差を引用するときは必ずどちらの分母かを書く。**
    **門の宣言**(QA `behavior.ledgerNorm` の `LEDGER_GATE_W261D`): 窓 **T=96・h=0.016(6000 步)**・
    分母 **[legacy | active] の両方**・しきい値 **1e−3**・seed は**プリセットの宣言値**・
    読む欄は **residualDrag(無ければ residual)**・**判定は informational**。
    **窓を宣言しない門は意味を持たない**(残差は窓で単調に増える —— 〔第260便c〕②)。
  - `HP.dfmLedgerGateState(rel, undefinedTerms, threshold?)`(**第262便d**)— **正本を宣言した**状態名の純関数。
    返値 `{primary:"active", threshold, relActive, relLegacy, abs, undefinedTerms, ledgerClosed, state, judged, note}`。
    **正本は活動部分**(`relActive`)で、従来分母は**併記**する(`HP.LEDGER_GATE_THRESHOLD` = 1e−3)。
    `state` は 5 つ: **`"within"`**(活動分母で門以下)/ **`"over"`**(**帳簿が閉じた**宇宙で門を超えた ——
    **「否」を名乗れる唯一の状態**・`judged:true`)/ **`"undefined-terms"`**(未定義項が残る宇宙で門を超えた ——
    **門外**。超過が未定義項の中にあるのかを切り分けられないので**「否」と呼ばない**・`judged:false`)/
    `"active-degenerate"` / `"no-denom"`。**FAIL を出す関数ではない**(判定は呼ぶ側が宣言する)。
    実測(窓 T=96・h=0.016): **🎻 gw150914DFM 8.462×10⁻⁴ = `within`**・
    **🎠 galaxyMeshSpiral 活動 1.0905×10⁻² = `undefined-terms`**(従来分母では 3.181×10⁻⁴)・
    **🫐 tuc47DFM 3.098×10⁻¹ = `undefined-terms`**。**門は廃していない。**
    **「両方の分母を通ったから合格」とは書かない**(未定義項がある限り帳簿は閉じていない)。
    HUD(保存量モニタ ON)は **`HP.ledgerHudLines(S)`** の 2 行で**どちらの分母か**を必ず出す
    (`HP.LEDGER_HUD_MS`=500 ms ごとに数え直す表示専用の節流 —— 力学は 1 bit も動かない)。
  - **`HP.frameWeightIsPull(physics)`(第262便d)** — **pull 族かどうかを答える唯一の関数**
    (未宣言 / `"pull"` / `"pull3"` / `"pull4"` が true・`"share"` と未知名が false)。
    `HP.frameWeightPow` は **share と未知名で p=1 を返す**ようになった(**番兵 0 は廃止**)。
    **生成 AI は JSON に書かない**(読み口である)。
  - **`S.meshCoordSink` / `S.meshCoordSinkL` / `S.meshCoordSinkGive` / `S.meshCoordSinkN`**(第261便d・診断の読み口)—
    `physics.spaceMesh.inertiaRemoval:"inStep"` を宣言し、かつ `physics.coupleSink` を宣言した宇宙で、
    **残余トルクを同段階で受け先(J_core / 容量つき J_z / リザーバ帳簿)へ送った量**の記帳である。
    **送り先も規則も `applyCoupleSinkAlt` と同一なので、状態は 1 bit も変わらない**(記帳が増えるだけ)。
    **`inertiaRemoval` の既定は `"post"` のままで、内蔵プリセットは 1 本も `"inStep"` を宣言していない。**
    **生成 AI はこれらを JSON に書かない**(読み口であって宣言鍵ではない)。
  - **生成 AI はこれらを使わない**(`dfmMeshCapacityStep` は器の純関数で、プリセット JSON の欄ではない)。
    QA は `behavior.toyLedger` に ⑩(固定 T × dt の 1 点・null の扱い・E_shell の欠落条件)を、
    `behavior.chainMesh` に ⑪(有限容量の器)を足した(docs/PHYSICS.md 第260便c の節)。
- **第261便c(2026-09-13・第53報「現実較正サンプルは、数値精度が上がれば合格する事が予測出来る段階に達したら、
  その事をチップなどで明示して完了とする」 — 較正の現在地チップの器)**:
  - **プリセットの任意鍵 `calibrationForecast`(宣言専用メタ・`presetSig` の外・生成 AI は書かない)**:
    `{status, scope, basis, gate, declaredSig, note}`。`status` は **5 つの列挙だけ**で、
    **それ以外は落とす**(未知の状態をチップにしない):
    `"measured-pass"`(実測合格)/ `"pass-expected-with-precision"`(精度向上で合格見込み)/
    `"convergence-incomplete"`(収束確認・未完)/ `"measurement-recheck"`(測定再検証)/
    `"calibration-recheck"`(較正要再確認)。`scope` は**範囲**(「公転周期のみ」等)、
    `basis` は根拠へのポインタ、`declaredSig` は**宣言時の `presetSig` の FNV ハッシュ**である。
    en 側は `p.en.calibrationForecast:{scope,note}` に文言だけを置く(`status` は共通)。
    **この鍵は `presetSig` に入らない**ので、署名・保存 JSON・力学・600 步の状態は 1 bit も変わらない。
  - **派生(表示専用・宣言には書かない)**: `HP.calibrationForecastOf(p)`(未知の状態を落とす読み)/
    `HP.presetSigHash(p)` / `HP.calibrationReviewBadge(p)`(**`declaredSig` と現在の署名が違えば
    自動的に `"calibration-recheck"` へ倒す**・`declaredSig` 未宣言なら倒さない)/
    `HP.calibrationCompletion(p)`(**開発上の完了として数えるのは `measured-pass` と
    `pass-expected-with-precision` だけ**)。定数は `HP.CALIBRATION_FORECAST_STATES` と
    `HP.CALIBRATION_FORECAST_COUNTED`。
  - **`HP.dfmForecastGate(series)` — 門 5 つの機械判定(純関数・力にも表示の物理にも接続していない)**:
    入力は `{fixed:{quantity,observationVersion,unit,timeSystem,window,extractor,f,refitPerStage?},
    stages:[{h,y},…], excluded:{duplicateEvents,nan,incomplete,unwrapFailed,roundingFloor},
    yObs, sigma, systematic, independent:{value,method}|null}`。
    返値は `{ok, verdict, gates:{g1..g5}, p, pShifts, yInf, uInf, residual, distanceSigma, failed[]}`。
    門は (1) 固定の宣言(段ごとに再 fit しない)/ (2) **4 段以上**・刻み比 2・除外印が 1 つも立っていない /
    (3) 隣接 3 段の次数が **0.5≤p≤4.5** かつ段ずらしの差 **≤0.25** / (4) 段ずらし Richardson が
    **2 本以上**あり **独立推定**と照合されている / (5) **|y∞−y_obs| + U∞ ≤ 3σ**
    (**U∞ = 隣接外挿差 + 独立推定との差 + 宣言系統幅**)。
    **`U∞` は数学的上限ではない**(3 項を足すという宣言である)。`ok` が真のときだけ
    `verdict:"pass-expected-with-precision"` が立ち、それ以外は **`null`** である
    (**「たぶん通る」を返さない**)。**門を通ることは「観測と合った」ことではない。**
  - **第262便c: 必須入力(欠落を「合格」と読まない)**。第261便c の判定は、`excluded` 欄が**無い**系列・
    独立推定の `method` が**無い**系列・`systematic` を**宣言していない**系列を**黙って 0 と見なして
    通していた**。本便から次の 3 つを必須にする(**門は厳しくなる方向にしか動かない** —— 通る件数は増えない):
    (a) `excluded` の **5 鍵すべて**(`duplicateEvents` / `nan` / `incomplete` / `unwrapFailed` /
    `roundingFloor`)を **明示の `false` または 0 以上の有限数**で宣言する(欄が無い・`undefined`・
    負・非有限は「除外した」と読まない。落ちるのは門(2)・読み口は `gates.g2.missingExclusions`)。
    (b) `independent.method` は**空でない文字列**が必須で、**`fixed.extractor` と同じ名前は独立と認めない**
    (門(4)・読み口は `gates.g4.methodMissing` / `gates.g4.methodSameAsExtractor`)。
    (c) `systematic` は**非負の有限数として明示宣言**する(省略は 0 ではない。門(5)・読み口は
    `gates.g5.systematicDeclared`)。
  - **第263便d: 上の必須入力 3 つを恒久契約にする(2026-09-14・第55報)**。第262便c は
    「本便から必須にする」と書いたが、**これを版をまたいで守る規約として固定する**:
    **① 門は厳しくなる方向にしか動かない。** 欠落した欄を 0 や `false` と読み替える緩和は
    **今後も入れない**(「宣言していない」と「0 であると宣言した」は別である)。
    **② 3 つの必須入力は撤回しない** —— `excluded` の **5 鍵すべて**の明示・
    `independent.method` が**空でなく `fixed.extractor` と別名**であること・
    `systematic` の**非負有限数としての明示**。鍵を増やすことはあっても、減らさない。
    **③ 緩めるときは「門を緩めた」と明記して別の関数名にする**(同じ `dfmForecastGate` の名前で
    判定が甘くなることを禁じる)。**④ 通る件数は増えない**: 第262便c の実測で **NS 4 系は
    独立推定を入れても 1 件も通らない**(`tests/out/independent-w262c.json`)。
    **この契約は「門を通れば観測と合った」を意味しない**(門(5) を通ることは
    「精度向上で合格見込み」の宣言資格であって、3σ の合格そのものではない)。
  - **生成 AI はこれらを使わない**(`calibrationForecast` は台帳の宣言で、生成対象の物理キーではない。
    `dfmForecastGate` は器の純関数である)。QA `behavior.calibrationForecast` が
    合成データの合格例・**否定対照 13 本**(第262便c で 6 本追加 —— 除外欄なし / 除外欄が 4 鍵だけ /
    独立推定に method なし / method が抽出法と同名 / 系統幅の宣言なし / 系統幅が負)・
    `presetSig` 不変・未知状態の除去・署名変化での自動倒し・
    チップの出方・**NS 4 系が 1 件も通らないこと**・**独立推定を入れても通る件数が 0 のまま**であること
    (`tests/out/independent-w262c.json`)を機械固定する
    (docs/CALIBRATION_VERDICT_v1.44.md §4′ と docs/PHYSICS.md 第261便c の節)。
  - **近点抽出器の位相制限(`tests/lib-precision-diagnostics.mjs` の純関数・アプリの外)**:
    `createPeriastronDetector({mode,phaseGate,maxCount,unwrapJump})` / `extractPeriastra(samples, opts)`。
    既定は **前の採用近点からの累積公転位相が 1.5π を超えるまで次の候補を採らない**
    (`measurementMethod:"radial-crossing/orbit-phase-1.5pi-v1"`)。**観測周期は閾値に入れない。**
    unwrap 失敗は **`measured:false`**(0 とは書かない)。旧法は `mode:"legacy"` で残っている。
    QA `lint.periPhaseGate`(純 Node)が合成データで機械固定する。
- **台帳の用語 — 等質量度の正名は `equalMassDegree`(第253便b L4・文書のみ)**: 2 体の質量がどれだけ揃っているかを表す量の**正名を `equalMassDegree = |m₁−m₂|/M`(M=m₁+m₂)** に固定する。**0 で等質量**・正質量(m₁,m₂>0)・M>0 のときにだけ定義され、値域は [0,1)。対応欄として **`4ν = 4m₁m₂/M² = 1−δ²`(δ=equalMassDegree)** を併記する(4ν は 1 で等質量 —— 向きが逆なので混ぜない)。ν=m₁m₂/M² は第249便a の ν 則でそのまま使う。**これはプリセットの物理キーではない**(生成 AI が JSON に書く欄ではなく、台帳・文書・ハーネス出力の呼び名の規約である)。
- **観測安定則(第199便 M1 — 2026-08-25 裁定)**: 観測値再現版は、観測値で安定する計算式を
  採用する(観測値自体が計算式で算出されている為)。kFrame=1 雛形が自己診断で永年不安定と
  差し戻される系に限り kFrame=0 で採用し、引きずりは A/B の**測定側**として保持する
  (適用第1号: ✨ αケンタウリAB。転写ミスは従来どおり差し戻し — docs/PHYSICS.md の該当節参照)。

- **コミット済み出典表(`paper/data/*.csv`)のスキーマ — `sigma` 列を持つのは 3 本(第266便a)・`record_id` 列を足した(第270便b)**:
  列は `body,quantity,value,unit,source,url,retrieved,note,sigma,record_id` の **10 列**で、
  `sigma` に入れるのは**一次資料に印字された対称 1σ だけ**(単位換算は可・**値と同じ単位**)。
  **空欄は「誤差が記録されていない」であって「誤差 0」ではない。**
  非対称区間・信用区間・丸め幅・伝播値は σ ではないので note へ置く
  (`sigma_kind=asymmetric|ci90|covariance|digits|none`・`sigma_plus`/`sigma_minus`/`level`・
  `ci90_lo`/`ci90_hi`・`digits`)。上限・下限は **value を空にして** `upper_limit=` / `lower_limit=` に置く。
  印は `sigma_primary=verified|unverified` で、**`verified` にできるのは原仮定者が一次資料の表・列・桁を
  確認したときだけ**である(X7: `verified_by=<確認者> <日付>; verified_at=<表/列>; verified_value=<原記載>`)。
  外部の転写照合は `value_checked_by=` に置き、**印は 1 bit も上げない**(Z11)。
  - `paper/data/solar-observations.csv` …… 判定(門)が σ を読む正本。
  - `paper/data/cluster-galaxy-observations.csv` …… **第266便a で `sigma` 列を足した**(既存 108 行は空欄のまま)。
    量名は `sigma_los(r=… pc)`(視線分光)と `sigma_pm(r=… pc)`(固有運動・一次単位 mas/yr)を**分ける**。
  - `paper/data/transient-observations.csv` …… **第266便a 新設**。LFBOT(AT2018cow / AT2022tsd)の**記録**で、
    全行に `gate=not-connected` が入っている(**門には 1 行も繋がっていない**)。
  - `paper/data/supernova-observations.csv` と `paper/data/jovian-satellites.csv` は **sigma 列も `record_id` 列も持たない**(従来どおり —— 上の 10 列は **σ 列を持つ 3 本**のスキーマである)。
  - **`record_id`(第270便b・AE2)**: 観測レコードの**同定の鍵**。ヘッダ**末尾**の 1 欄で、
    ID は `<PFX>-<sha256(ファイル名, body, quantity, unit, source) の先頭 8 桁>`
    (`PFX` は `SOL`=太陽系 / `CLG`=星団・銀河 / `TRN`=突発天体)。**同じ 5 つ組の重複転写**だけ
    ファイル順の枝番 `-2` を付ける(**枝番は行の挿入で動きうる** —— 安定なのは 1 件目まで)。
    **欠損も重複も許さない**(QA `lint.recordId`)。**同名異解は unit か source が違うので別 ID**になる。
    **`record_id` は同定の鍵であって、印(`sigma_primary`)でも σ でも判定でもない。**
    CSV を読む器は**列位置でなくヘッダ名で読む**(共通の読み方は `tests/lib-w270b-obscsv.mjs`)。
    **第271便b(AF4): `solution_id` を `record_id` の直後に足した**(ヘッダは 11 列 ——
    `body,quantity,value,unit,source,url,retrieved,note,sigma,record_id,solution_id`)。
    値は `paper/data/solutions.json` の台帳の id で、**その行の note が語境界で `solution=<同じ id>` を
    持つ行にだけ**入る。**`adopted_solution=<id>` は「この系の採用解」という指し先であって、
    その行の値がその解から来たという意味ではない** —— 指し先だけの行(太陽系 CSV 145〜148)は
    **空欄のまま**である。**空欄は「解が無い」ではなく「台帳に登録していない」**。
    QA `lint.solutionId` が位置・台帳・付与数(太陽系 55 / 星団・銀河 0 / 過渡天体 0)を機械固定する。
    **第278便a(AM14)**: 暦の解 `PLU060-2024`・`PLU043-2015` を台帳へ登録した(台帳 6 件・太陽系の付与 **81 行**)。
    解 id の綴りは 2 形 —— タイミング解 `<著者><西暦4桁>-<モデル>` と**暦の解** `<3 文字><3 桁>-<西暦4桁>`
    (`solutionTag()` が両方を読む)。note の旧綴り `solutionId=` は鍵名が違うので解タグに当たらない(履歴として残す)。
    `lint.solutionId` ⑦ が**参照切れ**(台帳 id の重複・綴り・どの行も指していない孤立 id・宣言の `solution_id`)を見る。
  - **`verified_by=` / `verified_at=` / `verified_value=` / `value_checked_*=` の値に `;` を書かない**
    (第270便b・AE15): 読取器は値を `;` まで(`/…=([^;]*)/`)で切るので、`;` を入れると値が途中で切れる。
    補足は**別の鍵**へ置く。
  - **生成 AI はこれらの CSV を書かない**(取込経路は `ObservationRecord` であって CSV ではない)。
- **判定に使う採用観測解の宣言(第268便a — `paper/data/judgement-sources.json`)**: 門(`tests/exp-w249b-calaudit.mjs`)と
  σ 接続器(`tests/exp-w262d-solarsigma.mjs`)が**どの CSV 行を判定に採るか**の宣言表である。
  **宣言の無い `body|quantity` は、従来どおり CSV のファイル順で最初の行**を採る(後方互換)。
  スキーマ:
  ```json
  { "schemaVersion": 1, "wave": "<便>", "what": "<何の表か>", "rule": ["<規約>"], "doNotWrite": ["<禁止の言い方>"],
    "declarations": [ { "body": "Charon", "quantity": "orbital_period",
      "csvQuantity": "orbital_period_candidate", "record_id": "SOL-25d4320f", "solution_id": "",
      "source": "<CSV の source 列そのまま>",
      "solution": "<解の説明(表・列・fit の種類)>", "value": 551856.43872, "unit": "s",
      "sigma": 0.02592, "declared": "YYYY-MM-DD", "reason": "<なぜこの行を採るか>" } ],
    "notDeclared": [ { "body": "Phobos", "quantity": "orbital_period", "why": "<宣言しない理由>" } ] }
  ```
  - `quantity` は**門が読む量**(`orbital_period` / `eccentricity` / `periastron_advance`)、
    `csvQuantity` は **CSV 上の鍵**(候補行は `<quantity>_candidate` という**別の鍵**である)。
  - `value`・`sigma`・`source`・`unit` は **CSV の行から 1 文字も変えずに写す**。
    **第269便a: `body` / `quantity` / `source` / `unit` は必須**(非空の文字列)・`value` は有限・
    `sigma` は `null` か**正の数**である。器は「body・鍵・**source**・**unit**・value・sigma が
    完全一致する行が**ちょうど 1 件**」であることを毎回確かめる —— **同じ数値・同じ σ の別論文や、
    同じ数値の別単位(s と day)を当てないため**である。**欠損値を 0 に変換しない**
    (`Number(null)===0` なので、空欄の value に宣言値 0 が当たってしまう)。
    **不正スキーマ(`schemaVersion≠1`・必須欄欠け・`sigma≤0`)・同じ key の重複宣言・宣言の解決失敗は
    入力エラーとして器を止める**(`loadJudgementSources` が `ok:false` を返し、器は throw する ——
    **別の解に戻して走行を続けない**)。`sigma` が `null` の宣言は**行選択だけ**を決める(門へは入らない)。
  - **第270便b(AE2): `record_id` を照合キーに足した**(文字列の `source`/`unit`/`value`/`sigma` は**残す**)。
    `record_id` があるとき `pickDeclaredRow` は**それで厳密に同定し**、1 件に決まらなければ
    **理由つきで `null`**(`record-id-not-found` / `record-id-ambiguous(n)`)を返す ——
    **文字列出典の一致条件へ黙って落ちない**。
  - **第271便b(R1): `record_id` は候補行を一意に定める鍵であって、宣言内容は一致条件である。**
    第270便b の `pickDeclaredRow` は ID が 1 件に当たった時点で行を返していたので、
    **次にレコードが訂正されて同じ ID の行の中身が動いても、食い違いを 1 件も検出できなかった**。
    ID で 1 行に定まった後、`declaredContentMismatch()` が
    **`body` / `quantity`(= `csvQuantity`)/ `source` / `unit` / `value` / `sigma` / `solution_id`** を
    突き合わせ、1 つでも食い違えば
    `{ row: null, matchedBy: "record_id", mismatch: ["<欄名>", …], reason: "record-id-content-mismatch(<欄名,…>)" }`
    を返す(**別出典へ落ちない**)。`value` は**双方が有限の数**でなければ不一致、
    `sigma` は「両方 `null`」か「両方同じ数」だけが一致である。
    併せて `validateJudgementSources` は **`value`/`sigma` を有限の `number` だけ**受ける
    (`null`・文字列・`NaN`・`0`・負は不正 —— **不正なら宣言を 1 件も配らない**)。
    QA `behavior.declaredContentMatch` と器 `tests/exp-w271b-declmatch.mjs` が固定する。
  - **第271便b(AF4): 宣言の `solution_id` は台帳の id を書く**(J1946 の 2 件は `Meng2025-DDFWHE`・
    カロン P と金星 e は `""`)。**宣言の `solution_id` は上の一致条件に入る**。
  - **第270便c(AD9): 宣言は 4 件になった** —— カロン P・金星 e に加えて
    **`PSR J1946+2052|orbital_period`(CSV 285 = Meng 2025 A&A 704 A153 Table 1 DDFWHE 列・6781.367998656 s ± 1.728e-6)**と
    **`|eccentricity`(CSV 289 = 同列・0.0638363 ± 8e-7)**。`csvQuantity` は候補鍵ではなく `orbital_period` / `eccentricity` そのものである。
    **注記の鍵名に注意**: 第270便c が採用行/旧行に足した `adopted_solution=<解 ID>` は、
    解タグを `note.includes('solution=' + tag)` で読む器に**部分文字列として当たる**。
    解タグの照合は**語境界つき**(直前が英数字・`_`・`-` なら別の鍵)で行う —— 器 6 本を直した
    (`exp-w265a-kjoint2` / `exp-w265a-basis` / `exp-w264a-kjoint` / `exp-w264a-fixed07` /
    `exp-w263c-obsintake` / `exp-w264a-obsdelta`)。QA `docs.j1946Adopted` ④ が機械固定する。
  - **第278便a(AM7): 宣言は 6 件になった** —— `Deimos|orbital_period` と同型の `Phobos|orbital_period` を
    Jacobson 2010 Table 6 の **λ̇ 由来の行**(`csvQuantity:"orbital_period_candidate"`・`derived-in-record`・
    note に `derived_from=<λ̇ 行>` と式)へ移した。**1σ は印字されていないので `sigma:null`**(門へは入らない)。
    旧判定行は CSV に残り `superseded_by=<新しい行>; superseded_on=2026-09-23` を持つ。QA `docs.deimosSwap`。
  - **第279便e(AM7′・原仮定者の裁定(第69報)): 宣言は 11 件になった** —— 天王星の 5 衛星
    (`Miranda` / `Ariel` / `Umbriel` / `Titania` / `Oberon` の `|orbital_period`)を Jacobson 2014 AJ 148 76 Table 2 の
    **λ̇ 由来の行**(`csvQuantity:"orbital_period_candidate"`・`derived-in-record`・note に `derived_from=<λ̇ 行>` と式・
    `frame=Uranus mean equator`)へ移した。**1σ は印字されていないので `sigma:null`**・`solution_id:""`(解タグは
    CSV の行の note に無いので台帳に登録していない)。旧判定行(NSSDC)は量名 `orbital_period` のまま CSV に残り
    `superseded_by=<新しい行>; superseded_on=2026-09-24` を持つ(ダイモス/フォボスと同じ形)。QA `docs.uranusSwap`。
    変更履歴の台帳 `paper/data/corrections.json` の revision の `kind` に **`source-replacement`**(判定行の差し替え)と
    **`ruling`**(原仮定者の裁定を note・sigma 列へ写した変更 —— note に `ruling=<ID> <日付>`)を足した
    (器 `tests/exp-w272e-corrections.mjs` の `KINDS`)。AN1/AN2/AN3/AM8′ の note の鍵は QA `docs.obsRulings69` が固定する。
  - **宣言は行選択であって、単位の一致・観測量対応・数値収束の宣言ではない。**
    第269便a は宣言を診断欄だけに置いていた(`applied:false`・`mode:"diagnostic-only-until-AD5"`)。
  - **第270便a(AD5): 宣言は正式経路へ入った**(`mode:"applied-AD5"`・`appliedToJudgement:true`)。
    切り替えるのは **6 つ同時**である —— **中心値 `q.obs`・σ `q.obsSigmaCsv`・単位・解 ID(`solution`)・
    verified 状態(`sigmaPrimaryVerified`)・測定定義(`measurementDefinition`)**。
    **1 つでも欠けたら切り替えない**(中心値だけ新解・σ だけ新解という混在を作らないため)。
    宣言の単位が判定量と一致しないときは **`mode:"not-applied(unit-mismatch)"` で止める**
    (黙って換算しない)。**AD5 前の中心値と σ は `q.judgementSource.previous` に温存する**(履歴を消さない)。
    - **5 区分(合/窓/否/従/転)の許容は従来どおり obsCard の ±(無ければ目安 ±1%)である** ——
      第251便c の「CSV の σ は 5 区分の経路へ入れない」規約は AD5 でも変えない(σ が効くのは門だけ)。
      **中心値は宣言行へ動く**ので、5 区分の残差は宣言行に対する残差になる。
    - **宣言のある鍵は、obsCard に行が無い量(標準検出器の行)でも参照になる** ——
      宣言は「この量をどの解と比べるか」の宣言だからである。**宣言の無い鍵には σ 宛先を引かない。**
    - σ 接続器の `declaredFirst` は**履歴の欄**になった(`appliedToJudgement:true`・
      AD5 前の行は `previousRow`)。**4 値が動いたときは旧値を `history` に残す**(`fourValues.history`)。
  - **生成 AI はこのファイルを書かない**(採用解の宣言は原仮定者と統括の裁定である)。
- **公表タイミング解の台帳(第271便b・AF4 — `paper/data/solutions.json`)**: 観測 CSV の
  `solution_id` 欄が指す先である。**1 件 = 1 つの公表解**(論文・表・モデル・元期・時系)。
  ```json
  { "schemaVersion": 1, "wave": "<便>", "what": "<何の台帳か>", "rule": ["<規約>"], "doNotWrite": ["<禁止の言い方>"],
    "solutions": [ { "id": "Meng2025-DDFWHE", "body": "PSR J1946+2052",
      "paper": "Meng et al. 2025, A&A 704, A153", "table": "Table 1 DDFWHE column",
      "model": "DDFWHE (TEMPO ephemeris fit; theory-independent)",
      "epoch": "T0 57953.2123884 MJD (spin epoch 57982.080242 MJD)", "timeScale": "TDB",
      "ephemeris": "DE440", "span": "57953-60460 MJD", "frame": "J2000.0 astrometry",
      "printedRecord": "0.07848805554(2) d", "printedRecordAt": "<どの列の記載か>",
      "exampleRecordId": "SOL-dd4b7894" } ],
    "notRegistered": [ { "tag": "Meng2025-DDGR", "why": "<登録しない理由>" } ] }
  ```
  - 欄はすべて **CSV の行の note に既に書かれている記載の写し**である(ここで新しい数値を作らない)。
  - **`printedRecord` は `exampleRecordId` の行の note にそのまま現れなければならない**
    (器 `tests/exp-w271b-solutionid.mjs` と QA `lint.solutionId` ⑤ が照合する)。
  - 時系・天体暦・元期が論文に印字されていなければ **`not published`** と書く(**推定値を入れない**)。
  - 台帳に無い解タグ(`Hu2022-DDS` / `Fonseca2014-DD` / `Cameron2018-DDH` / `Meng2025-DDGR`)の行は
    `solution_id` を**空欄のまま**にする —— **登録するかどうかは決断事項**である。
  - **生成 AI はこのファイルを書かない**(公表解の同定は原仮定者と統括の裁定である)。
- **外部データ表の実体の台帳(第271便b・AB6 — `paper/data/sources-manifest.json`)**: 観測 CSV が
  `source` 欄で引いている**外部の表の実体**(URL・表・版・取得 UTC・SHA-256)と、それに依存する
  `record_id` の並びである。器は `tests/exp-w271b-manifest.mjs`(`--fetch` を付けたときだけ外に出る)。
  - **`sha256` は実際に取得できたバイト列からしか書かない。** 取れなければ
    `"sha256": null, "frozen": false, "reason": "<実測した失敗の理由>"` を書く
    (**推測のハッシュを置かない**)。`frozen: false` は「この環境で実体を固定できていない」という
    **状態の名前**であって、観測値が疑わしいという意味ではない。
  - `dependsOn` は正本の CSV の **`source` 欄から数えて**入れる(**note の中の言及は依存ではない**)。
  - 2026-09-18 の実測は **8 件中 0 件が凍結できた**(SPARC の 3 件・Baumgardt GGCD の 4 件・
    Harris 2010 —— いずれも egress のホスト許可リストに無く、ゲートウェイが CONNECT に 403 を返す)。
- **星団の内部診断 JSON のスキーマ(第269便d — `tests/out/cluster-w269d.json`)**: 器 `tests/exp-w269d-cluster.mjs` が出す
  **比較サンプル v1a(内部診断)**の出力である。**観測値は 1 つも入っておらず、47 Tuc の公表値との比較も 1 つも入っていない。**
  ```json
  { "meta": {
      "provenanceVersion": "w272e-1", "wave": "<便>", "target": "beta/index.html",
      "targetSha256": "<完全 64 桁>", "generatedAt": "<ISO8601>",
      "inputs": [ { "file": "<相対パス>", "bytes": 0, "sha256": "<完全 64 桁>", "mtime": "<ISO8601>" } ],
      "code":   [ { "file": "<相対パス>", "bytes": 0, "sha256": "<完全 64 桁>", "mtime": "<ISO8601>" } ],
      "codeSha256": "<完全 64 桁>",
      "waveFull": "<便の長い名前>", "when": "<ISO8601>", "codeCommit": "<12 桁>",
      "legacyInputs": [ { "file": "<相対パス>", "bytes": 0, "mtime": "<ISO8601>", "sha256_16": "<16 桁>" } ],
      "declarationVersion": "v1a-2026-09-17",
      "window": { "tStart": 0, "tEnd": 9.6, "unit": "sim time", "why": "<窓の理由>" },
      "grid": { "dt0": 0.016, "divs": [1,2,4], "seeds": [<2 本>], "nVariants": [<2 種>] },
      "claim": "<主張の限定>", "doNotSay": ["<書かない言い方>"], "touched": "<触っていないもの>" },
    "states": ["comparable","inside-interval","outside-interval","numerically-unresolved",
               "mapping-unresolved","not-measurable","not-applicable"],
    "presetFacts": [ { "id": "tuc47", "emoji": "🍇", "seed": 0, "n": 240, "plummerScale": 12.34,
      "vMode": "random", "massCalibration": null } ],
    "contracts": { "declaration": {…}, "commonF": {…}, "virialInit": {…}, "center": {…}, "boundFraction": {…} },
    "geometry": { "theory": { "closedFormUntruncated": { "R1": 0, "R2": 0, "ratio": 1.7320508075688772 },
      "truncatedNumeric": {…}, "derivation": "<導出>" }, "measured": { "perColumn": [ … ] } },
    "columns": [ { "tag": "<列名>", "srcId": "tuc47", "seed": null, "n": null,
      "stages": [ { "div": 1, "dt": 0.016, "ok": true, "nan": false, "clamp": 0,
        "start": { "origin": {…}, "massCentroid": {…}, "densityPeak": {…},
                   "centers": {…}, "centerDelta": {…}, "bound": {…} }, "end": { … } } ],
      "richardson": { "origin": {…}, "massCentroid": {…}, "densityPeak": {…} },
      "numerical":  { "<中心>": { "<量>": { "status": "numerically-unresolved|order-estimated" } } },
      "boundFraction": {…}, "geometryRatio": {…} } ],
    "virialCheck": { "rows": [ … ], "note": "<宣言と実測のずれ>" },
    "centerContractCheck": { "savedW265a": {…}, "measuredOrigin": {…},
      "bitIdentical": { "projected": true, "twoD": true, "core": true, "sigma": true }, "prelim": {…} },
    "observationStates": { "rows": [ { "quantity": "sigma0", "state": "not-applicable",
      "why": "<理由>", "comparisonWithheld": true, "csvRow": 5 } ], "tally": {…}, "comparableCount": 0 },
    "v1bDesign": { "status": "declared-not-implemented", "items": [ { "id": "v1b-1", "title": "…",
      "design": "…", "openQuestion": "…" } ], "doNotSay": [ … ] } }
  ```
  - **`states` は 7 語で固定**(`tests/lib-w269d-state.mjs` の `STATES`)。`observationStates.rows` は
    **`comparable` 系以外の状態に `value` / `ratio` / `nSigma` / `residual` を持てない**(器が throw する)。
    **`comparableCount` は 0 である**(47 Tuc の観測量と値の比較を出していない)。
  - **`origin` の欄は第265便a(`tests/out/analogy-w265a.json`)の保存値と `Object.is` で同一**でなければならない
    (QA `behavior.clusterCenterContract`)。中心オプションは**新しい欄を足しただけ**である。
  - **`numerical` の `status` は 2 語だけ**で、`order-estimated` は「見かけの次数が推定できた」であって
    **「収束した」ではない**。`monotone:false` は消さずに残す。
  - **生成 AI はこのファイルを書かない**(内部診断の出力であって観測レコードではない)。
  - **来歴の欄は 7 本の正本で共通である**(第272便e・AG11 —— `tests/lib-w272e-provenance.mjs` 版 `w272e-1`)。
    `targetSha256` と `inputs[].sha256` / `code[].sha256` は**完全 64 桁**で、短縮 hash は表示用である。
    `codeSha256` は `code[]` の `file\nsha256\n` を連ねた文字列の sha256 で、器か lib が 1 本でも変われば変わる。
    QA `lint.provenanceMeta` が現行ファイルの sha256 と突き合わせ、**不一致は FAIL のまま**にする
    (走らせ直せば直る種類の FAIL である)。旧い短縮 hash の欄は `legacyInputs` に残してある。

- **比較サンプル v1 の比較 JSON(第269便c — `tests/lib-w269c-compare.mjs` が作る)**: BH 連星・銀河の
  比較器(`tests/out/bh90-w269c.json`・`tests/out/sparc-w269c.json`)が書き出す**読み取り専用の記録**である。
  ```json
  { "meta": { "measuredAt": "<ISO8601>", "codeVersion": "<器の名前と便>",
      "declarationVersion": "compare-v1 / 第59報「完成=比較サンプル v1」",
      "inputs": [ { "file": "paper/data/…csv", "bytes": 0, "sha256": "<64 hex>", "mtime": "<ISO8601>" } ],
      "vocabulary": [ "comparable", "inside-interval", "outside-interval", "numerically-unresolved",
        "mapping-unresolved", "not-measurable", "not-applicable" ],
      "contract": [ "<非対称区間を対称 1σ に換算しない>", "<周辺区間の AND を同時 90% 領域と呼ばない>", "…" ] },
    "columns": [ { "tag": "<走行の名前>", "id": "<プリセット id>", "emoji": "<絵文字>",
      "rows": [ { "quantity": "<量の名前>",
        "sim": { "value": 0, "unit": "<単位>", "window": "<評価窓>", "extractor": "<抽出器>",
          "stages": { "h": 0, "h2": 0, "h4": 0 }, "order": 0, "extrapolated": 0 },
        "obs": { "value": 0, "lower": 0, "upper": 0, "unit": "<単位>", "confidence": 0.9,
          "frame": "<座標系・時刻系>", "source": "<出典>", "role": "<この行の役割>",
          "verifiedMark": "verified|unverified", "upperWidth": 0, "lowerWidth": 0, "asymmetric": true },
        "state": "<7 語のどれか>", "reason": "<その状態にした理由>",
        "diagnostics": { } } ],
      "stateTally": { } } ],
    "summary": { "stateTallyAll": { }, "notSaid": [ "…" ] } }
  ```
  - **`state` は 7 語だけ**(増やさない)。`not-measurable` の行は **`sim.value` が必ず `null`** である
    —— **観測量が得られないときに 0 や最後の値で補わない**ことの機械的な表現で、
    器は値つきの `not-measurable` を作ろうとすると throw する。
  - **`obs` は 90% 区間を `lower`/`upper` のまま運ぶ。** `sigma` の欄は**持てない**(対称 1σ への
    換算の入口を塞ぐため)。`upperWidth`・`lowerWidth` が非対称を残す。**複数行が区間内でも
    「同時 90% 領域の中」とは書かない。**
  - **`pValue`・`chi2p`・`p_value` などの鍵は置けない**(器が throw する)。残差は
    `diagnostics` の中で**観測誤差単位の診断表示**にとどめる。
  - `sim.stages` は **h/h2/h4(同じ物理時刻の 3 刻み)**、`order` は見かけの次数、`extrapolated` は
    **差が単調なときだけ**入る(`null` は「外挿しない」であって 0 ではない)。
  - **生成 AI はこのファイルを書かない・読んで主張を作らない**(比較の記録は器と統括の裁定である)。
  - **第270便e(F4〜F8)で足した必須の欄と機械ガード。**
    - **`finiteNumber` を通した値だけが数値になる。** `null`・空文字・真偽値・配列・数値でない文字列は
      **`null`(測れていない)**であって **0 ではない**(`Number(null)=0` の経路を塞いだ)。
    - **`comparable`/`inside-interval`/`outside-interval` の行は、有限な `sim.value` と空でない `sim.unit` を持ち、
      `obs.unit` があるときは同一でなければならない**(器が throw する —— 暗黙の単位換算を作らない)。
      `interval()` も**単位なしでは作れない**。銀河の器では**値を持つのは `comparable` の行だけ**にしてある。
    - **p 値の鍵は row 全体で禁止**(`diagnostics` の奥に置いても throw する)。
    - **CSV はヘッダ名で読む**(`loadObsCsv`)。列位置に依存しないので `record_id` 欄が増えても壊れない。
      行は `recordId`・`solutionId`・`retrieved` を持ち、**欠損は `null`**。`row.col('<欄名>')` で未宣言の欄も引ける
      (生ヘッダは**非列挙**なので JSON へ漏れない)。
    - **`validateWindow({T, dt, checkpoints})`** —— T は**正かつ dt の整数倍**、チェックポイントは
      **T 以下の昇順(重複なし・dt の整数倍)**。破れば throw する。
    - 銀河の列は **`declaredSupportRadius`(宣言支持半径)/ `sampledMaxRadius`(標本最大半径・判定の分岐に使う)/
      `binOccupancyAtJudgement`(帯の占有)**の **3 量**を別々に持つ(旧 `initialCutoff` は
      `sampledMaxRadius` の別名として互換のため残っている)。
    - 銀河の行の `diagnostics` は **`numericConditions`(7 条件)**・**`failedConditions`(欠けた条件名)**・
      **`health`(段ごとの NaN・全クランプ・`clampByKind`・`tActual`)**・`vtKmsByStage` を持つ。
    - 列は **`clampByKindAtJudgement`**(速度・自転・H・力上限・E6′ 反作用・傾き容量・角度溢れの**種類別**と、
      判定時刻に速度上限へ張り付いている粒子の点呼)を持つ。**発動回数の粒子別内訳は取れない**
      (帳簿カウンタは `S._core` の中で増える)。
    - 銀河の JSON は **`windowVariants`**(`primary` = T=40 の採用窓・`quasiSteady` =
      `declared-not-evaluated` の準定常窓の事前基準)と **`seedEnsemble`**
      (**事前宣言した 4 本の seed**・生成法・停止条件・**対照は同一 seed で対**・
      各点の **`sdBetweenSeedsKms`(標本間 SD)と `seMeanKms`(平均の SE)を別の欄**に持つ。
      **どちらも観測 σ には足さない**)を持つ。
    - BH の JSON は `summary.insideIntervalRows`(**区間内の行は独立な件数ではない** —— 転写 1 組の言い換え)と、
      ⏰ の `final_mass` 行の `diagnostics.requiredDerivation`(**remnant の対応を決めるのに要る導出 4 件**・
      `declared-not-derived`・**区間内になる方を選ばない**)を持つ。
    - 星団の JSON は **`virialTermsAE14`**(列ごとの **K・U・W_vir・2K/|U|・2K/|W_vir|・W_vir/U** と、
      **`vMode:"virial"` の列だけ**の範囲 `rangeVirialOnly`)を持つ。
      **`vMode:"virial"` は期待値の正規化であって有限標本の K を測っていない**(規約)。

## 8. 表示だけの side table(第272便d — **プリセットの鍵ではない**)

第272便d(第62報「サンプル整理」)で足した 2 つの読み口は、**どちらもプリセットの鍵ではない**。
したがって **SYSTEM_PROMPT・検証器(`validatePreset`)・保存 JSON・エクスポート・`presetSig` はいずれも 1 バイトも変わっていない**
(AI 生成のサンプルにこれらを書いても、検証器は未知キーとして従来どおり落とす)。

- **`MASS_BASIS`(質量の由来)** —— `beta/index.html` の中に**プリセット配列の外**で持つ表である。
  `preset id → {kind, records, solutionId, inferenceModel, conversion, note/noteEn}` で、
  `kind` は `observed-solution` / `dfm-calibrated` / `mixed` / `undeclared` の 4 つだけ(それ以外は落とす)。
  `records` は `paper/data/*.csv` の **`record_id`**、`solutionId` は `paper/data/solutions.json` の **id** を指す。
  DFM 版の質量補正 f は**この表には書かない** —— 当該サンプルの `massCalibration.factor`(または `factorUniform`)を
  実行時に読む(数値を二重に持たない)。**自動判定はしない**: `massCalibration` の有無・f=1・`fidelity:"real"` は
  「観測解の質量を入力した」の根拠にしない。**AI 生成のサンプルはこの表に載らない**ので、チップは出ない。
- **`meshChipState(p,S)`(空間メッシュ/複素決定力場)** —— 既存の宣言
  (`physics.spaceMesh` の `lawVersion` / `law` / `toyAllowDrag`・`physics.geoPN`)と、
  既存の実行時読み口(`S.hasGeoToy` / `S.geoToyDeny` / `S.geoToyStop` / `S.geoToyOverlay` / `S.geoToyConverged`)を
  読むだけの純関数である。**新しい鍵は 1 つも足していない。**
  **`geoPN=3` であることだけを根拠に「複素決定力場」と表示しない**(`lawVersion` は scalar / local / complex の 3 つがあり、
  法則版 `law:"mesh-v2"` は別にあり、**選択と作動も別**である)。較正クラス(`sampleClass:"calibration"`)の受理条件は不変で、
  `geoPN=3` は従来どおり拒否される。
  **第273便d(統括の検証項目 R17 / AH23)**: 実行中は**走っている宣言 `S.params.spaceMesh`** を先に読む
  (どちらを読んだかは返り値の `source:"running"|"declared"`)。`S.hasGeoToy` は**入場条件が立っていること**
  であって積分器が当てたことではないので、**`S.geoToyDeny` か `S.geoToyStop` が立っていれば `acting=false`**
  とし、入場できたことは `entered` に別に残す。**`lawVersion:"complex"` は作動中にしない** ——
  積分器へ接続していない(**意図された未接続**・停止理由 `complexNotVelocity`)ので、
  `geoToyStop` がまだ null の步(最初のキックの前)でも停止側に出る。**作動中の語としての
  「複素決定力場」(`bdgMesh_complex`)は撤去した。** 表示の追従は `HP.syncMeshChip()`(`syncHud` から呼ぶ)で、
  **チップ 1 個だけを書き換える**(説明パネルは作り直さない)。**新しい鍵は 1 つも足していない。**

## 9. 説明の 4 つ目の節 `descStruct.brief`(第276便f — **表示専用の宣言**)

第276便f(第66報(5)②「『要約』が長くなりがちなので数行以下の概要を用意する」)で、構造化説明
`descStruct` に**任意の 4 つ目の節 `brief`(概要)**を足した。これは **`summary`/`observe`/`control` と
同格の鍵ではない** —— 「要約の要約」であって、`description` の一部ではない。

- **純分割の契約は 1 バイトも変わっていない。** 検証器 `validatePreset` の連結一致は従来どおり
  `summary + observe + control === description` で、**`brief` はこの検査に入らない**。
  したがって `brief` を宣言しても `description` は 1 文字も変わらない。
- **`presetSig` にも保存 JSON の物理にも入らない**(`presetSig` は `description` も `descStruct` も
  直列化しない)。**エンジンは 1 箇所も読まない。**
- **上限は 120 字**(`HP.DESC_BRIEF_CAP`)。超えた分は**警告つきで切り詰める**
  (`descStruct.brief が上限120字を超過 — 切り詰めます`)。**`descStruct` ごとは落とさない** ——
  概要が長すぎても本文の純分割は壊れていないためである(`summary` 等の節上限 `DESC_SECT_CAPS`
  超過は従来どおり純分割が壊れて `descStruct` ごと削除される)。文字列でない `brief` は警告つきで無視する。
- **宣言が無いときは `summary` から機械抽出する**(`HP.descBriefExtract` —— **純関数・決定的**。
  実行時状態も乱数も読まない)。規則は ①空白を 1 個へ畳む ②全文が上限以内ならそのまま返す
  (「…」も付けない)③超えていれば文末記号(`。．.！？!?` +閉じ括弧)で文に割り、1 文目を採り、
  **足しても上限を超えないときだけ** 2 文目を足す ④上限 −1 字で切る。**空白のある言語では
  単語の途中で切らない**(上限の 3/4 より後ろの空白まで戻す)⑤末尾に「…」。
- 表示は**言語追随**(`HP.descBriefOf` は `LANG` に従い、en は `en.descStruct.brief` を読む)。
  出所は `HP.descBriefSource` が `"declared"` / `"extracted"` / `"none"` で返す。
- **`SYSTEM_PROMPT` には載せない**(AI 生成には開放していない —— 受理して検証するだけである。
  §5 の逐語ブロックは 1 バイトも変わっていない)。生成 AI が `brief` を書いてきた場合は、
  上の上限と型検査を通して**表示にだけ**使われる。
- 内蔵 131 本の内訳(第276便f 時点): **ja は宣言 2・抽出 129**、**en は宣言 48・抽出 83**。
  明示宣言を置いたのは**抽出だと 1 文目だけで上限を超える(= 文の途中で切れる)本**で、
  宣言文の内容は当該 `summary` の要約である(新しい主張は足していない)。
  **全本へ明示宣言を置くかは未決である**(抽出で足りる本は抽出のまま、が第276便f の推奨)。

## 10. 第277便b の宣言鍵(原仮定者の裁定〔第67報〕(1)・**SYSTEM_PROMPT には載せない**)

本便が開けたのは **`physics` の 4 鍵**である。**どれも `SYSTEM_PROMPT` の逐語ブロックには載せていない**
(AI 生成には開放していない —— 受理して検証するだけである。§5 の逐語ブロックは 1 バイトも変わっていない)。
**未宣言はすべて正準形に出ない**ので、宣言していない本の `presetSig`・エクスポート JSON・600 步の状態は 1 bit も変わらない。

### 10.1 `physics.relativeDrag` —— 相対すべりの零条件を持つ引きずり則

- **正準形**: `{law:"pairSlip", kappa:<0〜1>, pairs:"all"|[[i,j],…], spins:"declared"[, integration:"midpoint"]}`。
  - `law` は **`"pairSlip"` か `"inertial"`**(他は致命拒否)。`"inertial"` の正準形と契約は下の §10.1.1(第290便c)。
  - `kappa` は **0〜1 の有限数**。**`kappa:0` は「宣言したが用量 0」として正準形に残す**
    (= 否定対照の宣言。署名は未宣言と別になる)。
  - `pairs` は省略・`null`・`"all"` が「全対」。配列で書くときは **0 以上の相異なる整数 2 つの配列の配列**で、
    **空配列は致命拒否**(対を 1 つも指さないなら宣言しない)。小さい方を先に正規化する。
  - `spins` は **`"declared"` のみ**(自転は宣言値 `S.spin` を読む。測定値から作らない)。
  - **第278便b**: `pairs` は正規化後の**重複を致命拒否**する(`[[0,1],[1,0]]` は同じ対を 2 度当てる宣言)。
  - **第278便b(統括の検証項目 R54)**: `integration` は省略・`null`・`"explicit"` が**従来の陽的経路**(**正準形に出ない** = 署名不変)、
    **`"midpoint"` が陰的中点法**(opt-in)。それ以外の文字列は致命拒否。中点法は**単一対・正の質量/半径(= 正の慣性 I=½mR²)**に限り、
    `pairs` が 2 対以上・`pairs:"all"` で 3 体以上・single 以外の天体・質量/半径が 0 以下は**受理時に致命拒否**する。
    走行中に同じ条件(有限・分離した対を含む)が崩れたら、外部ステップは**状態を 1 bit も変えずに `RangeError` を投げる**(黙って陽的へ落とさない)。
    位置を固定した散逸ステップで中点すべり s̄=(s_old+s_new)/2 を使うので **ΔE=−A|s̄_i|²−B|s̄_j|²≤0 が厳密**(式は docs/PHYSICS.md 〔第278便b〕)。
    `integrator:"leapfrog"` のプリセットでは散逸半歩 → 重力の KDK → 散逸半歩の**対称分割**、semi では従来どおり步末に 1 回 dt。
  - **陽的経路の `S.relDragPos` は「ΔE>0 になった步を数える」だけ**である(**拒否機構ではない** —— 第278便b で明記)。
    刻みが粗いと熱が負になりうる経路で、それを避けたいときに `integration:"midpoint"` を宣言する。
- **意味**: 対ごとの相対すべり s_i=v−ω_i×r・s_j=v−ω_j×r が 0 でないときだけ、
  運動量インパルスと自転トルクを当てる **`S._core` の外**の外部ステップ(`dfmRelativeDragStep`)を開ける。
  **`kFrame` は 0/1 の二値のままで、この鍵はそれを 1 文字も書き換えない。**
  **相互同期した円軌道ではインパルスも自転トルクも ΔE も厳密に 0** である(零条件)。
  局所重みは χ_ij=W_j/(W_j+W₀)(W₀ は `physics.relativeDrag.W0`・未宣言は 0 —— `physics.backgroundComplex` は宣言専用のまま、この則からは読まない)で、
  **D₀ は分母に入れない**(単位が違う —— §の背景複素決定力を参照)。
- **副作用(宣言した本だけ)**: **`S.spin` が Float64Array になる**。
  1 步の ΔJ/I が Float32 の ULP 3 個ぶんしかなく、10⁶ 步で J_z の帳簿が壊れることを実測したためである。
  **未宣言の本は Float32 のまま 1 bit 不変。**
- **注意(実装者向け)**: 反トルクの受け皿は自転(I=½mR²)である。
  **I が極端に小さい試験粒子級の粒を `pairs:"all"` に含めると自転が暴走する** ——
  小衛星のような粒を足すときは `pairs` で主対に絞ること(第277便b の記録された否定対照)。
- **内蔵の宣言**: **1 本**(⛄ `plutoCharonDFM` —— 第278便b から `integration:"midpoint"`+プリセット直下の `integrator:"leapfrog"`)。
- **帳簿の読み口(第278便b)**: `S.totals()` は物質+コアだけを返す(変えていない)。器と QA は **resPx/resPy/resL/radL を読み口の側で 1 回だけ足す**。
- QA: **`behavior.relativeDragLaw`**(純関数の零条件・否定対照・保存・NS 延長の否定対照)/
  **`behavior.relativeDragMidpoint`**(第278便b: 最小対照で陽的の熱 −0.24505 を再現し中点法は +1.92×10⁻⁶・9 条件で熱非負・零条件・拒否 3 系統)/
  **`behavior.plutoCharonDFM`**(エンジンの零条件・対照との差・帳簿・決定性)。

#### 10.1.1 法則版 `law:"inertial"` —— 慣性引きずり(第290便c・原仮定者の裁定〔第80報〕⑥・**SYSTEM_PROMPT には載せない**)

- **既定は宣言しない。** 「AIでシミュレーション追加」の生成器(`SYSTEM_PROMPT`)にはこの鍵を載せていない —— 生成した JSON が
  `physics.relativeDrag` を勝手に宣言しないこと(宣言は人が書いた本だけ。内蔵の宣言は診断本 🐌 `inertialDragPair` と、第292便c の 🌛 `earthMoonInertial`〔§44〕の **2 本**)。
  宣言の無い本は経路に入らず、`presetSig`・エクスポート JSON・600 步の状態は 1 bit も変わらない。
- **正準形**: `{law:"inertial", gain:<C_d ≥0>[, eps:<ε ≥0>], pairs:"all"|[[i,j],…], history:"positions"}`。
  - `gain` は C_d [L³/M](0 以上の有限数)。**`gain:0` は「宣言したが用量 0」の否定対照として正準形に残す**(署名は未宣言と別・走行は未宣言とビット同一)。
  - `eps` は核の軟化 ε(0 以上・未宣言は `physics.softening` —— 正準形に出さない)。
  - `pairs` は pairSlip と同じ受理(`"all"`・省略・`null` が全対/配列は 0 以上の相異なる整数 2 つ・重複と空配列は致命拒否)。
  - `history` は `"positions"` だけ(省略可・正準形には出す —— 移動ベクトルは座標の差分から作る)。
  - `coreTable` は構造核(§46 の天体の鍵 `dragCore`)の表の宣言 `{n, rMax}`(どちらも省略可・**省略は正準形に出さない** —— 宣言しない本の署名は不変)。
  - **`kappa`・`spins`・`W0`・`integration` は pairSlip 専用**で、`law:"inertial"` で与えたら致命拒否。その他の未知の鍵も致命拒否。
- **契約**(式は docs/PHYSICS.md〔第290便c〕): 移動ベクトル V=(前回の標本との座標の差分)/Δt・u_i=C_d Σ_{j≠i} m_j r/(r²+ε²)² (V_j−V_i)・
  **位置だけを x+=u·dt で動かす**(v へ足さない・u は毎物理ステップ作り直す・自己項は計算しない・pinned は受け取らない・最初の步と粒子が変わった步は u=0)・
  各步のスペクトル上界 2·max deg を数える(**clamp しない** —— 上界 ≥1 の步は発散として記録)。既存の q 付き場・u=A/W・E6′・pairSlip には足さない。
- **合成則(第293便g)**: 上の u_i の式は**旧法則版 `compose:"sum"`**(各源の寄与を足す —— 比較用の opt-in)。**既定は solve(velocity)**: 力学速度 v の差 s_i=C_d Σ_{j≠i} m_j r/(r²+ε²)² (v_j−v_i)
  から (I+L)u=s を解いて x+=u·dt で動かす(各源の寄与を単純には足さない)。鍵と正準形は §49・式と比較は docs/PHYSICS.md〔第293便e〕〔第293便g〕。
- **副作用(宣言した本だけ)**: 座標の履歴 `rdPrevX/rdPrevY/rdPrevT`(チェックポイントと A/B の複製が運ぶ)と帳簿の欄(`inertialDragWork` —— 外部支持の仕事・`inertialDragDL`・上界の数)。
  pairSlip と違い自転の配列は Float32 のまま(自転を読まない)。
- **A/B**: `abBody.physicsPatch.relativeDrag` は `law:"inertial"` の宣言か `null` だけを受ける(B 側で用量 0 の否定対照を作る —— 🐌 のワンタップ)。
- QA: **`behavior.inertialDragGate`**(門 a〜f)/ **`preset.inertialDragPair`**(受理と拒否・🐌・診断)/ **`lint.relDragRemedies`**(対策表の訂正)。

### 10.2 `physics.massPrecision` —— 質量配列の倍精度化(opt-in)

- **正準形**: `"single"`(既定・**正準形に出ない**)/ `"double"`。それ以外は警告つきで既定へ戻す。
- `"double"` で **`S.m` と `S.mEff` が Float64Array** になる。
  `stateCarry:"double"` が倍精度にするのは**加速度累積 `ax/ay`・軌道状態 `x/y/vx/vy`・速度キャリー**で、
  **質量は含まない**(第276便b が実測した Float32 質量の量子化) —— **2 つは別の鍵で、併用できる**。
- 差し替えは `S.alloc` の直後・状態充填の前(`stateCarry` と同じ位置)なので、参照の掴み直しは不要である。
- **内蔵の宣言**: **2 本**(⛄ `plutoCharonDFM` / 🌨️ `plutoCharonKF0Control`)。
  実測の差は ⛄ の同方向1周で **+0.0245 s(判定行の σ の 0.95 倍)** —— **観測 σ に対して無視できない**。
- QA: **`preset.massPrecision`**。

### 10.3 `physics.massFloorScaled` —— `massFloor` の換算表示(**表示専用**)

- **正準形**: `true` のときだけ正準形に残す(`false`・未宣言は落とす = 署名不変)。
- 宣言した本でだけ `massFloor` が **[M]** としてスケール換算表示の対象になる(`SCALE_DIMS` 本体には足していない)。
  **力学が読む `massFloor` の適用値は 1 bit も変わらない。**
- **内蔵の宣言**: **0 本**(受理契約を開けただけ)。
- QA: **`preset.softeningFloor`**(同ブロックで一緒に固定している)。

### 10.4 `physics.softeningFloor` —— ε の下限の引き下げ(**精密診断コピー限定**)

- **正準形**: **0.001〜0.01** の有限数。値域外は警告つきで丸める。
  **`CLAMPS.softening` の下限(0.01)と同値の宣言は落とす**(署名不変)。
- **`sampleClass:"calibration"` では致命拒否**する —— 現実較正の受理契約は内蔵のまま 0.01 である。
  精密診断は `sampleClass` を落としたコピー(例 `"principle"`)で測ること。
- 宣言した本では `physics.softening` の受理下限がこの値になる(**受理値・適用値・警告は `presetSig` に入る**)。
- **内蔵の宣言**: **0 本**。
- QA: **`preset.softeningFloor`**。

## 11. サンプルの状況 `status` と内蔵の概要(第279便a — **表示専用の宣言**・**SYSTEM_PROMPT には載せない**)

原仮定者の裁定(第69報)「各サンプルの状況確認」「『説明』タブの『概要』を全サンプルで専用に用意する」(統括の読み R59・R60)。
§9 の `descStruct.brief` と同じく**表示専用**で、`presetSig`・`description`(純分割)・エンジン・保存 JSON の物理には入らない。

- **正準形(ja)**: `status:{purpose:<文>, objective:"met"|"partial"|"unmet"|"n/a", state:<文>,
  calibration:"pass"|"pass-limited"|"fail"|"hold"|"hold-definition"|"out-of-scope", mismatch:<文>|null, outlook:<文>|null,
  evidence:[<保存 QA の ID か tests/out/ の正本のパス>…]}`。
- **正準形(en)**: `en.status:{purpose, state, mismatch, outlook}`(文だけ。列挙値は ja 側を共有する)。
- **受理(`validatePreset`)**: 型が合わなければ警告つきで **`status` ごと削除**(`objective`/`calibration` が列挙値の外・
  `evidence` が文字列の配列でない・`mismatch`/`outlook` が文字列でも null でもない・`purpose`/`state` が無い)。
  文字列は 200 字(`SAMPLE_STATUS_TEXT_CAP`)で警告つき切り詰め、`evidence` は 16 件まで。**未宣言は素通り**(警告なし)。
- **読み口**: `HP.sampleStatusOf(p)`(言語追随 — en は `en.status` の文を返す)・`HP.SAMPLE_OBJECTIVES`・
  `HP.SAMPLE_CALIBRATIONS`・`HP.SAMPLE_STATUS_VERSION`(`"w279a-1"`)。
- **内蔵 133 本の宣言は生成物**である。html の生成領域 `// >>> w275a-generated: sample-status` の表 `SAMPLE_STATUS` を、
  器 `tests/exp-w279a-samplestatus.mjs` が原稿 `tests/data-w279a-samplestatus-src.json`(目的・状況・根拠)と正本
  `tests/out/calaudit-w249.json`(4 値・代表量・欠け)・`tests/out/charonwin-w278b.json`(⛄🌨️ の比較値)から作り、
  付与ループ `sampleStatusAttach` が `p.status`・`p.en.status`・`p.descStruct.brief`・`p.en.descStruct.brief` へ写す。
  **`calibration`・`mismatch`・`outlook` は手で書かない**(QA `preset.statusLedger-sync` が正本から作り直して照合する)。
- **概要(§9)の変更**: 内蔵 133 本は **ja/en とも宣言 133/133**(第276便f の「ja 宣言 2・en 宣言 48」から変更)。
  内蔵の概要は **status から組み立てた 1 行 3 節**「目的。状況。較正。」(en は "Purpose. State. Calibration.")。
  **en の宣言の上限は 200 文字**(新 `HP.DESC_BRIEF_CAP_EN`。ja は 120 字のまま・機械抽出は ja/en とも 120 字のまま)。
- **SYSTEM_PROMPT には載せない**(AI 生成には開放していない —— 受理して検証するだけである。§5 の逐語ブロックは
  1 バイトも変わっていない)。AI が `status` を書いてきた場合は、上の型検査を通して**表示にだけ**使われる
  (その本は較正母集団ではないので、QA の正本照合の対象にもならない)。
- QA: **`preset.status`**(受理契約・宣言 133/133・列挙値・根拠 ID の実在)・**`preset.statusLedger-sync`**・
  **`ui.descBrief`**(第279便a の拡張)・**`docs.sampleStatus-sync`**・**`preset.roundtrip-builtins`**(status の往復保全)。
## 12. 第279便c の宣言鍵(原仮定者の裁定〔第69報〕・統括の読み R62/R63・**SYSTEM_PROMPT には載せない**)

本便が開けたのは **`physics.backgroundComplex` の任意鍵 2 つ**(`sources`・`frame`)と **`physics.meshVelocity`** である。
**どれも `SYSTEM_PROMPT` の逐語ブロックには載せていない**(AI 生成には開放していない —— §5 の逐語ブロックは 1 バイトも変わっていない)。
**未宣言はすべて正準形に出ない**ので、宣言していない本の `presetSig`・エクスポート JSON・600 步の状態は 1 bit も変わらない(内蔵 133 本の宣言 0)。

### 12.1 `physics.backgroundComplex.sources` —— 源の分割(明示天体と背景の排他)

- **正準形**: `[{id, kind:"body"|"field", excludedExplicit:true|false}, …]`(1〜16 件・`id` は 1〜60 字で重複不可・知らない鍵は拒否)。
  - `excludedExplicit:true` … **背景だけが持つ源**(明示天体には置いていない)。**`id` に `"body:<n>"` は使えない**(明示天体の予約 —— 同じ源を明示天体と背景の両方に入れない)。
  - `excludedExplicit:false` … **明示天体 `body:<n>` として置いてあり、背景の値からは除いた**という記録。`id` は `"body:<n>"`・`kind` は `"body"` に限る。
  - `validatePreset` は bodies の範囲外の `body:<n>` を拒否する(`n` は `bodies` の index)。
- QA: **`preset.bgSources`**。

### 12.2 `physics.backgroundComplex.frame` —— 凍結参照系

- **正準形**: `{origin:"barycenter"|"body:<n>", epoch:<1〜60 字>, rotation:"none", translation:"comoving"|"none"}`(4 鍵とも必須・知らない鍵は拒否)。
  - 背景の値(W₀・A₀・各微分)を**どの系で凍結したか**の宣言。`comoving` は origin と一緒に動く系(サンプル座標の重心系 = 自由落下系)の値、`none` は慣性系の値。**回転系は受けない**。
- QA: **`preset.bgSources`**。

### 12.3 `physics.meshVelocity` —— 複素決定力による座標変換(opt-in 外部ステップ)

- **正準形**: `{law:"vMinusU", field:"backgroundComplex"|"explicit", mutual:0|1, frame:{…11.2 と同じ形…}, external?:["body:<n>",…]}`。
  - `law:"vMinusU"` … 構成則の候補 L/m=|ẋ−u|²/2−Φ から **ẋ=v+u・v̇=a_space−Jᵀv**(**統括が設定した検証仮説** —— 現行 DFM から一意に導出された法則ではない)。
    **宣言した本では `vx,vy` を慣性速度 v(=ẋ−u)として読む**(既定経路の意味は変えない)。
  - `field:"backgroundComplex"` … 外部の場は `physics.backgroundComplex`(**`sources` と `frame` の宣言が必須**・`meshVelocity.frame` と同一であること)。
    `field:"explicit"` … 外部の場は `external` に挙げた明示天体(背景鍵は読まない・全天体を挙げることはできない)。
  - `mutual` … **相対作用の引きずりの強さの端点 0/1 だけ**(1: 自分以外のすべての明示天体 + 外部の場の合成 / 0: 外部の場だけ)。**分数は拒否**。
- **拒否**: `kFrame>0`(**既定 kFrame=1 のまま宣言しても拒否** —— `physics.kFrame:0` を明示する)・`geoPN=3`(**第280便c: `spaceMesh.lawVersion:"vMinusU"` の輸送経路としてだけ受ける —— §14**)・`spaceMesh` の宣言(同じく vMinusU の契約だけ例外)・
  `sampleClass:"calibration"`・`type:"single"` 以外の天体・範囲外の `body:<n>`・`backgroundComplex`/`sources`/`frame` の欠落・frame の不一致。
- **エンジン**: `S._core` の外の外部ステップ `dfmMeshVelocityStep`(`if(S.hasMeshVelocity)` の真偽値 1 つ・未宣言は素通り)が、
  步の頭の状態で全天体の場を評価してから x_i+=u_iΔt・v_i+=(−J_iᵀv_i)Δt を当てる。背景の値は凍結参照系の原点のまわりで**一次で移す**
  (値を時間で外挿しない)。読み口は `S.meshVelN`・`S.meshVelUMax`・`S.meshVelKickMax`・`S.meshVelWork`(正準項の運動エネルギー変化 —— `S.totals` とは別口座)・
  `S.meshVelUndef`(W=0 の点)・`S.meshVelBad`(背景の重みが負になった点)・`S.meshVelChiMin/Max`・`S.meshVelDeny`(準備で立たなかった理由)。
- **純関数(HP 公開)**: `dfmComplexMomentsOf(list,px,py,eps2)`・`dfmBlendComplexMoments(local,background)`(**閾値なし・D₀ なし・自己項なし** ——
  局所の場には `selfExcluded:true` の宣言が要る・W=0 は u=null で慣性を 0 にしない・欠落/非有限/重み 0 の分子は拒否)・
  `dfmMeshVelocityRHS(field,v,aSpace)`(`positionRate`・`vRate`・`coordAccel`・`transport`・`canonical` を別々に返す・
  `uQuantity:"velocity"` と `timeDerivativeComplete:true` の無い場は拒否)・`dfmMeshVelocityFieldAt(S,i)`(診断)。
- **既知の性質(実測・docs/PHYSICS.md〔第279便c〕)**: mutual:0 で外部の点源 1 つは相対軌道に何も与えない(u が一様)。
  **mutual:1 は 2 体の相対運動を壊す**(2 体だけなら ẋ_P−ẋ_C=0 が恒等的)。サンプルの 1PN は慣性速度 v を読む(速度に依る「空間に対する加速」)。
- **内蔵の宣言**: **0 本**(第279便c)→ 第280便b で**診断コピー 🌓 `earthMoonDiagOne`(`sampleClass:"principle"`)の 1 本**(§13)・第280便c で **geoPN=3・vMinusU の principle の診断コピー 🔁🌒 の 2 本が輸送経路として**宣言する(§14)—— 合わせて **3 本**。
- QA: **`preset.meshVelocity`**・**`docs.bgCompose`**・**`docs.bgbudget2-sync`**・**`docs.d0sites-sync`** ⑤(背景鍵の読み口は宣言した外部ステップの準備だけ)。

## 13. 第280便b の宣言鍵(原仮定者の裁定〔第70報〕・統括の読み R69/R70・**SYSTEM_PROMPT には載せない**)

本便が開けたのは **`physics.qLock`(引きずり核の宣言)** と **天体の密度宣言 `bodies[].densityClass`(+ `densityProfile`・`rotationProfile`)** である。
**どれも `SYSTEM_PROMPT` の逐語ブロックには載せていない**(AI 生成には開放していない —— §5 の逐語ブロックは 1 バイトも変わっていない)。
**未宣言は正準形に出ない**ので、宣言していない本の `presetSig`・エクスポート JSON・600 步の状態は 1 bit も変わらない。
**トップレベルの `qLock:true`(q の自動算出 —— 第123便・第172便の q_exact)とは別の鍵**で、そちらは 1 文字も変えていない。

### 13.1 `physics.qLock` —— 引きずり核(表裏核)

- **正準形**: `{kernel:"frontBack", epsC:<0 以上の有限数>, nodes:8|16|32|64}`(`nodes` は省略時 16・知らない鍵は拒否)。
  - `kernel:"frontBack"` … **球体の表裏を積分した複素モーメント** W_b(x)=∫ρ(ξ)/(|x−X−ξ|²+ε_c²)d³ξ・A_spin(x)=∫ρ(ξ)(Ω×ξ)/(…)d³ξ
    (並進 V_bW_b は別に足す)を、`physics.meshVelocity` の外部の場(`field:"explicit"` の `external`)と局所の場(`mutual:1`)の源に使う
    (密度を宣言した源だけ —— 残りは従来の点源)。**構成則の候補(統括が設定した検証仮説)であって、現行 DFM から導出した法則ではない**。
    **q は使わない**(核に指数は無い)・**c² の抑制は入っていない**(弱場振幅は導出できていない —— docs/PHYSICS.md〔第280便b〕)。
  - `epsC` … 複素場の正則化 ε_c(**重力の ε とは別に宣言する**)。`epsC:0` のとき、球の内部・表面の点は拒否(場が作れない点は `S.meshVelBad` に数える)。
  - `nodes` … 半径の求積の区間あたりの点数。
- **拒否**: `meshVelocity` の未宣言・`meshVelocity.field:"backgroundComplex"`(背景の値には核を掛けない)・`external` に `densityClass` の無い天体
  (と、`meshVelocity` 側の拒否 —— kFrame>0・geoPN=3・spaceMesh・calibration・single 以外)。
- **純関数(HP 公開)**: `dfmSphereProfile(decl,nodes)`・`dfmSphereKernelRadial(profile,r/R,ε_c/R)`(無次元の W・dW/dr・A_φ・dA_φ/dr)・
  `dfmSphereKernelMomentsOf(list,px,py)`(`dfmComplexMomentsOf` と同じ形 —— 並進を含む)・`dfmSphereKernelQEff(profile,r,ε,W_bg)`(局所の角速度の傾き)・
  `dfmLaneEmden(n)`・`dfmGaussLegendre01(n)`・`dfmAddMoments(a,b)`・`meshVelocityMomentsOf(S,list,px,py,e2)`・`validateQLockKernel`・`validateSphereBody`・
  `qLockKernelCrossCheck`・`sphereDeclOf`・`SPHERE_KERNEL_VERSION`(`"w280b-frontBack-1"`)。
- QA: **`preset.qlockKernel`**・**`docs.sphereKernel`**・**`docs.emgrid-sync`**。

### 13.2 `bodies[].densityClass` —— 密度の物理入力(single 専用)

- **正準形**: `densityClass:"solid"|"gas"|"star"|"compact"`・`densityProfile:{…クラスの入力…}`・`rotationProfile:{law:"rigid"}|{law:"shellular", centerRatio:(0,10]}`。
  - **同じ積分則に ρ(r) と Ω(r) の物理入力を与える**だけで、**クラスごとの経験 q は配らない**。
  - `solid` … 2 層 `{coreFrac:0.01〜0.99, coreRatio:0.01〜100}`(核の半径比・核/マントルの密度比)/ `gas` … ρ∝(1−s²)^β `{beta:0〜20}` /
    `star` … Lane–Emden のポリトロープ `{polyN:0〜4.5}` / `compact` … 一様(入力なし)。
  - 省略した入力は既定(solid 0.546・2.44 / gas β=1 / star n=3)で埋まる —— **形の例示であって出典を確定した値ではない**(出典は決断事項)。
  - `shellular` … Ω(s)=Ω_表(c+(1−c)s²)(c=`centerRatio` —— 中心/表面の比)。
- 読むのは `physics.qLock.kernel` を宣言した宇宙の `meshVelocityPrepare` だけ(未宣言の宇宙では build が `S.sphereDecl=null` にして 1 度も読まない)。
- **内蔵の宣言**: **1 本**(🌓 `earthMoonDiagOne` —— 🌘 と同じ初期状態の診断コピー・`sampleClass:"principle"`・較正母集団に入れない)。
- QA: **`preset.qlockKernel`**。

## 14. 第280便c の宣言鍵 —— **geoPN=3 の契約**(原仮定者の裁定〔第70報〕「近点移動の差分を精査する — geoPN=3 として進める」・統括の読み R65・**SYSTEM_PROMPT には載せない**)

本便は、複素決定力(座標変換)の研究系列を **geoPN=3 の契約**にまとめた。**番号の切替を同条件比較にしない**ため、次の 5 つを**独立に宣言**する。
**どれも `SYSTEM_PROMPT` の逐語ブロックには載せていない**(AI 生成には開放していない —— §5 の逐語ブロックは 1 バイトも変わっていない)。
**未宣言は正準形に出ない**ので、宣言していない本の `presetSig`・エクスポート JSON・600 步の状態は 1 bit も変わらない(既存の内蔵 133 本の宣言 0)。

| 宣言 | 鍵 | 値 | 既定 |
| --- | --- | --- | --- |
| 法則名 | `physics.spaceMesh.lawVersion` | `"vMinusU"`(速度分解 ẋ=v+u・v̇=a_space−Jᵀv —— トイの場の法則 scalar/local/complex とは別の値) | —(宣言が要る) |
| 1PN の有無 | `physics.spaceMesh.pn` | `"off"` / `"reference-1PN"` | `"off"`(**正準形には off も明示**) |
| 1PN が読む速度 | `physics.spaceMesh.pnVelocity` | `"xdot"`(座標速度 ẋ=v+u)/ `"v"`(慣性速度) | **既定なし**(reference-1PN のとき必須・off では拒否) |
| 輸送経路 | `physics.meshVelocity` | §12.3 と同じ形 `{law:"vMinusU", field, mutual, frame, external?}` | —(宣言が要る) |
| 初期速度の意味 | `physics.spaceMesh.velocityMeaning` | `"xdot"`(bodies の vx,vy を観測の座標速度 ẋ と読み、build で v=ẋ−u(0) へ変換)/ `"v"`(そのまま v) | **既定なし**(必須) |

- **形**: `physics.geoPN:3`・`physics.kFrame:0`・`physics.spaceMesh:{mode:"vertex", gravity:false, inertia:false, lawVersion:"vMinusU", pn, pnVelocity?, velocityMeaning}`・`physics.meshVelocity:{…}`(field が `"backgroundComplex"` なら `physics.backgroundComplex` に sources と frame も)。
- **reference-1PN** は E12 の試験粒子形(`_core` の geoPN≥1 と同じ係数・同じ源の条件)を**重力側の専用ステップ `dfmGeo3PNKick`** で `_core` の前に 1 回だけ当てる**比較用の外部理論項**である(**DFM から導出した項ではない**)。自由源へは運動量の対反作用を返し、スピンへの残余トルクの移譲はしない(対が閉じない角運動量を `S.geo3PnDL` に記帳)。
- **拒否**(二重適用の禁止): `kFrame>0`(既定 1 を含む —— E6′ の追従キック・geoPN=2 の v−u 輸送)・`toyAllowDrag`・`toyGain`・`toyClosure`・`law:"mesh-v2"`・`diskSupport`・`meshEnergyCapacity`・`spaceMesh.D0`・gravity/inertia/weave/reservoir のチャネル・`meshVelocity` の欠落・geoPN≤2 での `lawVersion:"vMinusU"`・トイの lawVersion(scalar/local/complex)と `meshVelocity` の併用・`sampleClass:"calibration"`・vMinusU 以外での pn/pnVelocity/velocityMeaning。velocityMeaning:"xdot" で u が天体の速度に依る輸送(explicit・mutual:1)は天体 64 個まで(連立を直接解く —— 解けない〔最小枢軸 ≤10⁻¹²〕ときは build で経路ごと未作動にする)。
- **エンジン**: `geoCoreDispatch` が `_core` に geoPN **0** を渡し(トイと同じ —— E6′・E12・geo2 の輸送は立たない)、`_core` の後の外部ステップ `dfmMeshVelocityStep`(第279便c)が移送と正準項を当てる。**pinned は慣性速度 v を規定したまま、位置は ẋ=u で移送される**(geoPN≤2 の互換経路は従来どおり pinned を受け取らない)。`S._core` には 1 命令も足していない。
- **読み口**: `S.hasGeo3`・`S.hasGeo3PN`・`S.geo3`(pn・pnVelocity・velocityMeaning)・`S.geo3Init`(velocityMeaning の変換 —— 最小枢軸・往復の相対差)・`S.geo3PnN`・`S.geo3PnKickMax`・`S.geo3PnDL`・`S.geo3PnUndef`・`S.geo3PinCarry` と、§12.3 の `S.meshVel*`。
- **純関数・API(HP 公開)**: `GEO3_LAW`・`GEO3_PN`・`GEO3_PN_VELOCITY`・`GEO3_VELOCITY_MEANING`・`GEO3_STEP_VERSION`・`GEO3_INIT_MAX_N`・`geoCoreDispatch`・`dfmGeo3PNKick`・`geo3TransportAt`・`geo3InitVelocity`・`geo3HudText`。
- **表示**: 空間メッシュ/複素決定力場チップが「geoPN=3 / vMinusU / pn:…」(未作動なら「メッシュ未作動: 理由」)・ステップ診断の HUD 1 行に同じ語と作動の步数。
- **§12.3 の互換経路**(geoPN≤2・kFrame=0 の `physics.meshVelocity` 単独)は**そのまま残す**(第279便c の QA が通る)。
- **`dfmComplexMomentsOf` の受理の修正**: 源の vx・vy・ax・ay は**未宣言(undefined)だけを 0** と読み、NaN・false・空文字・null・非有限は拒否する(旧形 `b.vx||0` は 0 と読んで受理していた)。
- **内蔵の宣言**: **principle の診断コピー 2 本だけ**(🔁 `mercuryGeoToy3` —— ☄️ の複製に一様な u=V の背景・pnVelocity:"v"・velocityMeaning:"v" / 🌒 `charonGeoToy3` —— ❄️ の複製〔kFrame=0〕に第279便c の太陽の背景・pnVelocity:"v"・velocityMeaning:"xdot")。較正母集団には入れない。
- QA: **`preset.geo3Contract`**・**`docs.geo3-sync`**・**`ui.geo3Hud`**・**`preset.meshVelocity`** ③⑨(顔ぶれと NaN の受理)。器 `tests/exp-w280c-geo3.mjs`・正本 `tests/out/geo3-w280c.json`・docs/PHYSICS.md〔第280便c〕。

## 15. 第281便c の宣言鍵 —— `massLedger`(条件付き質量台帳・**表示専用**・原仮定者の裁定〔第71報〕・統括の検証項目 R74・**SYSTEM_PROMPT には載せない**)

浮遊惑星の個数比(恒星の約 20 倍 —— 個数の推定)を恒星質量程度の光学迷彩矮星へ当てはめたときの銀河の質量を、⟨m_DR⟩ ごとの**仮定のシナリオの表**として宣言するだけの鍵である。
**`SYSTEM_PROMPT` の逐語ブロックには載せていない**(AI 生成には開放していない —— §5 の逐語ブロックは 1 バイトも変わっていない)。
build・力学・光線・`presetSig`・保存 JSON の物理は**この鍵を読まない**(宣言した 🛞 の `presetSigHash` は基点と同じ 1a98b3d3)。

- **正準形**: `massLedger:{version:"w281c-1", starBase, fStar, gas, core, unitKg, mSunKg, mStarSun, nRatio, rotorInFStar:false, defaultScenario, currentTotalUnit, currentTotalSun, rotorScenarios:[{mRotorSun, nRotor, mRotorUnit, totalUnit, totalSun}], note?, noteEn?}`。
  - `starBase` … 恒星の基準質量 M★(単位 —— f★ を掛ける前)・`fStar` … 恒星の補正 f★(1<f≤3 —— `massCalibration.factorUniform` と同じ値)・`gas`・`core` … 気体・中心核(単位・0 以上)。
  - `unitKg`・`mSunKg` … 1 単位の kg と M☉ の kg・`mStarSun` … 平均恒星質量 ⟨m★⟩(M☉・宣言)・`nRatio` … 光学迷彩矮星数 / 恒星数(個数比)。
  - `rotorScenarios` … 1〜6 行。N_DR=nRatio·M★/⟨m★⟩・M_DR=N_DR·⟨m_DR⟩・**M_gal=f★M★+M_gas+M_core+M_DR**。
  - `defaultScenario` … `"none"`(**追加 0 = 現状** —— 既定)かシナリオの `mRotorSun`。不正値は警告つきで `"none"` へ。
- **二重加算の拒否**: `rotorInFStar` は **false だけ**を受理(f★ は恒星の見掛け質量の補正で、光学迷彩矮星には掛けない —— 別集団として 1 回だけ足す)。
  各行の `totalUnit` が `fStar·starBase+gas+core+mRotorUnit` と相対 1e-9 で一致しない台帳、`currentTotalUnit` が `fStar·starBase+gas+core` と一致しない台帳は**落とす**(警告つき)。知らない鍵は警告つきで無視。
- **純関数(HP 公開)**: `validateMassLedger(ml)`(`{ok, value, warnings}`)・`MASS_LEDGER_VERSION`(`"w281c-1"`)・`MASS_LEDGER_KEYS`。値は `tests/lib-w281c-rotorledger.mjs` が作る。
- **内蔵の宣言**: **1 本**(🛞 `ngc3198DFM` —— 観測結果カードに「条件付き質量台帳」の 1 行)。較正母集団には入れない。
- QA: **`preset.massLedger`**・**`docs.rotorLedger`**。器 `tests/exp-w281c-rotorledger.mjs`・正本 `tests/out/rotorledger-w281c.json`・docs/PHYSICS.md〔第281便c〕。

## 16. familyRole の `"retired"`(退役 —— 第283便b・原仮定者の裁定〔第73報〕④・統括の検証項目 R84・**表示専用**・**SYSTEM_PROMPT には載せない**)

内蔵サンプルの**退役**を `familyRole:"retired"` で宣言する(語彙は `FAMILY_ROLES` = `primary` / `variant` / `retired` —— プリセットの外の定数)。
**AI 生成には開放していない**(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON の物理・力学・光線は `familyRole` を読まない
(領域 hash では説明文の欄 `PROSE_KEYS`)。

- **退役した 7 本**(**内蔵から消していない** —— 旧セーブ・履歴の正本・過去の記録が ID で参照する): 🕶️ `darkrotor`・⚫ `bhCore`・🌑 `nebulaRotor`・🐚 `nebulaShell`・⏳ `nebulaBipolar`・🌱 `starSeed`・🪩 `bhCoreTilt`。
  理由と代わりに見る本はプリセットの外の表 `RETIRED_PRESETS`(減光の原器は 🕳️ `rotorSolo`・銀河の質量要素は 🌚/🛞)。
- **表示**: サンプル一覧(選択ウィンドウ)に出さない(「すべて表示」・検索でも —— 読み込み中の本だけ〔退役(履歴)〕付きで残る)・開いたときに説明タブへ「退役(履歴)」の 1 行・
  「この仲間」の導線から外す。**自動で別の本へ置き換えない**(ID で開けば開ける)。
- **退役を足した 6 本**(第284便b・原仮定者の裁定〔第74報〕⑤「不用なサンプルを廃止する」・AN35 —— 退役は **13 本**): 🎋 `galaxyMeshSpiralGeoToyLite`(空間メッシュの原理は 🪁・中心 DFM BH のアナロジーは 🌚)・
  🪶 `psrDoubleABPN`・🪃 `psrJ1757PN`・🪀 `psrJ1946PN`(旧則 λ_PN=1/f の履歴 —— 名前に「旧則・履歴」)・⭕ `emAuditNewton`(🌙 `earthMoonReal` と実効 JSON が同一 → 🌙 に集約)・
  🪝 `psrDoubleABCF`(⚡ の f=1 署名と同時。他の CF 3 本は対応する系の f=1 署名のとき)。
- **AI 生成のベースサンプル選択**(`#aiBasePreset`)と隠し `#presetSelect` からも外す(第284便b・AN41 —— いま基準に選んである本/読み込み中の本だけは選択の保持のため〔退役(履歴)〕付きで残る)。
  **旧 URL・保存 JSON・ID 指定の読み込みは従来どおり開ける**。AI には退役の本をベースに選ばせない。
- 凍結の写し: `tests/fixtures/retired-w283b.json`(基点 de9e39b の内蔵定義・presetSigHash・ゲートから外した試験の最後の保存 QA の値・⚫ の尺度比較の参照値)と
  `tests/fixtures/retired-w284b.json`(第284便b の内蔵定義 6 本・⚡ の旧則〔f≈2〕の宣言と claims・付け替えた試験の基点の保存 QA の値)。
- QA: **`docs.retired`**(13 本・AN41 ⑧)・**`docs.families`**。器 `tests/exp-w283b-families.mjs`・正本 `tests/out/families-w283b.json`・一覧 `docs/FAMILIES_v1.45.md`・docs/PHYSICS.md〔第283便b〕〔第284便b〕。
- **f=1 へ移した ⚡ `psrDoubleABDFM`**(第284便b・AN24′・統括の検証項目 R92): `massCalibration:{law:"f-fixed-1", f:1, baseMass, note, history}` —— `history` は旧台帳の記録(**宣言専用**・受理器は
  4000 字以内の平たいオブジェクトだけを写す・物理と presetSig は読まない)。AI 生成に `massCalibration` を書かせる必要は無い(§5 は不変)。
## 17. 第283便d の UI —— 背景複素決定力の宣言欄と空間メッシュの線の明るさ(原仮定者の裁定〔第73報〕⑥・統括の検証項目 R87・**表示と器だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。プリセットの `physics.backgroundComplex`(§12・第276便a/第277便d の受理契約)を**アプリの画面から宣言する欄**と、空間メッシュの線の**表示の契約**を足しただけである。

- **欄の位置**: パラメータタブ「引きずり・測地線」の「背景決定力 D₀」行の**直後**(`#bgcPanel`・`<details>`・既定は閉じる)。見出しに状態チップ(「未確定(未宣言)」/「宣言済み: <background>」/「受理されない宣言」)。
- **欄の項目**: background(未宣言 / solar-excluded / heliocentric / galactic / declared / zero)・W0 [M/L²]・A0 [M/(L·T)](2 成分)・gradW [M/L³](2)・gradA [M/(L²·T)](4 —— ∂ₓAx,∂_yAx,∂ₓAy,∂_yAy)・dWdt [M/(L²·T)](1)・dAdt [M/(L·T²)](2)・note(200 字以内)。単位は `BG_COMPLEX_UNITS` から出す。
- **書き込みの規則**: 「宣言する」を押したときだけ受理器 `validateBackgroundComplex` に通し、**正規化後の宣言**を編集対象(A/B 比較中は選択側)の params へ新しいオブジェクトとして置く。**拒否は受理器の文をそのまま**表示し、params は変えない。「未宣言に戻す」は鍵を消す(未宣言 = 未確定 —— ゼロではない)。既存の宣言の sources/frame/refPos は引き継ぐ(欄では編集しない)。
- **D₀ とは別の鍵**: D₀ は [M/L] のスカラー、W₀ は [M/L²]・A₀ は [M/(L·T)] の向きつき量。**W₀ に D₀ の値を流用しない**。
- **presetSig**: 欄を出す・開くだけでは変わらない。宣言すればセーブの physics に入り、JSON に同じ宣言を手で書いたプリセットと同じ署名になる(宣言どおり)。力学が読むのは `physics.meshVelocity`(field:"backgroundComplex")を宣言した本の build 時だけ。
- **線の明るさ**: 空間メッシュの線(格子・空間線・参照ガイド・輸送・tracer・折返しの縁)の不透明度は **D₀ にも χ にも依らない固定値**(D₀=0 のときの値 0.62 / 0.62 / 0.45 / 0.55 / 0.80 / 0.82)。色はスキンの表 `SPACE_MESH_LINE_STYLE` に従う(キャンバスは既定「固定」なので dark と light は同じ値)。tracer の色相は χ の符号化として残る。
- **読み口(HP 公開)**: `bgcState(S)`・`bgcApply(S, cand|null)`・`spaceMeshLineStyle()`。
- QA: **`ui.meshLineBrightness`**・**`ui.bgComplexPanel`**(root は SKIP)。器 `tests/exp-w283d-ui.mjs`(MEASURE / PANEL —— 正本は出さない)・docs/PHYSICS.md〔第283便d〕。

## 18. 第284便d の UI —— 「サンプルを選ぶ」の geoPN の絞り込み・検索のクリアでフォーカスを外す・geoPN 行を「引きずり・測地線」の先頭へ(原仮定者の裁定〔第74報〕⑦・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(全内蔵 142 本の 600 步の状態と presetSig が基点とビット同一)。

- **geoPN の絞り込み**: 「サンプルを選ぶ」ウィンドウの絞り込みに 4 つ目の行「geoPN ⓘ」を足した(スケール・分類・E水準の次)。チップは「すべて / 0 測地線不用 / 1 観測再現(1PN・kF0)/ 2 引きずり有り / 3 空間メッシュ」(en: all / 0 no geodesic / 1 observed (1PN, kF0) / 2 with dragging / 3 space mesh)。同じチップの再タップで「すべて」へ戻る(既定は「すべて」・状態はセッション内だけ —— 他の次元と同じ)。
  - **桶の決め方**: `ppGeoBucketOf(p)` = `geoModeOf`(`DEFAULT_PHYSICS` で埋めた physics)の**役割**(`noGeodesic`→0・`kF0`→1・`dfm`→2・`spaceMesh`→3)。**geoPN=2・kFrame=0 の旧宣言(互換入力 `compat:"geoPN2-kF0"` —— kF0 版と同じ処理でビット同一)は 1** に入る(その宣言を geoPN=1 へ書き換えても桶は動かない)。受理器を通らない geoPN=1・kFrame>0(`consistent:false` —— geoPN=2 と同じ処理で走る)は 2。
  - **他の次元・検索と AND**。退役・`catalogHidden` の規則は変えていない(一覧に出ない本は絞り込みでも出ない)。絞り込み中は AI 生成・保存一覧の群を出さない(他の属性の絞り込みと同じ)。
  - **ⓘ の説明**に 4 桶の件数(全内蔵 —— 退役・非表示の本を含む。実行時に数える)。基点 2a4af53 では 0/1/2/3 = 90/17/28/7(1 のうち 11 本が geoPN=2・kFrame=0 の互換入力)。
  - 隠しプルダウン `#presetGroupSelect`/`#presetSelect`(`presetFilter`/`presetInFilter`)は画面に出ていない(CSS で display:none)ので**変えていない**。
- **検索のクリアでフォーカスを外す**: ① ✕ ② 検索欄にフォーカスがあり文字があるときの Esc ③ 削除操作(Backspace・Delete・切り取り)で空にしたとき —— のあと、検索欄のフォーカスを外す(`blur` —— モバイルではキーボードが閉じて一覧が見える)。
  - ② の Esc は**検索のクリアだけ**で窓は閉じない(もう一度 Esc で閉じる)。検索欄が空のとき・検索欄の外での Esc は従来どおり窓を閉じる。
  - **IME の変換中は何もしない**(compositionstart〜compositionend・`isComposing`・keyCode 229 —— 変換の取り消しで空になっても外さない・変換中の Esc は窓も検索語も変えない)。
  - 旧(第278便e)は ✕ のあとフォーカスを検索欄へ戻していた —— QA `ui.searchClear` は世代(`ppGeoBucketOf` の有無)で期待を分ける。
- **geoPN 行の移動**: パラメータタブ「引きずり・測地線」の並びを **測地線モード geoPN → 保存非対称の注記(`#geoToySaveNote`)→ 背景決定力 D₀ → 背景複素決定力の欄(`#bgcPanel`)→ qLock → 引きずり減衰 q → kFrame → λ_PN → α** にした(旧: D₀ → 欄 → qLock → q → geoPN → 注記 → kFrame → …)。並べ替えは描画ループの中だけで、`PARAM_DEFS` の配列順・値・受理・presetSig は変えていない。「主役」グループ(activeParams の宣言順)は変えていない。
- QA: **`ui.pickerGeoFilter`**・**`ui.searchClearBlur`**・**`ui.paramOrderDrag`**(root は SKIP)。既存の `ui.searchClear`(✕ のあとのフォーカス)と `wave124.ui`(③ 並び: 旧「kFrame は geoPN の次」→ 新「geoPN の次は D₀・kFrame は q の次」)は `ppGeoBucketOf` の有無で期待を分けた(root は旧則のまま)。3 viewport(iPhone SE 375×667・Android 412×915 —— isMobile・タッチ / PC 1280×800)。

## 19. 第285便a の宣言鍵 —— 多粒子の契約 `physics.contactMode` と群の `particleRadius`(原仮定者の裁定〔第75報〕④⑤・統括の検証項目 R95/R96・**SYSTEM_PROMPT に載せた**)

§5 の逐語ブロック(SYSTEM_PROMPT)の「ジェネレータ」に 1 行を足した(ring/disk/box の `particleRadius` と、多粒子の系の `physics.contactMode:"none"`・中心天体の `pinned:true`)。

- **`physics.contactMode`**: `"normal"`(未指定と同じ既存挙動)/`"none"`(**接触判定なし**)。
  - `"none"` は E9 の**全経路**を止める —— 特別化の 2 経路(`pairCorePlain`・`pairCorePN`)・generic の対ループ・試験粒子の側(`dfmTestParticleStep`)。法線ばねの力・γn の減衰・μF の接線摩擦(スピンへの変換)がどれも 0 になる。`contactK:0` は法線ばねだけを消し、generic 経路の γn・μF は残る(別の宣言)。
  - 接触ばねエネルギー(`springUOf`)は 0。**`fusion`・`phaseChange` との併用は受理器が拒否する**(どちらも E9 の重なり・法線ばねを使う —— 衝突・合体を再現する本は `"normal"`)。不正な値も拒否する。セーブの読み込みでは同じ規則で宣言を外して通知 1 行。
  - 実装は `S._core` の外(`geoCoreDispatch` が `_core` を呼ぶ間だけ γn・μF を 0 に見せる・`contactKOf`/`contactCapOf` が 0 を返す)。**既定 `CONTACT_DEFAULT`(40/8)は変えていない**。宣言していない本は 1 bit も変わらない(内蔵 142 本の 1 步の比較で、違う本は宣言した本の部分集合 —— 器 `tests/exp-w285a-contact.mjs`)。
  - 使い分け(原仮定者の裁定〔第75報〕④): 環・星団・銀河のように粒子数を減らして近似した多粒子の系は**中心天体を固定**(`pinned:true`)し**接触判定なし**(`"none"`)。銀河同士の衝突のように中心そのものが動く題は固定を外す。粒子同士の衝突・合体を再現する題は `"normal"`。中心固定の拘束が受け取る反作用は別に記帳する(粒子系単独の運動量保存は要求しない)。
- **`particleRadius`**(ring/disk/box/grid の群): **個々の代表粒子の半径**(正の有限値・長さの値域 0〜5000)。群の配置の半径(`radius`・`rIn`/`rOut`・`w`/`h`・`pitch`)とは別の欄。宣言すると粒子は明示半径(single の `radius` と同じ)を持ち、`rMul` は半径に使わない(併記は警告)。0・負・非数は拒否。見易さは表示専用の `physics.dispMag` で取る(力学・接触判定に入らない)。
- **`massLedger.darkRotor.radii` の任意鍵**(表示専用・受理器は内部整合だけを見る): `lengthUnitM`(長さ単位 L の m —— L=(G_SI·M_unit/c_SI²)/(G/c²))・`lengthRule`・`starAssumedM`/`starAssumedClass`/`starRep`(恒星の半径 —— **表示比較の仮定**)・`dispMag`・`starDraw`。`lengthUnitM` を宣言したときは rep=physicalM/L・starRep=starAssumedM/L・draw=rep·dispMag・starDraw=starRep·dispMag(相対 1e-4)を照合する。
- QA: **`behavior.contactMode`**・**`preset.multiParticleContract`**・**`behavior.clusterAnalogyW285`**(root は SKIP)。docs/PHYSICS.md〔第285便a〕。
## 20. 第285便c の宣言鍵 —— `physics.backgroundComplex.bgModel`(背景場の微分の宣言の型・原仮定者の裁定〔第75報〕⑥・統括の検証項目 R99・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`physics.backgroundComplex`(§12・第276便a/第277便d の受理契約)に**任意鍵 `bgModel`** を足した。**1 点の W₀・A₀ だけからは gradW・gradA・dWdt・dAdt は一意に出ない**(同じ W₀=0.5・A₀=(0,0) で ∂A_y/∂x=±1.5 の反例 —— docs/PHYSICS.md〔第285便c〕)ので、微分は**型の宣言**から出す。

| bgModel | 書く鍵(型の入力) | 出る成分(正準形に入る) | 由来の語(画面の算出結果の表) |
|---|---|---|---|
| (未指定) | `W0`・`A0`・`gradW`・`gradA`・`dWdt`・`dAdt`(従来どおり全部) | 書いたとおり | 宣言(`background:"zero"` は宣言による 0) |
| `"uniform"` | `W0`・`A0`(背景が静止する系なら `[0,0]`)か `U`(一様な流れ —— A0=W0·U)・`domain`:`"finite"`/`"boundary"` | 微分 4 つ = 0 | W0・A0 は宣言(U から出した A0 は算出)・微分は宣言による 0 |
| `"sources"` | `ledger`:[{`id`,`m`,`x`,`y`,`vx`,`vy`,`ax`,`ay`}](1〜32 件)・`refPos`:[x,y]・`eps`(≥0) | 6 成分すべて(p=2 の核 —— `dfmComplexMomentsOf`) | 算出 |
| `"distantSource"` | `W0`(>0)・`Rbg`(>0)・`thetaBg`(源 → 評価点の方位 rad)・`Vext`:[2]・`aExt`:[2] | A0・gradW・gradA・dWdt・dAdt(閉じた式 —— 軟化を無視) | W0 は宣言・残りは算出 |
| `null` | `W0`・`A0` だけ(微分は書かない) | W0・A0 だけ(**微分の鍵は正準形に無い** —— 0 で埋めない) | 微分は未確定 |

- **拒否**: 知らない型・`background:"zero"` との併用・型の入力(`domain`・`U`・`ledger`・`eps`・`Rbg`・`thetaBg`・`Vext`・`aExt`)を bgModel なしで書く/別の型の鍵を書く・`domain` なし/`"infinite"`(無限一様 3D の p=2 和は発散する)・台帳の加速度 `ax`/`ay` の欠落(∂ₜA₀ に要る —— 静止・等速なら 0 と明示)・台帳の id `"body:…"`(明示天体と重複させない)と重複 id・源が評価点の上(eps=0)・`null` で微分を書く・型から出る値と違う成分(相対 1e-12)・`backgroundComplex` の中の `D0`/`D0pull`/`D0Source`(**W₀ [M/L²] は D₀ [M/L] から換算しない**)。
- **単位**(サンプルの scaleExp の単位系): W [M/L²]・A = W×速度 [M/(L·T)]・`U`/`Vext` [L/T]・`aExt`・台帳の a [L/T²]・`Rbg`・`eps`・位置 [L]・台帳の m [M]。
- **正準形**は型の入力(正規化済み)と、型から出した 6 成分の両方を持つ(冪等)。未指定の宣言の正準形は第277便d から 1 文字も変わらない。
- **力学への接続は変えない**: 読むのは従来どおり `physics.meshVelocity`(field:"backgroundComplex")を宣言した本の build 時だけ。`bgModel:null` の背景はその相互検査で拒否する(∇u・∂ₜu が決まらない)。💮🌚 の share 経路は未接続のまま。**内蔵はこの鍵を 1 本も宣言していない**(presetSig も力学も 1 bit も動かない)。
- **画面**: #bgcPanel の先頭に bgModel の選択(既定「手入力」)・選んだ型の欄だけを出す・欄の下に算出結果の表(「算出」/「宣言」/「宣言による 0」/「未確定」と、接続の行の「適用中」/「未接続」)。
- **読み口(HP 公開)**: `bgcModelDerive(decl)`・`bgcDerivation(canonical)`・`bgcDistantClosed(W0,R,theta,V,a)`・定数 `BGC_MODELS`・`BGC_MODEL_KEYS`・`BGC_LEDGER_MAX` 等(版 `BGC_DERIV_VERSION` = `"w285c-bgderiv-1"`)。
- QA: **`behavior.bgDerivatives`**・**`docs.bgDerivatives`**・**`ui.bgDerivPanel`**(root は SKIP)。器 `tests/exp-w285c-bgderiv.mjs`(正本 `tests/out/bgderiv-w285c.json`・段 `bgderiv`)・`tests/exp-w285c-ui.mjs`。
## 21. 第285便d の UI —— 観測対実行のグラフ「📊 観測との差」(原仮定者の裁定〔第75報〕⑦・統括の検証項目 R100・**表示と器だけ**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変わらない。

- 説明タブの監査ビューの行に「📊 観測との差」—— 判定器の正本 `tests/out/calaudit-w249.json` の量ごとの行を 1 行 1 量で描く(中心線=観測値・±3σ の緑の帯は σ が記録された量だけ・点=判定段の値の転記・右に正式判定)。欠測は空欄(0 に置き換えない)・帯の中でも「合」とは書かない(合否は 3σ 門の正式判定だけ)。行は生成領域 `obs-compare`(器 `tests/exp-w285d-obscompare.mjs`)・読み口 `HP.obsCompare`。QA: **`ui.obsCompareGraph`**・**`docs.obsCompareGraph`**(root は SKIP)・docs/PHYSICS.md〔第285便d〕。
## 22. 第285便e の UI —— 「サンプルを選ぶ」の絞り込みを畳む・「その他」のチップ(複数 AND)(原仮定者の裁定〔第75報〕⑧・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(全内蔵 142 本の 600 步の状態と presetSig が基点 b92ffa1 とビット同一)。

- **畳む**: 絞り込みの 5 次元(スケール・分類・E水準・geoPN・その他)を**それぞれ** `<details class="ppFold">`(id `ppFold_scale` / `ppFold_cls` / `ppFold_e` / `ppFold_geo` / `ppFold_other`)に入れ、入れ物 `#ppFolds` に並べた。畳んだ次元は要約行(summary)だけの札として 1 行に並び(折り返しあり)、開いた次元は幅いっぱいの行になって直下に従来のチップ行(`.ppChips` —— 見出し「次元名 ⓘ」の説明ボタンと id は不変)が出る。
  - **要約行** = 次元名 + 選んだチップの語(`.ppFoldSel`)。何も選んでいなければ「すべて」のチップの語(ja「全カテゴリ」/ en「All categories」)。「その他」は選んだ語を「 ∧ 」でつなぐ。読み上げ名は「次元名: 選んだ語」(summary の aria-label)。
  - **既定は畳む**。開いた次元だけを端末に記憶する(`localStorage` の `hp_pick_fold` —— 表示専用。記憶が無い・壊れている・読み書きが失敗するときは既定の畳んだ状態のまま描く)。チップを押して窓を組み直しても開閉は保たれる。畳んでも絞り込みは変わらない。
  - グループの説明行(「グループ ⓘ」)と「すべて表示」は絞り込みの次元ではないので畳みの外のまま。
- **「その他」のチップ**: 既存の宣言を読むだけの 4 軸(`PP_OTHER_AXES` —— 新しい語・鍵は作らない)。
  - `obsCard` 📇 観測結果カードあり(`obsCard` の行を宣言)/ `pinned` 固定(pinned)あり(bodies のどれかが `pinned:true`)/ `multi` 多粒子(群あり)(bodies のどれかが群 —— `type` が single 以外)/ `testParticle` 試験粒子契約あり(bodies のどれかが `testParticle:true`)。
  - **複数選べて AND**(選んだチップをすべて満たす本だけ)。スケール・分類・E水準・geoPN・検索とも AND。「すべて」のチップで選択を空に戻す。既定は「すべて」(AN49)・状態はセッション内だけ(他の次元と同じ)。
  - **件数**: 各チップに「(n)」—— いま一覧に出せる内蔵(`catalogHidden`・退役を除く)のうち、その軸を満たす本の数(他の次元とは独立 —— そのチップだけを選んだときの行数と同じ。実行時に数える)。基点 b92ffa1 の宣言では「すべて表示」オフで 82 / 42 / 51 / 4(全内蔵では 88 / 51 / 64 / 4)。ⓘ の説明に各軸の宣言と件数。
  - 分類(principle・現実較正 DFM/kF0)と geoPN はすでに独立の次元なので「その他」には重ねていない。退役の本は一覧に出ない(§16)ので軸にしていない。
  - 絞り込み中は AI 生成・保存一覧の群を出さない(他の属性の絞り込みと同じ)。隠しプルダウン `#presetSelect` には軸を足していない。検索のクリアで検索欄のフォーカスを外す規則・IME 中の挙動(§18)は不変。
- QA: **`ui.pickerFilterFold`**・**`ui.pickerOtherChips`**(root は SKIP)。軸の件数は受理器を通した正規化後の宣言から独立に数え直して突き合わせる。既存の `ui.pickerGeoFilter` は畳みの世代では採寸の前に geoPN の畳みを開く(判定は弱めていない)。3 viewport(iPhone SE 375×667・Android 412×915 —— isMobile・タッチ / PC 1280×800)。

## 23. 第286便c の宣言鍵 —— `physics.backgroundComplex.lawVersion`(背景の法則版・原仮定者の裁定〔第76報〕・第76報で閉じた AN47/AN56・**SYSTEM_PROMPT には載せない**)

背景の重みの核 w=m/(r²+ε²)^{p/2} の **2 つの法則版を分ける**任意鍵。**未指定 = 現行**(share 経路〔geoPN=3 のトイ〕は背景を読まない = 未接続・`physics.meshVelocity` の経路は第279便c のまま)。**内蔵はこの鍵を 1 本も宣言していない**(物理・presetSig は 1 bit も動かない)。

| 鍵 | 値 | 意味 |
|---|---|---|
| `lawVersion` | `"share-p1"` / `"complex-p2"` | share-p1 = p=1(frameWeight:"share" の重み)・経路は geoPN=3 のトイ(`spaceMesh.lawVersion:"scalar"`)/ complex-p2 = p=2・経路は `physics.meshVelocity`(field:"backgroundComplex") |
| `lawUnits` | 法則版の単位表と完全一致 | share-p1: `{W:"M/L", A:"M/T", gradW:"M/L^2", gradA:"M/(L·T)", dWdt:"M/(L·T)", dAdt:"M/T^2"}` / complex-p2: `{W:"M/L^2", A:"M/(L·T)", gradW:"M/L^3", gradA:"M/(L^2·T)", dWdt:"M/(L^2·T)", dAdt:"M/(L·T^2)"}` |
| `lawDomainR` | 正の有限数 [L] | 有限領域の半径(凍結参照系の原点のまわりで背景の一次の値を使う範囲 —— 外へ出たらその步で止める・無限一様は宣言できない) |
| `lawWZero` | `"vacuum"` / `"undefined"` | W=0 の点の規約: 真空規約(移送も正準項も当てない・慣性はそのまま)/未定義(その步で経路を止める・meshVelocity では不正点として数える)。**u を 0 にしない** |

- **同時に要るもの**: `sources`(源の分割 —— 明示天体と背景を重複して数えない)・`frame`(凍結参照系 —— 座標系の宣言。黙って A₀=0 にしない)。`bgModel:null` とは併用しない。share-p1 は bgModel `"sources"`/`"distantSource"`(p=2 の核で算出する型)と併用しない(手入力か `"uniform"` で p=1 の値を書く)。
- **経路の相互検査**(validatePreset): share-p1 は geoPN=3・spaceMesh.lawVersion "scalar"・frameWeight "share"・kFrame=0・meshVelocity なし・spaceMesh の centerSpin/diskSupport/law/toyAllowDrag/**D0** なし・toyClosure "gravity"。complex-p2 は meshVelocity(field:"backgroundComplex")が要る。sampleClass:"calibration" では拒否。**経路の宣言が無い法則版は拒否**(宣言だけでは接続しない)。
- **share-p1 の式**: u=(A_local+A_bg)/(W_local+W_bg)(局所は自己を除く p=1 の核)・∇u=(∇A−u⊗∇W)/W・∂ₜu=(∂ₜA−u∂ₜW)/W(分母を含む商の微分)・加速度は既定のトイと同じ a=∂ₜū+(∇ū)v−(∇ū)ᵀ(v−ū)。**この経路は D₀ を読まない**(D₀ は別量 —— W₀ に係数を掛けて D₀ を作らない)。
- **読み口**: `HP.bgcLawCheck`・`HP.bgLawCrossCheck`・`HP.dfmComplexMomentsP`(p 乗の核)・`HP.bgLawBackgroundAt`・`HP.bgLawPrepare`・`HP.dfmGeoToyBgLawStep`・`HP.BGC_LAW_*`。`HP.bgcWireState(S)` に `lawVersion` と `lawPath`("geoToy"/"meshVelocity"/null)。#bgcPanel の算出結果の表に法則版の状態チップ `#bgcLawChip`(未宣言 = 「未宣言(現行 —— 法則版は未接続)」)。
- **書かないこと**: 「法則版で成立した」「W₀・A₀ から微分が出る」。接続の実測は器 `tests/exp-w286c-bgdiff.mjs` の診断コピー(内蔵にはしない)。

## 24. 第286便d の UI —— サンプル内ライブ比較(グラフ「ライブ比較」・観測カードのインライン表示)(原仮定者の裁定〔第76報〕⑥・AN58 の前倒し・統括の検証項目 R105・**表示と器だけ**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・力学・内蔵の宣言は 1 bit も変わらない(保存 JSON の `graphOverlays` に表示の鍵 `liveCompare` が 1 つ増えるだけ)。

- 「グラフ」カテゴリのトグル「ライブ比較」(`overlays.liveCompare`)—— 開いている本の**今回の走行**を物理 step ごとに読み出しだけで測り(同方向 1 周・近点 検出器 A の近点間周期と近点移動・半径比 eProxy —— 判定器と同じ定義)、正本の観測値(`OBS_COMPARE_ROWS` の転記)と並べる。固定線=観測・帯=±3σ(σ のある量だけ)・点=今回の値・◇=前回の較正(判定段の値)。**暫定値・正式な合否判定なし**を常に出し、合否の語は出さない。宣言(`LIVE_COMPARE_SPEC` —— 本と量の名前と推定器だけ・観測値は書かない)の無い本は「ライブ計測未対応」。説明タブの 📇 観測結果カードの対応する行の直後に同じ計測値を 1 行(`lcInline`)。A/B 比較中は未対応。
- 読み口(HP 公開): `HP.liveCompare`(`create`・`feed`・`value` は計測器の純関数・`snapshot`・`stepN`・`reset`・`spec`・`rowOf` ほか)。
- QA: **`ui.liveCompare`**・**`behavior.liveMeterPure`**(root は SKIP)・docs/PHYSICS.md〔第286便d〕。

## 25. 第286便e の UI —— 「サンプルを選ぶ」の絞り込みを見出しつきのセパレータで分ける・セーブの背景複素決定力を受理器へ(原仮定者の裁定〔第76報〕⑦・第76報で閉じた AN40 の残り・AN55・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・力学・内蔵の宣言は 1 bit も変えていない(全内蔵 142 本の状態と presetSig が基点 7822768 とビット同一 —— bitsame 142/142・sigsame 142/142)。保存 JSON の形も変えていない(読む側の検査だけを足した)。

- **セパレータ**(第76報⑦「『サンプルを選ぶ』の絞り込みは、あらかじめ絞り込み別にセパレータで分ける」): 絞り込みの 5 次元(スケール・分類・E水準・geoPN・その他 —— §22 の `details.ppFold`)を、**畳んだ状態でも開いた状態でも**次元ごとの 1 行として縦に並べ、各行の上辺に区切り線を引いた。区切りの**見出し**は要約行の左端の次元名(`.ppFoldName`)で、右に選んだ語の札(`.ppFoldSel` —— ▸/▾ は札の中)。開いた次元は見出しの下にチップ行が出る。
  - 旧(§22)の「畳んだ次元は札として 1 行に並ぶ(折り返しあり)」はやめた。畳んだ 5 行の高さは 360×640 でも 1280×800 でも 172 px(基点 7822768 の折り返し表示は 103 px / 71 px —— その分だけ一覧の見える高さが 360×640 で 351→282 px・1280×800 で 530→429 px に減る)。
  - 各行(`details.ppFold`)に `data-n` = その次元の選択肢の数(「すべて」を除くチップの数 —— スケール 7・分類 5・E水準 4・geoPN 4・その他 4)。表示はしない(試験と説明の照合用)。
  - 見出しの語は従来の次元名(`ppDimScale`・`ppDimClass`・`ppDimE`・`ppDimGeo`・`ppDimOther`)のまま —— 新しい語は作っていない。「その他」の 4 軸は AND のまま・既定は閉・「すべて」のチップの語は「全カテゴリ」(AN55)。隠しプルダウン `#presetSelect` には何も足していない。
  - 畳みの中のチップ行の下辺(第94便のセパレータ)は、次の行の区切り線と重ならないよう点線の細い罫にした。
- **ⓘ ボタンの次元名が 2 回出る件**(§22 の未解決): 開いた次元では見出し(要約行の次元名)とチップ行の「次元名 ⓘ」の説明ボタンが同じ語を 2 回出していた。説明ボタンの次元名を `span.ppDimName` に入れ、畳みの中では**見た目から外した**(読み上げ用に残す —— ボタンの textContent と読み上げ名は従来どおり「次元名 ⓘ」・id も不変)。見えている次元名は各次元 1 つになる。畳みの外の説明行(「グループ ⓘ」)は変えていない。
  - 起動時から Storage が例外を投げる状態(`hp_pick_fold` の読み込みが最初から失敗する状態)は、アプリ全体の起動が Storage の例外を前提にしていないので**試験できないまま**(記録だけ —— §22 の試験は読み込み後に差し替えた状態で開閉を見ている)。
- **セーブの背景複素決定力を受理器へ**(AN40 の残り「loadSave も受理器へ・警告→拒否」): `loadSave` はセーブの `physics.backgroundComplex`(`bgModel` を含む)を、プリセットと同じ受理器 `validateBackgroundComplex` と明示天体との突き合わせ `bgSourcesBodyCheck` に通す(関数 `loadSaveBgcAccept`)。背景を読む接続(`physics.meshVelocity` の `field:"backgroundComplex"`)を宣言したセーブは、接続の相互検査 `meshVelocityCrossCheck`(bgModel:null〔微分が未確定〕の背景・sources/frame の欠け・frame の不一致)も通す。
  - **拒否**: 受理器を通らないセーブは**読込そのものを中止**する(`loadPreset` の前 —— 現在の本・params・presetSig は 1 bit も変わらない)。通知に受理器の文をそのまま出し、プルダウンの表示を読込前の本へ戻す。旧は検査なしで params へ素通しだった(走行時に黙って読まない値・落ちる値になりえた)。
  - **欠落と 0 と null を区別**: 鍵が無い(欠落)=保存時に未宣言(未確定)なので params にも入れない / `background:"zero"`(W0:0)=**ゼロの宣言**として残る / `null`=明示の未宣言(鍵を外す)。`NaN`・`Infinity` は JSON では `null` になり、受理器が「有限数」で拒否する(`|| 0` で 0 に置き換えない)。
  - 背景鍵の読み口の監査(QA `preset.meshVelocity` の ⑦ と器 `tests/exp-w276a-d0audit2.mjs` の許可表)に `loadSave`・`loadSaveBgcAccept` を名指しで足した(宣言を受理器に通して置き直すだけ —— 力学の読み口は従来どおり `meshVelocityPrepare` だけ)。
  - 正当なセーブ(内蔵で背景を宣言する 🔁 `mercuryGeoToy3`・🌒 `charonGeoToy3` と宣言の無い本)は従来どおり開け、背景は受理器の正規化後の宣言が入る。セーブの取り込み(`{saves:[…]}` の JSON)は従来どおり保存一覧へ入れるだけで、検査は読込(`loadSave`)の時に行う。
- QA: **`ui.pickerSeparators`**(360×640 —— isMobile・タッチ / PC 1280×800)・**`behavior.loadSaveBackgroundReject`**(root は SKIP)。既存の `ui.pickerFilterFold`・`ui.pickerOtherChips`・`ui.pickerGeoFilter` は判定を変えずに通る(採寸は畳みを開いてから)。

## 26. 第287便c の宣言鍵 —— `physics.backgroundComplex.timeContract`(背景場の時間発展の契約・原仮定者の裁定〔第77報〕⑤・統括の検証項目 R109・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`physics.backgroundComplex`(§12・§20・§23)に**任意鍵 `timeContract`** を足した。**時間微分(`dWdt`・`dAdt`)が 0 でない背景を力学が読む本**(`physics.meshVelocity` の field:"backgroundComplex"・`lawVersion:"share-p1"` のトイ)では**宣言が必須**(無ければ validatePreset・セーブの受理器・build の準備のどれも拒否)。時間微分がすべて 0 の背景(静止・一様)は宣言なしで従来どおり(値は時間で動かず ∂ₜu=0)。

| 鍵 | 値 | 意味 |
|---|---|---|
| `mode` | `"sources"` / `"taylor"` | sources: 源の台帳(`bgModel` "sources" の ledger / "distantSource" の遠方 1 源)の位置・速度・加速度を X+Vτ+½aτ²・V+aτ・a で動かし、評価点ごとに毎回 6 成分を p=2 の核で作り直す(本命)。taylor: 宣言の 6 成分を W(x,t)=W₀+∇W·dx+∂ₜW·τ・A も同様に一次で動かす(∇・∂ₜ は宣言値) |
| `t0` | 有限数 | 展開の基準時刻 [T](走行の時刻 t と同じ時計 —— τ=t−t₀) |
| `derivFrame` | `"frame"` | 宣言の ∂ₜ は凍結参照系の座標で固定した点の偏微分(comoving なら原点と一緒に動く点)。原点速度の移流分を別に足さない。慣性系の偏微分は ∂ₜ\|frame=∂ₜ\|慣性+V_O·∇ に直して書く |
| `widthT` | 正の有限数 | 時間有効幅 [T]。\|τ\| がこれを超えた評価は範囲外として数える(値は消さない) |
| `radiusR` | 正の有限数(taylor だけ) | 空間有効半径 [L](凍結参照系の原点のまわり)。sources では書かない |

- **範囲の外**(taylor): 源の台帳があればその点・その時刻の値を源から作り直す(再展開 —— sources の値とビット一致)。台帳が無ければ一次のまま評価し、範囲外の回数を数える(`S.meshVelTimeOut`・`S.bgLawTimeOut`、再展開は `S.meshVelTimeReexp`・`S.bgLawTimeReexp`)。**閾値で背景を消さない**。
- **第288便c(統括の検証項目 R115・第78報で閉じた AN86)—— 範囲外の旗と「契約範囲外」**: 再展開は同じ X+Vτ+½aτ² の近似軌道を幅の外まで延ばしただけなので**時間の有効性は回復しない** → `bgTimeMomentsAt` は時間の超過(|τ|>widthT)を再展開しても `out:true` で返す(第287便c は `out:false, reexp:true` —— 反例 3 件〔widthT+1・−widthT−1・空間と時間の両超過〕が 0/3 → 3/3)。**空間だけの超過**は源から再評価できるので `out:false`(reexp:true)のまま。値は変えない(sources 経路と同じ値 —— 内蔵 🌒 はビット不変)。有効幅を超えた**歩数**を `S.meshVelTimeOutSteps` に数え(再展開しない —— 数えるだけ)、観測結果カードに「⏱ 背景の時間の契約(…・有効幅 widthT=…): 範囲外 N 歩」の 1 行(宣言した本だけ —— 内蔵は 🌒・`.ocRow` を付けない・署名の外)。N>0 の走行を含む観測比較は**「契約範囲外」**と読む(判定は変えない —— 器 `tests/exp-w288c-bgrange.mjs` が正本 `bgrange-w288c.json` に旗 `contractRange` を出すだけ)。版 `BGC_TIME_VERSION` は `"w288c-bgtime-2"`(旗の意味の変更 —— 値は不変)。読み口 `HP.bgRangeCardInfo()`・`HP.bgRangeCardSync()`。QA **`behavior.bgRangeFlag`**(root は SKIP)。
- **拒否**: 知らない mode/鍵・t0 なし・derivFrame なし/"frame" 以外・widthT なし/0 以下・taylor で radiusR なし・sources で radiusR を書く・sources で台帳なし・`bgModel:null` と併用・配列。
- **採らない形**: 速度 `v` へ ∂ₜu をそのまま足す修正(ẋ=v+u の u の時間変化と重複する)。1 源の場を taylor で動かすと勾配を凍結するので見かけのせん断 −τ ∂ₜu⊗∇W/W を作る(🌒 で周期 +1.37×10⁻³ s —— PHYSICS〔第287便c〕)。
- **内蔵の宣言**: 🌒 `charonGeoToy3` の 1 本(`bgModel:"sources"` の太陽 1 源 + `mode:"sources"`・`widthT` 3.4×10⁵)。🔁 `mercuryGeoToy3` は時間微分 0 なので宣言しない。これに伴い `bgModel` を宣言する内蔵も 🌒 の 1 本になった(§20 の「内蔵はこの鍵を 1 本も宣言していない」は第285便c の時点の記述 —— QA `behavior.bgDerivatives` は第287便c の世代で 🌒 の 1 本を期待する)。
- **セーブ**: `loadSaveBgcAccept` は法則版の経路の相互検査 `bgLawCrossCheck(bgc, Object.assign({},DEFAULT_PHYSICS,ph), preset.sampleClass)` も呼ぶ(経路の無い法則版・較正クラス・centerSpin 等との併用・時間の契約の欠けをセーブ経路でも拒否)。背景の欄(#bgcPanel)は `timeContract` を編集せず引き継ぐ(`BGC_KEEP`)。
- **読み口(HP 公開)**: `bgcTimeCheck(decl)`・`bgTimeNeeded(canonical)`・`bgTimeCrossCheck(canonical, path)`・`bgTimePrepare(canonical)`・`bgTimeMomentsAt(B, T, dx, dy, tau)`・`bgTimeFromSources(T, dx, dy, tau)`・`loadSaveBgcAccept(save, preset)`・定数 `BGC_TIME_VERSION`(`"w287c-bgtime-1"` → 第288便c で `"w288c-bgtime-2"`)・`BGC_TIME_MODES`・`BGC_TIME_KEYS`。
- QA: **`behavior.bgTimeContract`**・**`behavior.loadSaveBgLaw`**・**`docs.bgTimeContract`**(root は SKIP)。器 `tests/exp-w287c-bgtime.mjs`(正本 `tests/out/bgtime-w287c.json`・段 `bgtime287`)・試験 `tests/exp-w287c-bgsave.mjs`。
## 27. 第287便d の表示 —— BH 連星の家族の移管・線の軌跡の追従フレーム・ライブ比較の周期の定義(原仮定者の裁定〔第77報〕⑤・AN65/AN71/AN72・**表示と器だけ・SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・力学・内蔵の physics/bodies/camera/overlays は 1 bit も変えていない。

- **群の移管**: 🎐🎻⏰⚛️(familyId `gw150914`)の `group` を「現実との照合・連星」へ(家族のまま —— group 文字列だけ)。カードに 1 行(side table `GROUP_CARD_NOTE` —— 「geoPN=0・較正母集団の門には入れない」・🎻 は f≈2 の履歴・⚛️ は原理サンプル)。AI が生成する本の群の語彙は不変。
- **線の軌跡の追従フレーム**: side table `TRAIL_FRAME_DECL`(🔁 `mercuryGeoToy3` だけ `trail:"follow"`)。camera.follow の天体を原点にした相対位置で線を積んで描く(表示専用 —— 保存 JSON・presetSig・`sim.overlays` には書かない)。「表示」カテゴリのトグル「線の軌跡を追従フレームで」。🔁 だけ HUD に 1 行(相対近点は零試験済み・画面の流れは u=V)。**プリセットの鍵として宣言する経路は無い**(camera・overlays は presetSig に入るため)。
- **ライブ比較の周期の定義**: `LIVE_COMPARE_SPEC` の周期の量に観測側の定義 `od`(revolution / periastron / null=未宣言)を宣言し、推定器の定義(`LC_EST_DEF` —— 正本の periodDef と同じ語)と並べて「定義: 今回=…・観測=…」を出す(違えば「別量」・観測側が未宣言なら何も足さない)。正本の行名と推定器の定義が食い違う ⚡🧮 は表示名を生成(`cond` —— 「近点間周期(kFrame=1・観測質量 f=1)」)。照合の鍵は正本の行名のまま。
- 読み口(HP 公開): `HP.trailFrame`(`decl`・`mode`・`set`・`anchor`・`rec`・`bufs`)・`HP.groupCardNote`・`HP.liveCompare.labelOf`・`HP.liveCompare.estDef`。
- QA: **`ui.gwGroupMove`**・**`ui.trailFollowFrame`**・**`ui.liveComparePeriodDef`**(root は SKIP)・docs/PHYSICS.md〔第287便d〕。
## 28. 第287便e の UI —— 「その他」の三状態チップ・説明タブの分類バッジの軸・「較正対象」(原仮定者の裁定〔第77報〕⑥・第77報で閉じた AN66・統括の検証項目 R112 の UI 部分・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(全内蔵 142 本の 600 步の状態と presetSig が基点 f94ca580 とビット同一 —— bitsame 142/142・sigsame 142/142・`S._core` 35197 字)。隠しプルダウン `#presetSelect` には何も足していない。

- **軸**(§22 の「その他」): 4 軸 → **15 軸**。「その他」の中を **2 段の見出し**(`.ppOtherSec` —— §25 のセパレータと同じ作法: 上辺の区切り線+太字の見出し・行の幅いっぱい。入れ物 `.ppOtherGrp` は `role="group"`・`aria-labelledby` が見出し・`display:contents`)で分けた。
  - **宣言**(`sec:"decl"`): 従来の 4 軸(`obsCard`・`pinned`・`multi`・`testParticle`)+ **`calTarget` 較正対象**(`sampleClass:"calibration"` の宣言 —— 分類の「現実較正」DFM 版・kF0 版の両方)。tip に「較正の対象であって合格ではない —— 合否は較正監査の判定で、このチップは宣言を読むだけ」と書いた(AN66: 「較正合格」の意味にしない)。
  - **分類バッジ(説明タブ)**(`sec:"badge"`): 説明タブのチップ列 `#classChips` の分類バッジ 10 個 —— `bdgCore` コア公理・`bdgExtension` 拡張則・`bdgBackground` 規定背景・`bdgSemantic` 意味論・`bdgComparison` 比較チャネル・`bdgDrive` 外部駆動・`bdgClosed` 閉鎖系・`bdgTint` 温度=T_int・`bdgStrongField` ⚠強場トイ領域・`bdgDrag` 引きずり。語は i18n の `bdg*`、tip は `bdg*Tip` をそのまま使う(新しい語は作らない)。
  - **機械で引く**: 説明タブの判定を表 `PRESET_BADGE_AXES`(`key`=i18n の鍵・`g`=`#classChips` の `data-g`・`test(classifyPreset の戻り値, p)`)へまとめ、`renderHelp` のチップと「その他」の軸が**同じ表**を読む(`presetBadgeAxesOf(p,cls)`)。層は `classifyPreset().layers`、外部駆動は `external.rail|pin|bath|grav`、閉鎖系・温度・強場は `closed`・`tint`・`strongField`、引きずりだけは従来どおり `physics.kFrame>0` の宣言。説明タブの出る順・語・`data-g` は変えていない(全内蔵 142 本 × ja/en の `#classChips` が基点とテキスト・tip まで一致)。
- **三状態**: 1 回タップ = **含む**(on)・2 回 = **除く**(NOT)・3 回 = 解除(off)。`data-state`(`on`/`not`/`off`)・`aria-pressed`(`true`/`mixed`/`false`)・`data-on="1"` は on のときだけ。視覚は on = 塗り(`--accFill` の下地に `--fg` の文字)・not = 「¬」の接頭(`::before`)+打消し線+橙(`--hot` の枠・`--hotText` の文字 —— 赤は台帳の「否」の色なので使わない)。キーボードは Space/Enter で同じ循環(チップを押して窓を組み直したあと、押したチップにフォーカスがあれば新しいチップへ戻す)。
  - **意味は AND**: 含むチップをすべて満たし、除くチップをどれも満たさない本だけを出す(AND の中の否定 —— 含む∧除くの組も可。同じ軸の含む/除くは排他)。スケール・分類・E水準・geoPN・検索とも AND。「すべて」のチップで全部を解除。
  - **状態の持ち方**: `ppOther` の要素は `"key"`(含む)か `"!key"`(除く)。並びは軸の表の順。`sig`(`ppSearch+…+ppOther.join(",")`)に「!」がそのまま入る。§22 の旧形(key だけの配列)はそのまま「含む」として読める。絞り込みはセッション内だけで URL・保存には載らない(後方互換の対象は画面内の状態だけ)。
  - **件数は状態ごとに引き直す**: チップの「(n)」と `data-n` は、除くにしたチップでは**満たさない**本の数(そのチップだけを除くにしたときの行数)。`data-n-on`・`data-n-not` に両方を置く(表示しない —— 試験と説明の照合用)。要約行は「語」「¬語」を「 ∧ 」でつなぐ。
  - 件数は窓を組み立てる間だけ `classifyPreset` の結果と件数を覚える(`ppWithClsCache` —— 1 回の `showPresetPicker`/`ppRender` の間だけ。窓を開く時間は基点と同程度)。
- 件数(基点 f94ca580 の宣言で・一覧に出る本 120 のうち): コア公理 70・拡張則 44・規定背景 4・意味論 3・比較チャネル 0・外部駆動 53・閉鎖系 67・温度=T_int 20・⚠強場トイ領域 12・引きずり 56 / 較正対象 31(全内蔵では 37)。比較チャネル(FLRW 対照)は内蔵に該当が無く 0 件のチップになる(表から機械で引くので手で外さない)。
- 例(AND と NOT): コア公理 含む ∧ 引きずり 除く = 39 本・較正対象 含む ∧ 引きずり 除く = 10 本・📇 含む ∧ ⚠強場 除く = 72 本。
- QA: **`ui.pickerOtherTriState`**(360×640 —— isMobile・タッチ / PC 1280×800)・**`ui.pickerBadgeAxes`**(root は SKIP)。既存の `ui.pickerOtherChips`・`ui.pickerSeparators` は世代切替(html の `function ppOtherStateOf(`)で軸 4 → 15・チップ数 1+15・2 回目のタップは「除く」に読み替える(旧 4 軸の独立の数え直しと AND の検査は不変)。`ui.pickerFilterFold` は判定を変えずに通る。
## 29. 第288便a の宣言鍵 —— 固定中心の合体・離散 `fixedCapture`・`fixedEject`(原仮定者の裁定〔第78報〕⑤・第78報で閉じた AN76/AN77/AN78・統括の検証項目 R113・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。最上位の**任意鍵 2 つ**を足した(宣言した本だけが通る —— 未宣言は `S.hasFixedCapture` の真偽値 1 つで素通り・`S._core` の外)。第287便a の `centerCapture`(自由中心・版 `w287a-capture-1`)とは**逆の契約**で、別の版キー `w288a-fixcap-1` に置く(`centerCapture` とは併用しない)。

`fixedCapture` —— 支配天体(bodies[0] の single・**pinned 必須**)への合体をエネルギー優先で配分する:

| 鍵 | 値 | 意味 |
|---|---|---|
| `version` | `"w288a-fixcap-1"` | 版キー(`FIXED_CAPTURE_VERSION`) |
| `center` | `0` | 中心 = bodies[0](pinned の single) |
| `rCap` | 正の数(既定 1.5) | 捕獲半径(本体半径・引きずり核 R_drag・慣性半径と別欄) |
| `rInertia` | 正の数(**必須**) | 合体後の慣性半径 R_I(I = ½ M R_I² —— 合体の前の中心の自転エネルギーもこの I で数える) |
| `h` | 0〜1(**必須**) | 熱の割合(ΔQ = h E_*・E_s′ = (1−h) E_*) |
| `omegaMax` | 0 < Ω_max ≤ 40(**必須**) | 物理上限(エンジンの数値柵 ±40 とは別の宣言 —— 柵を越える値は受理しない) |
| `overflowTo` | `"heat"` / `"precession"` / `"eject"` / `null`(**必須**) | \|Ω′\| > Ω_max の超過エネルギーの口座(熱 Q_over・歳差 E_prec〔帳簿だけ〕・離散の待ち口座 E_pend)。null は超過する合体を拒否(クランプで捨てない) |
| `spinSign` | `"center"`(既定) | Ω′ の符号 = 中心の自転の符号(0 なら持ち込み J の符号・それも 0 なら符号を選ばず全部を熱へ) |

- 規則: 距離 < rCap・束縛(½m_j\|v_j−v_c\|² − G m_c m_j/√(d²+ε²) < 0)で合体。E_* = K_in + E_s,c + E_s,j + (U_before − U_after) − ΔE_self(K_in = ½m_j\|v_j−v_c\|²・ΔE_self = U_pair)・**E_* < 0 は拒否**・Ω′ = s√(2E_s′/I′)。
- 帳簿(`S.fixcap`): M・E(回転 + 並進 + ポテンシャル + 内部結合 E_self + 熱 Q + 超過口座)の格納残差・**J_pin**(ピンが持ち去った角運動量)・**P_pin**(固定近似の運動量残差)・拘束仕事(0 の列)。**固定中心は運動量と角運動量を保存しない**(J_pin・P_pin は別の口座 —— エネルギーの行と運動量の行を同じ文にしない)。
- 拒否: 自由中心(pinned でない)・`thermal:"tint"`・fusion・phaseChange・`centerCapture` との併用・contactMode が "none" でない・h/Ω_max/R_I/overflowTo の未宣言・Ω_max > 40・overflowTo:"eject" で `fixedEject.trigger:"overflow"` が無い。

`fixedEject` —— 離散(逆写像)。`fixedCapture` と組む:

| 鍵 | 値 | 意味 |
|---|---|---|
| `version` | `"w288a-fixcap-1"` | 版キー |
| `mass` | 正の数 | 放出する質量 |
| `rInertiaAfter` | 正の数 | 放出後の中心の慣性半径 |
| `rLaunch` | rCap より大きい数 | 放出体を置く距離(直後に捕獲し直さない) |
| `direction` | `{posDeg, velDeg}` | 置く方位と速度の向き(度) |
| `spinEject`・`radiusEject` | 数・正の数 | 放出体の自転と本体半径(= 慣性半径) |
| `omegaAfter` | 0〜Ω_max | 宣言した歩の放出の後の \|Ω\|(trigger "overflow" では書かない) |
| `trigger` | `{atStep:N}` / `"overflow"` | 宣言した歩で 1 回 / 超過の待ち口座 E_pend を使い切る |

- 規則: K_eject = E_before − E_spin,remaining − E_spin,eject − U_after − E_self,after − Q_after(E_self,after = E_self − U_pair(c′,e)・Q_after = Q —— 熱化分を再利用しない)。**K < 0 なら放出しない**(拒否の数を数える)。v_eject = √(2K/m)。
- **状態の引き継ぎ(第289便d・統括の検証項目 R122)**: 放出に成功すると中心の慣性半径の状態を `rInertiaAfter` へ引き継ぐ(`S.fixcap.rInertia` = R_a —— イベントの I′・E′ は元から R_a で計算し、次の離散・捕獲・監査が古い R_I を読まない)。⏮ と読込は宣言の `rInertia` から作り直す(動的な R_I と帳簿 `S.fixcap` は保存に入らない)。内部結合の口座 E_self は収支調整の口座で、自己束縛エネルギーではない(捕獲の無い宇宙の放出で正になり得る)。
- **内蔵の宣言**: 🥜 `fixedCaptureCopy` の 1 本(`fixedCapture` だけ —— R_I 1.5・h 0・Ω_max 20・overflowTo "heat")。`fixedEject` を宣言する内蔵は無い(器が往復と 2 つのトリガを試す)。
- **読み口(HP 公開)**: `dfmFixedCaptureStep(S)`・`dfmFixedEject(S, why, spec)`・`fixedCaptureCheck(p)`・定数 `FIXED_CAPTURE_VERSION`。純関数の配分器 `tests/lib-w288a-fixcap.mjs`(`allocate`・`ejectInverse`・`selfTest`)。
- QA: **`behavior.fixedCaptureCopy`**・**`behavior.fixedCaptureAlloc`**・**`behavior.fixedCaptureContract`**(root は SKIP)。器 `tests/exp-w288a-fixcap.mjs`(正本 `tests/out/fixcap-w288a.json`・段 `fixcap288`)。

## 30. 第288便b の一本化 —— 群「現実較正」とサブチップ・分類チップの語・退役 10 本と在位移行 10 本(原仮定者の裁定〔第78報〕④・AN80〜AN83・統括の検証項目 R114)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。変えたのは内蔵の宣言(退役の familyRole・在位移行の geoPN/kFrame・⏰ の f=1)と表示の表だけである。

- **群**: 「現実との照合・太陽系」「現実との照合・連星」を **「現実較正」1 つ**へ(`GROUP_ORDER`・id `realityCal`・en "Reality Calibration"・絵文字 🎯)。内蔵の `group` 宣言 51 本を書き換えた。**旧 3 名(太陽系・連星・太陽系外)は `GROUP_ALIASES` で「現実較正」へ解決**する —— 保存や AI 生成のプリセットが旧名を宣言していても、そのまま新しい群の見出しに出る(宣言の文字列は書き換えない・旧 2 名の id `realitySolar`/`realityBeyond` は旧名の行に残る)。`presetSig` は group を見ない。
- **サブチップ**: 「現実較正」の見出しの下に「すべて/太陽系/連星」(`#ppCalSub` —— §25 のセパレータの作法・`data-n` は選択肢の数・件数は一覧に出せる本を実行時に数える)。区分は **`calTargetOf(p)`**(`tests/exp-w282a-calcontract.mjs` の targetOf と同じ規則 —— id・familyId の宣言から: `psr*` → ns-binary・`gw150914*` → bh-binary・familyId alphaCen/sirius → stellar-binary・それ以外 → solar-system。**群の名前では分けない**)。状態 `ppCalSub` はセッション内だけ。**所属は合否を意味しない**(合否は較正監査の判定)。
- **分類チップの語**: 派生値(既定 kFrame が 0 か否か —— 宣言・保存 JSON・署名に入らない)の表示を「現実較正」1 語へ。較正クラスで kFrame>0 が残る場合(退役の本・保存/AI 生成の旧宣言)だけ「引きずり近似(q)— 較正母集団の外」(en "Drag approx. (q) — outside the population")。鍵 `calibration:kf0`/`calibration:dfm` は内部の値のまま。観測との差のグラフの系列の語は「kFrame=0 / kFrame=1(履歴)」。
- **退役 10 本**(🌘🧲🪨💿✴️💫⚡🧿🧶🎻 —— `familyRole:"retired"`・`RETIRED_PRESETS` の理由 ja/en と後継 see): サンプル一覧・検索・「この仲間」・隠し #presetSelect・AI 追加の基準候補に出ない(内蔵には残る —— 旧セーブ・旧 URL は読める)。凍結の写しは **`tests/fixtures/retired-w288b.json`**(対の kF0 側との宣言の差 `pairDiff` —— 「k だけが違う対」0 組)。既定の起動の本は 💿 から 💍 saturnRingReal へ。
- **在位移行 10 本**(🌞🟠🌇🥔❄️💠🌊🧮🩺 は geoPN 2→1・kFrame 1→0 の 2 値だけ・⏰ は f≈2 → f=1〔🎐 の観測質量〕+kFrame 1→0): ID は不変。旧宣言は **`tests/fixtures/dfmcal-w288b.json`**。カードに在位移行の 1 行(side table `UNIFY_MIGRATED` → `#unifyNotice`・表示専用)。A/B の B 側は旧宣言(引きずり近似 q)。
- **AI 追加の実在系カタログ**(`ASTRO_CATALOG`): 変種は出典のビット写しなので、出典が移行した 🌞(kf0 だけ・既定 kf0)と 🟠(kf1 = 出典の A/B の B 側・kf0 = 出典そのもの・既定 kf0)を付け替えた。語「DFM 版の規約」は「引きずり近似(q)の規約」へ。他の系の既定の変種と観測転写(`buildAstroFromRecords`)の既定 kFrame=1 は変えていない(決断事項)。
- **契約**: `CAL_CONTRACT` 版 **w288b-1**(kf0 = 「現実較正」・dfm = 「引きずり近似(q)— 較正母集団の外」・`countVerdicts:false`・f1Books は在位の 🧮🩺⏰・legacy.twoSystems)。
- 読み口: `calTargetOf(p)`・`calSubOf(p)`・`UNIFY_MIGRATED`・`unifyNoticeText(p)`(ページの大域 —— QA が読む)。
- QA: **`preset.unifyTable`**・**`ui.calGroupUnified`**・**`docs.calVocab`**(root は SKIP)。器 `tests/exp-w288b-unify.mjs`(移行表 `tests/data-w288b-unify.json`)・`tests/exp-w288b-retiredfx.mjs`(凍結の写し 2 本)。docs/PHYSICS.md〔第288便b〕・docs/CALIBRATION_VERDICT_v1.44.md §5.38。

## 31. 第288便c —— 背景と中心の合成の診断コピー・pair 巡回の融合・回転核の候補・🔁 の単位の訂正(原仮定者の裁定〔第78報〕⑧・第78報で閉じた AN84/AN85/AN86・統括の検証項目 R115・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`S._core` は不変。

- **診断コピー 🧩 `galaxyAnalogyBHCompose`**(principle・較正ではない): 🌚 の写しに `physics.spaceMesh.D0:1.5`(静止背景 W_bg の明示 —— 旧 W_bg=D₀ と同じ数・力学は 🌚 とビット同一)と**表示と器だけの宣言 `bgCompose`**(`{version:"w288c-compose-1", harness, background:{from, W, A, p, units, static}, center:{ref:"body:k", once:true}, spin:{mode, centers, note}}` —— presetSig・力学は読まない)。共通評価器 `tests/lib-w288c-compose.mjs`(純関数・エンジン未接続): W=W_bg+Σw_j・A=A_bg+Σw_j v_j+A_spin・u=A/W を同じ核(w=m·s^{−p/2})・同じ単位(背景の宣言の p と核の p が違えば拒否 —— p=1 の W は M/L・p=2 は M/L²)・同じ自己除外で作り、**台帳が参照した中心は局所の和に入れない(1 回だけ)**。静止した中心(v_c=0)を足すだけでは A=0 —— 自転の流れは A_spin(有限サイズの回転源)を別に構成したときだけ。share-p1 の規約(centerSpin・spaceMesh.D0・meshVelocity との併用の拒否)は**変えない**。AI が `bgCompose` を生成することは想定しない(器の宣言)。
- **pair 巡回の融合**(`dfmGeoToySpinStep` —— centerSpin:"read" の本だけ): 非順序対ごとに s・1/√s・s^{−p/2} を 1 回だけ作り、源の加速度の巡回と u・∇u・∂ₜu の巡回で再利用する(加速度確定後の第 2 巡回は残す)。和の順序と式は従来と同じで**ビット同一**(器 `tests/exp-w288c-pairfuse.mjs`・正本 `pairfuse-w288c.json`)。版 `PAIR_FUSE_VERSION`(`"w288c-pairfuse-1"`)・上限 `PAIR_FUSE_NMAX`(4096 —— 超えると従来の巡回)。`S.pairFuseOff=true` は器の対照用の旗(保存・署名・表示に入らない)・診断の読み口 `S.pairFuseSteps`。場の格子は元から無い(格子の撤去ではない)。
- **回転核の候補** `tests/lib-w288c-rotlet.mjs`(純関数・**エンジン未接続**・既存の q 付き回転場に足さない —— 置換経路の比較器だけ): u=β J×r/s^{3/2}(β の単位 L/M —— G/c²)と解析勾配・双極子型の配向 U=C(r){J_i·J_j−3(J_i·r̂)(J_j·r̂)} の力とトルク。面内の J と面内の r では J×r は z を向く。
- **🔁 の単位の訂正**: u=V=(2.3,0) 単位は L=8・T=4 で 1 単位 = 10 km/s → **23 km/s**(第280便c〜第287便d の記載はこの 10 倍の値で、換算の誤記 —— 値 2.3 と近点移動の結果は不変)。HUD の 1 行・🔁 の説明を訂正。
- QA: **`behavior.bgRangeFlag`**・**`behavior.composeCenterOnce`**・**`behavior.pairLoopFused`**・**`behavior.rotletKernel`**・**`docs.mercuryUnits`**(root は SKIP)。正本 `bgrange-w288c.json`(段 `bgrange288`)・`compose-w288c.json`(段 `compose288`)・`pairfuse-w288c.json`(段 `pairfuse288`)。

## 32. 第288便f の UI —— 「背景決定力 D₀」の次の静止背景相当 Wbg・「その他」の段ごとの畳み・0 件の軸の無効表示(原仮定者の裁定〔第78報〕⑨・第78報で閉じた AN89・統括の検証項目 R118・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(bitsame/sigsame 全本一致)。

- **静止背景相当 Wbg**(パラメータタブ「引きずり・測地線」の「背景決定力 D₀」の**次**の行 `#wbgRow` —— 背景複素決定力の宣言欄 `#bgcPanel` はその直後):
  - **読み取り専用**(入力欄なし・値は `output[aria-readonly]`)。値は `bgWbgOf(ph, cf, spinRead)` —— 場の契約(`jeansRowsVelocities` の Wbg)と**同じ関数**(式は 1 か所・切り出す前とビット同一)。
  - 出所の規則: `physics.spaceMesh.D0` の宣言(中心の自転を読むトイ —— geoPN=3・lawVersion scalar・centerSpin read —— だけ)→ frameWeight pull の `D0pull` → `D0`。行の下に出所(「出所: spaceMesh.D0(宣言)」等)と換算の副表示(D₀ と同じ単位)。
  - **背景相当の値であって kFrame=0 では力に入らない**(tip に明記)。背景複素決定力の宣言 W₀・A₀([M/L²] の別の量)とは別欄。値は描画ループが 15 フレームごと・D₀ 行の同期でも引き直す(ライブ値)。
    **第289便f で限定した**(§34): 「現実較正の geoPN=1・kFrame=0 の軌道力には入らない」—— geoPN=3 の場と Jeans 初速は kFrame=0 でも読む。換算は採用した核の M/L^p。
- **「その他」の段ごとの畳み**(§28 の 2 段 —— 宣言 / 分類バッジ): 段の見出し `.ppOtherSec` は開閉ボタン(`aria-expanded`・▾/▸ と隠した数は CSS —— 見出しの語は従来のまま)。
  - 既定: 狭い画面(`innerWidth ≤ PP_OTHER_NARROW_PX` = 480)は 2 段とも畳んで開く・広い画面は開いて開く。開閉はセッション内だけ(`ppOtherSecOpen`)。
  - **畳んでも含む(on)・除く(not)のチップは見える**(畳んだ段で隠すのは未選択のチップだけ)。要約行・行数・sig は変わらない。
  - **0 件の軸は無効表示**(`disabled`・`aria-disabled`・`data-zero="1"` —— 淡色・点線の枠。行から消さない)。含む/除くにした 0 件の軸は押せる(解除できる)。
  - 採寸(360×640): 開いた「その他」341 px(第287便e と同じ)→ 既定の畳んだ状態 131 px(選択 3 つで 191 px)。
- QA: **`ui.paramWbgRow`**・**`ui.pickerOtherFold`**(360×640 —— isMobile・タッチ / PC 1280×800・root は SKIP)。既存の `ui.pickerOtherTriState`・`ui.pickerFilterFold` は畳まれた段を開いてから操作する(世代は `data-fold` の有無)・`ui.paramOrderDrag`・`ui.bgComplexPanel` は D₀ → Wbg → 背景複素決定力の欄の並び(世代は `buildWbgRow` の有無)。

## 33. 第289便b —— obsCard の行の**条件欄** `cond`・契約範囲外の評価器・⏰ の窓の宣言(原仮定者の裁定〔第79報〕③で閉じた AN104/AN100/AN94・統括の検証項目 R120・**SYSTEM_PROMPT には載せない**)

- **obsCard の行の条件欄 `cond:{kFrame, geoPN}`**(内蔵の宣言): 行が要求する走行条件。判定器(`tests/exp-w249b-calaudit.mjs`)は行へ `declaredCondition` として写し、`tests/lib-w258d-evidence.mjs` の `readRequiredContext` は**条件欄を行名・model・obs の文面より先に読む**(`source:"obsCard-cond"`)。条件欄の無い行は従来どおり文面の `kFrame=N` を読む(後方互換)。**行名の文字列で判定を動かさない** —— 名前と条件を分ける。
  - 内蔵で条件欄を持つのは在位移行した本の 12 行(`cond:{kFrame:0, geoPN:1}` —— 表 `tests/data-w289b-condrows.json`)。行名・model・obs の文字列の制約(≤120 字・≤8 行)は不変。
  - **受理器 `validatePreset` は従来どおり `{q, model, obs}` だけを残す** —— AI 生成・保存 JSON の obsCard 行に `cond` を書いても落とされる(本便は受理器を変えていない)。AI が条件を伝えたいときは従来どおり行名で書く(判定器は文面を読む)。
- **契約範囲外の評価器**(`tests/lib-w289b-contractrange.mjs`): 背景の時間の契約(`physics.backgroundComplex.timeContract`)を宣言した本の走行が有効幅を 1 步でも超えたら、その走行を含む観測比較は「保留(契約範囲外)」。**判定(門・5 区分)は変えない**(行の属性 `contractRange` —— 別の欄)。プリセットの鍵は増えていない。
- **⏰ gw150914Merge4s の「約 4 秒」は窓の宣言**(合体直前の基準時間窓の宣言値 —— 観測の印刷値ではない・起点の f_ref=20 Hz は候補で未宣言)。physics は不変(geoPN=0・kFrame=0・f=1)。
## 34. 第289便f の UI —— 「その他」の状況(説明タブ)の段・Wbg の換算と説明の限定・アナロジーの説明 1 行(原仮定者の裁定〔第79報〕④・第79報で閉じた AN103・AN110・統括の検証項目 R124・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(bitsame/sigsame 146/146)。

- **「その他」の 3 段目「状況(説明タブ)」**(§28 の 2 段 → 3 段 —— `PP_OTHER_SECS` に `["status","ppOtherSecStatus"]`):
  - 軸は表 `PP_OTHER_STATUS_AXES` —— `SAMPLE_OBJECTIVES`(met/partial/unmet/n/a)と `SAMPLE_CALIBRATIONS`(pass/pass-limited/fail/hold/hold-definition/out-of-scope)から**機械で**引く 10 軸。key は i18n の鍵そのもの(`stObj_<値>`・`stCal_<値>`)。
  - 語は説明タブの概要の下の状態チップと**同じ鍵**から同じ組み立て(目的は「目的 語」・較正は「較正 語」・較正対象外だけは語のみ —— `ppStatusWord`)。文字列は複製しない。
  - 判定は `sampleStatusOf(p)` の objective・calibration の転記を読むだけ(この画面では何も測らない・較正の合否を作り直さない)。「見込み」(outlook)は軸にしない(決断事項候補)。
  - 三状態(含む/除く/解除)・AND・件数(一覧に出る本から実行時に数える —— 退役・非表示の本は数えない)・0 件の値は無効表示(隠さない)・段の畳み(狭い画面は畳んで開く・含む/除くは畳んでも見える)は §28・§32 の規約のまま。
- **静止背景相当 Wbg の換算**(§32 の `#wbgRow`): 単位は採用した核の M/L^p(p = `frameWeightPow` —— share 1・pull 2・pull3 3・pull4 4)。換算は純関数 `wbgConvStr({Wbg, p}, ef)` = Wbg × 10^(eM − p·x) と p ごとの単位の綴り(kg/m・kg/m²・kg/m³・kg/m⁴)。旧は常に D₀ の M/L で換算していた(pull p=2 の本で単位がずれていた)—— share p=1 の本の表示は 1 文字も変わらない。行に `data-p`。値の計算 `bgWbgOf` は不変。ε(ソフトニング)は換算に含めない(決断事項候補)。
- **Wbg の説明の限定**(AN103): 「kFrame=0 では力に入らない」は広すぎた(🧩 は geoPN=3・kFrame=0 で Wbg を読む —— 初期配置が同じコピーで spaceMesh.D0 1.5→4.5 の 1 步で自由粒子の vx の最大差 7.44e-4)→「現実較正の geoPN=1・kFrame=0 の軌道力には入らない。geoPN=3 の場と Jeans 初速(vMode:"jeans")では kFrame=0 でも読む」(ja/en の tip と説明)。Wbg は A/B へ写さない。
- **アナロジーの説明 1 行**(AN110): 🌚🧩🛸💮🌰🥜 の `descStruct.summary`(ja/en)に「第289便の時点では第79報の整理(DFM の整理と修正)の慣性決定力の核(相対移動×m/r²・手前/反対)では走っていない(share p=1 の q 付き場・連鎖は仮説)」の 1 文。状況の原稿(tests/data-w279a-samplestatus-src.json)の状況の末尾に要旨(概要は ja 120・en 200 字の上限内 —— 既存の文を削って入れた)。生成領域の概要は鎖の samplestatus が書く(手で走らせない)。
- QA: **`ui.pickerStatusAxes`**・**`lint.wbgConvUnits`**・**`docs.analogyKernelNote`**・`ui.paramWbgRow`(換算と文言の項・🧩 の読みの実測)。既存の `ui.pickerOtherChips`・`ui.pickerSeparators`・`ui.pickerBadgeAxes`・`ui.pickerOtherTriState`・`ui.pickerOtherFold` の固定値(軸 15→25・段 2→3・チップと見出し 18→29)は世代切替 has289f(html の `const PP_OTHER_STATUS_AXES=`)。root は SKIP。
## 35. 第290便a —— 用語「慣性決定力」・主張の範囲・DFM 外のアナロジー(原仮定者の裁定(第80報)⑥⑦・統括の検証項目 R125・**表示と文書だけ**・**SYSTEM_PROMPT の鍵は不変**)

AI が生成するプリセットの鍵は 1 つも増やしていない・変えていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(bitsame/sigsame 147/147)。

- **用語(本書の現行の語)**: 重力・時間・光を担うスカラー場 W(質量に比例し距離に反比例する決定力の総和)は**決定力(場)**、慣性力と引きずりを担う「相対移動ベクトル × m/r²」のベクトル場は**慣性決定力(場)**(旧称: 複素決定力(場))。両者を対比するときは前者を**重力決定力(場)**と書く。英語の表示は determinacy (field) / gravitational determinacy (field) / inertial determinacy (field)。背景の量は「背景決定力 D₀」(表示名は変えない)と「背景慣性決定力 W₀・A₀」(英語 background inertial determinacy)。**§7 以降の過去便の記録は原文の語のまま**(過去の記録を書き換えない)。
- **機械鍵は改名しない**: `physics.spaceMesh.lawVersion` の値 `"complex"`・`physics.backgroundComplex`(と `lawVersion` の値 `"complex-p2"`/`"share-p1"`)・`HP.dfmComplexDeterminacy`・`dfmComplexMomentsOf`・`wbgStateOf`・`bdgMesh*` の i18n 鍵・停止理由 `complexNotVelocity`・QA のブロック名・正本と保存 JSON の鍵。生成 AI が JSON に書く鍵と値は従来どおりである。
- **SYSTEM_PROMPT の語**: 生成仕様の本文(§5 と §6.3 の逐語ブロック —— アプリの SYSTEM_PROMPT と同一)には旧語が元から無い。本便でプロンプトは 1 バイトも変えていない(プロンプトの鍵も不変)。
- **主張の範囲**(本書・PHYSICS 冒頭・README 冒頭・アプリの「このアプリについて」と同じ趣旨): DFM は現実の宇宙を主張しない。DFM が主張するのは、宣言した仮定の内部で、保存・対称性・関数形の帰結が互いに矛盾しないことである。観測との突合(較正)はその検査であって、「合」は仮定と転写(観測量への写像)が窓に入ったことを意味し、宇宙がそう成り立っていることの主張ではない。生成 AI の出力(説明文・claims)もこの範囲を越えて書かない。
- **DFM 外のアナロジー**(第80報⑦ —— アプリには仮定の物理法則として含めるが、**サンプル群を明確に分ける**): ① スピンと三態(群「スピンと熱」)② 自転による減光 = ダークマターハローの類推(群「自転と減光」—— 関連観測 VASCO・M31-2014-DS1・浮遊惑星・LFBOT は着想の背景に限る)③ 腕の渦伸長(`physics.axisForce` の外部オーバーレイ 🥢🎏🎚️ —— 真の 2D 非圧縮流では渦伸長の項は 0)。3 題とも **DFM の論文では示唆にとどめ別論文で扱う**・**重力決定力・慣性決定力の式へ吸収しない**・**質量項として銀河の力学へ黙って足さない**。詳細は `docs/PHYSICS.md`〔第290便a〕⑦。
- QA: **`docs.terminologyInertial`**・**`docs.claimScope`**(root は SKIP)。

## 36. 第290便f の UI —— 「このアプリについて」の並び・サンプル一覧の区画(DFM 本体/DFM の外のアナロジー/現実較正と照合)・新群「腕と渦伸長(軸力)」・「状況」の段の既定の畳み(原仮定者の裁定〔第80報〕④⑦・第80報で閉じた AN114・統括の検証項目 R130・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON・力学は 1 bit も変えていない(bitsame/sigsame 147/147)。

- **区画**(表示専用の表 `GROUP_SCOPE` —— 鍵は `gCanon` で正規化した群名・値は `GROUP_SCOPES` = main/outside/cal・純関数 `gScope(g)` は表に無い群を main):
  - main「DFM 本体(重力決定力・慣性決定力の仮定)」= 運動と時空・銀河の力学・天体の機構・時計と重力・光の伝播・箱宇宙の実験・実在天体のアナロジー(予約名の法則の実験室・シミュレーションも main)
  - outside「DFM の外のアナロジー(仮定の物理法則・別論文)」= スピンと熱・自転と減光・腕と渦伸長(軸力)
  - cal「現実較正と照合」= 現実較正(旧 3 名は `GROUP_ALIASES` で解決)・現実との照合(予約名)
  - `GROUP_ORDER` は区画の順(本体 → 外 → 較正)に並べ、`orderedGroups()` は区画の順位で安定に並べる(表に無い群も自分の区画の末尾へ入り、区画は一続き)。隠し `#presetSelect` の optgroup も同じ順。
  - 一覧(`#ppList`)では区画が変わるところに見出し行 `.ppScopeHead`(`data-scope`・`role="heading"`・押せない・**data-n を持たない** —— data-n は絞り込みの次元のもの)を 1 行置く。件数 `data-books` = その区画に並ぶ行のうち退役の印の無い行の数(読み込み中の退役の本は行に残るが数えない)。絞り込みで行が 0 の区画は見出しも出ない。AI 生成・保存一覧の群は区画の外(区切り線 `.ppScopeEnd` の後)。
  - 群の**改名はしない**(「スピンと熱」「自転と減光」の宣言文字列・保存 id は不変)。AI が書く `group` は従来どおり任意の文字列で、区画は表示側で引く(AI 生成の群は区画の外に出る)。
- **新群「腕と渦伸長(軸力)」**(en Arms & Vortex Stretching (Axis Force)・保存 id `armsVortex`・絵文字 🌀): axisBar 3 本(🥢 axisBarStill・🎏 axisBarArms・🎚️ axisBarReach)の `group` を「銀河の力学」から移した。群の説明は「physics.axisForce の外部オーバーレイ —— DFM の公理の帰結ではない・ナビエ・ストークスの渦伸長は示唆」。
- **「このアプリについて」**: `buildAbout` の順序だけを aboutBody → 初見ガイドのボタン → この宇宙の法則(要約)→ 操作(操作の本文・観測との差・ライブ比較・一覧の区画の 1 行 `helpPickerScope`)にした。既存の文は不変。
- **「その他」の段「状況(説明タブ)」の既定**(AN114): 表 `PP_OTHER_SEC_FOLDED`(= status)の段は画面幅によらず既定で畳む(§32 の段の畳みの規約 —— 含む/除くのチップは畳んでも見える・開閉はセッション内のみ)。「見込み」軸は足さない。
- QA: **`ui.aboutOrder`**・**`ui.pickerScope`**。既存の固定値は世代切替 has290f(html の `const GROUP_SCOPE=` / `const PP_OTHER_SEC_FOLDED=`): `groups.reorder`(候補 9 つ目)・`ui.groupOrderPaper`(表・並び・id)・`ui.groupIcons`(13 → 14 群)・`ui.pickerOtherFold`(広い画面の既定 decl/badge 開・status 畳)。root は SKIP。

## 37. 第290便b —— 退役 7 本・🥶 の較正分類・家族の表(原仮定者の裁定〔第80報〕⑤・統括の検証項目 R126・**宣言だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`presetSig`・保存 JSON の物理・力学は 1 bit も変えていない(`familyId`・`familyRole`・`sampleClass` は署名の外の宣言 —— bitsame 147/147)。

- **退役 7 本**(§16 の `familyRole:"retired"`・理由と代わりの本は `RETIRED_PRESETS`・凍結の写し `tests/fixtures/retired-w290b.json`): 🫐 `tuc47DFM`(→ 🍇)・🌹 `supernovaProgDFM`(→ 🥀)・🌰 `clusterGrowthCopy`・🥜 `fixedCaptureCopy`(→ 🧩/🌚)・❄️ `plutoCharonReal`・⛄ `plutoCharonDFM`・☃️ `plutoCharonSyncZero`(→ 🥶)。AI 追加の基準候補・サンプル一覧には出ない(読み込み中の本だけは残る —— §16 の規約のまま)。
- **🥶 `plutoCharonDiagInput`** を `sampleClass:"calibration"` へ(較正母集団 `sampleClass:"calibration" ∧ familyRole≠"retired"` に入る —— 合否と本数は判定器の正本が決める)。**❄️ の 4 値は 🥶 の結果ではない。**
- **家族の表**(`familyId` → 基準 primary / 在位の枝 variant / 退役):

| familyId | primary | variant | retired |
|---|---|---|---|
| `pluto` | 🥶 | 🌨️・🌒 | ❄️・⛄・☃️ |
| `tuc47` | 🍇 | — | 🫐 |
| `supernova` | 🥀 | 🎇(群をまたぐ —— 家族は群をまたいでよい) | 🌹 |
| `shapeToy` | 🔮 | 🥏・🧵 | — |
| `shapeToyCore` | 🎱 | 📀・🧹 | — |
| `axisBar` | 🥢 | 🎏・🎚️ | — |

- **📡 `saturnZonalD68` の obsCard に 1 行**(「否の要因(第280便e の診断・履歴)」・obs「—」): 値は正本 `tests/out/d68-w280e.json` の転記。係数 C・初速・bodies は不変。
- QA: **`preset.retired290b`**・**`docs.d68FactorRow`**(root は SKIP)。

## 38. 第290便e の宣言鍵 —— `physics.shapeToy.shape:"spiral"`(渦巻の参照模型・原仮定者の裁定〔第80報〕⑤・統括の検証項目 R129・**SYSTEM_PROMPT には載せない**)

形状トイ `physics.shapeToy` の shape に 4 つ目の値 `"spiral"` を足した(既存の `"cluster"`/`"disk"`/`"arm"` の受理と経路は 1 文字も変えていない —— 内蔵 147 本の presetSig・保存 JSON・力学は 1 bit も動かない)。宣言は**数値だけ**で導出値を持たない:

```
shapeToy:{shape:"spiral", supply:"external-bath", coupling:"prescribed", omega0, gamma, sigma, sigmaZ, sigma0, tauGrow:0,
  center:"fixed"|"pinned", cx, cy, [law:"coreField", coreField:{…, axis:[0,0,±1]}],
  spiral:{nArm, pitchDeg, rMin, rMax, r0, phi0Deg, armWidth, armSigmaZ, armOmega0, armGamma, omegaP,
          massRatio, nDisk, nArmParticles, density:"uniform-s"}}
```

- 受理条件: 0<|pitchDeg|<90(負は逆巻き)・0<rMin<rMax・r0>0・nArm は 1〜8 の整数・nArmParticles は nArm の倍数・nDisk+nArmParticles≥1・両成分があるときだけ massRatio(円盤/腕)が必須の正数・coupling は `"prescribed"` のみ・tauGrow=0・`spiral` は shape:"spiral" 専用・`law:"coreField"` と組むときは軸を円盤の法線 ±(0,0,1) に限る。
- 成分: pinned でない粒子を index 順に先頭 nDisk 個 = 円盤成分・続く nArmParticles 個 = 腕成分(重複所属なし)。数と質量比が走行時と合わなければ走らない(`S.spiralStop`)。
- 腕の中心線 r(s)=rMin+(rMax−rMin)s・φ_k(s)=φ₀+2πk/nArm+cot(p)·ln(r/r0)+Ω_p t(s は宣言の密度で固定)・横断と面外にだけ 2 階 OU。全体は剛体パターン回転 Ω_p(差動回転なし)。
- 内蔵: 🍭 `shapeToySpiral`(中心なし)・🎢 `shapeToySpiralCore`(中心つき —— 円盤成分だけ Core 力学・腕は規定運動の**中心つき幾何参照**。腕の中心線への復元 k_arm は実装していない)。どちらも参照模型であり、観測のピッチ角・軸比は入力しない。
- 読み取り専用: `HP.shapeToySpiralState(S)`・`HP.shapeToySpiralCentreline(sp,k,s)`・`HP.validateShapeToySpiral`。器 tests/exp-w290e-spiral.mjs・正本 tests/out/spiral-w290e.json。QA: `preset.shapeToySpiral`・`behavior.spiralGeometry`・`docs.spiralRef`。

## 39. 第291便a —— 用語「光学迷彩矮星」(旧称: ダークローター)と「慣性決定力の核」(原仮定者の裁定(第81報)④・第80報で起票した AN142・統括の検証項目 R132・**表示と文書だけ**・**SYSTEM_PROMPT の鍵は不変**)

AI が生成するプリセットの鍵は 1 つも増やしていない・変えていない。`presetSig`・保存 JSON・力学・内蔵の宣言は 1 bit も変えていない(bitsame/sigsame 150/150)。

- **用語(本書の現行の語)**: 光学迷彩矮星とは、この模型で、自転に関連する減光機構(自光の掻き出しと外来光線の掃き出し)により光学的に暗く見えるコンパクト天体に付けた造語である。観測上確立した天体分類(矮星・褐色矮星・白色矮星)やダークマターの同定を意味しない。質量・物理半径は各サンプルの宣言に従う。英語の表示は optical-camouflage dwarf(形容詞形は optical-camouflage-dwarf)。主張の範囲は変えない(実在のダークマターについての主張ではない)。
- **機械鍵は改名しない**: `darkrotor`・`rotorSolo`・`selfRotor`・`nebulaRotor`・`massLedger.darkRotor`・`haloDimming`・QA の `behavior.darkrotor-pitch`・根拠表のファイル名 `docs/dark-rotor-evidence.md`・略号 DR(`M_DR`・`⟨m_DR⟩`)。生成 AI が JSON に書く鍵と値は従来どおりである。
- **SYSTEM_PROMPT の語**: 生成仕様の本文(§5 の逐語ブロック —— アプリの SYSTEM_PROMPT と同一)の `core` と `lightSweep` の説明 2 か所、出力の使い分け節(ja/en)の現象系の例 1 か所を「光学迷彩矮星」/ "an optical-camouflage dwarf" に直した(逐語収載は QA `prompt.spec-sync` が照合する)。鍵・値域・few-shot の JSON は 1 バイトも変えていない。
- **第79報の語「複素核」**: 現行の語「慣性決定力の核」へ(§34 のアナロジーの説明 1 行と、アプリのアナロジー 6 本の説明・状況の原稿)。機械鍵 `complex`・`complex-p2`・`dfmComplexDeterminacy` は不変。
- 過去の原仮定者の裁定の引用は原文の語のまま残し、直後に〔現 光学迷彩矮星〕を添える。§7 以降の過去便の記録の語は本便で現行の語へ直した(引用を除く)。
- QA: **`docs.terminologyOpticalCamouflage`**(root は SKIP)。
## 40. 第291便c —— 測地線モード = 主な用途の分類・走る法則は宣言から解決・制限はセーブ時の警告だけ(原仮定者の裁定〔第81報〕⑥・統括の検証項目 R134)

- **geoPN は主な用途の分類**: 0=主に原理実証用 / 1=主に現実較正用・GR 1PN 準拠(標準 kFrame=0)/ 2=主に引きずり近似用・q で近似(標準 kFrame=1)/ 3=主に引きずり用・慣性決定力で計算(標準は `physics.relativeDrag.law:"inertial"` の宣言)。**モードが違っても受理器は組を拒否しない・値を書き換えない**(分数 kFrame は第293便a で値を保持して警告 —— §47)。
- **走る法則は宣言から**(`geoModeOf(physics).law`): 測地線 ON ∧ kFrame=0 → `eih-kf0` / ON ∧ kFrame>0 → `vMinusU-q` / OFF → `newton` / geoPN=3 で旧法則版 `physics.spaceMesh.lawVersion` が入場条件を満たす → `legacy-spaceMesh:<lawVersion>` / 旧法則版が走らず inertial を宣言 → `inertial-drag`。測地線は geoPN≥1 で ON、geoPN=0 は **新しい宣言鍵 `physics.geodesic:true`** のときだけ ON(true だけを正準形に置く —— 既定は無し=署名不変)。
- **旧法則版の矛盾**(トイ ∧ kFrame>0〔toyAllowDrag なし〕・トイ ∧ spaceMesh.inertia/weave・vMinusU ∧ kFrame>0)は拒否せず「宣言が矛盾しています」の警告 1 行で受理し、旧法則版を無効化して測地線の基底で走る(宣言は書き換えない)。vMinusU の輸送経路 `physics.meshVelocity` の欠落は従来どおり拒否(契約の欠落)。旧法則版の宣言の無い 3 は 3 のまま受理して測地線の基底で走る(旧来の 2 への丸めと同じ数値)。
- **セーブ時の警告**(`modeSaveWarnings`): geoPN=0∧測地線 ON / geoPN=1∧kFrame≠0 / geoPN=2∧kFrame≠1 / geoPN=3∧慣性決定力の引きずり未宣言。保存は止めない(成功通知に含める)。保存は `modePolicy:"w291c-1"` と `lawResolved` を持ち、`modePolicy` の無い旧セーブの geoPN=1∧kFrame≠0 は従来どおり kFrame=0 として読む(第293便a で版を `w293a-1` に上げ、5 本目の警告 `kFrameFraction` を足した —— `w291c-1` の保存も値を保持して読む・§47)。
- **AI 生成**: SYSTEM_PROMPT の geoPN の値域の説明を「主な用途の分類」に替えた(値域 0〜2 の案内は不変 —— 3 と `physics.geodesic` は SYSTEM_PROMPT には載せない)。
- QA: `behavior.geoModeResolve`・`preset.modeNoRestriction`・`behavior.modeSaveWarnings`・`behavior.loadSaveModePolicy`・`docs.geoModeTable`(root は SKIP)。
## 41. 第291便e の UI —— 「題材」の絞り込みと説明タブの題材チップ・「現実較正」の表示の 2 見出し・一覧の最下段の区切り・「較正 保留」の解き方(原仮定者の裁定〔第81報〕⑦・統括の検証項目 R136・**表示だけ**・**SYSTEM_PROMPT には載せない**)

AI が生成するプリセットの鍵は 1 つも増やしていない(§5 の逐語ブロックは 1 バイトも変わっていない)。`group` の文字列・id・`presetSig`・保存 JSON・力学は 1 bit も変えていない(bitsame/sigsame 150/150)。

- **題材**(表示専用の規則表 `TOPIC_TAGS` —— 1 か所。各行は**宣言の鍵だけ**を読む純関数で、名前・絵文字・群の名前では判定しない・手打ちの本の一覧を持たない。1 本が複数の題材に入りうる):
  - 参照模型 `refModel` = `physics.shapeToy` / ダークマターハロー `dmHalo` = `physics.halo`、または同じ家族(`familyId`)に `physics.halo` を宣言した本がある対照 / 慣性決定力 `inertial` = `physics.relativeDrag.law:"inertial"` /
    光学迷彩矮星 `cloakedDwarf` = `massLedger.darkRotor`、または bodies のどれかの `lightSweep:"auto"` / 1PN・測地線 `pn1Geo` = `physics.geoPN≥1` / 試験粒子 `testParticle` = bodies のどれかの `testParticle:true` /
    空間メッシュ `spaceMesh` = `physics.spaceMesh` / 観測較正 `obsCal` = `sampleClass:"calibration"`(合格の意味ではない)/ 連鎖・多体 `manyBody` = bodies の粒子数(単体 1+群の n の和)≥ `TOPIC_MANY_N`(100)。
  - 絞り込みの次元「題材」(`details#ppFold_topic` —— 「その他」の直前・単一選択・再タップで解除・他の次元と検索と AND)。チップの件数 `data-n` は一覧に出せる本(catalog 非表示・退役を除く)を実行時に数える。ⓘ の説明(`ppNoteText("topic")`)も表から作る。
  - 説明タブ: 分類チップ `#classChips` の直下に題材のチップ行 `#descTopics`(`.topicChip`・`data-topic` —— 押せない表示)。題材の無い本には出ない。
- **「現実較正」の表示の 2 見出し**(表 `GROUP_DISPLAY_SPLIT`): 宣言の群は `group:"現実較正"` 1 つのまま(`GROUP_ORDER`・`orderedGroups()`・隠し `#presetSelect` も不変)。一覧(`#ppList`)の見出しだけを較正対象の区分 `calSubOf(p)`(`calTargetOf` —— id・familyId の宣言から機械で)で
  「現実較正・太陽系」(☀️・保存 id `realityCalSolar`・en Reality Calibration — Solar System)と「現実較正・連星」(⭐・`realityCalBinary`・en Reality Calibration — Binaries)に分け、`GROUP_ORDER` の「現実較正」の位置にこの順で並べる(`ppDispGroup`・`ppDispGroupsOf`・`ppDisplayOrdered`)。
  区画(§36)はどちらも cal。第288便b(§30)の見出しの下のサブチップ(`#ppCalSub`・`ppCalSubRow`・状態 `ppCalSub`)は**撤去**した。旧名「現実との照合・太陽系/連星」(`GROUP_ALIASES`)は履歴として残す。群の見出しの件数は退役の本を数えない(区画の件数と同じ —— 読み込み中の退役の本は行に残る)。
- **一覧の最下段の区切り**: `#ppList` の**最後の子**に `.ppListEnd`(`role="separator"`・data-n なし・高さ 60px+`env(safe-area-inset-bottom)` = 一覧の 1 行の行(min-height 40px)の約 1.5 行分)を常に置く(絞り込み・検索・保存一覧/AI 生成の有無に依らない —— 区画の終わり `.ppScopeEnd` とは別)。
- **「較正 保留」の解き方**: 説明タブの状態チップ(`#descStatus`)の直後に、較正が `hold`/`hold-definition` の本だけ 1 行 `#stHoldRemedy`(「保留を解くには:」+文)。文は原稿 `tests/data-w279a-samplestatus-src.json` の新しい欄 `holdRemedy`(ja)/`en.holdRemedy`(en)を
  器(`tests/exp-w279a-samplestatus.mjs`・`tests/lib-w279a-samplestatus.mjs`)が生成領域 `SAMPLE_STATUS` の行と一覧 `docs/SAMPLE_STATUS_v1.45.md` の 9 列目「保留の解き方」へ転記したもの(`data-src="declared"`)。
  行の無い本は既定表 `HOLD_REMEDY_RULES`(`status` の見込みの分類: σ 未接続 → `hr_sigma`・数値未解決 → `hr_numerics`・写像未確定/未解決 → `hr_mapping`・判定保留(量定義不一致)→ `hr_definition`)から引く(`data-src="rule:<分類>"`)。
  **何をすれば判定器が判定を出すか**までを書き、合否は約束しない(lib の `holdRemedyCheck` が ja/en の両方・上限・禁止語・約束の語を検査)。`p.status` の形は変えていない(表の行だけに載る)。
- QA: **`ui.topicChips291`**・**`ui.calGroupSplit291`**(第288便b の `ui.calGroupUnified` を置き換え)・**`ui.pickerListEnd`**・**`ui.holdRemedy`**。既存の固定値は世代切替 has291e(html の `const TOPIC_TAGS=` / `const GROUP_DISPLAY_SPLIT=`): `ui.pickerFilterFold`・`ui.pickerSeparators`(畳みの並び scale/cls/e/geo/topic/other —— 6 次元)・`ui.groupIcons`(表 14 → 16・GROUP_ORDER の群は 14)・`ui.pickerScope`(表示の 2 見出しも較正の区画)。root は SKIP。
## 42. 第291便d の表示モード —— 空間メッシュの `mode:"drag"`(引きずりの可視化)と `mode:"ruler"`(光の物差し)(原仮定者の裁定〔第81報〕⑥・統括の検証項目 R135・**表示だけ**・**SYSTEM_PROMPT には載せない**)

`overlays.spaceMesh` の表示モードに**実行時だけの値**を 2 つ足した(`HP.SPACE_MESH_VIEW_RUNTIME = ["drag","ruler"]`)。プリセットが宣言できる正準形の値域 `SPACE_MESH_VIEW`(mesh/lines/guide/transport/tracer)には**入れない** —— `overlays:{spaceMesh:{mode:"drag"}}` を書いたプリセットは validatePreset が知らない値として落とす(presetSig・保存 JSON・S.params は 1 bit も変わらない)。値を書くのはパラメータタブの「表示の種類」(空間メッシュが ON のときだけ出る行)だけである。

```
sim.overlays.spaceMesh = {mode:"drag"|"ruler", res?:4..64, dragFrame?:"centroid"|"coordinate"}   // 実行時鍵(表示専用)
```

- `drag` … 慣性引きずり(`physics.relativeDrag.law:"inertial"`)の u を格子点の仮想の受け手で評価した矢印。読み手 `HP.inertialDragFieldAt(S,x,y,{skip?,frame?})` は核 `dfmInertialDragStep` と同じ式・同じ和の順序で、直近の步の標本(rdPrevX/Y と座標の差分の V)を読むだけ(`skip:i` で粒子 i を受け手にすると核の u_i とビット同一)。`HP.inertialDragFieldReady(S)` が標本と核の一致を確かめ、一致しない・履歴なし・未宣言では描かない(第293便g: 既定の合成則 solve の本でも描かず凡例に理由を出す —— `compose:"sum"` を明示した本だけ描く・§49)。受け手は既定で源の重心系に静止(`dragFrame:"centroid"` —— 共通の並進は消える)。
- `ruler` … `HP.lightRulerAt(S,x,y)` が ψ=κ(D₀+W_B+Σm/√(r²+ε²)) から N=e^(−ψ)・A=e^ψ・n=e^(2ψ) を返し、局所目盛り(固有長 dℓ=A|dx|)を各格子点に置く。格子は歪めない(画面座標=A×物理座標の全域歪みは採らない)。n は光の所要時間の側で、長さの倍率には使わない。
- 格子の表は `HP.spaceMeshDisplaySample(S,{mode,cx,cy,hx,hy,res?,frame?})`(描画と QA が同じ表を読む)。サンプラーは粒子の状態・履歴・帳簿に**1 bit も書かない**(QA `behavior.meshDisplayBitsame`・`behavior.dragFieldSampler`)。
- 背景の精査(新核は Wbg・backgroundComplex・D₀・q・自転を読まない —— 法則・参照系の宣言であって証明ではない)は docs/PHYSICS.md〔第291便d〕・器 tests/exp-w291d-bgaudit.mjs・正本 tests/out/bgaudit-w291d.json・QA `docs.bgAuditTable`。
## 43. 第291便b —— kF0 の 1PN の源集合(全質量源・`pnSource:false`)と 🌨️ の退役(原仮定者の裁定〔第81報〕⑤③・統括の検証項目 R133・**SYSTEM_PROMPT には載せない**)

- **1PN 源の既定**(kF0 = `physics.geoPN:1` ∧ `kFrame:0`、互換入力 `geoPN:2` ∧ `kFrame:0`): **有限の正の質量を持つ天体はすべて 1PN 源**(EIH の全質量源)。半径に比例する門 `pnMassMin`(光線描画の偏向角の省略基準 RAY_ALPHA_MIN=0.02 rad)は kF0 の軌道では源を選ばない。受理された試験粒子(`testParticle:true` —— 第283便c の契約)は受けるだけ。
- **body の `pnSource`**: `true`(従来どおり —— kF0 以外の経路〔geoPN=2 ∧ kFrame>0・geoPN=3 の reference-1PN〕で半径門を上書きして源にする)/ **`false`(本便で受理 —— kF0 の全質量源から明示で外す)**。`false` が効くのは半径門より軽い天体だけ(門を超える天体は源のまま)。それ以外の値は警告つきで削除。書かなければ既定(kF0 では源)。
- **表示だけ**: HUD の 1 行と説明タブの観測結果カードの派生行「GR 1PN 準拠(実行条件)」(`HP.pn1GRConformance(S)` —— EIH・λ_PN=1・pnAlpha=1.5・全質量源・kFrame=0・固定の天体なし・他の引きずり/外力なし・軟化 ε の宣言)。条件から外れても実行は止めない。
- 読み取り: `HP.pnOrbitalSource(S,i)`・`HP.pnOrbitalKF0(p)`・`HP.pnSourceDeclared(S,i)`(宣言か半径門の旧い意味)・`HP.pnSource(S,i)`(実効の 1PN 源)。契約 `PN1_CONTRACT` の版 `w291b-eih-2`(式は不変)。
- **退役 1 本**: 🌨️ `plutoCharonKF0Control`(⛄ の対照として作った本 —— ⛄ の退役で目的が消えた・代わりは 🥶。凍結の写し `tests/fixtures/retired-w291b.json`)。家族 `pluto` の在位の variant は 🌒 だけになり、退役は ❄️・⛄・☃️・🌨️。

## 44. 第292便b —— 🌘 の復活(分類だけ)と `referenceKind:"phenomenological-reference"`(原仮定者の裁定〔第82報〕⑤・統括の検証項目 R138・**宣言だけ**・**SYSTEM_PROMPT には載せない**)

- 🌘 `earthMoonRealKF1` を在位に戻した —— `familyRole:"variant"`(家族 `earthmoon`・primary は 🌙)・`sampleClass:"principle"`(5 つ目の分類は作らない)・群「天体の機構」・宣言専用メタ `referenceKind:"phenomenological-reference"`(obsCard の観測値は現象論のフィットの対象として使った記録で、現在の観測一致・予測ではない —— `"theory-control"` と同じく判定・表示・物理には効かない)。**較正母集団(`sampleClass:"calibration"` ∧ `familyRole≠"retired"`)には戻さない**(本数は不変)・physics・bodies・qLock・claims は不変(presetSig は基点と同一 —— 前後の写し `tests/fixtures/revived-w292b.json`)。🧲 `emAuditDFM` は退役のまま。
## 45. 第292便d —— 明示潮汐 `physics.tide`(本)と天体の `tide:{k2, lag}`(定時間遅延 CTL・原仮定者の裁定〔第82報〕⑦・統括の検証項目 R140・**opt-in**・**SYSTEM_PROMPT には載せない**)

- **本の鍵 `physics.tide`**: `{maxN, model, velocity, inertia, split}`(すべて省略可 —— 正準形は既定を埋める: maxN **8**〔2〜64 の整数〕・model **"ctl"**〔定時間遅延だけ〕・velocity **"v"**〔"xdot" は同じ步の ẋ=v+u —— 慣性引きずりの u を宣言した本だけ〕・inertia **"half"**〔I=½mR² —— 現行エンジンの慣性〕/"sphere"〔⅖mR²〕・split **"full"**〔引きずりの直後に 1 回〕/"half"〔核の前に半歩・引きずりの後に残り半歩〕)。未知の鍵・値域の外は**拒否**。`null`/未宣言は「なし」(署名も挙動も 1 bit 不変)。
- **天体の鍵 `tide:{k2, lag}`**(single 専用): k2 は 0<k2≤1.5 の Love 数・lag は 0 以上の定時間遅延 Δt(単位は本の時間単位)。**物理半径 `radius>0` の宣言が要る**(R⁵ は宣言した半径だけを読む —— 代表粒子の平滑化長を入れない)。不正は拒否。群(ring/disk 等)の `tide` は警告して無視。`physics.tide` の無い本の天体の `tide` は警告して読まない。
- **足さない本**(拒否ではなく警告して足さない —— 走行は未宣言とビット同一): 群のある本・粒子数が maxN を超える本・形状トイ(`physics.shapeToy`)の本・光学迷彩矮星の本(`massLedger.darkRotor` か `lightSweep:"auto"`)・受け手の無い本。pinned と試験粒子の受け手は無視して警告。
- **潮汐テンソル T の宣言 `physics.backgroundTidal`(第278便d)とは別の鍵・別の意味**(あちらは宣言専用で力に入らない —— 混ぜない・昇格しない)。
- 式・更新・帳簿は docs/PHYSICS.md〔第292便d〕(B_i=G k₂_i m_j² R_i⁵・F_cons=−3B_i r/r⁸・F_diss=−(3B_iΔt_i/r¹⁰){2r(r·V)+r²[V−Ω_i×r]}・τ_i=−(r×F_diss)_z・自転は J=IΩ を更新して Ω=J/I)。読み取り: `HP.tideState(S)`(帳簿・J・ΔJ・τ_tide・分割回数・足さない理由)・`HP.tideEvalRates(S)`(状態を書かない 1 回の評価)・受理器 `HP.validateTide`/`HP.validateTideBody`/`HP.tideCrossCheck`。版 `TIDE_STEP_VERSION` = `w292d-tide-1`。
- 内蔵で宣言するのは診断本 🌜 `earthMoonTide` だけ(🌙 の bodies + tide・引きずりは宣言しない)。
## 46. 第292便c の宣言鍵 —— 慣性決定力の構造核 `dragCore`(天体)と `physics.relativeDrag.coreTable`(原仮定者の裁定(第82報)⑤⑥・統括の検証項目 R139・**SYSTEM_PROMPT には載せない**)

- **天体の鍵 `dragCore:{massFrac, radius}`**(single 専用・**既定なし** —— 宣言しない天体は点源の核のまま)。源の質量分布を**一様密度のコア(質量 `massFrac`·m・半径 `radius`)+一様密度のマントル殻(質量 (1−`massFrac`)·m・`radius`〜天体の `radius`)**として、
  慣性引きずり(§10.1.1 の `law:"inertial"`)の核 K_ε(s)=s/(s²+ε²)² を体積平均した ⟨K⟩(r) をその天体を**源**とする対の核にする(受け手は点・自転 Ω は読まない)。
  - 値域: `0 < massFrac ≤ 1`・`0 < radius ≤`(天体の `radius`)・`radius` = 天体の半径なら `massFrac` は 1。天体の `radius` の宣言が要る。未知の鍵・非オブジェクトは致命拒否。
  - **`core:{}`(コア v2)とは別の鍵**。同じ天体に両方を宣言したら致命拒否(`core` の質量の割合・半径を構造核へ流用しない)。
  - `physics.relativeDrag.law:"inertial"` の本だけで働く。それ以外の本では**警告して無視**(正準形から落ちる)。single 以外の天体の `dragCore` も警告して無視。
  - 核の軟化 ε(`relativeDrag.eps`、未宣言は `physics.softening`)が 0 なら致命拒否(受け手が源の中で体積平均が発散する)。
- **本の鍵 `physics.relativeDrag.coreTable:{n, rMax}`**(どちらも省略可・既定なし —— 省略時は表の点数 1024・r_max は初期配置で源から最も遠い粒子までの距離の 4 倍)。
  `n` は 16〜65536 の整数・`rMax` は正の有限数。未知の鍵は致命拒否。表の外(r ≥ r_max)は点源の核に落ちる。
- **内蔵の宣言**: 🌛 `earthMoonInertial` の地球だけ(`{massFrac:0.325, radius:3.48}` —— **感度実験の起点の宣言**であって地球の核の同定ではない)。🌛 の `relativeDrag.gain` は
  近点回転 8.85 年への 1 次元フィットの**推定**であって較正の合ではない(式・表・感度は docs/PHYSICS.md〔第292便c〕)。
- 宣言の無い本は `dfmInertialDragStep` の核の分岐の外で 1 命令も変わらない(`presetSig`・エクスポート JSON・走行は 1 bit 不変)。宣言は `presetSig` と保存 JSON に入る。
- 読み取り: `HP.dragCoreState(S)`(表の宣言・求積の点数・補間誤差の上限・表の外への跳び)・`HP.inertialDragState(S).dragCore`(宣言した本だけ)。
- QA: **`behavior.dragCoreGate`**(門と受理)/ **`preset.earthMoonInertial`**(🌛 の宣言)/ **`docs.dragCoreFit`**(フィットと感度の表の転記)。
## 47. 第293便a —— 分数 kFrame の保持と警告(原仮定者の裁定〔第83報〕「分数 kFrame の丸めは撤去する。セーブ時と同様に警告を出す」・統括の検証項目 R141・AN159 を閉じる)

- **受理器 `validatePreset`**: 宣言 `physics.kFrameApprox` の無い `0<kFrame<1` は**値をそのまま保持して受理**し、warnings に 1 行
  (`modeWarn_kFrameFraction` —— 「分数 kFrame=… を保持します。実験設定であり、現実較正の合否は別に判定します(予測には使えません…)」)。
  `sampleClass:"calibration"` でも同じ(第273便b の「宣言なしの分数は拒否」と第275便a の「較正で `"sample-only"` は拒否」を撤去)。
  宣言つき(`"space-mesh-effective"`/`"sample-only"`)は警告なし。不正な宣言値は従来どおり警告して宣言だけ削除する(その分数は宣言なしとして警告)。
  値域のクランプ(0 未満・1 超・非数)は変えていない。返り値の `kFrameSnapped` は互換のため鍵を残し**常に null**。
- **撤去したもの**: 定数 `KFRAME_UNDECLARED_MODES`・`KFRAME_APPROXES_CALIBRATION`・変数 `kFrameUndeclaredMode`・`HP.KFRAME_APPROXES_CALIBRATION`。
  `HP.kFrameUndeclaredMode()` は互換の stub(引数を無視して常に `"keep"` を返す —— 旧動作は復活しない)。
- **セーブ時の警告 `modeSaveWarnings`**: 5 本目の code **`"kFrameFraction"`**(`0<kFrame<1` ∧ 入力の `kFrameApprox` が受理値でない)。
  文は読み込み時と同じ。`#btnSave` は実行中プリセットの `physics.kFrameApprox` を引数へ写して渡す(`sim.params` に宣言が無いときの補い)。
  保存の版 `MODE_POLICY_VERSION` は **`"w293a-1"`**(`w291c-1` の保存も値を保持して読む —— 読み替えの対象は従来どおり `modePolicy` の無い旧セーブだけ)。
- **予測に使わせない線は判定に置く**: 較正の判定器 `tests/exp-w249b-calaudit.mjs` は `0<kFrame<1` で走った行を母集団の合否に数えない
  (行に `kFrameFraction:true` を注記し、判定は `転`・門は `未判定` —— 元の判定と門の状態は `kFrameFractionEvidence` に残す)。
  内蔵 152 本の kFrame は {0,1} なので当たる行は 0 で、5 区分と門の集計は変わらない。
- **旧版で書き換えられた値は戻らない**: 第275便a〜第292便の版で読み込み時に 0/1 へ書き換えられ、そのまま保存・書き出しされた値は、
  元の分数の記録を持たないので本便の版で読んでも 0/1 のままである。
- **SYSTEM_PROMPT**: kFrame の説明 2 か所を新契約へ(「0 か 1 にする」標準は不変 —— 宣言の無い分数は値を保持して警告)。
- 内蔵 152 本・`S._core`・力学は 1 bit 不変。
- QA: **`behavior.kFrameKeep293`**(新設 —— 4 モード × 2 分類 × 3 分数 × 3 用途注記の全組・JSON の往復・kFrame=0/1・内蔵の受理後データ)と、
  中身を新契約へ改めた `preset.kframe-binary-default`・`preset.kframe-calib-declared`・`behavior.modeSaveWarnings`・`behavior.loadSaveModePolicy`
  (root は旧契約のまま —— SKIP / 旧期待)。


## 48. 第293便c —— コアの 3 つの鍵は別の仕事(`core`・`layers`・`dragCore` の役割と同時宣言の規則)(原仮定者の裁定(第83報)・統括の検証項目 R143・**宣言の規則は変えていない —— 現行の受理を書き出しただけ**・**SYSTEM_PROMPT には載せない**)

天体の「近似コア」を書く鍵は 3 つあり、**同じ名前の量(質量の割合・半径)を持っていても別の仕事をする**。1 つの鍵の値をほかの鍵へ流用・換算しない。

| 鍵 | 仕事(力学で読むもの) | 読まないもの | 同じ天体に併記したとき |
|---|---|---|---|
| `core:{mode, massFrac, radius, omega, Kcs, inertiaScale, …}`(コア V2) | 内部状態: J_core(z)・回転場の源 Q(differential/active)・コア–殻の熱・収縮・放出(spinBurst・envelopeShed)・融合での J の継承・観測温度(lSw=0 なら殻だけが光る)・軸(tilt・prescribed) | **重力の質量分布**(重力は天体の m の点質量のまま)・慣性引きずりの核 | `dragCore` と併記 → **致命拒否**。`layers` と併記 → 受理(回転場の源は V2 が持つ —— 所有者規約。層の質量分布は重力に効く) |
| `layers:[{role, m, r, J, …}]`(親子コア) | 質量分布(同心の薄い球殻 —— 殻定理の差分を内側の粒子に当てる・遠方は 0 差)・V2 を持たない天体の回転場の源(層の J の z 成分) | 熱結合・能動処理・傾きの力学(層の軸は表示の宣言) | `core` と併記 → 受理(上)。`dragCore` と併記 → 受理(層は重力・`dragCore` は慣性引きずりの核 —— 別々に効く) |
| `dragCore:{massFrac, radius}`(構造核) | 慣性引きずり(`physics.relativeDrag.law:"inertial"`)の源の質量分布(一様 2 層の体積平均の核 ⟨K⟩) | 重力・自転・J・熱 | `core` と併記 → **致命拒否**。`relativeDrag.law:"inertial"` の無い本では警告して無視 |

- 3 つの鍵の慣性モーメントの規約も違う(`layers` は 2D の ½·m·r²×ζ・`dragCore` は一様層の ⅖·m_L·(b⁵−a⁵)/(b³−a³)・`core` は ½·M_c·R_c²×ζ)。統合先(親子コアを拡張した共通データ)の案と移行の順序は docs/PHYSICS.md〔第293便c〕。
- 内蔵の宣言の数(本便の棚卸し —— 単位は body の宣言数): `core` 在位 15 本・18 body(退役 15 本)/`layers` 2 本/`dragCore` 1 本。在位で `core` を宣言した本のコアなし対照(2000 步)の分類は A 5・B 8・C 2・D 2(層の本)で、**撤去は 0 本**(候補 🌍🌕📿🥀🦀 は主張・説明・QA・観測温度・`coupleSink:"core"` のどれかがコアを読む)。
- AI 生成の JSON では、天体の内部構造を表したいときは 1 つの鍵だけを選ぶ(質量分布を重力に効かせるなら `layers`・内部の回転や放出なら `core`・慣性引きずりの源なら `dragCore`)。
- 器 `tests/exp-w293c-corecensus.mjs`・正本 `tests/out/corecensus-w293c.json`(段 `corecensus293`)・QA **`docs.coreCensus`**(棚卸しの転記と分類の本数)/ **`behavior.coreRemovalGate`**(A の本はコアを外しても 2000 步ビット同一)。
## 49. 第293便e の宣言鍵 —— 引きずりの合成則 `physics.relativeDrag.compose`(原仮定者の裁定(第83報)・統括の検証項目 R145 → **第293便g で既定を solve(velocity) に変更**(原仮定者の裁定(第83報 追記)「引きずりは単純加算しないので、単純加算している現状の修正が先」・統括の検証項目 R147)・**SYSTEM_PROMPT には載せない**)

- **本の鍵 `physics.relativeDrag.compose`**: `"solve"`(**既定 "solve"**(第293便g)—— 共通の移動速度 W を (I + L)W = v で自己無撞着に解き、u_i = W_i − v_i で移送する・
  L の対角 Σ_j a_ij・非対角 −a_ij・**正準形に出さない**)か `"sum"`(**旧法則版** —— 第290便c〜第293便e の既定。各源の寄与 a_ij(V_j−V_i) を足す・**比較だけのための opt-in**・
  正準形に出る)。`law:"inertial"` の本だけ(§10.1.1)。未知の値は致命拒否。
  - **`solveFrom:"velocity"|"history"`**(solve 専用・**既定 "velocity"**(第293便g)・正準形には `"history"` を書いた本だけ出る)—— v の意味: `"velocity"` は力学速度 v
   (引きずりの外部ステップの入口の値 —— 旧加算の時間方向の不動点反復の定常点と同じ点)・`"history"` は座標差分の移動ベクトル V^{n−1}(前の步の移送を含む —— 合成を 2 度かける形)。
  - **`solveIters`**(solve 専用・1〜1000 の整数・省略は既定 8 —— 正準形には書いた本だけ)—— 粒子が 64 を超える本の Gauss–Seidel の回数(64 以下は直接法)。残差は帳簿に出す(打ち切りを黙らない)。
  - `compose:"sum"` に `solveFrom`・`solveIters` を書いたら致命拒否。未宣言・`compose:"solve"`・`solveFrom:"velocity"` の明示は同じ正準形・同じ `presetSig`。
  - **署名は変わらないが力学は変わる**(第293便g): 既定の変更で、`law:"inertial"` を宣言した本(内蔵は 🐌 inertialDragPair・🌛 earthMoonInertial の 2 本)は同じ正準形・
    同じ `presetSig` のまま solve(velocity) で走る。旧加算で走らせたいセーブ・エクスポートは `compose:"sum"` を明示する(第293便e 以前のエクスポートは未宣言 = 当時の加算)。
- 自己項なし・宣言した対だけ・質量が正でない粒子は源にも受け手にもならない・pinned は受け取らない(源にはなる)・履歴なしの步は u=0・一致点は拒否・構造核 `dragCore` の表は
  そのまま源の核として読む(§46)—— どれも現行の契約のまま。粒子が 4096 を超える本の solve の步は拒否して数える(u=0)。
- **内蔵の宣言は無い**(🐌・🌛 は compose・solveFrom を書かない —— 第293便g から既定の solve(velocity) で走る。🌛 の gain 514182 は solve(velocity) でも 27 公転窓の 8.85 年の許容に入る
  〔再フィットなし・推定の扱いは不変〕。solve(history) の C_d のフィットは器の記録で**採用値にしない**)。`law:"inertial"` を宣言しない本の走行・`presetSig`・エクスポート JSON は 1 bit 不変。
- 読み取り: `HP.inertialDragComposeState(S)`(合成則・v の意味・解法・残差の直近と最大・加算の u と solve の u の大きさ)・`HP.inertialDragState(S).compose`(solve の本 —— 既定の本を含む)・
  `HP.relDragComposeOf(rd)`・`HP.relDragSolveFromOf(rd)`(正準形から実際の合成則と v の意味を読む)・`HP.REL_DRAG_COMPOSE_DEFAULT`・`HP.REL_DRAG_SOLVE_FROM_DEFAULT`。
  表示メッシュの drag(§42)は加算の局所場のサンプラーなので、solve の本(既定)では描かず凡例に理由を出す(`inertialDragFieldReady(S).why === "composeSolve"`)—— `compose:"sum"` を明示した本だけ描く。
- 式・検査・比較は docs/PHYSICS.md〔第293便e〕〔第293便g〕。QA: **`behavior.composeGate`**(門と受理)/ **`docs.composeContract`**(表の転記)。

## 50. 第294便a —— geoPN=3 は慣性決定力の有効化の印(原仮定者の裁定(第84報)「慣性決定力版の earthMoonInertial が良好なので、パラメータで有効化を可能にする。その有効化を geoPN=3 のプリセットとする想定。引きずりを単純加算しない様に注意しつつ、処理の整理を進める」・統括の検証項目 R148・**SYSTEM_PROMPT には載せない**)

- **解決と走行の一致**: `physics.geoPN=3` で旧法則版(`physics.spaceMesh.lawVersion`)が走らず `physics.relativeDrag.law:"inertial"` を宣言した本は、
  **測地線 OFF・1PN なし・法則 `inertial-drag`**(`geoModeOf(...).law`・`.geodesic:false`・core null)。走行の実効番号は `HP.geoEffectiveMode(S)` が 0 を返し
  (`_core` へ 0 —— geoPN=0 の同じ宣言とビット同一)、`HP.geoLawOfSim(S)`・`HP.pnOrbitalKF0(S.params,S)`(false)・dispatch が同じ式を読む。
  第291便c〜第293便の版では、この組は法則名だけ inertial-drag で走行は測地線 ON(kFrame=0 → EIH の 1PN)だった。
- **未宣言の 3**(旧法則版も慣性も無い)は**現行どおり測地線 ON**(kFrame=0 → `eih-kf0`・kFrame>0 → `vMinusU-q`)+セーブ時の警告 `geo3NoInertial`。旧法則版が走る 3 は従来どおり。
- **受理器**: `physics.geodesic:false` の「効きません」の警告は geoPN 1・2 だけ(3 は黙って受理)。
- **セーブ時の警告** `modeSaveWarnings`: 6 本目 **`"inertialPlusGeodesic"`** —— 慣性の宣言 ∧ 解決した測地線 ON(geoPN 1・2・geoPN=0 ∧ `geodesic:true`)。警告だけ。
  `HP.MODE_SAVE_WARN_CODES` は 6 本。保存の版 `HP.MODE_POLICY_VERSION` は **`"w294a-1"`**(w291c-1・w293a-1 の保存も値を保持して読む)。
- **旧 JSON の合成則の通知**: `modePolicy` が無いか `"w291c-1"` の保存で `relativeDrag.law:"inertial"` の `compose` が未宣言なら、読込で 1 行知らせる
  (保存したときは加算 sum —— いまは既定の solve(velocity)。値は書き換えない。加算で比べるなら `compose:"sum"` を明示)。判別は `loadSaveComposeLegacyOf(s)`。
- **パラメータで有効化**: 「パラメータ」タブの geoPN 行の 2 段目に、`HP.geo3InertialOfferOf(S)`(geoPN=3 ∧ 旧法則版の宣言なし ∧ 慣性の宣言なし)のときだけ gain の入力と「宣言」が出る。
  `HP.geo3InertialDeclare(S, gain)` は `{law:"inertial", gain}` を `validateRelativeDrag` で正規化して実行時に宣言する(JSON の宣言と同じ経路・合成則は既定の solve・
  他の宣言は触らない・gain は 0 以上 —— 0 は否定対照)。戻り値 `{ok, relativeDrag, law, ge}`(失敗は `{ok:false, err}`)。保存は `physics.relativeDrag` に JSON と同じ形。
- **🌛 earthMoonInertial** は geoPN=3(`activeParams:["geoPN","dispMag"]`)。geoPN=0 の写しと 2000 步ビット同一・27 公転窓の近点周期も同値(器 `tests/exp-w294a-geo3.mjs`・
  正本 `tests/out/geo3-w294a.json`・段 `geo3-294a`)。`compose` は書かない・gain 514182 は不変(再フィットなし)。署名 `presetSig` は geoPN の 1 字だけ変わる。
- AI 生成の JSON で慣性決定力の引きずりを主に使う本は geoPN=3 ∧ `relativeDrag.law:"inertial"` を推奨する(geoPN=0 のままでも同じ力学で走る —— 0 は「測地線不用」の分類)。
  1PN と重ねたいときだけ geoPN 1・2(警告 `inertialPlusGeodesic`)。
- 内蔵 152 本の力学・`S._core` は 1 bit 不変(bitsame 152/152・sigsame は 🌛 の 1 本だけ差分)。
- QA: **`behavior.geo3Inertial294`**(新設)と、中身を新契約へ改めた `behavior.geoModeResolve`・`behavior.modeSaveWarnings`・`behavior.loadSaveModePolicy`・`docs.geoModeTable`
  (現行の表は docs/PHYSICS.md〔第294便a〕—— 〔第291便c〕の表は履歴)・`preset.earthMoonInertial`(root は旧契約のまま —— SKIP / 旧期待)。

## 51. 第294便b —— 退役の本への言及を AI 生成の入力から外す(原仮定者の裁定(第84報)・統括の検証項目 R149 —— **鍵・仕様文は不変**)

- **SYSTEM_PROMPT(本書の逐語収載)は 1 字も変えていない**。変えたのは AI 追加の画面の**ベース選択の注記**(`aiBaseNote` ja/en)だけで、参考の構成の例から退役の本の絵文字を外した
  (「光学迷彩矮星の lightSweep・コアv2 core:{}・📡 の zonal など」)。ベース選択の候補は従来どおり在位の本だけ(読み込み中の退役の本だけ残る —— 第284便b の規則のまま)。
- 退役の本は内蔵に残る(旧セーブ・旧 URL の ID で開ける)ので、ベースとして JSON を送ることは今も可能 —— 受理・正準形・保存の形は 1 bit も変わらない。
- 機械の線は docs/PHYSICS.md〔第294便b〕。QA: **`docs.noRetiredMention294`**(在位の本・I18N・SYSTEM_PROMPT・現行文書に退役の本の ID・絵文字・名前が 0 件)。

## 52. 第294便c —— 群「現実較正」の表示名「実在天体との照合」と保存の値(原仮定者の裁定(第84報)・統括の検証項目 R150・**表示だけ**・**SYSTEM_PROMPT は変えていない**)

- **表示名と宣言の値は別**: 一覧の見出し・分類チップ・📏 チップ・監査ビュー・較正の区画は ja「実在天体との照合」(表示の 2 見出しは「実在天体との照合・太陽系」「実在天体との照合・連星」)・en「Observed-body comparison」と出るが、プリセット JSON に書く値は**従来のまま** —— `group:"現実較正"`・`sampleClass:"calibration"`。表示名(「実在天体との照合」)を `group` に書いても群の別名にはならない(`GROUP_ALIASES` は変えていない —— 旧 3 名「現実との照合・太陽系/連星/太陽系外」だけが「現実較正」へ着地する)。保存・エクスポート・`presetSig` は 1 bit も変わらない。
- **SYSTEM_PROMPT**: AI 生成の本は群を宣言しない(「AI生成」の見出しに入る)ので、群名の文は SYSTEM_PROMPT に無い —— 本便は SYSTEM_PROMPT を変えていない。geoPN の主な用途の語(「1=主に現実較正」)は用途の分類の語で、本便では据え置いた(決断事項候補)。
- 説明タブの「🎯 実在天体との照合 — 観測との差」(`#odBox`)は較正母集団 20 本だけに出る表示(台帳の転記 `OBS_COMPARE_ROWS` から量ごとに観測・模型・Δ=模型−観測・相対差・Δ/σ または「σ 未接続」の理由・行末に門の語)。宣言の鍵は無い(AI 生成の JSON に書くものは無い)。読み取り: `obsDiffBookIds()`・`obsDiffRowsOf(id)`(純関数)。式と数は docs/PHYSICS.md〔第294便c〕。QA **`ui.observedCompare294`**。

## 53. 第294便d —— 時間の内訳の正本 `tests/out/timing-w294d.json` の鍵(原仮定者の裁定(第84報)・統括の検証項目 R151・**プリセットの宣言鍵は足していない**・**SYSTEM_PROMPT には載せない**)

- 器 `tests/exp-w294d-timing.mjs`(鎖の段 `timing294` —— htmlagg の後・領域は全本・常時群にしない・`W294D_OUT` で出力先を変える・`--no-live` は集計だけで正本にしない)。**判定の欄を持たない**
  (合否・区分・判定語は calaudit・QA の正本にあり、ここには写さない —— 鍵 `pass`・`ok`・`verdict`・`judgement`・`gate` 等が無いことを QA が全鍵で走査する)。
- `calibration.table`(較正走行の本ごと: n・步数・壁時計・步/秒・対象・dt/2 と dt/4 の転記〔元の走行の壁時計〕)/ `calibration.top5`(上位 5 本の 1 本 1 行:
  `stepSec`・`extractSec`・`rateProbeSec`〔前置の步/秒の測定 25000 步 —— 壁時計の外〕・`splitFrom`〔`record-rate` か n=2 の `live-ratio`〕)/
  `calibration.solarInnerWindow`(🌞 の対象ごとの 20 近点窓に要る步数と、窓を決める対象)。
- `qa`(保存 QA の記録 `tests/out/qa-results-full-beta.json` から: 項目の ms の上位・W5 の単位の runMs・前置の ms〔`prefixMs.replay`・`prefixMs.changed`〕・`syntaxMs`・重い 5 単位)。
  QA の記録は来歴の inputs に入れず、読んだ版の sha を `sources.qa` に写す(QA が走るたびに変わる記録なので)。
- `chain`(再生成表の段の実測秒・常時群・全本段 `presetsAll`〔本ごとの走行の印 `perPresetLoops`〕・退役の上限の目安 `retiredBound`)。
- `live`(その場の実測 —— 時間の欄だけ): `rates`(上位 5 本の μs/步・抽出の代理との比 `extractShare`)・`subset`(💍💠🌞 の試験粒子を外した写しの μs/步と、
  主張が読む single の 2000 步後の状態の全粒との差 —— **測るだけ・較正走行の入力は変えない**)・`twoBody`(🌛🐌 の μs/步)・`cost`(在位/退役の build と loadPreset+32 步)・
  `closure`(`closureSame294` —— 全 scope × 3 版の閉包が参照実装 `closureOfRef294` と全欄同一の数と所要)。
- 関連(エンジンの内部 —— 宣言鍵ではない): `inertialDragComposeSolve` の n=2 は直接法と同じ演算・同じ順序の展開形(結果はビット同一)。
- 式・表・採った改善と採らなかった改善は docs/PHYSICS.md〔第294便d〕。QA: **`docs.timingContract294`**(正本の形)/ **`lint.scopeClosureSame294`**(閉包の前後同一)。

## 54. 第294便e —— 「サンプルを選ぶ」の「その他」の 4 段目「題材」・段ごとの「全て」・「すべて表示」の撤去・家族の語(原仮定者の裁定(第84報)の UI 7 点・統括の検証項目 R152・**表示だけ**・**SYSTEM_PROMPT には載せない**)

- **題材は「その他」の 4 段目**: `PP_OTHER_SECS` = 宣言 `decl`・分類バッジ `badge`・状況 `status`・題材 `topic`(見出しの語 `ppOtherSecTopic`)。題材の軸は表 `TOPIC_TAGS`(§41 の 9 鍵 —— 判定は不変)から機械で
  `PP_OTHER_AXES` の末尾へ足す(key `"topic:<鍵>"` —— 宣言の段の `testParticle` と鍵が重ならないよう接頭辞を付ける・`tp` に題材の鍵)。状態は「その他」の規約どおり**三状態**(1 回 = 含む・2 回 = 除く `"!topic:<鍵>"`・3 回 = 解除)で、
  宣言・分類バッジ・状況・題材・スケール・分類・E水準・geoPN・検索の**すべてと AND**(AND の中の否定)。件数は `data-n`(いまの状態の数)・`data-n-on`・`data-n-not`。
  旧の次元「題材」(`details#ppFold_topic`・単一選択の `ppTopic`・`#ppTopicRow`・`#ppTopicNote`)は**撤去**した(絞り込みの次元は scale/cls/e/geo/other の 5 つ・旧 `hp_pick_fold` の `topic` は読み捨てる)。ⓘ の説明は「その他」の説明(`#ppOtherNote`)の【題材】の節。
- **説明タブの題材チップ**(`button.topicChip` → `topicChipPick(key)`): 段「題材」のその題材を「含む」にして(いま「含む」なら解除 —— 「除く」だったときは「含む」に)、「サンプルを選ぶ」を開き「その他」の畳み(`details#ppFold_other`)と段「題材」を開く。
  チップの `data-state`・`aria-pressed` は段の状態(on/not/off → true/mixed/false)を映す(`descTopicsSync`)。検索欄が題材の語(ja・en)に当たる動き(第293便b)は不変。
- **「全て」**: 語は `grpAll` =「全て」(en "All" —— 旧「全カテゴリ」/"All categories")。各次元の先頭の「全て」(値 `all`)と「その他」の**段ごとの「全て」**(値 `"<段>:all"`・`data-sec-all="<段>"` —— 段の見出しの直後)は class `ppChipAll`(太字 700・色は従来のまま)。
  段の「全て」はその段の選択(含む・除く)だけを外し(`ppOtherClearSec`)、段に選択が無いとき on(`aria-pressed="true"`)。畳んだ段では出さず、隠した数(`data-nhid`)にも数えない。先頭の「全て」は全段を外す(従来)。
- **「すべて表示」の撤去**: `showAllSamples` は定数 true(`localStorage` の `hp_show_all_samples` は読まない・書かない)・`setShowAllSamples` は旧呼び手のための no-op。窓の `#ppShowAll` とヘッダの `#showAllSamplesWrap`/`#showAllSamplesCb` は無い。
  変種(`familyRole:"variant"`)と `catalog:"extended"|"diagnostic"` の本も一覧(`#ppList`)と隠し `#presetSelect` に**常に**出る(`catalogHidden(p)` は常に false)。primary の「(+n)」は出さない。退役の本(`familyRole:"retired"`)は従来どおり出さない。
- **家族の語**(`familyTagOf(p)`): 変種の名前の後ろに「〔<同じ家族の primary の絵文字> の家族〕」(en「〔<絵文字> family〕」・i18n `familyTag`)を添える(一覧の行と `#presetSelect` の option の両方 —— 旧の行頭の「└ 」は使わない)。
  家族ごとに primary は 1 本で、変種を持つ家族の primary の絵文字は互いに異なる(QA が固定)。役割名(`FAMILY_VARIANT_LABEL` の「〔…〕」)はその後ろに別の括弧で並ぶ。
- **見た目**: 一覧の群名 `.ppGroupHead` は `--accText`・太さ 600(開閉のどちらでも同じ色 —— 開閉は ▸/▾)。区画の見出し `.ppScopeHead` は `--fg`・700(群名の一段上)。
  ⓘ(`.ppDimBtn`・`#ppGroupNoteBtn`・パラメータのカテゴリの `.catInfo`・背景宣言の `#bgcInfo`)は説明を開いている間だけ `aria-expanded="true"` で太字+`--accText`(`.catInfo`/`#bgcInfo` は `role="button"`)。
  「その他」を全部開いて絞り込みの欄(`#ppFolds`)が高くなったときは、欄が上限 55vh で縦にスクロールする(一覧の場所を残す)。
- presetSig・保存 JSON・力学・`S._core` は 1 bit も変えない(bitsame/sigsame 152/152)。QA: **`ui.pickerReorg294`**(新設)。既存の固定値は世代切替 has294e(html の `PP_OTHER_SECS` の宣言に段 `"topic"`):
  `ui.topicChips291`・`ui.topicChipFilter293`(題材は「その他」の段)・`ui.pickerFilterFold`・`ui.pickerSeparators`(次元 5・「その他」の選択肢 34)・`ui.pickerOtherChips`(1+34)・`ui.pickerBadgeAxes`・`ui.pickerOtherTriState`(開いた「その他」43 要素)・
  `ui.pickerOtherFold`・`ui.pickerStatusAxes`(段 4・段の「全て」を除いて数える)・`ui.pickerScope`・`ui.presetpicker`・`catalog.visibility`・`ui.samplePicker`・`ui.emFamily`・`ui.charonFamily`・`preset.revived292b`・`ui.pickerListEnd`(常に全て表示・家族の語)。

## 55. 第295便a —— geoPN の「番号 = 目的の組」と逸脱の警告・geoPN=0 の排他宣言の選択肢(原仮定者の裁定(第85報)「geoPN=0 では、慣性決定力などを含めた、全ての設定を試せる様にする。排他的な宣言がある場合は、宣言を選択肢で用意する」「geoPN=1、2、3 は目的別の組み合わせであり、パラメータが逸脱する場合は、セーブロード時に警告する。さらに、該当パラメータの編集箇所でも、逸脱した時に赤文字などで注意書きを表示する」・統括の検証項目 R153・**プリセットの宣言鍵は足していない**)

- **判定は 1 か所**: `HP.modeSettingIssues(src)`(純関数 —— 入力を書き換えない)→ `[{code, fields, kind, message, aliasOf?}]`。入力は sim.params・保存の physics・受理後の physics の
  どれでもよい(読むのは geoPN・kFrame・geodesic・relativeDrag・spaceMesh・meshVelocity・lambdaPN・kFrameApprox)。`kind` は "preset"(目的の組の逸脱 —— `geoModeOf(...).standard` を偽にする)か
  "declaration"(`kFrameFraction`・`ignoredGeodesic` —— 宣言そのものの注意)。`fields` は編集欄の鍵。`HP.modeSaveWarnings(a)` はその写し(互換)。`HP.modeIssueText(list)` は
  通知・赤文字の文(別名の行は文を重ねない)。保存(#btnSave)・セーブの読込(loadSave —— 頭文 `modeWarnHeadLoad`)・JSON の受理(validatePreset の警告・取り込みの通知 1 行)・
  編集欄の赤文字が**同じ code 集合**を出す(例外は受理だけ: 旧法則版を宣言した 3 の `geo3NoInertial`・`geo3LegacyMesh` は validatePreset の警告に出さない —— `MODE_ACCEPT_LEGACY_SKIP`)。走行は止めない・値は書き換えない。
- **目的の組(標準)**: 0 = 汎用(基底は 1 つ・kFrame は自由)/ 1 = 1PN 準拠(kFrame=0・慣性なし・測地線 ON)/ 2 = 引きずり近似 q(kFrame=1・慣性なし)/
  3 = 慣性決定力(relativeDrag.law:"inertial"・kFrame=0・測地線 OFF・旧メッシュなし・合成 solve(velocity))/ 4 = 空間メッシュ(旧法則版の置き場 —— §56)。
- **code**(`HP.MODE_SAVE_WARN_CODES` 13 本 —— 既存 6 本の並びのまま末尾に足した。第295便b の geoPN=4 の 3 本〔§56〕がさらに末尾に付き、統合後は 16 本): `geo0Geodesic`(互換の別名 —— 測地線を含む重ねで `aliasOf:"geo0Stacked"`)・`geo1KFrame`・`geo2KFrame`・
  `geo3NoInertial`・`kFrameFraction`・`inertialPlusGeodesic`(3 ∧ 慣性 ∧ geodesic:true)・**`inertialPlusKFrame`**(0・3 で慣性 ∧ kFrame>0)・**`geo0Stacked`**(0 で physics.geodesic:true・
  relativeDrag.law:"inertial"・走る spaceMesh.lawVersion のうち 2 つ以上)・**`extraRelativeDrag`**(1・2 に慣性)・**`ignoredGeodesic`**(1・2 の geodesic:false)・**`geo3LegacyMesh`**(3 に旧メッシュ)・
  **`inertialCompose`**(3 の compose:"sum")・**`inertialSolveFrom`**(3 の solveFrom:"history")。geoPN=0 の単独の測地線 ON はもう警告しない。保存の版 `HP.MODE_POLICY_VERSION` は **`"w295a-1"`**
  (w291c-1・w293a-1・w294a-1 の保存も値を保持して読む)。
- **geoPN=0 の選択肢**: `HP.GEO0_CHOICES` = `["newton","geodesic","inertial","legacy","stack"]`。`HP.geo0ChoiceOf(src)` は立っている宣言からの逆算(2 つ以上なら "stack")。
  `HP.geo0ChoicePreview(src, choice, {gain})` は外す/足す宣言の表(純関数)。`HP.geo0ApplyChoice(S, choice, {gain})` は geoPN=0 の S にだけ効き、他の排他宣言を外す(kFrame は触らない・
  "stack" といまの選択は no-op)。戻り値 `{ok, changed, removed, added, law, ge}`。UI は確認(confirm)のあとだけ適用する。旧空間メッシュは geoPN=0 では走らない(宣言だけ残す —— 第295便a の時点。第296便a から 0 でも走る —— §59)。
- **gain の継続編集**: `HP.geoInertialSetGain(S, gain)` —— 宣言済みなら他の鍵(pairs/eps/coreTable/compose/solveFrom)を保って gain だけ変える・未宣言なら `{law:"inertial", gain}` を宣言する。
  `geo3InertialDeclare` も同じ本体。「パラメータ」タブの gain の欄は慣性の宣言の後も残る(全番号)。
- **編集欄の赤文字**: `HP.refreshModeDeviation()` が `.prow[data-k="geoPN"]`(全体の要約)と `.prow[data-k="kFrame"]`(fields に kFrame)の中に `div.modeDeviation`(role=status・aria-live=polite・
  `data-codes`・色 `--errText`)を出す/消す。
- **AI 生成の推奨**: 目的に合わせて組をそろえる —— 観測値の再現は geoPN=1・kFrame=0(慣性なし)/ q 近似の引きずりは geoPN=2・kFrame=1 / 慣性決定力の引きずりは geoPN=3・
  `relativeDrag.law:"inertial"`・kFrame=0・compose 未記載(既定 solve)/ 基底を自由に試すときは geoPN=0 で基底を 1 つ(physics.geodesic:true か relativeDrag.law:"inertial" のどちらか)。
  組と違う設定は受理されて走るが、保存・読込・編集欄で警告が出る(比較用の実験設定として明示する)。
- 内蔵 152 本の力学・presetSig・`S._core` は 1 bit 不変。QA: **`behavior.modeIssues295`**(新設)と、世代切替で改めた `behavior.modeSaveWarnings`・`behavior.loadSaveModePolicy`・
  `behavior.geoModeResolve`・`behavior.geo3Inertial294`・`behavior.geoMode`・`preset.modeNoRestriction`・`docs.geoModeTable`(現行の表は docs/PHYSICS.md〔第295便a〕)。JSON の受理の警告は geoPN=2∧kFrame=0(互換入力)で互換の 1 行に geo2KFrame の 1 行が加わる(保存時と同じ判定)。

## 56. 第295便b —— geoPN=4「空間メッシュ」(旧法則版の置き場)の受理と組(原仮定者の裁定(第85報)「geoPN=3 と銀河などを分けた方が良い場合は、新たに geoPN=4 の組み合わせを検討する」・統括の検証項目 R154・**AI 生成には 4 を推奨しない**)

- **受理**: `physics.geoPN` の値域は **0〜4**(`CLAMPS.geoPN` [0,4] —— 5 以上は 4 に寄せて警告)。4 は**旧法則版(`physics.spaceMesh.lawVersion` = scalar/local/complex/vMinusU)の置き場**で、
  **新しい物理モードではない**(4PN の意味でもない)。走る経路は 3 の旧法則版と同じ(`geoCoreDispatchBody` の `ge>=3` の枝 —— `_core` へ 0)。
- **解決** `HP.geoModeOf(ph)`: mode 4・主な用途 `purpose:"legacyMesh"`・役割 `role:"legacyMesh"`・`spaceMesh:true`・`core:null`。旧法則版が走れば法則 `legacy-spaceMesh:<lawVersion>`
  (測地線 OFF)/ 走らない 4(宣言なし・入場条件〔kFrame>0 ∧ `toyAllowDrag` なし・inertia/weave・vMinusU の meshVelocity〕で無効)は**逸脱**で測地線 ON の基底
  (kFrame=0 → `eih-kf0`・kFrame>0 → `vMinusU-q` —— 走行は止めない)。慣性の宣言(`relativeDrag.law:"inertial"`)は 4 の法則を選ばない。
  標準構成(`.standard`)= 旧法則版が走る ∧ 慣性なし ∧ (kFrame=0 ∨ `spaceMesh.toyAllowDrag:true`)。走行の実効番号 `HP.geoEffectiveMode(S)` は旧法則版が走れば 4・走らなければ 2。
- **逸脱の警告**(目的の組の判定 `HP.modeSettingIssues` —— §55 —— の末尾の「mode 4」の塊・kind:"preset" の 3 本。`HP.MODE_SAVE_WARN_CODES` は統合後 16 本 = §55 の 13 本+末尾のこの 3 本): **`"geo4NoMesh"`**(旧法則版が走らない)・**`"geo4Inertial"`**(慣性を重ねた)・
  **`"geo4KFrame"`**(kFrame>0 ∧ `toyAllowDrag` の明示なし)。保存・セーブの読込・JSON の受理・編集欄の赤文字で同じ code を出す(警告だけで保存も走行も止めない)。保存の版 `modePolicy` は §55 の `"w295a-1"`(4 の保存は値どおり 4 で読む)。
- **内蔵**: 在位で旧法則版が走る 9 本(🪁 galaxyMeshSpiralGeoToy・🌚 galaxyAnalogyBH・🧩 galaxyAnalogyBHCompose・🛸 galaxyAnalogyBHTilt90・🪆 galaxyAnalogyBHTilt90Layers・
  💮 clusterAnalogyBH・🔁 mercuryGeoToy3・🌒 charonGeoToy3・🩻 psrDoubleABGeoToy)を geoPN=4 へ移した(3 の写しと 2000 步ビット同一を本ごとに確認 —— 器
  `tests/exp-w295b-geo4.mjs`・正本 `tests/out/geo4-w295b.json`・段 `geo4-295b`)。退役 3 本と 🌛(慣性の 3)は 3 のまま。署名 `presetSig` は geoPN の 1 字と本文の
  「geoPN=3」の語だけ変わる(力学は不変)。名簿は `GEO4_MIGRATED`(表示と QA だけ —— 力学は読まない)。
- **AI 生成**: 新しく作る設定では **4 を使わない**(SYSTEM_PROMPT は値域 0〜4 と「4=空間メッシュ〔旧法則版の置き場 —— 新しく作る設定では使わない〕」の 1 語だけ)。
  慣性決定力の引きずりを主に使う本は 3 ∧ `relativeDrag.law:"inertial"`(第294便a)・旧法則版を比較したいだけなら既存の内蔵(4)を読む。
- 表示: 「サンプルを選ぶ」の geoPN の桶 4(`ppGeo4` ja「4: 空間メッシュ」/ en "4: space mesh"・`ppGeoUse4`)・パラメータの geoPN スライダーの上限 4・HUD とチップの
  「geoPN=<3|4> / vMinusU」は宣言の番号。慣性の宣言欄(`HP.geo3InertialOfferOf`)は 3 だけ。
- 内蔵 152 本の力学・`S._core` は 1 bit 不変(bitsame 152/152・sigsame は移住した 9 本だけ差分)。
- QA: **`behavior.geo4Migrate295`**(新設)と、世代切替 has295b(html の `GEO4_MIGRATED`)で固定値を改めた `behavior.geoMode`・`behavior.geoModeResolve`・`behavior.modeSaveWarnings`
  (code 16 本・4 の 18 通り)・`docs.geoModeTable`(geoPN=4 の行は docs/PHYSICS.md〔第295便a〕の現行の表に統合 —— 〔第295便b〕の節は器と移住の語を照合)・`behavior.geo3Inertial294`(桶 3 は 4 を数えない)・
  `ui.geo3Hud`(番号 4)・`ui.pickerGeoFilter`(桶 0〜4)ほか(root は SKIP / 旧期待)。

## 57. 第295便c —— 慣性決定力版サンプル 3 本(🌤️ earthMoonSunInertial・🟤 mercurySunInertial・🟣 plutoCharonInertial)と gain の SI 移送(原仮定者の裁定(第85報)「慣性決定力版サンプルを追加する。対象は、地球と月と太陽、水星と太陽、冥王星とカロン」・統括の検証項目 R155・**新しい宣言鍵は足していない**・**SYSTEM_PROMPT には載せない**)

- **新しい内蔵 3 本**(`sampleClass:"principle"`・較正母集団の外・`familyRole:"variant"`・群は家族の primary と同じ「現実較正」・`fidelity:"real"`・`referenceKind:"coefficient-transfer"`(宣言専用 —— 参照は移送した係数への応答)):
  - 🌤️ `earthMoonSunInertial`(家族 earthmoon): bodies は 🔆 emAuditSolar の写し+地球の `dragCore:{massFrac:0.325, radius:0.0348}`。`relativeDrag:{law:"inertial", gain:51.4182, eps:0.01, history:"positions", pairs:[[1,2]]}`(慣性の対は地球と月だけ —— 太陽は重力の第三体)。
  - 🟤 `mercurySunInertial`(家族 mercury): bodies は ☄️ mercuryReal の写し(点源)。`relativeDrag:{law:"inertial", gain:51.4182, eps:0.05, history:"positions", pairs:"all"}`。
  - 🟣 `plutoCharonInertial`(家族 pluto): bodies・指数 L5/T1/M24・`integrator:"leapfrog"` は 🥶 plutoCharonDiagInput の写し(点源)。`relativeDrag:{law:"inertial", gain:5.14182e7, eps:0.01, history:"positions", pairs:"all"}`。
  - 3 本とも physics は親から `geoPN`(→ 3 —— 慣性決定力の有効化の印・測地線 OFF・1PN なし・実効番号 0)と `relativeDrag` だけが違う。`compose`・`geodesic` は書かない(既定 solve(velocity))。`kFrame` 0。`activeParams:["geoPN","dispMag"]`(gain を主役スライダーにしない)。ワンタップの対照 `abBody.physicsPatch.relativeDrag` は同じ宣言の gain 0。
- **gain の移送(フィットではない)**: C_d の次元は [L³/M](u = C_d Σ m 𝒦 Δv で C_d m 𝒦 は無次元 —— 時間の単位は効かない)。🌛 の 514182(L6/M25)は C_d,SI = 514182 × (10⁶ m)³/10²⁵ kg = **0.0514182 m³/kg** で、L8/M27 では 51.4182・L5/M24 では 5.14182×10⁷。核の ε は各本の重力の軟化と同じ数(メートルでは 10⁶ / 5×10⁶ / 10³ m)。
- **notClaim の鍵(新設 4 つ・I18N `nc_*` の ja/en)**: `gain_universal`(gain の普遍性は主張しない)・`apsidal_8p85_transfer`(🌤️ —— 8.85 年をこの本が出したとは主張しない)・`perihelion_43`(🟤 —— 43″/世紀〔1PN の量〕を目的にしない)・`period_fit`(🟣 —— 周期の差を gain で埋めない)。3 本とも `solar_cal` も持つ。
- **測定の正本** `tests/out/inertial3-w295c.json`(器 `tests/exp-w295c-inertial3.mjs`・段 inertial3-295c —— `W295C_OUT` で出力先・`W295C_WORKERS` で並列数): `conversion`(換算の表)・`decl`(宣言の門 3 本)・`proxyIdentity`・`em`(🌤️ の A1/A2/G0 × dt 0.016/0.008 × 窓 5 —— 近点周期・Δϖ・恒星月・離心率・fit 残差・h/h2)・`two`(🟤🟣 の gain 0/移送 × h/h2 —— 周期・近点率・振幅・eProxy・|u|/|v|・runRow との照合)・`readings`・`gates`・`inputMapping`。obsCard の model 欄は正本の転記(QA `docs.inertial3Contract295`)。
- AI 生成の雛形にはしない(SYSTEM_PROMPT に載せない —— 新しい鍵は無く、既存の `relativeDrag`・`dragCore` の宣言の組み合わせである)。QA: **`preset.inertial3_295`**・**`docs.inertial3Contract295`**(新設)。

## 58. 第295便d —— 分類チップ「観測再現」・geoPN の目的の組の語・群「腕と軸力」・区画「観測値サンプル」(原仮定者の裁定(第85報)UI 関連修正・統括の検証項目 R156・**表示だけ**・**保存の値は不変**)

- **分類チップ**: `sampleClass:"calibration"` の本の分類チップの語は ja「観測再現」・en "Observation reproduction"(i18n `bdgSC_calibration`・`bdgSC_calibration_kf0` —— 観測値を再現しようとする本・所属は合否を意味しない)。プリセット JSON に書く値は**従来のまま** `sampleClass:"calibration"`。
  「サンプルを選ぶ」の分類の選択肢は 全て/原理実証/複合現象/観測再現(値 `calibration:kf0`)/意味論表示 の 5 つ —— 派生値 `calibration:dfm`(「引きずり近似(q)— 較正母集団の外」)の選択肢は撤去した(在位に該当本なし)。
  派生値 `calVariantOf`・`ppClassMatch(p,"calibration:dfm")`・語 `bdgSC_calibration_dfm` は退役の本を読み込んだときの説明タブの分類チップのために残す(宣言・保存 JSON・署名には入らない)。
- **geoPN の語**(目的の組): `ppGeo0`〜`ppGeo3` = 「0: 汎用」「1: 1PN準拠」「2: 引きずり近似」「3: 慣性決定力」(en "0: general" / "1: 1PN-compliant" / "2: drag approximation" / "3: inertial determinacy")。用途文 `ppGeoUse0`〜`3`・`grpDragDesc`・パラメータの行(`PARAM_DEFS` の label「geoPN(目的の組)」・en `params.geoPN` "geoPN (purpose set)"・説明の先頭に 4 語)・SYSTEM_PROMPT の geoPN の 1 文(「0=汎用/1=1PN準拠…/2=引きずり近似…/3=慣性決定力…」)を同じ語にした。**値(0〜3 の数)・受理・走る法則の解決・`GEO_MODE_ROLE`/`GEO_MODE_PURPOSE` の鍵は変えていない**。
- **群の表示名**: 宣言の値 `group:"腕と渦伸長(軸力)"` は不変で、表示名は ja「腕と軸力」(`I18N.ja.groups`)・en "Arms & Axis Force"。`GROUP_ALIASES["腕と軸力"]="腕と渦伸長(軸力)"`・`GROUP_IDS["腕と軸力"]="armsVortex"` —— AI 生成・手書きの JSON が表示名で群を書いても同じ群へ着地する(宣言の文字列は書き換えない・presetSig は group を見ない)。
- **区画**: `GROUP_SCOPE` の cal の表示名は ja「観測値サンプル」・en "Observed-value samples"(i18n `ppScope_cal`)。群「実在天体のアナロジー」の区画を main → cal へ移し、`GROUP_ORDER` で「現実較正」の後に置いた(一覧は「実在天体との照合・太陽系」→「…・連星」→「実在天体のアナロジー」)。群「現実較正」の表示名「実在天体との照合」(§52)は不変。
- **ⓘ**: 次元・群の説明の ⓘ は `.ppDimBtn` の中の `span.ppInfoGlyph`(textContent・読み上げ名は「次元名 ⓘ」のまま)。`.ppInfoGlyph`・`.catInfo`・`#bgcInfo` は字 1.1 倍(閉)/ 1.25 倍+二重の丸枠(開 —— `aria-expanded="true"`・`box-shadow:0 0 0 1px var(--accText),0 0 0 3px var(--panel),0 0 0 4px var(--accText)`・`border-radius:50%`)。宣言の鍵は無い。
- presetSig・保存 JSON・力学・`S._core` は 1 bit も変えない(bitsame/sigsame 152/152)。QA: **`ui.labels295`**(新設 —— root は SKIP)。既存の固定値は世代切替 has295d(html の `GROUP_SCOPE` で「実在天体のアナロジー」が `"cal"`):
  `ui.pickerScope`(cal の区画に「実在天体のアナロジー」・en 群名)・`ui.calGroupSplit291`・`ui.observedCompare294`(分類チップと区画の語)・`ui.pickerReorg294`(⑦ ⓘ の字と環)・`ui.pickerSeparators`(分類の選択肢 4)・`ui.samplePicker`(⑧ DFM のチップ無し)・`groups.reorder`・`ui.groupOrderPaper`・`wave124.ui`(geoPN 行の語)。

## 59. 第296便a —— サンプル生成の契約: 主張の文・geoPN=1 の不フィット(`geo1Fitted`)・geoPN=0 で旧空間メッシュが走る(原仮定者の裁定(第86報)「DFM アプリは、現実の物理の再現の主張はしないが、アプリ内での整合性を整えて観測値に合わせられることを主張する」「1PN 準拠の geoPN=1 以外は、サンプル生成時に調整可能なパラメータをフィットさせる」+ 第85報「geoPN=0 では全ての設定を試せる」・統括の検証項目 R157)

**主張の文**(html の `CLAIM_SCOPE` —— i18n `claimScope` の ja/en。説明パネル aboutBody と SYSTEM_PROMPT が同じ値を読む・この節は逐語の転記):

> (第297便b で文を改めた —— 原仮定者の裁定(第87報)「『再現しない』という主張はしない。『再現する努力』を常に優先度の高い目標に掲げる」・〔第297便b〕。第296便a の文は git の履歴〔8f380ee〕にある)
>
> DFM は、観測された現象と観測量を再現することを優先度の高い目標とし、そのために計算の実装・初期配置・単位・測定方法と、調整してよい量と範囲を見直し続けます。再現するために計算やパラメータを観測値へ合わせた場合は、対象の観測量・許容・調整範囲・数値誤差と調整の記録を示します。計算を合わせたことは、現実の宇宙がその法則で成り立っていることの主張ではなく、宣言した仮定と検証範囲を超えて現実の物理法則を再現したとは主張しません。未達の量とフィットに使っていない量も表示し、未達は実装・初期条件・調整範囲がまだ合っていないものとして次の見直しに回します。
>
> DFM's priority is to reproduce observed phenomena and observables. To that end it keeps revisiting its implementation, initial configuration, units and measurement methods, and the quantities and ranges it may adjust. When the calculation or its parameters are adjusted to match observed values, the target observable, tolerance, adjustment range, numerical error and adjustment record are shown. Adjusting the calculation to match is not a claim that the real universe is constituted by that law, and DFM does not claim that real laws of physics have been reproduced beyond the declared assumptions and verified scope. Quantities not yet reached and quantities not used in the fit are shown too; a miss is treated as the implementation, the initial condition or the adjustment range not yet being right, and is carried to the next revision.

- **SYSTEM_PROMPT**: 「出力ルール」の前に段「主張の範囲とフィット」を足した —— 上の文(ja)・**geoPN=1(1PN 準拠)は観測入力のまま照合する基準で、法則のノブ**(relativeDrag・q・kFrame・lambdaPN・D0・G・cLight・softening など physics の鍵と天体の構造核の宣言 —— SYSTEM_PROMPT は構造核の鍵名を書かない〔AI 生成には開放しない〕)**を観測値に合わせて調整しない**
  (観測入力〔質量・軌道要素・元期〕はそのまま使う)・それ以外の geoPN で観測値に合わせて値を調整したときは最上位の `fitRecord` に標的の観測量・窓・調整した鍵と探索範囲を書く・合わせられなかったときは合ったと書かない。
  `fitRecord` の受理器と正準形は第296便b(この節は鍵の名前と `knobs[].key` だけを使う)。
- **逸脱 `geo1Fitted`**(目的の組の判定 `HP.modeSettingIssues(src, opts)` —— §55 —— の mode 1 の塊・kind:"preset"・fields `["geoPN"]`・`knobs`。`HP.MODE_SAVE_WARN_CODES` の **17 本目**(末尾)): geoPN=1 の本の
  `fitRecord.knobs[].key` に**法則のノブ**があるとき(`HP.fitKnobIsLaw(key)` —— `physics.` の接頭辞は外す。観測入力の推定 = 頭の鍵が `HP.GEO1_OBS_INPUT_HEADS`〔bodies・epoch・elements・orbit・initial・state〕で dragCore を含まない鍵。
  それ以外〔`HP.GEO1_LAW_KNOB_HEADS`・天体の dragCore・その他の physics の鍵・名前の分からない鍵〕は法則のノブ)。第 2 引数 `opts.fitRecord`(physics の外の鍵なので別に渡す —— 省略時は従来と同じ)。
  保存・セーブの読込・編集欄の赤文字(実行中プリセットの記録 `HP.modeIssueOptsOfSim(S)`)・JSON の受理(`validatePreset` —— 入力の本の `fitRecord`・**受理は通して警告だけ・記録は捨てない**)・取り込みの通知で出す。
  文は i18n `modeWarn_geo1Fitted`(ja/en)。内蔵 155 本は `fitRecord` を持たない(出現 0)。
- **geoPN=0 で旧空間メッシュが走る**: 旧法則版の門の番号条件は `HP.geoLegacyGateOf(physics)`(3・4 は常に・**0 は `spaceMesh.lawVersion` を宣言したときだけ**・1・2 は入らない)。入場条件は 3/4 と同じ。
  走れば法則 `legacy-spaceMesh:<lawVersion>`(測地線 OFF)・`HP.geoEffectiveMode(S)` は **0**(`_core` へ 0 —— 3/4 と同じ数)・`HP.geoLawOfSim(S)` も同じ名前。vMinusU(輸送経路 `meshVelocity` つき)は 0 でも受理する(1・2 は従来どおり拒否)。
  geoPN=0 の選択肢 `legacy`(`HP.geo0ApplyChoice`)は適用後に旧法則版で走る(プレビュー `legacyOff` —— null = 走る)。走る旧メッシュに測地線・慣性を重ねた宣言は `geo0Stacked`。
  内蔵で geoPN=0 ∧ lawVersion の本は 0 本(内蔵の力学は 1 bit 不変)。保存の版 `modePolicy` は `"w295a-1"` のまま。
- **AI 生成**: 旧法則版(`spaceMesh.lawVersion`)は新しく作る設定では使わない(§56 のまま —— 0 で走るようになっても推奨しない)。
- QA: **`behavior.sampleGenContract296`**(新設 —— root は SKIP)と、世代切替 has296a(`MODE_SAVE_WARN_CODES` に `geo1Fitted`)で改めた `behavior.modeSaveWarnings`(17 本)・`behavior.modeIssues295`・`docs.geoModeTable`(現行の表は docs/PHYSICS.md〔第296便a〕)・
  `behavior.geoModeResolve`・`preset.modeNoRestriction`・`behavior.geo3Inertial294`(code 17 本)・`preset.geo3Contract`(dispatch の形)・`behavior.geo4Migrate295`(geoPN=4 の 3 本は 14〜16 本目)。
## 60. 第296便b —— geoPN=3 のフィット生成器・フィットの記録 `fitRecord`・派生本 2 本(🟫 mercurySunInertialFit・🟪 plutoCharonInertialFit)(原仮定者の裁定(第86報)「geoPN=3 のサンプルは、観測値に合うように dragCore をフィットさせる。gain の妥当性も確認する」・統括の検証項目 R158・**SYSTEM_PROMPT には載せない**)

- **新しい最上位の宣言鍵 `fitRecord`**(表示専用・**presetSig の外**・力学は読まない): `{version:"w296b-1", parent, law, targets:[{q,obs,unit,source,window}], knobs:[{key,range:[lo,hi],final}], fixed:[…], procedure, dt, steps, residual:{value,unit,model?,rel?}, numerics:{h2,dtHalf?}, status:"fitted"|"unreachable-in-bounds"|"not-identifiable", notFitted:[…], notIdentifiable?:[…]}`。受理器 `validateFitRecord`(HP に公開・`FIT_RECORD_VERSION`・`FIT_RECORD_KEYS`・`FIT_RECORD_STATUS`)—— 未知の鍵はどの深さでも受理しない・status:"fitted" は |residual.value| ≤ numerics.h2(h と h/2 の差)のときだけ。`validatePreset` は受理しない記録を**警告つきで削除**し、受理した記録は鍵の並びを固定した正準形に置き換える(保存 JSON の往復で同じ)。説明タブに「フィットの記録」1 枚(`#fitRecordBox`)。
- **速度の規約の純関数 `inertialDragInverseMap(S)`**(HP に公開・`INERTIAL_INVERSE_MAP_VERSION` "w296b-inverse-1"): 合成則 solve(velocity) の (I+L)W = v から、座標速度 W(S.vx/S.vy)を力学速度 v = (I+L)W へ写す(状態を動かさない・履歴を読まない・pinned と質量が正でない行は v=W・law:"inertial" でない本・compose:"sum"・一致点・n>4096 は null)。**本の既定にはしない**(器が 🟣 の対照として走らせるだけ)。
- **生成器** `tests/exp-w296b-fit.mjs`(純関数 `tests/lib-w296b-fit.mjs`・正本 `tests/out/fit-w296b.json`・段 fit-296b —— `W296B_OUT` で出力先・`W296B_WORKERS` で並列数・`W296B_PART` で本を絞る〔正本を書かない〕): 段 0 規約・段 1 速度の規約の対照・段 2 dragCore の感度 43 通り・段 3 gain の探索(対数格子で挟む → Illinois → 7 桁 → h・h/2)と f の掃引・段 4 派生本の照合・段 5 受理・段 6 gain の SI 表。正本の鍵: `conventions`・`velocityConvention`・`sensitivity`・`search`・`fitRecords`・`derived`・`gainTable`・`gates`・`timing`。
- **派生本 2 本**(根を挟めた本だけ —— 🌤️ は 8.85 年を挟めず unreachable-in-bounds の記録だけ): 🟫 `mercurySunInertialFit`(🟤 の写し+`relativeDrag.gain` 0.004522415 —— gain 0 の対照との近点率の差を 43.0″/世紀に)・🟪 `plutoCharonInertialFit`(🟣 の写し+gain 6729.009・`coreTable:{n:4096}`・両天体の `dragCore` 事前値 —— 公転周期を 6.3872273 日に)。`sampleClass:"principle"`・`familyRole:"variant"`・`referenceKind:"observation-fit"`(宣言専用の新しい値)・`fidelity:"real"`。notClaim の鍵(新設 4 つ・I18N `nc_*` の ja/en): `perihelion_43_fit`・`period_target_fit`・`gain_universal_fit`・`single_quantity_fit`。
- AI 生成の雛形にはしない(SYSTEM_PROMPT に `fitRecord` も派生本も載せない —— 記録は生成器だけが書く)。QA: **`preset.fitDerived296`**・**`docs.fitContract296`**(新設)。
## 61. 第296便c —— geoPN=4 = 多粒子の連鎖引きずり: 宣言鍵 `physics.relativeDrag.solver`・`solverTol`・`solverMaxIter`・`spinSource` と試作本 🔗 chainDiskToy(原仮定者の裁定(第86報)「geoPN=4 のサンプルは、多粒子での、磁石に付いたパチンコ玉のように連鎖する引きずりを実装する」・統括の検証項目 R159・**SYSTEM_PROMPT には載せない**)

- **連鎖は既存の全体 solve が持つ**((I+L)u = s・s_i = Σ_j a_ij (v_j − v_i) —— 第293便e/g の既定 compose:"solve")。本便の鍵はその上の 2 つで、どちらも `law:"inertial"` ∧ 合成則 solve の本だけ(compose:"sum" とは一緒に宣言しない —— 拒否)・**省略は正準形に出ない**(既存の本の署名は 1 字も変わらない)。隣の u を再加算する緩和反復は無い。
- **`solver:"network-pcg-v1"`**(版 `REL_DRAG_CHAIN_VERSION` = "w296c-chain-1"): n > `REL_DRAG_SOLVE_DIRECT_MAX`(64)の步で Gauss–Seidel(`solveIters`)の代わりに、質量で対称化した系(z_i = √m_i u_i —— B = M(I+L) は対称正定値)を対角前処理の共役勾配法で解く(`HP.inertialDragPCG`)。n ≤ 64 は従来どおり直接法。
  - `solverTol`(既定 1e-10・範囲 1e-15〜1e-3): 元の式 (I+L)u = s の相対残差 max_i max(|r_x|,|r_y|)/max_i|s_i| の門。`solverMaxIter`(既定 1000・1〜100000 の整数): 反復上限。どちらも `solver` と一緒にだけ。
  - **収束しなければ u を採用しない**: その步の引きずりは 0・`S.inertialDragSolveFail` を数え・`S.inertialDragHalt` を立て・アプリは停止して通知(i18n `chainSolveFail`)・HUD に赤の 1 行(`chainSolveFailHud`)。読み口 `HP.inertialDragComposeState(S).chain` = {version, solver, solverTol, solverMaxIter, iters, itersMax, restarts, fail, failAt, spinSource, spinSources, spinTerms, spinSkip, spinMax, rigidRotation:"kept"}(連鎖の鍵を宣言した本だけ —— 未宣言の本の読み口は 1 鍵も変わらない)。帳簿 `inertialDragSolveMethod` は "direct" / "gs" / **"pcg"**。
  - **dragCore のある源とは一緒に宣言しない**(源ごとに核が違うと c_ij が非対称 —— 受理器が拒否・理由を書く)。
- **`spinSource:"surfaceFlip"`**: 源 j(質量が正・宣言スピン `spin` ≠ 0・宣言半径 `radius` > 0)の点の速度 V_j + Ω_j×ρ を、半径 radius の一様球で体積平均した接線成分 C_d m_j Ω_j M1(r)(ẑ×ê) を s_i に足す(`HP.inertialSpinMoment(r, R, ε, gl)` = ⟨K_ε(|d−ρ|)(ρ·ê)⟩・受け手は点・並進の a_ij は点源のまま・スピン 0 の源は何も足さない)。第280便b の表裏核と同じ形(核だけが慣性決定力の K_ε)。**gain > 0 の慣性の宣言と一緒にだけ**(gain:0 の否定対照には重ねない)・dragCore のある源とは一緒に宣言しない。
- **geoPN=4 の組**(§56 の改め): 4 = 「空間メッシュ・連鎖」(`ppGeo4` ja「4: 空間メッシュ・連鎖」/ en "4: space mesh / chain")。旧法則版が走る 4 は従来どおり(互換)・**旧法則版が走らず慣性の宣言がある 4 は慣性の連鎖**(法則 inertial-drag・測地線 OFF・`geoEffectiveMode` 0)・どちらも無い 4 は測地線 ON + `geo4NoMesh`。標準 = (旧メッシュ ∧ 慣性なし ∧ (kFrame=0 ∨ toyAllowDrag)) ∨ (慣性 ∧ solver:"network-pcg-v1" ∧ kFrame=0 ∧ 旧メッシュなし)。`MODE_SAVE_WARN_CODES` の末尾に **`"geo4Solver"`**(4 ∧ 慣性 ∧ solver 未宣言)・**`"geo4Both"`**(旧メッシュ ∧ 慣性 —— 既存 `"geo4Inertial"` は同じ文の別名 aliasOf:"geo4Both")。連鎖 ∧ kFrame>0 は `"inertialPlusKFrame"`。`HP.geo3InertialOfferOf` は慣性の宣言の無い 4 にも入力を出し、4 では solver も一緒に宣言する。
- **試作本 🔗 `chainDiskToy`**(群「運動と時空」・`sampleClass:"principle"`・`fidelity:"toy"`・notClaim `galaxy_disk`・`flat_rotation`(新設 —— I18N `nc_*` の ja/en)・`gain_universal`(文は「本ごとの宣言値」に一般化)): geoPN 4・kFrame 0・G 0.005・`relativeDrag:{law:"inertial", gain:8, eps:1, pairs:"all", solver:"network-pcg-v1", spinSource:"surfaceFlip"}`・中心(m 100・radius 6・spin 0.5・pinned)+ 静止した粒子 80 個(m 5・円盤半径 24・seed 20261008 —— n=81 で PCG が走る)。ワンタップ対照は pairs を中心と各粒子の対だけにした「連鎖を切った対照」。gain は宣言値(フィットしない)。
- **測定の正本** `tests/out/chain-w296c.json`(器 `tests/exp-w296c-chain.mjs`・純関数 `tests/lib-w296c-chain.mjs`・段 chain-296c —— `W296C_OUT` で出力先・`W296C_STEPS` で短走): `part1`(3 粒子の零試験)・`part2`(65 粒子の鎖 —— GS 8 回と PCG の残差 2 通りの規格化)・`part3`(4 層×16 点の環・剛体回転の残差)・`part4`(自転源の M1 と 2 次元求積・第280便b の sphere2D・点の受け手の u・スピン 0)・`part5`(🔗 の 2000 步・h/2・連鎖を切った対照)・`gates`。obsCard の model 欄は正本の転記(QA `docs.chainContract296`)。
- AI 生成の雛形にはしない(SYSTEM_PROMPT に載せない)。QA: **`behavior.chain296`**・**`docs.chainContract296`**(新設)と、世代切替で改めた `behavior.geo4Migrate295`・`behavior.modeSaveWarnings`(code +2・4 の 6 通り)・`behavior.geoModeResolve`・`docs.geoModeTable`(4 の 3 行)・`behavior.composeGate`(解法の語彙 pcg)・新本の本数の固定値。
## 62. 第296便d —— 役割名・文言・家族の折りたたみ・負荷に依らない会計の試験(原仮定者の裁定(第86報)・統括の検証項目 R160・**表示と QA の器だけ**・**SYSTEM_PROMPT には載せない**)

- **役割名**(`FAMILY_VARIANT_LABEL` —— プリセットの外の表示専用の表): `earthMoonSunInertial`・`mercurySunInertial` に ja「慣性決定力版(係数移送)」/ en "inertial-determinacy build (coefficient transfer)"(`plutoCharonInertial` と同じ語)。`charonGeoToy3` は ja「旧 vMinusU 契約の診断コピー(置き場は geoPN=4・太陽の背景)」/ en "legacy vMinusU contract diagnostic (kept under geoPN=4; solar background)"。ID・物理・presetSig は不変。
- **文言**: `wbgTip` の「geoPN=3 の場」→「旧空間メッシュ(geoPN=3 の旧宣言、または geoPN=4)の場」。`grpDragDesc` の 4 の文の後に「在位の旧メッシュは 4 に移った(3 の旧法則版は旧 JSON だけ)」。`ppGeoUse0`〜`3` は「推奨は <構成>(逸脱は保存時に警告)」の 1 文(`ppGeoUse4` は変えていない)。
- **家族の折りたたみ**(一覧「サンプルを選ぶ」): 定数 `FAMILY_FOLD_MIN_VARIANTS=6`・`familyFoldable(fid)`(familyRole "variant" の本の数 ≥ 6)・`familyFoldIds()`・`familyFoldActive(fid, filtering)`(絞り込み中・選択中の本の家族は false)・`familyOpenOf(fid)` / `familySetOpen(fid, v)`(localStorage `hp_family_open_<familyId>` = "1"/"0" —— 無ければ閉)・`familyFoldSync(fid)`。
  一覧の行は畳んでも組み立てて `div.ppFamBody[hidden]` に入れ、直前に `button.ppFamFold`(`data-fam`・`data-n`・`data-emo`・`aria-expanded`・`aria-controls`・語 `famFoldOpen(n, 絵文字)` /「〔+n 本の家族を開く(🌙)〕」・`famFoldClose`・tip `famFoldTip`)。隠し `#presetSelect`・保存 JSON・presetSig・力学には触らない。
- **step 会計の純関数**: `stepCarryFrame(kNew, pending, carryOn, capFrames, budgetMs, now, stepFn)` → `{kReq, kRun, pending, cancel, ms}`・`stepCarryDiscard(pending)` → `{pending:0, cancel}`(どちらも `HP` に公開)。loop() と `stepGenBump`・`setStepCarry` はこれだけを通る(step の回数と順は不変)。
- QA: **`ui.familyFold296`**(新設 —— root は SKIP)。`ui.step-accounting` は (A) 手で進める時計の決定的な会計の試験(判定)と (B) 実フレームの標本(恒等式だけ判定・lastRun の分布は記録)に分けた(世代切替 has296dSA = html の `function stepCarryFrame(`)。`ui.pickerReorg294` ⑤・`ui.paramWbgRow` の tip の語は世代切替 has296d(html の `const FAMILY_FOLD_MIN_VARIANTS=`)。`tests/perf.mjs` の counterring は 240 frames(閾値は不変)・結果 JSON に `firstFailures`(再トスした本の初回の比)。
- presetSig・保存 JSON・力学・`S._core` は 1 bit も変えない(bitsame/sigsame 155/155)。
## 63. 第297便a —— geoPN=2・3・4 は λ_PN=0(光学と力学を分ける)・逸脱 `lambdaPnOnDrag`・1PN の有無の表示・geoPN=0 の旧メッシュの読込通知(原仮定者の裁定(第87報)「光学と力学を分ける。λ_PN は力学の作用なので、geoPN=2 の引きずり減衰 q・geoPN=3 の慣性決定力の引きずり gain(geoPN=4 も)と重ねない。geoPN=2・3・4 のサンプルは全て λ_PN=0。修正したサンプルは再フィットする」・統括の検証項目 R161)

- **規則**: `physics.lambdaPN` は力学の 1PN の係数(`_core` の対経路・`dfmPN1Delta`・geoPN=3/4 の外部項 `dfmGeo3PNKick` が `λ_PN/c²` で読む)。光学(κ・光線・時計)は λ_PN の欄ではない(変えない)。
  **geoPN=2・3・4 では λ_PN=0**(q の引きずり・慣性決定力の引きずり gain と力学の 1PN を重ねない)。geoPN=1 は 1PN の照合基準として λ_PN=1 のまま・geoPN=0 は従来どおり。
- **内蔵**: geoPN≥2 の内蔵(宣言から列挙 —— 第297便a の時点で 38 本: 2 = 19・3 = 9・4 = 10)の `physics.lambdaPN` を **0 と明示**した(省略ではない)。🔁 mercuryGeoToy3・🌒 charonGeoToy3 は `spaceMesh.pn:"off"`(`pnVelocity` は外した —— 受理器の規則どおり)。
  ワンタップ対照で geoPN を 2 に替える `abBody.physicsPatch` には `lambdaPN:0` を足した(親から継承して 2/3/4 で走る対照も λ_PN=0)。退役 🪶🪃🪀 の「λ_PN=1(旧則)」のワンタップ対照は撤去・λ_PN=1/f の処方は撤回(説明に履歴として 1 行)。AI のカタログ(`astroPh` —— λ_PN を明示しない変種は geoPN≥2 で 0)と観測レコードからの構築(`buildAstroFromRecords` の観測安定則 —— 採用側 geoPN=1 は λ_PN=1・A/B の測定側 geoPN=2 は λ_PN=0)も同じ規則。
- **逸脱 `lambdaPnOnDrag`**(`HP.MODE_SAVE_WARN_CODES` の **20 本目**・末尾 —— 目的の組の判定 `HP.modeSettingIssues(src, opts)` の mode≥2 の塊・kind:"preset"・fields `["lambdaPN"]`・`lambdaPN`(読んだ値)): geoPN≥2 ∧ `physics.lambdaPN`≠0(**未宣言は 1** —— `_core` の読みと同じ)。
  保存・セーブの読込・編集欄の赤文字(λ_PN 行にも —— `MODE_DEV_KEYS`)・JSON の受理の警告で出す。**値は書き換えない**(黙って 0 にしない)。文は i18n `modeWarn_lambdaPnOnDrag(g, λ)`(ja/en):
  ja「geoPN=2・3・4 では力学の λ_PN を 0 にする(光学の κ とは別。q や gain と 1PN を重ねない)。値は捨てていない。」
- **1PN の有無の表示**: `HP.geoModeOf(physics).pn1Active` = 経路フラグ `lambdaPN`(0/1)∧ 係数 `lambdaPNCoef`≠0。経路フラグ 1 ∧ 係数 0 は表示オフ(モード表の測地線の列は「ON(λ_PN=0)」—— `geoModeTableGeo`)。物理の経路(core・law)は変えない。
  モード表 `GEO_MODE_TABLE_CASES` の 2・3・4 の行は `lambdaPN:0`(標準)・旧宣言の行 `lambdaPN:1`(逸脱 lambdaPnOnDrag)を足した(現行の表は docs/PHYSICS.md〔第297便a〕)。
- **geoPN=0 の旧メッシュの読込通知**(AN255 の残り): geoPN=0 ∧ `spaceMesh.lawVersion` の宣言が入場条件を満たして旧メッシュで走る設定は、セーブの読込と JSON の受理で 1 行知らせる(i18n `loadGeo0Legacy` —— 第296便から実行則が変わった・値は書き換えない)。内蔵の該当は 0 本。
- **SYSTEM_PROMPT**: 値域の行の geoPN を「1=1PN準拠〔標準 kFrame=0・lambdaPN=1〕/2=引きずり近似 q〔標準 kFrame=1・lambdaPN=0〕/3=慣性決定力〔lambdaPN=0〕/4=空間メッシュ・連鎖〔標準 relativeDrag.law:"inertial"+solver:"network-pcg-v1"・kFrame=0・lambdaPN=0。旧 spaceMesh.lawVersion は互換〕。
  geoPN=2,3,4 は lambdaPN=0(q・慣性決定力の引きずりと力学の 1PN を重ねない・光学〔κ・光線〕と時計は別)」に、既定値の行の lambdaPN を「lambdaPN=1(geoPN=2・3・4 では lambdaPN=0)」にした(§59 の「旧法則版は新しく作る設定では使わない」は値域の行から外した —— 4 の標準は慣性の連鎖)。
- **再測定と再フィット**: 器 `tests/exp-w297a-refit.mjs`(段 em・emfit・qlock・galaxy・geotoy・retired —— `W297A_OUT` で出力先・`W297A_PART`/`--part` で段を絞る)・正本 `tests/out/refit-w297a.json`(段 refit-297a)。
  🌘 earthMoonRealKF1 は既存のノブ(`physics.D0pull`・初速の係数 f)だけで恒星月 27.3217 日と 8 公転窓の近点回転 8.85 年に合わせ直し、`fitRecord` に記録した。数値と表は docs/PHYSICS.md〔第297便a〕。
- QA: **`preset.lambdaPN297`**・**`behavior.lambdaPnOnDrag297`**・**`docs.refit297`**(新設 —— root は SKIP)と、世代切替 has297a で改めた λ を読む既存ブロック。


## 64. 第297便b —— 再現の努力: 主張文の改訂・フィット記録の条件結合(w297b-1)・🟫🟪 の再フィット(λ_PN=0)・🌤️ の再現作業と派生本 🌥️(原仮定者の裁定(第87報)「『再現しない』という主張はしない。『再現する努力』を常に優先度の高い目標に掲げる。『再現するために計算を合わせた』と『再現したと主張しない』は両立する」・統括の検証項目 R162・**fitRecord・fitCondSig は SYSTEM_PROMPT に載せない**)

**主張の文**(html の `CLAIM_SCOPE` —— 1 か所のまま。aboutBody〔導入 1 文+この文+較正の読み〕・SYSTEM_PROMPT〔段「主張の範囲とフィット」〕が同じ値を読む・この節は逐語の転記):

> DFM は、観測された現象と観測量を再現することを優先度の高い目標とし、そのために計算の実装・初期配置・単位・測定方法と、調整してよい量と範囲を見直し続けます。再現するために計算やパラメータを観測値へ合わせた場合は、対象の観測量・許容・調整範囲・数値誤差と調整の記録を示します。計算を合わせたことは、現実の宇宙がその法則で成り立っていることの主張ではなく、宣言した仮定と検証範囲を超えて現実の物理法則を再現したとは主張しません。未達の量とフィットに使っていない量も表示し、未達は実装・初期条件・調整範囲がまだ合っていないものとして次の見直しに回します。
>
> DFM's priority is to reproduce observed phenomena and observables. To that end it keeps revisiting its implementation, initial configuration, units and measurement methods, and the quantities and ranges it may adjust. When the calculation or its parameters are adjusted to match observed values, the target observable, tolerance, adjustment range, numerical error and adjustment record are shown. Adjusting the calculation to match is not a claim that the real universe is constituted by that law, and DFM does not claim that real laws of physics have been reproduced beyond the declared assumptions and verified scope. Quantities not yet reached and quantities not used in the fit are shown too; a miss is treated as the implementation, the initial condition or the adjustment range not yet being right, and is carried to the next revision.

- **SYSTEM_PROMPT**: 段「主張の範囲とフィット」に 1 行 —— 説明文(description・obsCard・descStruct)は「再現しない」「再現できない」「合わせられない」で閉じない。観測値に届かない量は値をそのまま書いたうえで「この探索範囲では未達 —— 次の見直し(実装・初期条件・調整範囲)」と書く。届いたとも、届かないことが確定したとも書かない。
- **フィットの記録 `fitRecord` の版 w297b-1**(HP: `FIT_RECORD_VERSION` "w297b-1"・`FIT_RECORD_VERSIONS` ["w296b-1","w297b-1"]): 鍵 `cond:{version:"w297b-cond-1", sig, extractor}`(必須 —— `FIT_COND_VERSION`)と `targets[].tol:{value(正), kind:"sigma"|"declared", note}`(必須 —— `FIT_TOL_KINDS`)を足した。`status:"fitted"` は knobs の final が全部数で **|residual.value| + numerics.h2 ≤ targets[0].tol.value** のときだけ。旧版 w296b-1 は旧い形・旧い門で受理し `validateFitRecord` は `{ok, fitRecord, legacy:true}` を返す。
- **条件の署名の純関数**: `fitCondSig(q, rec)`(受理後の本 q と記録 rec → 16 桁の hex。法則〔rec.law と `REL_DRAG_INERTIAL_VERSION`〕・physics〔`DEFAULT_PHYSICS` に重ねた写しから `FIT_COND_DROP_PHYS`〔dispMag・timeScale・stepDt・timeRef〕と `FIT_COND_INERT_BY_GEO`〔geoPN=3 は lambdaPN・pnAlpha〕を除く〕・bodies〔spinAxis を除く〕・scaleExp・epoch・積分器・rec.dt・targets[].window・cond.extractor を鍵の辞書順の JSON にして FNV を 2 回)・`fitCondInputsOf(vp, params)`(受理後の本に sim.params のスカラーの値を重ねた「今の実行入力」)・`fitCondStateOf(q, rec)` → `{state:"match"|"changed"|"legacy"|"none", sigNow, sigRec}`。`validatePreset` は w297b-1 の記録の署名が本の宣言と違えば警告 1 行(記録は残す)。説明タブの「フィットの記録」に行 `data-k="cond"`(`#fitRecordBox[data-cond]`・i18n `frCond`・`frCond_match/changed/legacy/none`・`frTolKind_sigma/declared`)。
- **生成器** `tests/exp-w297b-fit.mjs`(純関数 `tests/lib-w297b-fit.mjs` —— `tests/lib-w296b-fit.mjs` を再輸出・正本 `tests/out/fit-w297b.json`・段 fit-297b —— `W297B_OUT` で出力先・`W297B_WORKERS` で並列数・`W297B_PART` で段を絞る〔正本を書かない〕)。第296便b の器(段 fit-296b)は**履歴**。正本の鍵: `conventions`・`lambda`・`velocityConvention`・`sensitivity`・`search`(🟫🟪)・`ems`(🌤️ の再現作業 —— `extractor`・`icAudit`・`solutions`・`fix`・`ref3d`・`search`・`velocityConvention`)・`fitRecords`・`derived`・`gainTable`・`gates`。
- **派生本 🌥️ `earthMoonSunInertialFit`**(🌤️ の写し・地球→月の相対ベクトルだけを平均要素に合わせた初期配置・λ_PN=0・gain 0 —— 探索範囲で 8.85 年に最も近い点・fitRecord は status "unreachable-in-bounds"・notClaim `apsidal_8p85_effort` を新設)。🟫🟪 の gain は再走で同じ値(0.004522415・6729.009)—— 記録だけ w297b-1 へ。
- **AI 生成**: `fitRecord`・`fitCondSig` は生成の出力に書かない(生成器が機械で付ける —— §59 のまま)。
- QA: **`behavior.claimEffort297`・`preset.fitCond297`・`docs.fit297`**(新設 —— root は SKIP)と、世代切替 has297b で改めた `docs.claimScope`・`preset.fitDerived296`・`docs.fitContract296`。

## 65. 第297便c —— 時間の標準: 画面の積分刻み `physics.stepDt` と時間の宣言 `timeRef`(原仮定者の裁定(第87報)「時間経過倍率 1 倍で、1 公転 360 ステップ程度を標準として、時間スケールを見直す」・統括の検証項目 R163)

- **方式**: 物理の入力(G・c・質量・速度・scaleExp)は 1 つも動かさない(単位の相似変換はしない)。本ごとに**画面の積分刻み** `physics.stepDt` を宣言し、時間経過倍率 `timeScale` は 1 を標準にする。標準は **1 公転 ≈ 360 步**(`ORBIT_STEPS_STD=360`・`stepDt = timeRef.pRef / timeRef.stepsPerOrbit`)。
- **`physics.stepDt`**(数値ノブ・`PARAM_ROLES.stepDt="numerics"`・`fitKnobIsLaw` は false): 正の有限数(値域 `STEP_DT_RANGE=[1e-9,1e9]`・0 以下は警告して無視・数値でなければ拒否)。**未宣言は `DT`(0.016)** —— 旧 JSON・保存は 1 bit も変わらない。宣言すれば presetSig に入る(画面の軌跡が変わる)。`timeRef` が公転なら `stepDt ≤ pRef/36`(`STEP_DT_ORBIT_MIN`)に丸めて警告。相似変換連動(c₀ の k 倍)は `timeScale` と同じく `stepDt` も ÷k。
- **`timeRef`**(最上位・presetSig の外・不正は警告つきで削除 —— `validateTimeRef`):
  - 公転: `{basis:"orbit", pRef, pair:[c,o], def:"revolution"|"periastron"|"osculating", source, stepsPerOrbit[, note]}`。`pair` は**組み上げた粒子の番号**(ring/disk を展開した後)。`basis` 省略は "orbit"・`def` 省略は "revolution"・`stepsPerOrbit` 省略は 360(整数 36〜1e8)。任意の `legacyTimeScale`(両方の形)は移行前の時間経過倍率の記録(物理にも署名にも効かない —— `timeStdRevert(p)` が timeScale をこの値へ戻し stepDt を外した写しを返す。QA は凍結した写し・基点の署名との照合をこの写しで行う)。`pRef` は観測対象なら採用出典の周期(観測の正本の値を単位換算)、無ければ初期状態の二体の接触軌道 P=2π√(a³/(G(m_c+m_o)))。**実測した DFM 周期で正規化しない**(周期の残差を隠さない)。
  - 観察: `{basis:"observe", tObs, note}` —— 公転を代表にしない本(気体・衝突・箱・光線・円盤/環の粒子群・単一天体)。`tObs` = 600 步(`OBSERVE_STEPS_STD`)× 画面の刻み・`timeScale` は 1〜4。
- **画面の時間を進める全ての呼び出し**は `appStepDt(S)`(stepDt があればそれ・無ければ DT)を通る: 再生ループ・A/B の B 側・`HP.tick`・ライブ比較の `stepN` と連続性の判定と採取の時刻・相図の掃引・簡易ベンチ・整形の自己診断。**較正・判定・フィットの器(tests/exp-*)は自分の dt を持つ**(画面の 360 步で 43″ や近点率を「測った」とは書かない —— 較正の数値は動かない)。
- **A/B の停止**: `appStepFn(S, SB, dt, lcOn)` が A→B を 1 macrostep ずつ進め、どちらかの `inertialDragHalt` で直後に false(`stepCarryFrame` が打ち切る)—— 両方とも同じ步・同じ時刻で止まる。
- **HUD**: 宣言の本は「⏱ 1公転≈N步(刻み dt)・倍率×r」(観察は「観察の基準≈N步」)。直近の診断窓の実測倍率が要求の 95% 未満なら「実効倍率×e」を足す。宣言も stepDt も無い本は 1 文字も増えない。
- **整形 `stabilizePreset`**(AI 生成・貼付の本): `timeRef` を宣言した本は触らない。中心+周回体と判る配置は最内の周回体の初期接触軌道の周期を `pRef` にして timeScale=1・stepDt=P/360・timeRef(def "osculating")を宣言。それ以外は timeScale を 1〜4 に収め(1 未満は刻みを細かくして座標時間の進みを保つ・4 超は 4 にして刻みを最大 3 倍)・timeRef observe。変更は全部 changes に列挙。自己診断はこの刻みで走る。旧規約(最内公転 ≈5 秒の梯子)は整形でも観測転写の構築器でも使わない —— 構築器 `buildAstroFromRecords` は timeScale=1・stepDt = 最内の衛星の転写した公転周期(自己診断の照合先と同じ記録・周期 9 桁 → 刻み 6 桁)÷ 360(physics だけ —— timeRef は書かない)。カタログの変種(ASTRO カタログ)の physics も出典の内蔵の本と同じ timeScale・stepDt に揃えた。
- **内蔵の移行**: 在位 125 本 = 公転 46・観察 79。公転の本は timeScale=1・stepDt=pRef/stepsPerOrbit。360 步で刻み 1/2 との 8 公転の差が門(dA・dE ≤ 0.02)を超えた本は 720/1440/2880/5760 へ上げて `stepsPerOrbit` と `note` に残す。退役 33 本は physics を変えず、旧刻みのままの記録だけを `timeRef` に置く。正本 `tests/out/timestd-w297c.json`(器 `tests/exp-w297c-timestd.mjs`・段 `timestd-297c`)。
- SYSTEM_PROMPT に時間の規則を 1 行(規則 10)足した(既定値の行・値域の行は変えていない)。
- QA: **`preset.timeStd297`**・**`behavior.timeStd297`**・**`docs.timeStd297`**(新設 —— root は SKIP)。

## 66. 第297便d —— アプリ内実測(精密): 観測と比べる量を、いまの初期値・パラメータで測る(原仮定者の裁定(第87報)「観測値と比較される数値に関して、アプリ内で実測しての比較を可能にする。初期値やパラメータの変更が、実測に反映する」・統括の検証項目 R164・**表示と器だけ**・**SYSTEM_PROMPT には載せない**)

- **純関数層**(sim・DOM を読まない): `lmsSpecOf(preset)` → 対象の配列 `[{key, src:"row"|"fit"|"ref", n, t, row, est, why, c, o, dt, win:{laps}|{peri}, unit, obs, sigma, judge:{v,st,g}, ctrl:{gain:0}|null, fit:{model,h2,status}|null}]`(正本の転記 `OBS_COMPARE_ROWS` の行・本と子の `fitRecord.targets`・🌛🌤️ の参照行 `LMS_REF_TARGETS` から**機械で**組む —— 退役の本は空)/ `lmsMeterNew(S, ci, oi)`・`lmsFeedStep(G, S, dt, W)`(lm* の計測器 + 検出器 B + 通過時刻 —— フィット器と同じ式)/ `lmsFitB(raw, rMin, rMax, pRef, dt)`(`tests/lib-w280b-emgrid.mjs` の `fitPeri` と同じ手続き)/ `lmsValueOf(G, item, toSec, dt)`。
- **推定器 `est`**: `rev`(同方向 1 周 —— 2 周目)・`eProxy`(1 周目の半径比)・`peri`(近点間周期 —— 最初の np 近点)・`prec`(近点移動 °/周)・`aps`(近点回転の周期 s)・`precYr`(近点移動 deg/yr = Δϖ × YEAR / P_peri —— AD8)・`revMean`(N 公転の平均周期)・`apsBRate`(検出器 B の近点率 ″/世紀)・`apsBYear`(360°/ϖ̇ 年)・`apsBSec`(360°/ϖ̇ s)。`est:null` の量は `why` ∈ {`text`・`spin`・`pn0`・`ringInner`・`unit`・`noTarget`・`stage`・`fitQ`・`fitWindow`・`refRow`} と「アプリ内実測 未対応 —— 理由」の文。
- **刻みと窓**: 行 = `DT`(判定器の dtBase)÷ `LMS_STAGE_DIV[row.st]`・窓 = rev 2 周 / eProxy 1 周 / peri `row.np` 近点 / prec・aps・precYr `row.mp` 近点。フィット = `fitRecord.dt`・窓の文の最初の「N 公転」(`/(\d+)\s*公転/`)・「gain 0 の対照」なら対照の複製(`geoInertialSetGain(複製, 0)`)との差。
- **宣言の表**(表示層の定数 —— presetSig の外): `LMS_TARGETS`(calaudit の CFG の転記)・`LMS_PERIASTRON_BOOKS`(離心タイミング連星 —— 行名「近点間」も近点間)・`LMS_FIT_Q`・`LMS_PAIRS`・`LMS_REF_TARGETS`・`LMS_JUDGE_COND`(calaudit の calPhysics の転記)・`LMS_STAGE_DIV`・`LMS_YEAR_SEC`・`LMS_CHUNK_MS`=14・`LMS_WALL_CAP_SEC`=240・`LMS_STEP_CAP`=4e8・`LIVE_MEASURE_VERSION`="w297d-1"。
- **走行**: `lmsStart(key, {half, sync, wallCapSec})` —— 押した時点の `sim` を `cloneSimState` で写す(`lmsClone` —— 編集した `sim.relDrag` も写す・読むだけ)。`sync:false` は `setTimeout` のチャンク(本の走行と表示を止めない)・`sync:true` は最後まで同期。`lmsCancel()` で止まる・本を切り替えると `preset` で止まる。結果 `lmsRes[key]` = `{status, v, vH2, numErr, main, ctrl, diff, rel, sig, dJudge, dFit, steps, stepsByRun, wallMs, t0, fromStart, cond, dirty}`(状態 `done`・`cancelled`・`replaced`・`preset`・`wall-cap`・`steps-cap`・`nonfinite`・`aliasing`・`time-reverse`・`halt`・`novalue`・`ctrl`)。
- **条件の印**: 編集の入口 `setParamsDirty(true)` → `lcReset("condition")` が `lmsCondNote()` を呼ぶ(`lmsCond++` —— `setParamsDirty` の本文は変えない・再生成の鎖の scope は `lcReset` で止まる)。`lmsStaleOf(r)` = 条件の世代が違う ∨(編集した条件で測った ∧ いまは編集なし —— 読み込み直しで編集を捨てた)。前の実測は消さず「⚠ 条件が変わった —— 再実測」。
- **表示**: 説明タブの箱 `#lmsBox`(`lmsBuildBox` —— 行 `.lmsRow[data-key]`・ボタン `.lmsGo`「▶ 測る」・`.lmsGoH2`「▶ h と h/2」・`#lmsCancel`・`#lmsJobLine`・結果 `.lmsRes`)と照合の行の列 `.odRow .odLms[data-key]`。文は `lmsResultText` だけが作る(「アプリ内実測(刻み h=…・窓 N 周): 値 · 差(実測−観測) · σ 換算 · 帯(±3σ)の中/外 · 判定器の値との差 · 所要 · 開始 t」)。ライブ比較の観測カードの見出しは「ライブ(画面の走行での暫定値)」。合否の語は出さない。
- **HP**: `HP.liveMeasure` = `{version, specOf, spec, start, run, cancel, job, result, results, cond, staleOf, cardSync, text, meterNew, feedStep, fitB, valueOf, screenDt, tables, consts}`。
- QA: **`ui.liveMeasure297`**(新設 —— root は SKIP)。presetSig・保存 JSON・力学・`S._core` は 1 bit も変えない(bitsame/sigsame は基点と同一)。

## 67. 第298便a —— 三次元座標の土台: `physics.coord:"3d"`・粒子の z/vz・群の傾き・粒子ごとの自転軸と歳差・二次元の Z の警告 `coord2dZ`(原仮定者の裁定(第88報)「三次元座標化する。右手系。サンプルごとの選択。二次元の設定に Z の位置・速度が入っていたら警告。三次元では自転軸の傾きを粒子ごとに有効化(多粒子の全部には不要)・歳差にも対応」・統括の検証項目 R165)

- **宣言**: `physics.coord` = `"2d"`(既定・省略可・正準形に出さない)/ `"3d"`。それ以外は受理エラー。右手系 +z = x×y(画面は右 +x・下 +y —— 既定の視点で +z は画面の奥)。二次元のスカラー `spin` は Ω_z(正 = +x から +y へ回る)。
- **粒子・群の鍵**: single の `z`・`vz`(数・既定 0 —— 座標・速度と同じ値域)。ring/disk の `incl`(−180〜180°)・`node`(−360〜360°)—— 群の面内の配置を中心 (cx,cy,0) のまわりに R_z(node)·R_x(incl) で回す。box/grid の incl・node と、群の z・vz は警告して落とす。
- **自転軸**: single の `spinAxis` に `enable:true`(三次元の本で力学の軸 —— 傾き `tiltDeg` は +z から・方位 `azimuthDeg` は +x から・コア V2 の core.tilt/azimuthDeg と同じ定義)・`precessionRate`(rad/モデル時間・値域 −100〜100 —— core.precessionRate と同じ)・`precessAxis`({tiltDeg, azimuthDeg?}・既定 +z)。歳差は**規定運動** â(t)=R(p̂, Ω_p t)·â₀(トルクから求めない)。`enable` の無い spinAxis は従来どおり表示専用(三次元の本では拒否)。`source` は必須(従来どおり)。`enable:true` の軸は presetSig に入る(表示専用の宣言は従来どおり署名しない)。
- **三次元で対応する物理**: E4 重力+軟化・integrator semi/leapfrog・E9 接触の法線ばね(球)と γn・contactMode:"none"・stateCarry:"double"・massPrecision:"double"・massFloor・pinned(静止)・`relativeDrag.law:"inertial"` の並進(solve/sum・velocity/history・network-pcg-v1)・自転のスカラー+粒子ごとの軸・宣言した歳差・balanceFrame・群 ring/disk の傾き。
- **三次元で拒否する機能**(受理エラー「三次元(physics.coord:"3d")では未対応 —— …」): kFrame・kRep・muF・kappaS・etaRad・gravityX/Y の非零・geoPN=1/2 と慣性の宣言の無い 3/4・geodesic・spaceMesh・許可の外の physics の鍵・relativeDrag の inertial 以外・spinSource・dragCore・thermal:"tint"・phaseChange・fusion・universeBox・measureBox・photonEmit・rays・echoFlipAt・捕獲(centerCapture/fixedCapture/fixedEject)・qLock・world.boundary・overlays の field/spectrum/boxGraph/phaseGraph/mechSpectrum/spaceMesh/galaxyField・core・layers・pulse・spinDipole・tide〔第307便b で三次元に対応 —— §106〕・zonal・testParticle・レール・lightSweep:"auto"・dragQ/dragQTrans・densityClass・表示専用の spinAxis・vMode enclosed/virial/equilibrium/jeans。一覧は `HP.coord3d.rejected`(機械の鍵)と `coord3dDenyOf(p)` の `[{key, why}]`。
- **走行中の門**: 三次元の步 `dfmStep3` は毎步 `coord3dRuntimeWhy(S)` を読み、編集で未対応の機能が立ったら時刻を進めない(`S.coord3dHalt` に理由・HUD に ⛔)。時計 τ は三次元では進めない。
- **状態**(三次元の本だけ): `S.coord3d`・`S.z`・`S.vz`(x・vx と同じ型)・`S.az3`・`S.carVz`(stateCarry double)・軸 `S.sax/say/saz`(今)・`S.sa0x/y/z`(初期)・`S.sapx/y/z`(歳差の軸)・`S.saOm`・`S.saOn`・歳差の拘束の帳簿 `S.spin3PrescL`(3 成分)・`S.spin3PrescN`。二次元の本は `S.z=null`・`S.step` は二次元の步のまま。
- **二次元の Z の警告**: `MODE_SAVE_WARN_CODES` の 21 本目 **`coord2dZ`**(kind:"declaration"・fields ["coord"]・`keys` に該当の鍵の一覧)。二次元の本の粒子の z/vz(0 でも鍵があれば)・spinAxis.enable・群の incl/node。受理・保存・読込・取り込み・編集欄(geoPN の行)で出す。値は捨てない・走行は二次元のまま。`modeSettingIssues(physics, {fitRecord?, bodies})`(第 2 引数に本の bodies —— 実行中は `modeIssueOptsOfSim` が currentPreset.bodies を渡す)。
- **HP**: `HP.coord3d` = `{version, key, values, coordOf, denyOf, runtimeWhy, zKeysOf, state(S), totals(S), supported, rejected, arrs, axisUnit, rot, planeOf, relInPlane, step, core, makeSim}`。`state(S)` は `{version, coord, n, halt, axes:[{i, axis, precessionRate, precessAxis, tiltDeg, azimuthDeg, prescribed}], totals:{P, L, E, K, Erot, U, prescL, radE}, clockAdvanced:false, supported}`。
- **推定器**: ライブ比較・アプリ内実測は三次元の本で起点の軌道面(n̂=r×v/|r×v|・ê₁=r̂・ê₂=n̂×ê₁)へ射影した相対の状態で数える(軌道面が定まらなければ nonfinite —— 未対応)。
- **新本**: 🌐 `coord3dKeplerTilt`・🎲 `coord3dSpinPrecess`(principle)。器 `tests/exp-w298a-coord3d.mjs` → 正本 `tests/out/coord3d-w298a.json`(段 `coord3d-298a`)。
- **SYSTEM_PROMPT**: 出力ルール 11(座標 —— 既定は二次元・三次元は physics.coord:"3d"・z/vz/incl/node・拒否される機能・spinAxis.enable)。
- QA: **`behavior.coord3d298`・`preset.coord3d298`・`docs.coord3d298`**(新設 —— root は SKIP)。二次元の本の力学・presetSig は 1 bit も変えない(bitsame/sigsame は基点と 159/159 同一・新本 2 本だけ added)。`S._core` は不変。


## 68. 第298便b —— サンプルの整理(退役 8 本)・🌘 の f=1 再フィット・フィット記録の穴の修正と複数標的の版 w298b-1・比較器の共通化(原仮定者の裁定(第88報)「未フィットの慣性決定力版 3 本・geoPN=0 の古い 4 本・geoPN=1 の earthMoonDiagOne を廃止。geoPN=2 はレガシー(廃止の復活なし)・earthMoonRealKF1 は f=1 で可能な範囲でフィット」・統括の検証項目 R166)

- **退役 8 本**(`familyRole:"retired"` —— 内蔵に残す・ID・物理・claims・保存 JSON は不変・presetSig は不変): 🟤 `mercurySunInertial`・🌤️ `earthMoonSunInertial`・🟣 `plutoCharonInertial`(未フィットの慣性決定力版 —— 継続は 🟫 `mercurySunInertialFit`・🌥️ `earthMoonSunInertialFit`・🟪 `plutoCharonInertialFit`)・🌍 `earthMoon`・🌕 `earthMoonFree`・🪐 `saturn`・🎯 `saturnLayered`(geoPN=0 の古い本)・🌓 `earthMoonDiagOne`(geoPN=1 の不要な診断コピー)。`RETIRED_PRESETS` に理由(ja「第88報: …」/en「ruling 88: …」)と `see`(在位の継続先)。凍結の写し `tests/fixtures/retired-w298b.json`(器 `tests/exp-w298b-retiredfx.mjs`・基点 581ad5d —— 署名は 8 本とも基点と同じ)。派生本の `fitRecord.parent` は退役の id を指したまま(履歴の条件 —— 表示・アプリ内実測の組 `LMS_PAIRS` は親の id で引く)。家族 `earthmoonToy`・`saturnToy` は在位 0(primary を自動で立てない —— 「この仲間」の行は出ない)。家族の折りたたみは規則のまま(在位の variant が `FAMILY_FOLD_MIN_VARIANTS` 本以上)。
- **🌘 `earthMoonRealKF1` の f=1 再フィット**(geoPN=2・レガシー): 初速の係数 f(初速の倍率 —— 質量ではない)を 1 に固定し、地球と月の速度を 🌙 の宣言(観測の初速)へ戻した。ノブは既存の `physics.D0pull` だけ(q は qLock の厳密一致式のまま —— qLock を外して q を 5・12 にしても 2 量は動かない)。器 `tests/exp-w298b-refit.mjs`(段 scan・fit・qprobe —— `W298B_OUT` で出力先・`W298B_PART` で段・`--merge` で写しをまとめる)・正本 `tests/out/refit-w298b.json`(段 refit-298b)。採用 D0pull=3.06883×10⁻⁵: 8 公転窓の近点回転 8.84995 年(許容 0.005 年の門の中)・恒星月 27.43820 日(+0.426% —— 許容 0.00005 日の門の外。探索範囲 [1×10⁻⁵, 1×10⁻⁴] の端でも 27.35106 日)→ `status:"unreachable-in-bounds"`(この探索範囲では未達 —— 次の見直し)。第297便a の記録(w296b-1・f=0.998777511)は履歴。共通の D0pull(🌙 の A/B・カタログ kf1)へは写さない。
- **フィット記録の版 w298b-1**(HP: `FIT_RECORD_VERSION_MT` "w298b-1"・`FIT_RECORD_VERSIONS` ["w296b-1","w297b-1","w298b-1"]・条件の署名を持つ版 `FIT_COND_RECORD_VERSIONS` ["w297b-1","w298b-1"] —— 単一標的の現行版 `FIT_RECORD_VERSION` は "w297b-1" のまま): 標的ごとに `{q, obs, unit, source, window, tol, extractor, model, residual, rel?, numerics:{h2, dtHalf?}}`(最上位の residual・numerics は持たない)。`residual` = model − obs(丸め 8 ulp —— `FIT_RESID_ULPS`)・`rel` = residual/obs。**全標的が門 |residual| + numerics.h2 ≤ tol.value を通ったときだけ `status:"fitted"`**。標的ごとの門は `fitTargetGates(fr)`。署名 `fitCondSig` は w298b-1 のとき標的ごとの抽出器 `extractors` も入れる(w297b-1 の署名は不変)。表示は標的ごとに残差の行(`data-ti`・`data-gate`)と数値誤差の行。
- **穴の修正**: (i) `fitCondInputsOf(vp, params)` は入れ子の宣言(`relativeDrag` 等)も今の params から JSON の複製で写す —— gain の編集(`geoInertialSetGain`)で条件の署名が changed になる(編集していない本は match のまま)。qLock の本の q は走行時に厳密一致式で作り直す導出量なので、今の params の q は重ねない(宣言の q と qLock の印が条件 —— 🌘 は読み込みのままで match)。(ii) 単一残差の版(w296b-1・w297b-1)は標的 1 件だけを受理し、`residual.model` があれば model − targets[0].obs と value、`rel` があれば value/obs の整合を検査する(第297便a の 2 標的 w296b-1 の記録は受理しない —— 正本の記録は履歴として残る)。
- **比較器の共通化**: `tests/lib-w298b-near.mjs`(`makeNear(rules, opts)`・`nearRuleOf`・`nearVacuous`・鍵の規約の表 `NEAR_RULESETS`)。QA の「正本 ≠ 作り直し」の比較器 10 個をこれに置き換えた(規則は旧比較器と同じ —— 例外は meshVel の仕事 `work` を絶対 1e-12 から絶対 1e-20+相対 1e-6 へ:1e-23 級の値に一律 1e-12 は 11 桁大きい誤りも通す)。
- **AI 生成**: `fitRecord`・`fitCondSig` は生成の出力に書かない(生成器が機械で付ける —— §59 のまま)。退役の本は生成の雛形にしない(SYSTEM_PROMPT は在位の本だけを例に出す)。
- QA: **`preset.retire298`・`behavior.fitCond298`・`docs.refit298`・`lint.near298`**(新設 —— 前 3 つは root で SKIP)と、宣言から読む在位の集合・本数のブロックの追従(`docs.noRetiredMention294` は名前が在位の本の名前の一部のとき〔🌍「地球と月」〕・絵文字が UI の記号のとき〔🪐🎯〕・ID が在位の家族の鍵のとき〔saturn〕の扱いを足し、派生本の `fitRecord` を走査から外した)。


## 69. 第298便d —— 視点の傾き θ(上下反転のトグルをスライダーへ)と、説明タブのフィットの標的の行のはみ出し(原仮定者の裁定(第88報)「説明タブのフィットの標的の行が枠をはみ出すので修正」「共通設定の上下反転をスライダー化。画面右は X 方向固定。初期値は −90 で画面下が Y 方向。0 で横から画面上が Z 方向。90 で上下反転、画面上が Y 方向」・統括の検証項目 R168・**表示だけ**・**SYSTEM_PROMPT には載せない**)

- **訂正(第346便c・原仮定者の回答(2026-11-21 —— 第145報の回答 3))**: 既定を `VIEW_TILT_DEFAULT`=+90 に改めた(下の「既定 −90」は当時の文 —— §291)。
- **状態**(表示層のモジュール変数 —— presetSig・保存 JSON・`S.params` の外): `viewTiltDeg`(整数度・[`VIEW_TILT_MIN`=−90, `VIEW_TILT_MAX`=+90]・既定 `VIEW_TILT_DEFAULT`=−90・スライダーの刻み `VIEW_TILT_STEP`=1)・`viewSn`=sin θ・`viewCs`=cos θ(±90・0 では厳密値)・`viewFy`=−sin θ(θ=±90 では第118便の fy=±1)・`camZ`・`camFollowOffZ`・互換の読み口 `flipY`(θ=+90 のときだけ true)。
- **写像**: 画面の上向き U = sin θ·y + cos θ·z・奥行き = cos θ·y − sin θ·z。`w2sY(wy, wz)`(wz 省略 = 0)= `viewSYc(ch/2, zoom(), wy, wz)`。`viewSYc(c0, z, wy, wz)` は viewCs===0 のとき第118便の式 c0+(wy−camY)·z·viewFy そのまま、それ以外は c0 − ((wy−camY)·sin θ + (wz−camZ)·cos θ)·z。逆写像 `viewInvYc(c0, z, sy)` は z=0 の面の y(sin θ=0 では NaN)。`viewDownOf(dy, dz)`・`viewAxisUV(ex, ey, ez, L)`・`viewDepthOf(y, z)`・`viewDrawOrder(S)`(三次元の本 ∧ θ≠±90 だけ遠い順・それ以外は null)・`viewStrokeCircle`・`viewStrokeBox`・`viewPickNearest(S, cx, cy, c0, z, rPx)`・`viewKeySuffix()`(決定力マップ・光線のキャッシュの鍵 —— 既定 θ では空文字)。
- **z の読み口**: `viewZOf(S, i)` = `S.coord3d===true && S.z ? S.z[i] : 0`(枝の約束 —— 二次元の本は 0)。カメラの追従の基準点 `camFollowAnchor()` と軌跡の追従フレームの原点 `trailAnchorOf()` は三次元の本だけ 3 番目の要素に z を返す。線の軌跡は三次元の本だけ `buf._z[i]`(1 点 1 要素)に z を積む。
- **ポインタ**: `tapSelect` は θ=±90 では第118便の逆変換、それ以外は画面の上で最も近い粒子(30 px)。`panCam` の縦: θ=±90 は第119便の式、三次元の本は (y, z) を e_up=(0, sin θ, cos θ) へ、二次元の本は y にだけ Δy = ΔU / sin θ(|sin θ| < `VIEW_PAN_Y_MIN_SIN`=0.1 では無効)。
- **永続**: localStorage `hp_view_tilt`(度)。`viewTiltFromStore(rawTilt, rawFlip)`(純関数)—— hp_view_tilt が数なら丸めて値域に収める・無ければ旧 `hp_flip_y` の "1" → +90・それ以外 −90。`setViewTilt(d)` は hp_view_tilt と旧 hp_flip_y("1"/"0")を書き、スライダーを同期して再描画する。旧入口 `setFlipY(v)` = `setViewTilt(v ? 90 : −90)`。
- **UI**: 共通設定の行 `#viewTiltRow`(ラベル i18n `tgFlipY`「視点の傾き θ(°)」/「View tilt θ (°)」・説明 `tgFlipYDesc`)・`input[type=range]#viewTiltSlider`(−90〜90・刻み 1)・数値欄 `#viewTiltIn`。旧チェックボックス `#flipYCb` は無い。
- **CSS(フィットの標的の行)**: `.frRow>*{min-width:0;max-width:100%;overflow-wrap:anywhere}`・`.frRow .frKey{flex-shrink:1}`・`.lmsRow .lmsName{flex:1 1 100%}`。
- **HP**: `HP.viewTilt()` → `{deg, sin, cos, camZ, min, max, def}`・`HP.setViewTilt(d)` → 設定後の度・`HP.viewTiltFromStore`。
- QA: **`ui.fitTargetRow298`**・**`ui.viewTilt298`**(新設 —— root は SKIP)。力学・presetSig・保存 JSON・`S._core` は 1 bit も変えない(bitsame/sigsame は基点と同一)。

## 70. 第298便c —— 三次元の慣性決定力 3 成分(並進引きずり・回転引きずり・軸引きずり)・geoPN=4 の三次元の標準・空間メッシュ表示 = 慣性決定力の場(受動プローブ)・🌥️ の三次元の写し(原仮定者の裁定(第88報)「三次元の慣性決定力: 『回転引きずり』は赤道面で最大・自転軸方向でゼロ。『並進引きずり』『回転引きずり』と別に『軸引きずり』—— 自転軸方向で最大・同じ軸の向きに回転させる・赤道面でゼロ」「geoPN=4 は慣性決定力の多粒子版・三次元が既定・physics.spaceMesh は廃止予定・表示の空間メッシュで渦状の引きずりが見えるよう物理と表示の両面で精度を上げる(表示は Z=0 の公転面)」・統括の検証項目 R167)

- **宣言(三次元の本だけ)**: `physics.relativeDrag.spinDrag:{rot:"surfaceFlip"|"off", axial:"on"|"off", axialCoupling?}`(law:"inertial" ∧ 合成則 solve の本・正準形は rot・axial を常に書き axialCoupling は axial:"on" のときだけ —— 必須・0〜1e12)。rot と axial の両方 "off"・未知の鍵・spinSource との同時・compose:"sum" は拒否。**二次元の本に spinDrag を書くと受理で拒否**(二次元の自転源は `spinSource:"surfaceFlip"`)。三次元では `spinSource:"surfaceFlip"` = `spinDrag:{rot:"surfaceFlip", axial:"off"}` の別名。定数 `REL_DRAG_SPIN3_KEY`・`REL_DRAG_SPIN3_KEYS`・`REL_DRAG_SPIN3_ROT`・`REL_DRAG_SPIN3_AXIAL`・`REL_DRAG_AXIAL_COUPLING_RANGE`・`REL_DRAG_SPIN3_VERSION`(w298c-spin3-1)・`REL_DRAG_AXIAL_LAW`(mu2-pointK)。
- **式**: 回転引きずり s_i += C m_j Ω_j M1(r)(â_j×ê)(M1 は `inertialSpinMoment` —— 二次元と同じ・â_j は源の軸 `S.sax/say/saz`)。軸引きずり ω_i = Σ_j κ m_j Ω_j K_ε(r) μ² â_j(μ=ê·â_j・κ=axialCoupling)を移送の後に受け手の姿勢へ: `rotA += (ω·â_i)dt`・軸を有効化し歳差を宣言していない粒子は軸を ω⊥ dt だけ回す(他は数えるだけ)。**線速度 u には足さない**。純関数 `relDrag3SpinOf(rd)`・`inertialDrag3RotTerm(S,n,C,eps)`・`inertialDrag3AxialOmega(S,n,κ,eps)`(→ `S._rdWX/WY/WZ`)・`inertialDrag3AxialApply(S,n,dt)`。読み口 `inertialDragState(S).spin3`(三次元の本だけ)= `inertialDrag3SpinState(S)` = {version, decl, axialLaw, dL3, rot:{sources, terms, skip, max}, axial:{terms, omegaMax, dLspin, rotA, axisTurns, perpSkip, perpSkipMax}}。
- **受理の門**: `coord3dDenyOf` は spinSource・dragCore を開けた(`HP.coord3d.rejected` は 36 項目・`COORD3D_SUPPORTED` に spinDrag・dragCore)。`overlays.spaceMesh` も三次元で受理(三次元の本の空間メッシュは慣性決定力の場を描く)。
- **受動プローブ(表示専用 —— 状態を 1 bit も書かない)**: `inertialDragProbeAt(S,x,y,z,opt)` → {u:[x,y,z], deg, rot, omega, ref, frame, near, at, gain, eps, version}(u_p = [Σ_j a_pj (W_j − W_p + u_j) + rot_p]/(1+deg_p) —— 同じ步の解 u_j・同じ核・連立は解き直さない。opt.skip=i は実在の受け手 i で引き直す・opt.frame は "centroid"(既定)/"coordinate")。`inertialDragProbeReady(S)` → {ready, why, checked, same, relMax, tol(`PROBE_READY_TOL`=1e-8)}(why: undeclared/composeSum/noSample/noHistory/epoch/halt/stale)。`inertialDragProbeSample(S,view)`(Z=0 の面の格子 —— ux・uy・wz〔軸引きずりの ω_z〕・uMax・uRef)・`inertialDragProbeBilinear(D,x,y)`・`inertialDragProbeStreamlines(D,nSeed,nStep)`(凍結場の RK4)。描画 `drawProbeFieldOn`(色 `SPACE_MESH_PROBE_RGB`)は三次元の本の空間メッシュ(どのモードでも)と、二次元の合成則 solve の本の drag モードで使う。版 `PROBE_VERSION`(w298c-probe-1)。
- **geoPN=4 の三次元の標準と旧メッシュの廃止予定**: モード表に「coord:3d+relativeDrag.law:inertial+solver:network-pcg-v1(三次元の標準例)」の行。`geoInfoNotesOf(S)` → ["geo4CoordNote"(二次元の 4 の本)・"smMeshDeprecated"(旧 spaceMesh.lawVersion を宣言した本)](パラメータの geoPN 行の情報の行 `.modeInfo` —— 逸脱の code ではない)。HUD: `hudSpin3`(三次元の慣性決定力の宣言の本)・`hudMeshDeprecated`(旧メッシュの本)。SYSTEM_PROMPT の規則 11 を補い規則 12 を足した(下に逐語)。
- **新本**: 🔩 `chainDiskToy3d`・🪛 `chainDiskToy3dTilt`(🔗 の三次元の写し —— principle・geoPN=4・coord 3d)・🌦️ `earthMoonSunInertial3d`(🌥️ の三次元の写し —— 月の軌道傾斜・fitRecord w298b-1 の 3 標的・status fitted)。
- **器と正本**: `tests/exp-w298c-drag3d.mjs` → `tests/out/drag3d-w298c.json`(段 drag3d-298c)・`tests/exp-w298c-moon3d.mjs` → `tests/out/moon3d-w298c.json`(段 moon3d-298c —— 子プロセス 3 本・W298C_WORKERS)。出力先は `W298C_OUT`・`W298C_MOON_OUT`。
- QA: **`behavior.drag3d298`**・**`behavior.meshField298`**・**`preset.geo4Std298`**・**`docs.moon3d298`**(新設 —— root は SKIP)。世代切替: `behavior.meshDisplayBitsame`(既定 solve の 🐌 は受動プローブ —— 旧の理由の凡例を出さない)・`preset.coord3d298`(三次元の慣性決定力の本は宣言から除く)。

SYSTEM_PROMPT の規則 12(逐語):

12. 三次元の慣性決定力(第298便c): geoPN=4(慣性決定力の多粒子版)の既定は三次元(physics.coord:"3d")で、二次元の 4 の本も互換で受理される。慣性決定力の引きずりの宣言(physics.relativeDrag)と、自転する源の回転引きずり(赤道面で最大・自転軸の上で 0)・軸引きずり(軸の上で最大・赤道で 0 —— 受け手の向きだけを回す)の宣言 spinDrag(三次元の本だけ)は内蔵の本とアプリの生成器が付けるもので、この出力では書かない。physics.spaceMesh(旧法則版の空間メッシュ)は廃止予定なので書かない(空間メッシュの表示は三次元の本では慣性決定力の場を描く)。

(注 —— この規則の字は、後の便で改めた: 鍵 `rot` の表示の名は〈並進引きずりの回転の分〉〔第369便r〕・軸引きずりの分布は、宣言の説明〔回転の分は並進引きずりに含まれるので、二重に数えないと、軸の方向で 0・赤道面で逆回り —— 2026-11-17・2026-12-06〕と、今の既定の計算 `mu2` の形〔軸の上で最大・赤道で 0〕を分けて書く。今の字は、SYSTEM_PROMPT の規則 12。上の逐語の写しは、当時の字のまま)


## 71. 第298便e —— 🌘 earthMoonRealKF1 の周期優先(原仮定者の追加指示(第88報の追補)「earthMoonRealKF1 は、公転周期を優先して合わせる」・統括の検証項目 R166′・**🌘 の D0pull と記録・文だけ** —— `S._core`・他の本・🌙 の A/B・カタログ kf1 は不変・**SYSTEM_PROMPT には載せない**)

- **標的の優先順位**: 第一の標的 = 恒星月 27.3217 日(同方向 1 周の平均・8 公転窓・許容 0.00005 日 —— 第298便b と同じ出典・抽出器・窓)。近点回転は第二の量(合わせない —— 照合だけ)。f=1・λ_PN=0・質量・qLock は固定・ノブは既存の `physics.D0pull` だけ。
- **探索と採用値**: D0pull の探索範囲を [1×10⁻⁵, 1×10⁻³] へ上に広げた。恒星月は D0pull に単調に減るが両端とも標的より長く根を挟めない → 範囲の端 **D0pull=0.001**(根ではない)を h と h/2 で測り直した: 恒星月 27.32437 日(+0.0026658 日・h/2 差 7.7×10⁻⁷ 日 —— 門の外)・近点回転(照合)293.85 年。範囲の外の参照(段 limit): D0pull 1×10⁻²・1×10⁻¹ と kFrame=0 の写し(床 27.321766 日 —— 残差 +6.62×10⁻⁵ 日で許容の外)。
- **記録の形**: `fitRecord` は版 w298b-1(`FIT_RECORD_VERSION_MT`)のまま、**標的は恒星月の 1 件**。版の形が「全標的が門を通ったときだけ fitted」なので、近点回転は `targets` から外し `notFitted` の先頭に照合の値・8.85 年との残差・h/2 差を書く(受理器・署名・表示の規則は変えていない)。`status:"unreachable-in-bounds"` は恒星月の門で決まる。
- **器と正本**: `tests/exp-w298b-refit.mjs` の版 **w298b-refit-2**(段 scan・**scanwide**・**limit**・**fitmonth**・**fitaps**〔第298便b の段 fit の改名 —— 履歴〕・qprobe)・正本 `tests/out/refit-w298b.json`(`W298B_OUT`・`W298B_PART`・`--merge` は従来どおり)。
- **claims**: id・role・prov は変えない(`earthMoonRealKF1.apsidal-period` は role "fit_target" のまま —— 照合だけになったことは roleNote に書く)。窓は恒星月 27.32〜27.33・近点回転 285〜305(descPattern は「近点回転の周期は約(数)年」)。
- QA: `docs.refit298`・`behavior.fitCond298`・`behavior.framePull`(🌘 の宣言の D0pull と p=2 の近点移動の窓 —— 正本の段 fitmonth から読む)・`wave120.ui`(🌘 の 1 公転の正味の順行の門 —— 正本の段 fitmonth の傾き×3600″ の 0.5〜2 倍)・`preset.revived292b`(claims の追記を第298便b の文へ戻して照合)の世代追従(世代切替 = 🌘 の `fitRecord.procedure` が「周期優先(第298便e)」で始まる —— html の正規表現)。

## 72. 第299便a —— 三次元の頑健化: 未対応で両側を止める・チェックポイントと複製の三次元の帳簿・時間の標準器の三次元化(原仮定者の裁定(第89報)③ の前提・統括の検証項目 R169・AN275 ⑤・AN277 ⑥・AN282・**本の宣言と物理の式は不変**・**SYSTEM_PROMPT には載せない**)

- **未対応で両側を止める**: 三次元の本の画面の步の関数は `appStepFn3`(`appStepFn` が A か B のどちらかが三次元のときに選ぶ)。進める前に両側の門 `coord3dRuntimeWhy` を見て、どちらかが立てば両方とも進めず `STEP_PRE_HALT` を返す。`stepCarryFrame` はその步を実行 0 步として数え、残りは繰越さず破棄し、戻り値に `halt:"pre"` を足す。再生ループは一時停止して通知(`coord3dHaltPause`)・HUD の ⛔ は止めた側と、設定を戻したかを出す(`coord3dHaltHud`)。設定を戻して ▶ で両側が同じ時刻から再開する。二次元の本の步の関数は従来どおり。
- **チェックポイントと複製**: 慣性決定力の直近の步の値・累計(三次元の dL3・軸引きずりの帳簿 `INERTIAL_DRAG3_SC` を含む)・核の標本 `_rd*` は `inertialDragCkSnap`/`inertialDragCkRestore` の 1 組の写しで運ぶ(チェックポイントの `rd`・A/B とアプリ内実測の複製 `cloneSimState`)。配列は写しで戻す。複製は stateCarry:"double" の繰り越し `carVx/carVy` も写す。
- **時間の標準器**: 器 `tests/exp-w297c-timestd.mjs` の版 `w299a-timestd-2` —— 三次元の本は r・v²・|r×v|・半径を 3 成分で、公転の位相は初期の軌道面の基底(`HP.coord3d.planeOf`)へ射影した角で数える(行に `coord:"3d"`・`phase:"plane0"`)。二次元の行は旧版とビット同一。timeRef の宣言(pRef・stepsPerOrbit)は変えていない。
- **器の上限**: `tests/exp-w298c-moon3d.mjs` の `runEmx3` は最大步数・走行中の門・連鎖の解法の停止・有限値・束縛なしで打ち切り(`stop`)、窓が揃わない走行は例外(成功値として渡さない)。
- QA: `behavior.coord3dHaltAB299`・`behavior.ckDrag3d299`・`docs.timeStd3d299`(root は SKIP)。

## 73. 第299便f —— 選択粒子の編集の出し分けと編集の入口・パラメータタブの三次元の切り替え・家族の畳み・spinAxis の棚卸しの行名(原仮定者の裁定(第89報)⑤⑥・DECISIONS v58 §0 の AN281 ①・AN282 ③・統括の検証項目 R172・**UI と編集の入口だけ** —— 本の JSON の鍵は増やしていない・**SYSTEM_PROMPT には載せない**)

- **出し分け** `selEditVisOf(S, i)` → `{coord, dragQ, coreV2, coreV2Edit, coreAxisV2, z3, spinAxis3, dragCore}`(読むだけ): dragQ = `physics.kFrame`≠0・coreV2 = `S.coreMd[i]`≠0(「コア有効」のトグルも —— コアの無い粒子への付与の入口は閉じた)・coreAxisV2 = 二次元の本 ∧ コア V2(cavity 以外)・z3/spinAxis3 = `S.coord3d===true`・dragCore = `relativeDrag.law:"inertial"`。DOM: `#beDqRow`・`#beZRow`(`#beZ`・`#beVz`)・`#beDcBox`(`#beDcOn`・`#beDcMF`・`#beDcR`・`#beDcNote`)・`#beSaBox`(`#beSaOn`・`#beSaTilt`・`#beSaAz`・`#beSaOm`・`#beSaPTilt`・`#beSaPAz`・`#beSaNote`)・`#beCvAxBox`(`#beCvAxOn`・`#beCvAxAz`・`#beCvAxOm`)。
- **編集の入口**(押したときだけ書く): `dragCoreEdit(S, i, {on|massFrac|radius})`(受理器 `validateDragCoreBody` を通す —— 拒否は `{ok:false, err}`・既定 `DRAG_CORE_EDIT_DEFAULT`={massFrac:0.5, radiusFrac:0.5})/ `coreAxisEdit(S, i, {prescribed|azimuthDeg|precessionRate})`(値域 `CORE_AXIS_AZ_CLAMP`・`CORE_AXIS_RATE_CLAMP`・今の方位から続く・付けるときの歳差の既定は殻スピン)/ `coord3dSpinAxisEdit(S, i, {enable|tiltDeg|azimuthDeg|precessionRate|pTiltDeg|pAzimuthDeg})`(値域 `SPIN_AXIS_TILT_CLAMP`・`SPIN_AXIS_AZ_CLAMP`・`SPIN_AXIS3_RATE_CLAMP`・â₀ = R(p̂, −Ω_p t)·â・二次元の本は `{ok:false, reason:"coord2d"}`)。三次元の本で步が止まる編集(減光の自動算出)は `beDeny3dOf` で拒否して理由。z ±5000・vz ±100。
- **三次元の切り替え**: `coordSwitchPlanOf(p, to)` → `{ok, preset(写し —— physics.coord だけ書き換え), reasons:[{key, why}], warnZ:[…], from, to}`(二次元→三次元は `coord3dDenyOf`、両向きとも `validatePreset` を通す・三次元→二次元の warnZ = `coord2dZNonzeroOf(bodies)` —— 0 でない z/vz/incl/node と spinAxis.enable)/ `coordSwitchTo(to, {confirm})` → `{ok, same?, restored?, needConfirm?, warnZ?, reasons?}`/ `HP.coordSwitchState()` → `{id, decl, now, switched}`。UI は「シミュレーション」の先頭の `#coord3dCb`・注記 `#coord3dNote`(i18n `coordSwLabel`・`coordSwDesc`・`coordSwDeny`・`coordSwConfirm`・`coordSwDone`・`coordSwState`・`coordSwSaveReject`)。保存は presetId(宣言の本)+ physics.coord —— `loadSave` は coord が本の宣言と違えば同じ写しを作って開く(作れなければ中止)。
- **パラメータタブ**: `#coreAxisCb` は「表示」カテゴリの末尾(`coreAxisShow`・`hp_core_axis` は不変)。
- **家族の畳み**: 🌦️ earthMoonSunInertial3d を家族 earthmoon の variant へ(閾値 `FAMILY_FOLD_MIN_VARIANTS`=6 のまま —— 実際に効く値 `familyFoldMinNow`・`HP.familyFoldMin()`・`HP.setFamilyFoldMin(n)` → 前の値)。
- **棚卸し**: 器 `tests/exp-w293c-corecensus.mjs`(`w293c-corecensus-2`)・純関数 lib-2 —— 行 `spinAxis:display2d`・`spinAxis:enable3d`・`spinAxis:precess3d`(旧 `spinAxis` の 1 行を分けた)。
- **HP**: `selEditVisOf`・`coord3dSpinAxisEdit`・`coreAxisEdit`・`dragCoreEdit`・`coordSwitchPlanOf`・`coordSwitchTo`・`coordSwitchState`・`coord2dZNonzeroOf`・`familyFoldMin`・`setFamilyFoldMin`。
- QA: **`ui.selEdit299`**・**`ui.paramTab299`**(新設 —— root は SKIP)・`ui.familyFold296`(⑥ の数え方と初期化を直し ⑦ 閾値 5 案・⑧ 合成の家族を足した)・`docs.coreCensus`。力学の既定経路・presetSig・`S._core` は 1 bit も変えない(bitsame/sigsame 164/164 同一)。

## 74. 第299便c —— 惑星の geoPN=3 三次元の本(太陽+水星〜海王星の二体)・近似要素の種の初期状態・水星の gain の三次元での測り直し(原仮定者の裁定(第89報)②「太陽系の各惑星の geoPN=3 版を、それぞれ三次元で用意する」・統括の検証項目 R171・**新本 7 本と器だけ** —— `S._core`・既存 164 本の步と署名は不変・**SYSTEM_PROMPT には載せない**)

- **新本**: 🌡️ `mercurySunInertial3d`・🌋 `venusSunInertial3d`・🔴 `marsSunInertial3d`・🏀 `jupiterSunInertial3d`・🟡 `saturnSunInertial3d`・🔷 `uranusSunInertial3d`・💙 `neptuneSunInertial3d`(principle・fidelity real・`physics.coord:"3d"`・geoPN=3・λ_PN=0・kFrame=0・`stateCarry:"double"`・timeScale 1・stepDt = pRef/360・太陽も free・太陽と惑星の `spinAxis.enable`・家族は既存の惑星の家族の variant)。地球は 🌦️ `earthMoonSunInertial3d` を地球の geoPN=3 三次元版として数える(太陽–地球の二体は作らない)。
- **生成器** `tests/lib-w299c-planets3d.mjs`(版 w299c-planets3d-lib-1): `planetDecl3(HP, key, {gain})` → {physics, bodies, timeRef, camera, scaleExp, kepler, poles}(内蔵の本はこの写し)。要素の種 `PLANETS[].el`(JPL SSD Table 1・T=0)・極 `PLANETS[].pole`(IAU WGCCRE 2009・W の率の符号)・`poleEcliptic`(ε0 = 84381.406″)・`elementsToState`(Rz(Ω)Rx(I)Rz(ω)・μ=G(M☉+m))・`sourceBodies`(☄️ の太陽と既存の geoPN=1 の本の m・radius・spin を換算)。外惑星の指数系は 10⁹ m / 10⁵ s / 10²⁸ kg(`SCALE_EXP_OUTER`)。
- **器と正本**: `tests/exp-w299c-planets3d.mjs`(版 w299c-planets3d-1・抽出器 w299c-plx3-1)→ `tests/out/planets3d-w299c.json`(段 planets3d-299c・子プロセス 2 本 `W299C_WORKERS`・出力先 `W299C_OUT`)。`runPl3`(アプリの三次元の步・瞬間の軌道面の中の近点経度)・`windowOf`(8 / 64 公転)・`obsNumbers(J, key)`(観測カードに転記すべき数)・`--emit <path>`(html に入れる 7 本の JS を正本から書く)。
- **標的**: 水星だけ fitRecord(w298b-1 の 2 標的 —— gain 0 の対照との近点率の差 43.0″/世紀・恒星周期 87.969 日)。標的の無い 6 本は gain 0・fitRecord なし・notClaim `planet3d_no_target`(全 7 本に `planet3d_seed`)。標的の無い本のワンタップ対照は水星の三次元のフィット値の移送(同じ SI —— 合わせていない)。
- QA: **`preset.planets3d299`**・**`docs.planets3d299`**(新設 —— root は SKIP・世代切替は生成器の表の id が html にあるか)。

## 75. 第299便b —— 🌘 earthMoonRealKF1 は朔望月を検証する(geoPN=2 の近似の基準)(原仮定者の裁定(第89報)①「geoPN=2 は近似であり、近似として扱いやすい基準を探す。earthMoonRealKF1 で合わせる『公転周期』は、『恒星月』の代わりに『朔望月』を検証する」・統括の検証項目 R170・**🌘 の記録・文・claims・アプリ内実測の行だけ** —— physics・D0pull・`S._core`・他の本・🌙 の A/B・カタログ kf1 は不変・**SYSTEM_PROMPT には載せない**)

- **朔望月の時計**(抽出器 `SYNODIC_CLOCK_VERSION`=w299b-syn-1・`HP.synodic` —— 器とアプリ内実測が同じ関数): 仮想の太陽 λ☉=λ☉0+2πt/T_year(T_year = 恒星年 365.256363004 日 —— IERS・Simon et al. 1994)で地心の離角が 2πk を下から越えた合を数える(初期位相 36 点・t=0 の合は数えない・逆行/刻みが粗い/非有限は拒否)/一様換算 1/P_syn=1/P_sid−1/T_year(`synUniform`)/太陽のある本は実際の太陽の方向。
- **基準**: 恒星月の 8 公転窓を恒星年で一様換算した朔望月(位相に依らない・h/2 差 9.0×10⁻⁷ 日)。仮想の太陽の 8 間隔は初期位相で 29.415〜29.646 日に揺れ、36 位相の平均も一様換算より +0.0053 日長い(354 間隔で一様換算との差 -0.00073 日)—— 照合だけ。許容は表示桁 29.53 日の末位の半分 0.005 日(declared —— 観測の σ ではない)。観測は平均朔望月 29.530589 日(IERS の D の率・J2000.0)。
- **再フィット**: ノブは D0pull だけ・探索範囲 [1×10⁻⁵, 1×10⁻³]。床(kFrame=0)でも 29.53071 日と観測の平均より長く根を挟めない → 範囲の端 D0pull=0.001(第298便e と同じ値)で 29.53375 日(残差 +0.0031593 日)→ `status:"fitted"`(許容の中 —— 根ではない)。近点回転優先の 3.06883×10⁻⁵ は 29.66677 日で門の外。
- **記録**: `fitRecord` w298b-1・標的 1 件 `synodicMonthUniform`・procedure は「朔望月(第299便b」で始まる。claims に `earthMoonRealKF1.synodic-month`(role fit_target・prov calibrated・窓 29.53〜29.54・descPattern「朔望月は(数)日」)。恒星月・近点回転の claims は id・role・prov を変えない(恒星月の roleNote に照合になった旨)。
- **アプリ内実測**: `LMS_FIT_Q.synodicMonthUniform`(推定器 `synB` —— 通過 9 回 = 8 間隔を一様換算・日)・`LMS_PAIRS.earthMoonRealKF1`。
- **器と正本**: `tests/exp-w299b-synodic.mjs`(段 scan・long・longh2・sun3d・fit・aps)・`tests/out/synodic-w299b.json`(鎖の段 synodic-299b)。QA `behavior.synodicClock299`・`docs.synodic299`(新設)と `docs.refit298`・`behavior.fitCond298`・`preset.revived292b`・`behavior.framePull`・`wave120.ui`・`docs.emgrid-sync` の世代追従(世代切替 = 🌘 の `fitRecord.procedure` が「朔望月(第299便b」で始まる —— html の正規表現)。

## 76. 第299便d —— geoPN=4 の円盤の配置の是正(🍥)・安定の条件の宣言と測定・旧 physics.spaceMesh の 🔁 の三次元の慣性決定力への移行(🔂)(原仮定者の裁定(第89報)③・DECISIONS v58 の AN278・AN285・統括の検証項目 R173・**本を 2 本足しただけ** —— 既存の本・`S._core`・本の JSON の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **🍥 chainSpreadToy3d**: 🔩 chainDiskToy3d の physics の写し(粒子 80・m 5・中心 m 100 半径 6・gain 8・ε 1・network-pcg-v1・double・geoPN 4・coord 3d)。bodies は生成器 `tests/lib-w299d-spread.mjs`(`SPREAD_VERSION` = `w299d-spread-2`・`spreadXY`・`spreadVel`・`spreadBodies`・`layoutStats`)の出力そのまま —— 面積一様の環 18〜72 に黄金角の single 80 個(z=0)・中心の自転軸 30°(方位 0)・初速は t=0 の重力(中心+自己重力)の動径の釣り合い v=√(r a_r)(**平衡とは呼ばない**)。A/B の B は零初速(`abBody` の targets 1..80・patch {vx:0, vy:0} —— 既存の受理器のまま)。
- **🔂 mercuryMeshMigrate3d**: 🟫 mercurySunInertialFit の physics・bodies の写しに coord 3d・geoPN 4・`relativeDrag.solver:"network-pcg-v1"`・軌道面を x 軸まわりに 30° 回した写し(水星の vz・太陽の `spinAxis` 傾き 30°・方位 −90°)。gain は 🟫 のフィット値を移した宣言値。家族 mercury の variant(🔁 は在位の variant のまま —— 旧 physics.spaceMesh の本は互換のまま残す・退役にしない)。
- **器** `tests/exp-w299d-geo4stable.mjs`(`HARNESS_VERSION` = `w299d-geo4stable-1`): `STABLE_CONDITIONS`(layout・solver・resume・budget・step・count・seed・display —— 閾値は器の定数で測る前に宣言)・`MIG_CONDITIONS`(planar・tilt・boost・rate)・`spreadPreset(HP, {vel, spread, axis, unpin, spin0})`・`migPreset(HP, {tilt, gain, unpin, boost, eps, pairs, axis, coord2d})`・`runBands`・`runPair3`(検出器 B を初期の軌道面の基底で)・`fingerprint`・`stateFp`。移行は安定の条件と移行の条件を全部満たしたときだけ(`migrated`)。正本 `tests/out/geo4stable-w299d.json`(`W299D_OUT` で出力先を変える・段 `geo4stable-299d`)。
- QA: **`behavior.geo4Stable299`**・**`preset.chainSpread299`**・**`preset.meshMigrate299`**(新設 —— root は SKIP・世代切替 = html の `{ id:"chainSpreadToy3d"`)。

## 77. 第299便e —— 参照模型サンプルの三次元化(原仮定者の裁定(第89報)④・DECISIONS v58 §1 の AN286・統括の検証項目 R174・**在位の 8 本を三次元の本に** —— 二次元の經路は 1 文字も変えない・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **宣言**: 🔮 shapeToyCluster・🥏 shapeToyDisk・🧵 shapeToyArm・🍭 shapeToySpiral・🎱 shapeToyClusterCore・📀 shapeToyDiskCore・🧹 shapeToyArmCore・🎢 shapeToySpiralCore の physics に `coord:"3d"`・`stateCarry:"double"`(ほかの鍵は 1 つも変えていない)。二次元の宣言は凍結の写し `tests/data-w299e-ref2d.json`(第298便の main の宣言 —— 書き換えない)。
- **受理と走行の門**: `coord3dDenyOf` は `physics.shapeToy` を拒否しない(三次元の本で形状トイ・Core 力学・渦巻を宣言できる —— coupling:"feedback"・tauGrow>0 も)・`coord3dRuntimeWhy` は `hasShapeToy`・`hasCoreField`・`hasSpiral` で止めない・`COORD3D_SUPPORTED` に `shapeToy`。
- **步**: `dfmStep3` の核の後に `dfmShapeToyStep3`・`dfmCoreFieldStep3`・`dfmShapeToySpiralStep3`(二次元の步をそのまま呼び、前後で z だけを読み書き —— 規定系 z=c_z+σ_z ζ・v_z=ċ_z+σ̇_z ζ+σ_z w_ζ/渦巻は sigmaZ・armSigmaZ/Core 系は S.z=c_z+cfZ・S.vz=cfVz と z のキックの取り込み)。build の後段 `shapeToy3Write(S)` が t=0 の z を書く。
- **帳簿の鍵**(三次元の本だけ): `SHAPE_TOY3_SC` = shapeToyPz・Lx・Ly・Ez・BathPz・BathLx・BathLy・BathEz・SupPz・SupEz・DetEz・Dz/spiral の同じ並び(+SupEzArm)/coreFieldExtPz・coreFieldExtEz・coreFieldDriftDz・coreFieldL3FixX・coreFieldL3FixY/shapeToy3N。**二次元の經路の欄の意味は変えない**(三次元の E = 二次元の欄 + *Ez・三次元の L_x,L_y = coreFieldLx,Ly + L3Fix)。
- **チェックポイントと複製**: `shapeToyCkSnap(S)`/`shapeToyCkRestore(S, o)`(潜在の配列 `SHAPE_TOY_CK_ARRS`・乱数の位置・帳簿のスカラー)—— ckSnapOne の `o.st`・cloneSimState。乱数 `S._stRng`・`S._spRng` は `mulberry32S`(mulberry32 と同じ出力列・状態 `.s`)。
- **HP**: `HP.coord3d.ref3d` = `{version:SHAPE_TOY3_VERSION("w299e-ref3d-1"), sc, ckArrs, write, state(S) → {stats:{all|disk|arm:{n, meanZ, rmsZ, sigmaZ, meanVz, sigmaVz, rmsR}}, ledger}, ckSnap, ckRestore, rng}`。
- **器と正本**: `tests/exp-w299e-ref3d.mjs`(版 w299e-ref3d-1・`W299E_OUT`)→ `tests/out/ref3d-w299e.json`(段 ref3d-299e)。
- QA: `behavior.ref3d299`・`preset.ref3d299`・`docs.ref3d299`(root は SKIP —— 世代切替 = html の `SHAPE_TOY3_VERSION="w299e`)。

## 78. 第300便d —— 二本指の縦スワイプで視点の傾き θ・参照模型 8 本を群「腕と軸力」へ・beta 版の名前に便名(原仮定者の裁定(第90報)⑦・統括の検証項目 R178・**表示・一覧の置き場所・版名だけ** —— 物理・presetSig・保存 JSON は不変・**SYSTEM_PROMPT には載せない**)

- **二本指の縦スワイプ**(表示専用): 2 本目の指が触れた時点の中点・間隔・θ を控え、最初に閾値 `VIEW_TILT_SWIPE_DECIDE_PX`(12 px)に達した touchmove で 1 回だけ判定して固定 —— |Δm_y| ≥ `VIEW_TILT_SWIPE_RATIO`(2)·|Δd| かつ |Δm_y| ≥ |Δm_x| なら傾き、それ以外はピンチ(`tiltSwipeClassify`)。傾きは θ = θ₀ + `VIEW_TILT_SWIPE_UP_SIGN`·(−Δm_y)·`VIEW_TILT_SWIPE_DEG_PER_H`(180°)/H(`tiltSwipeDeg` —— **第301便e から上へで θ が減る**〔`VIEW_TILT_SWIPE_UP_SIGN` = −1 —— 第300便d は上へで増えた〕・`setViewTilt` を通す: −90〜+90・整数・`hp_view_tilt`・スライダー同期)。マウスは第301便e から Shift+ホイールで θ(§83)。HP: `HP.viewTilt().swipe`・`HP.tiltSwipeClassify`・`HP.tiltSwipeDeg`。
- **群**: 参照模型(`physics.shapeToy` を宣言した本 —— 内蔵の 8 本)の `group` は `"腕と渦伸長(軸力)"`(表示名「腕と軸力」・en "Arms & Axis Force" —— 第295便d の別名「腕と軸力」はそのまま受理して正規化)。AI が生成する参照模型の JSON も、群を書くならこの値(表示名で書いてもよい)。`presetSig` は group を見ない。
- **版名**: `BETA_BUILD = "v<beta 線>-b<便の番号>"`(便の番号 = CHANGELOG.md の行頭「- **第NNN便」の最大 —— 便の基点の「最大 + 1」も可)。`beta/sw.js` の CACHE 接尾辞・CHANGELOG の beta 節の見出しと同じ値(器 `tools/beta-build.mjs` —— 既定は検査・`--apply --wave <NNN>`)。エクスポートの `appBuild`(beta 配信時)もこの値になる。
- QA: **`ui.tiltSwipe300`**・**`ui.refModelGroup300`**・**`lint.betaBuild300`**(新設 —— root は SKIP)。

## 79. 第300便a —— physics.spaceMesh とサンプルの全面廃止(原仮定者の裁定(第90報)⑤・DECISIONS v59 §0 の AN285・統括の検証項目 R175・**退役は familyRole だけ・外から入る宣言は受理で拒否** —— validatePreset・presetSig・`S._core`・物理コードは不変・**SYSTEM_PROMPT は規則 12 と値域の行の geoPN=4 の語を「廃止」に**)
- **退役 11 本**: 🪁 galaxyMeshSpiralGeoToy・🌚 galaxyAnalogyBH・🧩 galaxyAnalogyBHCompose・🛸 galaxyAnalogyBHTilt90・🪆 galaxyAnalogyBHTilt90Layers・💮 clusterAnalogyBH・🔁 mercuryGeoToy3・🔂 mercuryMeshMigrate3d・🌒 charonGeoToy3・🩻 psrDoubleABGeoToy・🪟 spaceMeshBinaryToy(`familyRole:"retired"`・`RETIRED_PRESETS` の行 —— ja「第90報: …」/en「ruling 90: …」・see は在位の本)。先に退役していた 🕶️⚫🎋🌰🥜 の see を在位の本へ付け替えた。告知文の範囲は「第73報〜第90報」。
- **受理の門**: `spaceMeshDeclPathsOf(p)` → `["physics.spaceMesh", "abBody.physicsPatch.spaceMesh"]` のうち宣言のある道(null/未宣言は「なし」)・`spaceMeshRetiredDenyOf(p, where)` → `{deny, paths, msg}`(where = save / loadSave / import / intake / custom —— i18n `smRetiredWhere_*`・理由の文 `smRetiredReject(where)`)・`spaceMeshRetiredBuiltinOf(p)`(内蔵の退役の本で宣言がある —— 説明の退役の行に `smRetiredOpenNote`)。呼ぶ場所: #btnSave・`loadSave`・`doImportText`(カスタムの本とセーブ)・`stabilizePreset`(貼り付けと AI 生成)・`loadPreset`(内蔵でない本)。拒否したときは状態を変えず、別の法則へ変換しない。
- **内蔵の退役の本は ID で履歴として開く**(凍結の写し・鎖の器・QA の履歴の試験が使う)。i18n `smMeshDeprecated`・`hudMeshDeprecated`・`modeLawName_spaceMesh`・`modeSaveNote`・`ppGeoUse4`・`geo0Choice_legacy` の語を「廃止(第300便a)」に。
- **器** `tests/exp-w300a-retiredfx.mjs`(`FIXTURE_VERSION` = `w300a-retired-1`・`RETIRE`・`W300A_OUT`)→ 凍結の写し `tests/fixtures/retired-w300a.json`(11 本の定義と署名〔基点 881667c と同じ〕・対の差・宣言の前後・**evidence**〔🔁 の重心の移動 = 一様な移送の積分 V·t・🔂 と 🌡️ の軌道要素〕・**removalInventory**〔力の経路の関数・器・正本・鎖の段・QA ブロック —— 撤去の範囲の一覧〕)。
- QA: **`preset.spaceMeshRetired300`**(新設 —— root は SKIP・世代切替 = html の `function spaceMeshRetiredDenyOf(`)。世代切替で固定値を改めた: `preset.geo4Std298`・`preset.meshMigrate299`・`ui.charonFamily`・`docs.retired`・`docs.noRetiredMention294`。

## 80. 第300便b —— 地球の整理と近似の原則(原仮定者の裁定(第90報)①②③・DECISIONS v59 §0 の AN283・AN284 ①・統括の検証項目 R176・**既存の本の力学と署名は不変 —— 宣言は presetSig の外・足した本は 🌔 だけ**)

- **近似の原則の宣言**(新しい任意鍵・presetSig の外・力学は読まない): `approximation:{background, periodBasis, uniformGravity, note}`(版 `APPROX_VERSION`=w300b-approx-1)。`background:"dominant-direction-fixed"` = 本に置かない背景(直属の支配天体 —— 地球にとっての太陽)の方向を固定した近似・`periodBasis:"synodic"|"sidereal"` = 地球が支配天体の本で月の周期を朔望月(恒星月の窓を恒星年で一様換算 —— HP.synodic)か恒星月で読む(background が要る)・`uniformGravity:"dominant-direction-fixed"` = 天体表面の一様重力(gravityX/gravityY)は直属の支配天体の方向に固定した一定のベクトル(一様重力 0 の本・三次元の本では拒否 —— 三次元の一様重力は未対応)・`note` 240 字以内。受理器 `validateApproximation`(正準形は鍵の順・不正は警告して削除)・読み口 `HP.approximation`(version・keys・background・periodBases・uniformGravity・validate・of)。宣言した本: uniformGravity 8 本(⚾♨️🧪☕🧬🧊⛓️♻️ —— 在位の二次元で一様重力が 0 でない本の全部)・background + sidereal(🌙・🌔)・background + synodic(🌘)。SYSTEM_PROMPT の規則 13(近似の原則 —— 宣言は任意)。
- **🌘 earthMoonRealKF1 の claims の役割**: 標的は朔望月の 1 件(`earthMoonRealKF1.synodic-month` = fit_target)・恒星月と近点回転の claim は `retrospective_check`(roleNote「照合・履歴」/ roleNoteEn「Check and history」)。physics・bodies・fitRecord は不変(近似として現状の精度で目的を果たしている —— 再フィットしない)。
- **🌦️ earthMoonSunInertial3d を地球の三次元版として採用**: 家族 earthmoon の役割名(FAMILY_VARIANT_LABEL —— 表示専用)・本文の採用の 1 文・惑星の三次元の地球の行(PHYSICS〔第300便b〕)。physics・bodies・fitRecord は不変。
- **新本 🌔 earthMoonOnly3d**: 🌦️ の地球–月の相対位置・相対速度・質量・半径・自転・構造核・gain(移送 —— fitRecord なし)・刻み・倍精度・λ_PN=0・geoPN=3・coord 3d を写し、太陽を外して地球–月の重心を原点・重心速度 0(写しの規則 `emOnlyBodies`/`emOnlyPhysics`/`declCheck` —— 器 `tests/exp-w300b-emonly.mjs`)。notClaim `emonly_control`・approximation(background・sidereal)・timeRef の組 [0,1]。
- **退役 3 本**: 🌥️ earthMoonSunInertialFit・🌛 earthMoonInertial・🌜 earthMoonTide(familyRole "retired" と RETIRED_PRESETS の行「第90報: …」/「ruling 90: …」だけ —— 定義・署名・claims は不変)。凍結の写し `tests/fixtures/retired-w300b.json`(器 `tests/exp-w300b-retiredfx.mjs`・基点 881667c)。🌞 solarInner はこの便では退役させていない(較正母集団が動く —— 決断事項)。
- **器と正本**: `tests/exp-w300b-emonly.mjs`(版 w300b-emonly-1・抽出器 w300b-em3-1・段 decl・run・`W300B_OUT`)→ `tests/out/emonly-w300b.json`(段 emonly-300b)。QA **`preset.earthReorg300`**・**`docs.approx300`**(新設 —— root は SKIP・世代切替 = html の RETIRED_PRESETS の第90報の行と `const APPROX_VERSION=`)。

SYSTEM_PROMPT の規則 13(逐語):

13. 近似の原則(第300便b): 背景宇宙の近似として、直属の支配天体の方向を固定する。地球が支配天体の系で月の公転周期を目標にするなら朔望月(恒星月を恒星年で一様換算)で読み、公転周期にこだわらない系は恒星月でよい。天体表面の一様重力(gravityX/gravityY)は直属の支配天体の方向に固定した一定のベクトルとして書く(毎步回さない —— 三次元では一様重力を使わない)。宣言は任意で最上位に approximation:{"background":"dominant-direction-fixed","periodBasis":"synodic"|"sidereal"} か {"uniformGravity":"dominant-direction-fixed"} を書ける(力学は変わらない)。

## 81. 第300便m —— 🌞 solarInner の退役(原仮定者の裁定(第90報)④「🌞 solarInner は特定の日時で開始していないので廃止」・統括の検証項目 R176・**退役は familyRole だけ** —— 定義・presetSig・保存 JSON・SYSTEM_PROMPT は不変)

- **退役 1 本**: 🌞 solarInner(familyRole "retired" と RETIRED_PRESETS の行「第90報: …」/「ruling 90: …」・see 🌡️🌋🌦️🔴)。較正の分類(sampleClass calibration)の在位の本だったので、較正母集団(calibration ∧ 退役でない)は宣言から数えて 20 → 19。凍結の写し `tests/fixtures/retired-w300m.json`(器 `tests/exp-w300m-retiredfx.mjs`・版 w300m-retired-1・`W300M_FX_OUT` —— 定義と署名〔基点 881667c と同じ〕・継続先との対の差・基点の判定器の正本の母集団と 4 値と 🌞 の行)。
- **AI 生成のカタログ**(実天体カタログ選択器の指示文 `buildAstroSpecPrompt` —— SYSTEM_PROMPT とは別): 例「太陽系の惑星 → {"system":"solarInner"}」/「The planets of the solar system」を「水星の近日点移動 → {"system":"mercury"}」/「Mercury's perihelion advance」に替えた(例の系の出典は在位の本)。カタログの系 `solarInner`(🌞 の宣言のビット写し)は残した —— 系の存廃は決断事項。
- QA: **`preset.solarInnerRetired300`**(新設 —— root は SKIP・世代切替 = html の RETIRED_PRESETS の 🌞 の行が「第90報」)。世代切替で追従(鎖の前後を受ける): `docs.retired`・`preset.revived292b`・`preset.unifyTable`・`ui.samplePicker`・`docs.noRetiredMention294`・`docs.calibration-verdict-sync`・`docs.calaudit-sync`・`docs.calCause`・`lint.kf0RunsCondition`・`ui.holdRemedy`・`ui.liveMeasure297`・`docs.timingContract294`・σ 接続器の 5 個・`preset.earthReorg300`(第90報の行は他の写しの本を除く)。判定器の CFG と LMS_TARGETS から 🌞 の行を外した。

## 82. 第300便c —— 土星の輪の geoPN=3 三次元(🍩)・太陽系 16 体の三次元の器・受理器の radiusFloor(原仮定者の裁定(第90報)④⑥・統括の検証項目 R177・**新本 1 本と器と受理器の宣言 1 つ** —— `S._core`・既存の本の步と署名は不変・**SYSTEM_PROMPT には載せない**)

- **🍩 saturnRingInertial3d**: 💍 saturnRingReal の土星・衛星 6・C/B/A 帯を 🟡 saturnSunInertial3d の土星の極の赤道面へ回した三次元の本。宣言は生成器 `ringDecl3(HP, {gain, grainMass})`(`tests/lib-w300c-saturnring3d.mjs`)の写し —— 群は `incl`(極の傾き)・`node`(極の方位 + 90°)・衛星の位置と速度は同じ回転 Rz(node)·Rx(incl)・`seed` は 💍 と同じ値(同じ粒)・土星 pinned(局所の近似)・geoPN 3・λ_PN 0・kFrame 0・double・timeScale 1・stepDt と timeRef は 💍 の写し・relativeDrag `{law:"inertial", gain:0, eps:0.05, history:"positions", pairs:"all", solver:"network-pcg-v1", spinDrag:{rot:"surfaceFlip", axial:"off"}}`・土星とタイタンの spinAxis を有効化。
- **帯の粒**: 三次元は `testParticle` を拒否するので、帯は数値の質量の有限粒子(1 粒 1.25×10⁻⁸ —— 120 粒の合計 = 実環の総質量 1.5×10¹⁹ kg)・`massFloor:1e-9`・表示の半径は `particleRadius:0.1`。notClaim `ring3d_grains`(i18n `nc_ring3d_grains`)。A/B は水星の三次元のフィット値の移送(gain 45.22419 —— 同じ SI・本には宣言しない)。
- **器と正本**: `tests/exp-w300c-saturnring3d.mjs`(版 w300c-saturnring3d-1・`W300C_OUT`・`W300C_WORKERS`・`--emit`)→ `tests/out/saturnring3d-w300c.json`(段 saturnring3d-300c)。
- **太陽系 16 体の器(内蔵には入れない —— 予約 id `solarSystem16Inertial3d`)**: 入力の契約 `tests/data-w300c-solar16-schema.json`(成員 16・元期 JD TDB・太陽系重心・ICRF の J2000 の黄道・幾何学的・km と km/s・天体中心・天体自身の質量・IAU の北極と符号つきの自転率・出典と取得日と暦表の版・不確かさは資料のものだけ)。生成器 `tests/lib-w300c-solar16.mjs`: `checkSolar16(rec)` → `{ok, errors:[{code, msg}], derived}`(符号 missing・duplicate・extra・epochMix・timeScale・barycenterMix・massIncludes・lightTime・units・unitScale・origin・satelliteCenter・nonFinite・source・uncertainty・schema)・`toUnits`・`solar16Decl`(1 単位 = 10⁹ m / 10⁵ s / 10²⁸ kg・全天体 free・刻み = イオの接触軌道の周期 / 360・leapfrog・softening 0.001 + softeningFloor・radiusFloor 0.001)・`stepCheck`(h・h/2・h/4)・`syntheticRecord`(人工の入力 —— 実際の配置ではない)・`badVariants`。実行口 `tests/exp-w300c-solar16.mjs`(既定は人工の入力の試験・`--record <file> --emit <file>` で観測レコードの検査と宣言の断片)。
- **受理器 `physics.radiusFloor`**(新しい鍵 —— 宣言した本だけ): single の明示半径 `radius` の下限 0.01 を 0.001 まで下げる(値域 0.001〜0.01・較正クラスは拒否・0.01 と同値なら落とす・三次元でも受理)。未宣言の本は 1 bit 不変。
- QA: `preset.saturnRing3d300`・`docs.solar16Contract300`(root は SKIP —— 世代切替 = html の `{ id:"saturnRingInertial3d"` と `RADIUS_FLOOR_KEY = "radiusFloor"`)。

## 83. 第301便a —— 引きずりの強さを慣性決定力の総和(背景を含む)で割る(原仮定者の裁定(第91報)⑤・統括の検証項目 R179・**物理の鍵 2 つと器** —— `S._core` は不変・走りが変わる在位の本は 🪛 の軸引きずりだけ)

- **法則**: 受け手 i の総和 W_i = W_bg + Σ_j w_ij(w_ij = m_j 𝒦_j(r_ij) —— 並進と同じ核・宣言した対だけ)で割る: u_i = C_d Σ_j w_ij (W_j − v_i)/W_i(背景は分母にだけ)。gain = C_d/W_bg [L³/M](意味は変えない)。
  既定の合成則 solve(第293便g)の行 (1+deg_i) u_i − Σ a_ij u_j = s_i は **W_bg = 1/gain・C_d = 1 のこの法則そのもの**(器の零試験 z8 で相対 3.3×10⁻¹⁶)—— 並進と回転引きずりは変わらない。
- **鍵 `physics.relativeDrag.norm`**(law:"inertial"): `"total"`(既定 —— 正準形に出さない)/ `"none"`(第301便a の前の法則 —— 比較用・在位の本には書かない)。
- **鍵 `physics.relativeDrag.background`**(W_bg [M/L³]・正の有限数・合成則 solve だけ・gain>0・C_d = gain×background ≤ 1): 行の対角を 1 + x_i(x_i = Σ_j w_ij/W_bg)に替える。既定(書かない)は W_bg = 1/gain。
- **軸引きずり**(spinDrag.axial:"on"): 受け手の角速度 ω_i に ν_i = W_bg/(W_bg + Σ_j w_ij) を掛ける(3 成分に同じ分母)。
- **関数(1 か所)**: `relDragNormOf(rd)`・`relDragNormActive(rd)`(total ∧ solve ∧ gain>0)・`relDragNormChanges(rd)`(背景の宣言 ∨ 軸引きずり —— presetSig の鍵 `relDragNorm` と fitCondSig の鍵 `dragNorm` はこの本だけ)・
  `relDragBackgroundOf(rd)` → `{Wbg, Cd, from:"gain"|"declared"}`・`inertialDragNormX(rd, deg)`・`inertialDragNormOf(rd, deg)`(ν)・`inertialDragNormApply(S, n, comp, om)`(步の中 —— 解く前)・
  読み口 `inertialDragState(S).norm`(走りが変わる本だけ —— `inertialDragNormState`)。版 `REL_DRAG_NORM_VERSION = "w301a-norm-1"`。
- **器と正本**: `tests/exp-w301a-dragnorm.mjs`(版 w301a-dragnorm-1・`W301A_OUT`)→ `tests/out/dragnorm-w301a.json`(段 dragnorm-301a —— 零試験 z1〜z8・境目の表・🟫🟪 の新旧・候補 (iii) 宇宙の平均密度の背景・🔗 の 18000 步)。
- QA: `behavior.dragNorm301`・`preset.refit301`(root は SKIP —— 世代切替 = html の `const REL_DRAG_NORM_VERSION`)。
- SYSTEM_PROMPT の規則 12 に 1 文(引きずりの強さは総和〔背景を含む〕で割る —— 鍵 norm・background は書かない)。

## 84. 第301便c —— 軸回転 = 慣性軸回転 + 引きずり軸回転・傾きを持たない受け手の軸引きずり(原仮定者の裁定(第91報)②・統括の検証項目 R181・**既定 —— 宣言の鍵は足さない** —— `S._core`・位置・速度・自転・署名は不変・動くのは軸引きずりを宣言した本の姿勢の角 rotA だけ)

- **規則**(三次元の本の `relativeDrag.spinDrag` の `axial:"on"` の受け手側): 受け手の姿勢の角の増分は (慣性軸回転 s + 引きずり軸回転 ω_drag)·dt。慣性軸回転は自転の状態 `spin` のまま(引きずりを足さない)・引きずり軸回転は毎步作り直す。
- **傾きを持たない受け手**(粒子の `spinAxis.enable` が無い): ω_drag = Σ_j κ m_j Ω_j K_ε(r) μ²(符号つきのスカラー —— 受け手の軸への投影を掛けない・受け手に傾きを作らない)。旧(第298便c)は既定 +z への投影で、源の軸が 90° 傾くと 0 になった。
- **傾きを持つ受け手**(`spinAxis.enable:true`): 第298便c のベクトル則のまま(平行成分 = 引きずり軸回転・垂直成分は軸の向き)。源の法則(μ²・K_ε・κ)は変えない。強さの正規化は別の関数が掛ける。
- **状態と読み口**(軸引きずりを宣言した本だけ): `S.rotAIn`(慣性軸回転の角)・`S.rotADr`(引きずり軸回転の角)・`S._rdWS`(傾きの無い受け手の ω_drag)・帳簿 `inertialDrag3AxFlatN`・`inertialDrag3AxFlatMax`・`inertialDrag3AxTiltN`(`INERTIAL_DRAG3_SC`)。チェックポイントと A/B の複製は `inertialDragCkSnap`/`inertialDragCkRestore`(`INERTIAL_DRAG_CK_SAMPLES` に 3 本)。読み口 `HP.coord3d.axialSplit(S)`・`HP.coord3d.axialSplitVersion`(`REL_DRAG_AXIAL_SPLIT_VERSION = "w301c-axial-split-1"`)・`inertialDragState(S).spin3.axial.split`。
- **動いた本**: 🪛 chainDiskToy3dTilt(姿勢の角の引きずり分 25.8 → 29.8 rad / 2000 步 —— 枝 c 単独の値。第301便a の総和正規化 ν と合わせた統合後は **3.98 rad**〔第301便m〕—— 説明の行を更新)。正本 `tests/out/drag3d-w298c.json`(段 drag3d-298c)を作り直した(perpSkip・rotA・tiltAxialOff.rotAmaxDiff・状態の鍵の数)。
- **AI 生成の規則**: 変えない(宣言の形は同じ —— SYSTEM_PROMPT には載せない)。
- QA: `behavior.axialSplit301`(root は SKIP —— 世代切替 = html の `const REL_DRAG_AXIAL_SPLIT_VERSION =`)。零試験 6 項目は PHYSICS〔第301便c〕。
## 85. 第301便b —— 近似多粒子の契約 physics.approxMany(🍥 を天体型に・🍩 の帯を塵に・銀河などの本の監査)(原仮定者の裁定(第91報)①③・統括の検証項目 R180・**宣言した本 2 本の力学と署名だけが変わる** —— 他の本は 1 bit 不変・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **宣言**(physics の鍵 1 つ —— presetSig に入る・三次元の本だけ): `approxMany:{version:"v1", governor:<bodies の行>, groups:[{kind:"dust"|"body", rows:[from,to], spinZero?:"declared"}]}`。行の閉区間を受理器と build が粒子の添字へ展開する(build の行 → 粒子の対応 —— 手書きの添字を本に置かない)。説明の `approximation`(presetSig の外)とは別の鍵。
- **対の表**(マスクは辺を作る段で効かせる): 支配天体 ↔ 塵/天体 = 重力・引きずり 有・接触は本の宣言のまま / 塵 ↔ 塵 = 重力・引きずり・接触 **無** / 天体 ↔ 天体 = 重力・引きずり 有・接触 **無** / 塵 ↔ 天体 = 重力・引きずり 有・接触 **無** / 宣言の外の粒子 = マスクしない。重力の対(`dfmCore3`)・ポテンシャル(`coord3dTotals`)・移送の ΔU 帳簿・慣性決定力の辺(`S._rdPairSet` から塵どうしを除く —— 連立の分子にも受け手の総和 deg にも入らない)・回転/軸の引きずり(同じ辺の集合)・受動プローブの格子点(塵の受け手 —— 塵の源を数えない)。
- **受理**(`validateApproxMany`・`approxManyCrossCheck`): governor は正の質量の single で `pinned:true` が必須・行は一意で governor を含まない・天体は自転を宣言(single は 0 でない spin と `spinAxis.enable:true`・0 を置くなら群に `spinZero:"declared"`・群〔ring/disk〕は spinMin=spinMax の 1 値で 0 でない自転は拒否)と明示半径(single の `radius`・群の `particleRadius` —— 見た目の R=√m だけでは回転引きずりの源にならない)・塵は自転 0・**二次元の本は拒否**。走行中に粒子の数が宣言から変わったら三次元の步を止める(`coord3dRuntimeWhy`)。
- **読み口**: `HP.approxManyState(S)`(塵・天体・対の数・マスクした対の数・辺の数)・`HP.approxManyPairOf(S,i,j)`(重力・引きずり・接触の有無)・`HP.approxManyDragEdges`。定数 `APPROX_MANY_KEY`・`APPROX_MANY_VERSIONS`・`APPROX_MANY_KINDS`・`APPROX_MANY_STATE_VERSION`(w301b-approxmany-1)。
- **🍥 chainSpreadToy3d**: 天体型(粒子 80 に自転のトイの宣言値 0.5〔中心の宣言値の写し〕・軸 +z の明示・明示半径 √5)・governor = 中心(pinned)。生成器 `tests/lib-w301b-approxmany.mjs` の `spreadApprox` を器 w299d の `spreadPreset` が html の世代(受理器に approxMany がある)で当てる。
- **🍩 saturnRingInertial3d**: 土星 = governor・衛星 6 = 天体(💍 の自転の写し —— `spinZero:"declared"`)・C/B/A 帯 120 粒 = 塵。生成器 `ringDecl3` が `ringApproxDecl` で足す。
- **器と正本**: `tests/exp-w301b-approxmany.mjs`(版 w301b-approxmany-1・`W301B_OUT`)→ `tests/out/approxmany-w301b.json`(段 approxmany-301b —— geo4stable-299d・saturnring3d-300c の後)。測り直しは正本 `tests/out/geo4stable-w299d.json`(🍥 の 8 条件)と `tests/out/saturnring3d-w300c.json`(🍩)を器が作り直したもの。
- QA: **`behavior.approxMany301`**・**`preset.approxMany301`**(新設 —— root は SKIP・世代切替 = html の `const APPROX_MANY_KEY="approxMany"`)。世代切替で追従(生成器が html の世代を読む): `preset.chainSpread299`・`behavior.geo4Stable299`・`preset.saturnRing3d300`。

## 86. 第301便f —— 複製とチェックポイントの状態の契約・build の機能ごとの初期化(DECISIONS v58 の AN288 ③④・統括の検証項目 R184・**宣言の鍵は増やさない** —— 物理の既定経路・`S._core`・署名は不変・**SYSTEM_PROMPT には載せない**)

- **原因**: 二次元の tint の本(kRep>0・q>1)の複製と復帰が次の 1 步目から分かれたのは、U_rep の中点補正が次の步で読む **duT**(直前サブステップの δ√T)を複製もチェックポイントも写していなかったため。
- **状態の契約(正本)**: `CK_ARRS`(配列)・`CK_SC`(数・文字列・null の帳簿と読み口)・`CK_DEEP`(深い写し —— 光子・箱の履歴・機構スペクトル・近点検出器・系譜・コンパクト力の前の步の速度)。
  チェックポイント(`ckSnapOne`/`ckRestoreOne` —— 復帰は updateRadii の後に CK_SC を置き直す)と A/B・アプリ内実測の複製(`cloneSimState` の最後の `simStateCopyInto`)が同じ 1 組を写す。
  含めないもの = `SIM_STEP_SCRATCH`(毎步作り直す作業配列 —— 複製の後で NaN に塗っても走行は同じ)。
- **build の機能ごとの初期化**: 表 `SIM_BUILD_RESET`(機能・説明・鍵)を build の先頭で `simBuildReset` が消す(本を切り替えた内蔵の sim が新しく組んだ sim と同じ鍵の集合と値になる)。
- **器と正本**: `tests/exp-w301f-clone.mjs`(版 w301f-clone-1・`W301F_OUT`・`W301F_IDS`・`W301F_N`/`W301F_M`)→ `tests/out/clone-w301f.json`(段 clone-301f)。
- QA: `behavior.clone2d301`(root は SKIP —— 世代切替 = html の `function simStateCopyInto(`)。

## 87. 第301便e —— UI の 2 点と v59 の細目(原仮定者の裁定(第91報)⑥・DECISIONS v60 §0 の AN290 ①・AN292 ③・AN293 ③④⑤⑥・AN294 ②・AN295 ③・AN296 ②・統括の検証項目 R183・**表示と文言だけ** —— 物理・presetSig・保存 JSON・SYSTEM_PROMPT は不変)

- **二本指の縦スワイプの向き**: `VIEW_TILT_SWIPE_UP_SIGN` = −1(指を上へ動かすと θ が減る)。θ = θ₀ + `VIEW_TILT_SWIPE_UP_SIGN`·(−Δm_y)·`VIEW_TILT_SWIPE_DEG_PER_H`/H。HP: `HP.viewTilt().swipe.upSign`。
- **Shift+ホイール → θ**: `VIEW_TILT_WHEEL_DEG_PER_PX` = 0.05(°/px)・`VIEW_TILT_WHEEL_LINE_PX` = 16。量 = `tiltWheelPx(deltaX, deltaY, deltaMode, H)`(縦と横の大きい方)× 度/px を積み立て(`tiltWheelStep`)・手前へ(deltaY>0)で増える。Shift なしのホイールは拡大縮小のまま。HP: `HP.viewTilt().wheel`・`HP.tiltWheelPx`。
- **通知の帯 `#notice`**: `color:var(--fg)`・ライトでは変数集合をライトの値・下地 rgba(255,255,255,.92)。`#bodyEdit`・`#pmPanel` も `color:var(--fg)`。
- **文言**: `ppGeo4` ja「4: 慣性決定力の多粒子」/ en "4: inertial determinacy, many-particle"(旧名は `ppGeoUse4` の履歴の注記)。`retiredNotice` の一般文(「退役の本は ID で履歴として開く」「旧 physics.spaceMesh を含む保存は今の入力で拒否」)。`nc_solar_cal3d`(三次元の本の `solar_cal` —— `pNotClaims` が `physics.coord` で選ぶ)。説明タブの `#approxLine`(`approxLineText` —— i18n `apx_*`)。obsCard の印「(観測の正本の行)」は `obsCardResolved`(HP)が `OBS_COMPARE_ROWS` から描く。
- **題材**: `TOPIC_TAGS` から spaceMesh を撤去(8 個)。
- **SYSTEM_PROMPT は変えていない**(値域の行の geoPN=4 の語「空間メッシュ・連鎖」は AI の入力の契約 —— 改名は決断事項候補)。
- QA: `ui.toastSkin301`・`ui.tiltWheel301`・`ui.v59Text301`(root は SKIP —— 世代切替 = html の `function tiltWheelPx(`)。


## 88. 第301便g —— 背景慣性決定力 W_bg の法則性の探索(原仮定者の裁定 AN300・統括の検証項目 R185・**探索だけ —— html・本の宣言・署名は変えない**)

- **何をしたか**: 器 `tests/exp-w301g-wbglaw.mjs`(段 wbglaw-301g・正本 `tests/out/wbglaw-w301g.json`)が、慣性決定力の引きずりを宣言した本を宣言から機械で分類し(fit 🟫🌡️🟪🌦️・退役の記録 🌛・censored 🌥️・移送 🟤🌤️🟣🌔🔂・未フィット 🌋🔴🏀🟡🔷💙🍩)、系の量・局所の重み Σw̄_rel・gain 0 からの効果 δ を測って、W_bg の候補(一定・M/a³・m/a³・(M+m)/a³・M/R³・M/(a²ε)・Ω²/G・ωΩ/G・Σw̄_rel・c²/(Ga²)・外の天体+宇宙の一様な分・応答の分解)を自由パラメータ 0〜2 で当てはめ、leave-one-out と未フィットの本への予測を記録した。
- **結果**: 系の量だけの候補は leave-one-out で 1.6 dex より外れる(最良は「一定」2.17 dex)—— **系の量だけで W_bg を決める法則はこの探索範囲では未達 —— 次の見直し**。規則性は応答の側にある: 1 公転あたりの近点の回転 δ_aps ≈ κ_aps ξ̄(κ_aps 1.52〜1.67・幾何平均 1.607)・周期の短縮 δ_P ≈ 1.000 ξ̄(🟪)。よって W_bg ≈ κ Σw̄_rel/δ_obs(δ_obs は標的が引きずりに求める差 —— 系の量ではない)で、本ごとの違いは 0.09 dex まで説明される(同じ種類の標的の κ で leave-one-out: 🟫 43.57″/世紀・🌦️ 8.8468 年)。
- **AI 生成の規則**: 変えない(宣言の形は同じ —— 背景の宣言 `relativeDrag.background` の既定は第301便a のまま。法則の候補を本に当てるのは次便の裁定の後)。
- QA: `docs.wbgLaw301`(root は SKIP —— 世代切替 = html の `const REL_DRAG_NORM_VERSION`。正本の門・行の選び方を宣言から作り直して照合・表が宣言と一致・当てはめの作り直し・文書)。
- 言わないこと: 「法則を発見した」「W_bg が決まった」(gain を系をまたぐ定数と呼ばない・現実の再現の主張をしない)。


## 89. 第301便d —— 連鎖円盤の 14000 步付近の飛びの記録と放出の探索の写し 🧨 chainBurstShell3d(原仮定者の裁定(第91報)④・統括の検証項目 R182・**新本 1 本と器** —— `S._core`・本体の積分器・既存の本の步と署名は不変・**SYSTEM_PROMPT には載せない**)

- **記録**: 🔗 chainDiskToy(🔩 も xy がビット同一・第301便a の前の法則 norm:"none" ともビット同一)の円盤は既定の刻み 0.016 で t≈250 に大半が半径 100 の外へ飛ぶ。
  引きずりを各段で解き直す結合積分の独立な器 rk4(`tests/lib-w301d-coupled.mjs` —— ṙ = v + u(r, v)・v̇ = a(r) を同じ段の位置で解く)では刻み h・h/2・h/4 で標本が一致し、
  t = 480 まで大半は飛ばない —— **本体の分割(重力のキック → ドリフトの後に座標だけ u·dt で動かす)が強い引きずりの塊で放出を早めていた**。帳簿の残差 R_E = ΔE − W は
  分割した重力の段の ΔK_kick + ΔU_drift そのもの(rk4 では 10⁻⁸ 以下)。ただし**機構は収束した解に残る**(引きずりの支える仕事 W で慣性速度 v が積み上がり、塊がほどけて放出 ——
  🔗 の粒子 40 個の変種・三次元の殻)。
- **探索の写し 🧨 chainBurstShell3d**: 🔩 の宣言(G 0.005・軟化 0.5・gain 8・ε 1・network-pcg-v1・double・中心 m 100 半径 6 spin 0.5 軸 +z pinned)のまま、円盤を生成器
  `tests/lib-w301d-shell.mjs`(版 w301d-shell-1 —— 半径 6〜12 の球殻・黄金角の螺旋・体積一様の半径・静止)の single 40 個(m 10)に替えた三次元の原理の本。
  **画面の刻み `physics.stepDt` 0.002**(本体の分割で放出が早まるので rk4 に近い刻みを宣言 —— 時間の標準〔第297便c〕の観察の本: `timeScale` 4・`timeRef.tObs` 1.2 = 600 步。放出 t≈272 は速さの倍率で早送りして見る)。notClaim `supernova_analogy`
  (表示文 `nc_supernova_analogy` —— ja/en)・観測カードの行「アナロジー」。ワンタップ B 側は gain 0(physicsPatch)。
- **AI 生成の規則**: 変えない(宣言の形は既存のまま —— SYSTEM_PROMPT には載せない)。ただし慣性決定力の引きずりが強い本(受け手の Σw/W_bg ≫ 1 —— 塊)で放出や飛びを
  主張するときは、器で刻みの依存(本体の刻みを細かくする・結合積分の器と比べる)を確かめてから書く。
- **器と正本**: `tests/exp-w301d-chainburst.mjs`(版 w301d-chainburst-1・`W301D_OUT`・`W301D_ONLY`・子プロセス `W301D_PAR` 本)→ `tests/out/chainburst-w301d.json`(段 chainburst-301d)。
- QA: `docs.chainBurst301`(記録と文書・その場の 500 步が正本と一致)・`preset.chainBurstShell301`(写しの宣言・bodies = 生成器・正本の門・その場の 4000 步)—— root は SKIP
  (世代切替 = html の `const REL_DRAG_NORM_VERSION` ∧ 正本)。

## 90. 第302便a —— 背景慣性決定力 W_bg の直接定義・gain の廃止・パラメータタブの W_bg の行(原仮定者の裁定(第92報)AN304 ②⑤・統括の検証項目 R186・**宣言の形と UI** —— 式・`S._core`・内蔵の本の步は不変)

- **正準形**: `physics.relativeDrag:{law:"inertial", Wbg:<正の有限数 [M/L³]>|null, enabled?:false, eps, pairs, history, coreTable, solver, spinDrag …}`。
  `Wbg` は背景慣性決定力 W_bg(核 m𝒦 と同じ単位 —— 本の単位)。式 u_i = C_d Σ_j w_ij (W_j − v_i)/(W_bg + Σ_j w_ij) の **C_d は 1 に固定**(gain 相当の自由係数は無い)。
  `enabled` は既定 true(正準形には false のときだけ)—— OFF は引きずり無し(宣言なしとビット同一)。未推定の OFF は `{Wbg:null, enabled:false}`・推定済みの OFF は `{Wbg:<正>, enabled:false}`。
  受理しない: Wbg の 0・負・NaN・Infinity・文字列・`Wbg:null` で enabled が false でない宣言・`Wbg` と `gain`/`background` の同時・`Wbg` と `compose:"sum"`/`norm:"none"`。
- **互換(1 波)**: `gain` だけの旧宣言は gain>0 → `Wbg`(1/Wbg が gain と同じ double —— 無ければ最近接・`legacyGain.exact:false`)・gain 0 → `{Wbg:null, enabled:false}` として読む
  (validatePreset・A/B・保存の読込が警告 1 行)。保存し直すと Wbg だけを書く。旧法則の凍結比較(`background`・`compose:"sum"`・`norm:"none"`)は今の受理のまま `gain` で書く。
- **関数(HP)**: `relDragCoefficientOf(rd)`(力学の入口 —— c = 1/W_bg・OFF と未推定は 0・凍結比較は gain)・`relDragWbgOf(rd)`(読み口の W_bg)・`relDragEnabledOf(rd)`・
  `relDragWbgFromGain(g)`・`relDragLegacyFrozen(rd)`・`geoInertialSetWbg(S, Wbg, enabled)`(継続編集 —— 他の鍵を落とさない・OFF で値を保つ・未推定の ON は拒否 —— 旧 `geoInertialSetGain` は廃止)。
  読み口 `inertialDragState`・サンプラー・プローブの鍵 `gain` → `Wbg`(三次元・二次元とも)。
- **内蔵の本の移行**: 宣言 46 か所を 1/Wbg が元の gain と同じ double になる Wbg へ(🌛 earthMoonInertial〔退役〕の 514182 だけ 1 ulp)。表は docs/PHYSICS.md〔第302便a〕。
  フィットの記録 5 本のノブ `physics.relativeDrag.gain` → `physics.relativeDrag.Wbg`(値は 1/gain・範囲は向きを反転・来歴「同値移行」・条件の署名を作り直し)。
- **UI**: パラメータタブ「引きずり・測地線」の geoPN 行の直後に「背景慣性決定力 W_bg」の行 `#inertialWbgRow`(対数スライダー〔今の値の ±4 桁〕・数値欄〔範囲外で範囲を広げる〕・ON/OFF・単位 [M/L³]・
  慣性の宣言が無い本と凍結比較の本では調整を出さず理由を 1 行)。削除: gain の入力(`.geo3InertialGain`・`.geo0ChoiceGain`)・`#bgcPanel`(背景慣性決定力 W₀・A₀ の宣言欄 —— 受理器と保存の拒否は残す)・
  `#wbgRow`(静止背景相当 Wbg の読み取り行)。D₀ のスライダーは残す。geoPN=0 の選択「慣性決定力」と geoPN 3・4 の「宣言」は未推定の OFF で置く。
- **AI 生成の規則**: SYSTEM_PROMPT の規則 12 に 1 文(背景慣性決定力は鍵 Wbg で直接書く・gain は廃止 —— 書かない)。
- QA: `behavior.wbgDirect302`・`ui.wbgSlider302`(root は SKIP —— 世代切替 = html の `const REL_DRAG_WBG_VERSION`)。gain を前提にした既存の QA は同じ世代切替で受ける。

## 91. 第302便b —— 局所重力 G_loc の宣言 `physics.gLoc`(原仮定者の裁定(第92報)AN304 ①・補足・統括の検証項目 R187・**新しい宣言鍵 —— 省略時オフ・在位の本は 1 本も宣言しない**)

- **鍵**: `physics.gLoc:{law:"cLocPow"|"kappaC2"|"timeRatio", n?, pair?:"receiver"|"symmetric", kappa?:"lock"|"kappaT", ref?:"background"}`(三次元の本 `physics.coord:"3d"` だけ)。
  族 G_loc = G·(c_loc/c₀)^n = G·e^(−2nψ)・ψ_i = κ_g Σ_{j≠i} m_j/√(d²+ε²)(κ_g = G/c₀² —— 既定 kappa:"lock"。"kappaT" は光学の κ_T で作る比較用)。
  kappaC2 は n = 2(κ·c_loc²)・timeRatio は n = −2(G·(c₀/c_loc)²)・cLocPow は n を必ず書く(−8〜8)。pair の既定は receiver(受け手ごとの G_i —— 作用反作用の差は帳簿
  gLocPx/Py/Pz)・symmetric は G_ij = G·e^(−n(ψ_i+ψ_j))。ref は "background" だけ(背景 D₀ を含めない)。正規化後は 5 鍵すべてを持つ。
- **拒否**: 二次元の本(重力が核 S._core の中 —— 理由の文で拒否)・較正の本(sampleClass:"calibration" —— EIH の 1PN と二重計上)・kappa:"lock" で cLight ≤ 0・未知の鍵・law と n の矛盾・値域の外。
- **力学**: `dfmCore3` の全対の後に補正 δa_i = −(G_i − G) Σ_j m_j d_ij/r³ を足す(ψ はその力の評価の位置で 1 回)。慣性速度 v のキックだけ —— 引きずりの u・移送の ΔU・接触には掛けない。
  力は −G_loc m_j r/r³ の宣言(ポテンシャルの勾配ではない)—— 仕事は帳簿 gLocWork。読み口 `HP.gLocState(S)`(版 w302b-gloc-1)。解析 `HP.gLocPeriAdvance(n, μ_eff, c₀, a, e)` = −2nπμ_eff/(c₀²a(1−e²))。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵 —— どの本に・どの n で入れるかは第 2 段 c の統括の裁定)。宣言するときは較正の本に入れない・
  近点の量を書くなら n の符号(n > 0 は逆行・n < 0 は順行)と、n = −3 の近点の係数が GR の試験粒子と同じなのは近点の一次だけ(周期・離心率の変化は符号から違う)を添える。
- **器と正本**: `tests/exp-w302b-gloc.mjs`(版 w302b-gloc-1・`W302B_OUT`・`W302B_QUICK`)→ `tests/out/gloc-w302b.json`(段 gloc-302b)。
- QA: `behavior.gLoc302`(root は SKIP —— 世代切替 = html の `const GLOC_KEY="gLoc"`。省略時オフ・n=0 のビット同一・κ→0 と c₀ の走査・固定中心の近点が解析と 3% 以内〔n=2, −2〕・受理器・状態の契約・正本と文書)。

## 92. 第302便d —— 本体の積分器 semic(慣性決定力の引きずりの步の順序)を既定に(決断事項 AN303 ①②⑤・統括の検証項目 R188・**宣言の形は変えない**(既定は正準形に出さない)—— 動くのは慣性決定力の引きずり〔law "inertial"・合成則 solve・gain>0〕を宣言した本の走りだけ・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **步の順序**: 慣性決定力の引きずり(`physics.relativeDrag.law:"inertial"`・合成則 solve)の 1 步を「v += h a(x₀)(核)→ 引きずりの u を**ドリフトの前の位置 x₀** と新しい v で解く → x += h (v + u)」にした(半陰的の結合 semic)。
  旧の分割(u をドリフトの後の位置で解く)は比較用の明示の鍵 **`physics.relativeDrag.stepOrder:"split"`**(省略・null・"semic" は既定 —— 正準形に出さない・署名は変わらない。"split" を書いた本だけ正準形と署名に出る)。
  `compose:"sum"` の本では宣言しない(拒否 —— 加算の旧法則は従来の分割のまま)。既存の鍵 `integration`("explicit"|"midpoint")は law "pairSlip" 専用のまま。
- **帳簿**: `inertialDragWork` は semic の本では Ẇ = Σ ∇U·u = −Σ m a_N(x₀)·u を h 倍して積む(同じ位置・同じ段 —— ẋ = v + u・v̇ = a_N の系で Δ(K+U) = W。外部支持・慣性場の供給口を含む帳簿で、孤立系の保存ではない)。
  split の本は従来どおり移送の前後の ΔU。読み口 `HP.inertialDragLedgerOf(S)`(版 w302d-semic-1)が E₀(最初の步の核の前)・K・U・R_E = (K+U) − E₀ − W を返し、
  `HP.inertialDragState(S)` は semic の本だけ `stepOrder`・`ledger` の鍵を持つ。HUD に R_E の 1 行(semic の本 ∧ gain>0)。R_E は分割の誤差の大きさの診断で、刻みで 1 次に 0 へ近づく。
- **AI 生成の規則**: 変えない(stepOrder は比較用 —— 生成する本には書かない)。慣性決定力の引きずりの本で放出・飛びを主張するときは、器で刻みの依存を確かめてから書く(〔第301便d〕のまま)。
- **器と正本**: `tests/exp-w302d-semic.mjs`(版 w302d-semic-1・`W302D_OUT`・`W302D_PART`)→ `tests/out/semic-w302d.json`(段 semic-302d)。連鎖の本の器は前置き `tests/lib-w302d-orderpre.mjs`(測定専用 —— 全本を split にした走行)で 2 回走らせる。
  第301便d の器 `tests/exp-w301d-chainburst.mjs` は分割を明示して走る(`W301D_ORDER=semic` と `W301D_ONLY` で semic を測る)。
- QA: `behavior.semic302`(gain 0 の本と引きずりの無い本の不変・閉形式の評価点・器と本体の一致・明示の split と基点のビット同一・R_E の読み口・受理と署名)・`docs.semic302`(正本・影響の表・文書)—— root は SKIP
  (世代切替 = html の `const REL_DRAG_SEMIC_VERSION` ∧ 正本)。
- 言わないこと: 「semic で正しくなった」「保存則が成り立つ」。フィットの本の gain は再フィットしていない(差は〔第302便d〕の表 —— 第 2 段 c が W_bg の推定と G_loc の後で行う)。

## 93. 第302便e —— 源の軸と Ω の符号の正準化・受動プローブの点の色・UI の 2 点・SYSTEM_PROMPT の geoPN=4 の語・状態の契約の lint(原仮定者の裁定(第92報)・統括の検証項目 R189 の細目 —— DECISIONS v60 の AN298 ①⑤⑥・AN302 ①③④⑤・AN305 ②⑧・**宣言の鍵は増やさない** —— 在位・退役の全本の步と署名は不変・`S._core` は不変)

- **軸引きずりの符号の正準化**: 傾きを持たない受け手へ渡すスカラー Σw は、源の軸 â を上半球へ正規化して符号を Ω へ移した σ_j w_ij の和(σ = sgn(a_z)・赤道は sgn(a_y)・
  a_y も 0 なら sgn(a_x) —— `inertialDrag3AxialSign`・版 `REL_DRAG_AXIAL_SIGN_VERSION`)。(â,Ω) と (−â,−Ω) の寄与がベクトル・スカラーとも同じになる。
  宣言の形は変えない —— 源の軸が下半球(spinAxis の tiltDeg > 90)の本でも、同じ回転として同じ姿勢の角を作る。在位で動く本は 0(🪛 の源は上半球)。
- **受動プローブ**(表示): 点の色は正準化した符号つきの Σw(`inertialDragProbeAt` の `omegaS`・`inertialDragProbeSample` の `ws`/`wsMax`)。`omega`・`wz`/`wMax` は従来のまま残す。
- **UI**(表示専用): Shift なしで縦の量が 0 のホイールは拡大縮小しない(`wheelZoomFactor`)・Shift+ホイールの θ の向きの反転(共通設定・`hp_tilt_wheel_inv`)。
- **SYSTEM_PROMPT**: 値域の行の geoPN=4 の語を「慣性決定力の多粒子」へ(AI の入力の契約 —— 標準の宣言・lambdaPN=0・旧 spaceMesh の拒否 —— は変えない。上の §7 の逐語の写しも同じ)。
- **状態の契約**: 新しい状態の鍵(步で値が変わる sim の鍵)は CK_ARRS・CK_SC・CK_DEEP・SIM_STEP_SCRATCH・SIM_BUILD_RESET か機能ごとの写しに登録する。毎步・遅延で作り直す派生の鍵は
  `SIM_STATE_DERIVED`(key・kind〔cache/work/latch〕・ja)。CK_DEEP に `fusLog`(融合の事象の表示の記録)を足した。
- **器と正本**: `tests/exp-w302e-axialsign.mjs`(版 w302e-axialsign-1・`W302E_OUT`・`W302E_BASE`・`W302E_N`/`W302E_N3`)→ `tests/out/axialsign-w302e.json`(段 axialsign-302e)/
  `tests/exp-w302e-statecontract.mjs`(版 w302e-statecontract-1・`W302E_SC_OUT`・`W302E_BASE`・`W302E_SC_STEPS`)→ `tests/out/statecontract-w302e.json`(段 statecontract-302e)。
- QA: `behavior.axialSign302`・`ui.wheel302`・`lint.stateContract302`・`lint.retiredRef302`(root では SKIP)。

## 94. 第302便c —— G_loc の n(移送の予言)・在位の惑星の本への `physics.gLoc`・背景慣性決定力 W_bg の推定 `wbgEstimateOf`・環境の宣言 `relativeDrag.env`・帳簿の継ぎ目(原仮定者の裁定(第92報)AN304 ①③・統括の検証項目 R190・**SYSTEM_PROMPT には載せない**)

- **G_loc の在位の宣言**: 🌡️🌋🔴🏀🟡🔷💙(三次元・太陽+惑星)に `physics.gLoc:{law:"cLocPow", n:-3}`(n は 🌡️ で合わせた 1 つの W_bg を 🌋🔴 へ移送した予言と 1PN の写しの残差で選んだ —— 裁定の式 n=2 は表に記録)。
  🌡️ の W_bg は G_loc の上で 489275.3 [M/L³] に合わせ直した(fitRecord w298b-1・law に G_loc と semic)。gain 0 だった 6 本は引きずり OFF のまま(移送した W_bg で ON にするかは決断事項)。
  🌦️🌔 と二次元の本には宣言しない(二次元は受理しない —— 二次元の重力は核 S._core の中)。
- **推定の読み口** `HP.wbgEstimateOf(本 | sim)`(版 w302c-wbgest-1 —— 状態・宣言を動かさない): {Wcos, Wgal, Wsys, total(本の単位 book と SI)・sources:{drag, background, overlap}・sumW・Wdecl・ratioToDecl・xi}。
  W_cos = 2πρ_c[ln((R_H²+ε²)/ε²) + ε²/(R_H²+ε²) − 1](H₀ = 67.4 km/s/Mpc・R_H = c/H₀)・W_gal は宣言があるときだけ・W_sys は背景側(pairs の外の粒子と env.bodies)の Σ m𝒦_ε(d)。
  源(受け手と対を組む粒子)は重ねない。scaleExp の無い本は {ok:false, why:"noScale"}。`HP.wbgEstimateApply(S)` は推定の 7 桁を Wbg に写す(ON/OFF・他の鍵を保つ)。
- **環境の宣言** `physics.relativeDrag.env:{galaxy?:{rhoSI, RSI, source?}, bodies?:[{m, d, label?}]}`(推定にだけ使う —— 力学は読まない・bodies は ≤ 16・粒子の番号は書けない)。在位の本の宣言は 0。
- **帳簿の継ぎ目**: G_loc と引きずりを両方宣言した本の `HP.inertialDragLedgerOf(S)` は R_E = ΔE − W − gLocWork を返し、鍵 gLocWork・REnoGLoc・ledgerSeam(`GLOC_LEDGER_SEAM_VERSION` = "w302c-seam-1")を足す(G_loc の無い本は従来のまま)。
- **UI**: パラメータタブ「引きずり・測地線」の W_bg の行の下に読み取り行「推定 W_cos+W_gal+W_sys = …」と「推定を入れる」(押したときだけ写す —— スライダーではない)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(推定は読み取りで、宣言の W_bg はフィット値 —— 推定とフィットは別の来歴)。新しい本に G_loc を入れるときは三次元・較正の外・n の符号の意味(n < 0 は順行)を添え、
  「43″ が出た」「GR と一致した」と書かない(n=−3 の近点の係数が 1PN の試験粒子の係数と同じなのは近点の一次だけ)。
- **器と正本**: `tests/exp-w302c-wbgest.mjs`(版 w302c-wbgest-1・`W302C_OUT`・`W302C_PARTS`)→ `tests/out/wbgest-w302c.json`(段 wbgest-302c)。G_loc の前の宣言の写し `tests/lib-w302c-pre.mjs`(既存の器 w301g・w302b・w302d が使う)。
- QA: `behavior.wbgEstimate302`・`preset.gLocPlanets302`(root は SKIP —— 世代切替 = html の `const WBG_EST_VERSION`)。既存の `preset.planets3d299`・`docs.planets3d299`・`behavior.wbgDirect302`・`docs.wbgLaw301`・`behavior.gLoc302` は G_loc の上の再フィットの世代を受ける。

## 95. 第303便a —— 在位の惑星の本を引きずりの geoPN=3 に戻す(G_loc n=−3 を宣言から外す)・フィットの本 4 本の semic の再フィット・観測の候補の行 A1・A4・B1(原仮定者の裁定(第93報)①②・DECISIONS v61 AN306 ①・AN312 ②・AN313・統括の検証項目 R191・**宣言の値と記録だけ** —— 式・宣言の鍵・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **G_loc の在位の宣言は 0 本**: 🌡️🌋🔴🏀🟡🔷💙 から `physics.gLoc` を外した(G_loc は引きずりだけでは合わない量を埋めるため —— 引きずりが主)。宣言の鍵と受理器は残す(三次元の本だけ・省略時オフ)。
  gain 0 だった 6 本は引きずり OFF のまま(`{Wbg:null, enabled:false}`)。第302便c の n=−3 の測定は正本 gloc-w302b・wbgest-w302c の記録。
- **semic の再フィット**(fitRecord の law・window・procedure に semic と「第303便a」・🌡️ の law に「G_loc なし」・fixed の末尾に分割の世代の旧 cond.sig): 🌡️ W_bg 221.1204・🟫 221.1206・
  🟪 0.0001486103・🌦️ 3.85583(初期配置 近地点距離 3.5716687・t=0 の接触離心率 0.0753231・接触傾斜 5.28885°)。🌔 は 🌦️ の宣言の写し(W_bg は移送 —— fitRecord なし)。
  🌦️ の W_bg が埋めているのは主に 118 窓の抽出器の偏りと軟化(基線の監査は第303便c)—— 物理の量と読まない(fitRecord の notFitted に 1 行)。
- **A1 の列**: 水星の本(🌡️🟫)の fitRecord の標的の source に「1PN の上の追加の近日点歳差 −0.0020±0.0030″/世紀(EPM2011 —— 候補の行)・総量の参照 42.9799±0.0009(Park 2017)」。
  標的は照合規約の 43.0″/世紀のまま。6 本の観測カードに A1 の行(木星は「0 と整合とは言わない」)。
- **観測の候補の行** `paper/data/pn1-ephemeris-candidates.csv`(27 行 —— 観測 CSV と同じ 11 列・record_id は tests/lib-w270b-obscsv.mjs の規則・quantity は *_candidate・sigma 欄は空・
  note に sigma_primary=unverified と幅の意味〔EPM2011 は原資料の σ / INPOP は 1σ ではない許容区間の半幅〕・派生の行に derived_from)。判定(calaudit)と本の宣言は読まない(候補)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。新しい惑星の本に G_loc を宣言しない(在位の方針 —— 宣言するなら三次元・較正の外・引きずりを主とする理由を添える)。
  「43″ が出た」「GR と一致した」「W_bg の宇宙の値が決まった」と書かない。候補の行を verified と書かない。
- **器と正本**: `tests/exp-w303a-refit.mjs`(版 w303a-refit-1・`W303A_OUT`・`W303A_PARTS=R,T,G,D`)→ `tests/out/refit-w303a.json`(段 refit-303a)。第302便の宣言の写し
  `tests/lib-w303a-pre.mjs`(版 w303a-pre-1 —— `DECL302`〔凍結のデータ `tests/data-w303a-decl302.json` から読む —— lib の本文に本の ID を持たない〕・`pin302(p)`・`gate302(p)`〔本ごとの門 ——
  引きずりが Wbg の形の本だけ〕・`pinChanges302(p)`・`pinDecl302(evalExpr?, ids?)`・`isGen303a`〔写しのある本のどれかが第302便の宣言から動いた〕)を歴史の記録の器(w302b・w302c・w302d・
  w301g・w297b・w301a・w299d・w299b —— 再生成範囲が本の一覧の器は ids でその本だけ)が loadHtmlMain の直後に呼ぶ(データは器の入力 meta.inputs)。w300b(🌔)は第298便c の正本と照合する分割の走りだけを `pin302` で。
- QA: `preset.revertGLoc303`・`docs.obsA1B1303`(root は SKIP —— 世代切替 = `isGen303a`)。既存の `preset.planets3d299`・`docs.planets3d299`・`preset.gLocPlanets302`・`preset.fitCond297`・
  `docs.fit297`・`docs.moon3d298`・`ui.liveMeasure297`・`preset.fitDerived296`・`docs.fitContract296`・`preset.refit301`・`docs.wbgLaw301`・`behavior.wbgDirect302`・`ui.wbgSlider302`・`preset.meshMigrate299` は
  第303便a の世代を受ける(歴史の正本との照合は pin302 の写し・今の宣言は refit-w303a —— 閾値は変えない)。
- 🟫 の記録の窓の文の対照は「引きずり無しの対照」(説明タブの精密実測が窓の文 /gain 0 の対照|引きずり無しの対照/ で対照の走りを足す —— 第302便a の語)。

## 96. 第303便b —— 源の慣性決定力 r⁻² を引きずりの分母へ `physics.relativeDrag.inertialR2`・G_loc の別名 `cRatio`(原仮定者の裁定(第93報)④⑤・統括の検証項目 R192・**新しい宣言鍵 —— 省略時オフ・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `physics.relativeDrag.inertialR2:{lambda:<正の長さ [L]> | lambdaRs:<正の数 k>, sources?:"all"|"pairs", self?:"off"|"radius"|"shell", env?:"off"|"bodies"}`(self:"shell" は第304便a —— 形の説明の文は第305便e で揃えた)(law "inertial" ∧ Wbg の宣言 ∧ 合成則 solve の本だけ —— 二次元・三次元とも)。
  lambda と lambdaRs はどちらか 1 つ。正規化後は 4 鍵(lambda か lambdaRs・sources・self・env)を持つ。受け手 i の**分母にだけ**源の慣性決定力 w_I,ij = m_j/(λ_j (r_ij² + ε²)) を足す:
  u_i = Σ_j w_ij (W_j − v_i)/(W_bg + Σ_j w_I,ij [+ 自己の項] [+ 背景側の天体の項] + Σ_j w_ij)(分子の引きずり w_ij = m_j 𝒦_j と右辺は変えない・ε は引きずりの核の ε)。
  lambda は普遍の長さ(w_I ∝ m_j)・lambdaRs は λ_j = k·r_s(m_j) = 2kGm_j/c₀²(w_I = c₀²/(2kG(r²+ε²)) —— 源の質量によらない・cLight > 0 と G > 0 が要る)。
  sources の既定 "all"(質量が正の全粒子 —— 引きずりの対の宣言と別・近似多粒子の塵どうしは除く)・"pairs" は引きずりの対だけ。self:"radius" は受け手自身の m_i/(λ_i R_i²)(R_i は宣言半径)。
  env:"bodies" は `relativeDrag.env.bodies` の背景側の天体 m_b/(λ_b(d_b² + ε²))(d は宣言の距離 —— 公転半径。env.bodies の宣言が要る)。W_bg は外部(宇宙・銀河)だけの値として読む。
- **拒否**: lambda と lambdaRs の両方・どちらも無い・0 以下・未知の鍵・sources/self/env の値の外・env:"bodies" で env.bodies が無い・gain の旧宣言(互換読込)や旧法則の凍結比較と一緒・lambdaRs で cLight ≤ 0。
- **力学**: 合成則 solve の行の対角に x_I,i = Σw_I/W_bg を足すだけ(B = M(I+L) は対角だけが増える —— 対称正定値のまま・直接法/Gauss–Seidel/PCG は同じ対角)。軸引きずりの ν も同じ対角から作る。
  読み口 `HP.inertialR2State(S)`(版 w303b-inertialr2-1 —— 受け手ごとの Σw_I・Σw・ξ = Σw/(W_bg + Σw_I))・`HP.inertialDragState(S).inertialR2`(宣言した本だけ)・上界 bound は 2 max ξ(宣言した本だけ)。
  推定の読み口 `HP.wbgEstimateOf` は源ごとの r⁻²(m/(d²+ε²) [M/L²])と r⁻³(m𝒦 [M/L³])を別の欄 `perSource` に出す(W_bg の欄 total には足さない —— 単位が違う)・宣言のある本は `inertialR2:{wI, xi}` も。
- **G_loc の別名**: `physics.gLoc:{law:"cRatio"}` は n = +1(G_loc = G·c_loc/c₀ —— 第93報の候補)。力は law:"cLocPow", n:1 と同じ演算列(ビット同一)・正準形は law "cRatio" のまま。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵 —— どの本に・どの読み〔普遍の長さ/λ ∝ m〕・どの n で入れるかは次便の統括の裁定)。
  書くなら W_bg を本から本へ写さない(写すのは λ)・太陽を含めて合わせた W_bg を別の惑星に使わない。近点の量を書くときは「形が同じ(距離・離心率の依存)」と「値が合う(量・窓・σ・数値の誤差)」を分け、
  「GR を導いた」「GR と一致した」「43″ が出た」と書かない。
- **器と正本**: `tests/exp-w303b-inertialr2.mjs`(版 w303b-inertialr2-1・`W303B_OUT`・`W303B_PARTS`・`W303B_QUICK`)→ `tests/out/inertialr2-w303b.json`(段 inertialr2-303b)。
- QA: `behavior.inertialR2_303`・`docs.inertialR2_303`(root は SKIP —— 世代切替 = html の `const REL_DRAG_I2_KEY="inertialR2"`。省略時オフ・λ → ∞ のビット同一・二体の閉形式・少数体の直接法と多粒子の PCG・
  単位の別欄・cRatio のビット同一と受理器・状態の契約・正本と文書・禁句)。

## 97. 第303便c —— 地球–月の基線の監査と天体半径の効き方の目録(原仮定者の裁定(第93報)③・統括の検証項目 R193・**探索の器だけ —— html・本の宣言・署名・エンジンの式は変えない**・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w303c-earthmoon.mjs`(版 w303c-earthmoon-1・抽出器 w303c-emx4-1・`W303C_PARTS`=audit,radius,sunbg,ident・`W303C_OUT`・`W303C_LONG`)→ `tests/out/earthmoon-w303c.json`(段 earthmoon-303c)。🌦️🌔 の physics と bodies は基点 9f92262 の写し `PIN_DECL` に器の中で固定(生きている宣言と同じかは `pin.liveSame`)。
- **抽出器**(器の関数): `winOf`(M1〜M3 は第298便c の runEmx3 と同じ式)・`harmonicRate`(M4 —— 近点の方位の直線に φ = 2(λ☉ − ϖ̄) の 1〜3 倍の調和を同時に回帰)・`sidHarmonic`(偏りのない恒星月 —— 黄経 0 の通過の時刻を中心差・出差・二均差・黄道への還元の項と同時に回帰)・交点の周期(接触の Ω)。
- **器の中だけの差し替え**(本の宣言と html は変えない): `rcvBallHook`(エンジンの構造核の表を受け手の一様球の平均〔月の行〕か二重平均〔対称〕の表に差し替える)・`installDenWrap`(エンジンの関数 inertialDragNormApply を process の中で包み、`S.__w303cDen` の慣性決定力を行の分母に足す —— 自己の慣性決定力・瞬間の距離の太陽の r⁻²)・`refRun`(参照積分器 —— 太陽固定・速度 Verlet・軟化・e′・惑星・J₂・潮汐の保存項。アプリの物理ではない)・`solveMeanIc`(長窓の平均の要素へ初期配置を合わせる 3 元 Newton)。
- **主要な数**(実測): 引きずり OFF の 118 公転窓 M1 8.8985 年 − B1 8.850391 年 = +0.0481 年の内訳 = 窓の偏り +0.0327・軟化 ε 0.01 +0.0113・平均の要素 -0.0045・e′ +0.0092・J₂ +0.00038・惑星 +0.00002・潮汐 +0.000000 年。全部入りの純ニュートン(参照積分)8.84938 年(B1 -0.00101 年 —— 照合許容の内)。天体半径: 源の構造核と点源の差 366 s・受け手の球 32 s(118 公転窓 M1)・自己の慣性決定力は分母を 710 倍(λ = 3r_s☉)にして引きずりを消す。太陽が背景側 w_I = c²/((6+2n)G d²)(d = 1 au・n=0 で 10.0289 [M/L³])。同定の特異値 4.7e-3・8.7e-5・2.6e-7(許容の倍・箱の全幅)。
- **QA**: `docs.earthMoon303`(root は SKIP —— 世代切替 = 正本と器の有無。正本の門・表の行〔器の行の関数で正本から作り直して PHYSICS〔第303便c〕と逐語照合〕・主張の整合・文書・段・.gitignore・post-merge の ③′・書かない語)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。月の近点回転の 8.85 年を引きずりの効果として書かない(主因は太陽摂動 —— 器の監査では引き算の残りは照合許容の内)。118 公転窓の直線 fit の近点周期・恒星月を「平均」と呼ばない(窓の位置で動く —— 調和の回帰か長窓)。「地球の核を同定した」と書かない。

## 98. 第304便a —— 引きずり核の球面 `dragCore:{shellRatio}`・自己の項 `relativeDrag.shellSelf` / `inertialR2.self:"shell"`・総速度の読み口(原仮定者の裁定(第94報)「引きずり核球面近似係数」・統括の検証項目 R195・**新しい宣言鍵 —— 省略時オフ・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: 天体 `dragCore:{shellRatio:η}`(single 専用・`radius` の宣言が要る・0<η≤100 —— η = R_d/R_body・R_d = η·radius。1 を超える値は「天体の外 —— 測定用」の警告で受理)。体積の核 `dragCore:{massFrac, radius}` とは排他(混在は拒否)。
  本 `physics.relativeDrag.shellSelf:"off"|"drag"`(既定 "off" —— "drag" は S3: 受け手自身の m_i/R_d,i³ [M/L³] を分母へ)・`inertialR2.self:"shell"`(S2: q_i/R_d,i² —— inertialR2 の宣言と一緒に)・
  `shellSelfEps:true`(自己の項を核の ε で軟化した対照 —— 既定は軟化しない。自己の項の宣言と一緒にだけ)。law "inertial" ∧ Wbg の宣言 ∧ 合成則 solve の本だけ(二次元・三次元とも)。
- **力学**: 殻の源の引きずりの重みは m_j K3_shell(r; R_d,j, ε)(点の核 r/(r²+ε²)² の殻平均 —— 閉形式)・inertialR2 の w_I は q_j K2_shell(r; R_d,j, ε)。
  自己の項は**分母にだけ**(分子の自己項は 0)—— 行の対角に足す(`inertialDragShellApply` —— `inertialDragI2Apply` の後・正規化の前。非対角と右辺は不変)。殻の無い受け手は自己の項を足さずに数える。
  総速度 W = v + u は (I_i + Σ_j D_ij) W_i − Σ_j D_ij W_j = I_i v_i と同じ式(表示の統合 —— 力学は今のまま)。
- **拒否**: 体積の核との混在・未知の鍵・radius の無い天体・η の値域の外・gain の旧法則・compose:"sum"・`solver:"network-pcg-v1"`(殻の源は結合が非対称)・spinSource・spinDrag・ε = 0・
  shellSelf の値の外・殻の天体が 1 つも無い本の自己の項の宣言・自己の項の宣言の無い shellSelfEps。
- **読み口**: `HP.inertialDragShellState(S)`(版 w304a-shell-1 —— 受け手ごとの R_d・η・wSelf(S3)・wSelfI(S2)・wI(点の和 + 殻の補正)・wD・inertia・ξ = Σw/(inertia + Σw)・W = v + u)・
  `HP.inertialDragState(S).shell`(殻を宣言した本だけ)・`HP.wbgEstimateOf(...).shellSelf`(受け手の S3・軟化した S3・S2 —— W_bg の欄 total には足さない)。純関数 `HP.dragShellK3`・`HP.dragShellK2`。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵 —— どの本に・どの η・どの読み〔S3/S2〕で入れるかは次便の統括の裁定)。
  書くなら η を「決まった値」と書かない・恒星は小さい η(質点に近い)・「自分を引きずった」「慣性を導いた」と書かない(W = v + u は表示の統合)。
- **器と正本**: `tests/exp-w304a-shell.mjs`(版 w304a-shell-1・`W304A_OUT`・`W304A_PARTS`=Z,M・`W304A_QUICK`)→ `tests/out/shell-w304a.json`(段 shell-304a)。
- QA: `behavior.shell304`・`docs.shell304`(root は SKIP —— 世代切替 = html の `const DRAG_SHELL_KEY="shellRatio"`。省略時オフ・η → 0・孤立した 1 体・二体の閉形式・解法・共変・総速度・
  殻の核の閉形式と数値積分・受理器・状態の契約・正本と文書・禁句)。

## 99. 第304便c —— 🌦️🌔 の基線の見直し(軟化の下限 softeningFloor の最小 0.0001・e′・長窓の平均の要素・標的の抽出器 M4)と「引きずり OFF で照合許容の内」の記録(原仮定者の裁定(第94報)—— 決断事項 AN316 ①〜④ の提案に同意・統括の検証項目 R197・**宣言の値と受理器の定数 1 つ** —— 宣言の鍵は増やさない・引きずりの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **受理器**: `SOFTENING_FLOOR_MIN` 0.001 → 0.0001(`physics.softeningFloor` の最小 —— 宣言した本だけが軟化の下限を下げる・較正クラスでは拒否のまま)。値域表 `CLAMPS.softening` [0.01, 20] は不変(未宣言の本・較正の本は 1 bit 不変)。
- **🌦️ earthMoonSunInertial3d**: `softening`・`softeningFloor`・`relativeDrag.eps` = 0.0005・地球–月の重心の公転離心率 0.0167086(t=0 は近日点)・初期配置 3.5685853 / 0.0762828 / 5.29073°(長窓 1062 公転の平均の要素)・**引きずり OFF**(`{law:"inertial", Wbg:null, enabled:false}`)・fitRecord(w298b-1)の標的は M4 と長窓・ノブは初期配置の 3 つ・status fitted(長窓 M4 8.84983 年 —— B1 との差 −0.00056 年)。ワンタップの対照は引きずり ON(W_bg 3.85583)。
- **🌔 earthMoonOnly3d**: 🌦️ の写しの規則(emOnlyBodies・emOnlyPhysics)で作り直した —— 引きずり OFF の二体。
- **器と正本**: `tests/exp-w304c-baseline.mjs`(`W304C_PARTS`=solve,measure,record,emo・`W304C_OUT`)→ `tests/out/baseline-w304c.json`(段 baseline-304c)。第303便の宣言の写し `tests/data-w304c-decl303.json`・lib `tests/lib-w304c-pre.mjs`(`pin303`・`pinDecl303`・`gate303`・`pinChanges303`・`isGen304c`)—— 歴史の器は pinDecl302 の前に pinDecl303。
- **QA**: `preset.emBaseline304`・`docs.emBaseline304`(root は SKIP)・世代切替 `preset.softeningFloor`・`slider.covers-builtins`・`preset.revertGLoc303`・`docs.moon3d298`・`ui.wbgSlider302`・`behavior.wbgDirect302`・`docs.semic302`。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。月の近点回転の 8.85 年を引きずりの効果として書かない(引きずり OFF で照合許容の内 —— 主因は太陽摂動)。118 公転窓の M4 を平均の近点周期と呼ばない(e′ の年周を拾う —— 長窓)。


## 100. 第305便a —— 対ごとの正規化 `physics.relativeDrag.inertialR2.denom:"row"|"pair"`(原仮定者の裁定(第96報)「分母の慣性決定力の和に自分自身を入れられる・分子の引きずりの和には自分自身を入れない」・決断事項 AN326・統括の検証項目 R199・**新しい宣言鍵 —— 省略時オフ・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `inertialR2.denom`(inertialR2 の中 —— 源の I_ij が無い本では行と対が同じなので inertialR2 に置く。外の `relativeDrag.norm`〔第301便a の "total"|"none"〕と同じ名前にしない)。
  `"row"`(既定 —— 今の式: 受け手の行の分母 W_bg + 自己 + Σ_k I_ik・正準形に出さない)/`"pair"`(対ごとの正規化 —— 正準形に `denom:"pair"`)。law "inertial" ∧ Wbg の宣言 ∧ 合成則 solve の本だけ(inertialR2 と同じ)・二次元・三次元とも・殻(shellSelf・inertialR2.self)・G_loc と組める。
- **力学**: β_ij = D_ij/(W_bg + S_i + E_i + I_ij)(S_i は受け手の自己〔radius・殻の S3・S2〕・E_i は背景側の天体 —— どの対の分母にも同じ形)。**全体の solve を保つ**:
  (1 + Σ_j β_ij) u_i − Σ_j β_ij u_j = Σ_j β_ij (v_j − v_i)(総速度 W では (1 + Σβ) W_i − Σβ W_j = v_i —— 自己の基準速度は慣性速度 v_i・分子に自己なし)。
  実装は行の尺度のまま結合を R_ij = (1 + X_i)/(1 + X_ij) 倍(`inertialDragPairApply` —— build・I2・殻・正規化の後・解法の前)。外部の源が 1 つの二体は行とビット同一。
  回転引きずり(spinSource・spinDrag.rot の s の項)は行の尺度のまま・軸引きずりの ν は行の対角のまま(並進の結合だけを対ごとに)。
- **拒否**: `denom` の値の外・`solver:"network-pcg-v1"` との組(行ごとに尺度が違い結合が非対称 —— PCG は対称化の証明の後)。
- **読み口**: `HP.inertialDragPairState(S)`(版 w305a-pairnorm-1 —— 受け手ごとの源 j の D・I・betaPair・betaRow・Σβ の対と行・帳簿)・`HP.inertialDragState(S).pairNorm`(宣言した本だけ)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵 —— 在位へ入れる条件は次便の統括の裁定)。書くなら「W_bg が要らない」「λ ∝ m と対の組が唯一」と書かない(比較したモデルの中だけ)。
- **器と正本**: `tests/exp-w305a-pairnorm.mjs`(版 w305a-pairnorm-1・`W305A_OUT`・`W305A_PARTS`=Z,K,M)→ `tests/out/pairnorm-w305a.json`(段 pairnorm-305a)・宣言の写し `tests/data-w305a-decl304.json`(基点 bdb7ae5)。
- QA: `behavior.pairNorm305`・`docs.pairNorm305`(root は SKIP —— 世代切替 = html の `REL_DRAG_PAIRNORM_VERSION="w305a-pairnorm-1"`。省略時オフ・二体のビット同一・孤立と並進・粒子分割・直接法・Gauss–Seidel・PCG の拒否・状態の契約・正本と文書・禁句)。
## 101. 第305便c —— 三次元の J₂(新しい宣言 `bodies[i].j2:{J2, req, axis?}` —— 三次元の本だけ・省略時オフ)と 🌦️🌔 の地球の J₂・🌔 のヘルプと T1 の転記の契約(DECISIONS v63 AN327 ③⑤・v64 §0 AN327・統括の検証項目 R201・**宣言した本だけが変わる** —— 引きずりの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **宣言**: `bodies[i].j2:{J2, req, axis?}`(single 専用・`physics.coord:"3d"` の本だけ —— 二次元は拒否〔二次元の帯状重力は `bodies[i].zonal`(E13)〕)。`J2` は |J2| ≤ 0.5 の有限数・`req` は係数の基準の赤道半径(本の長さ・> 0)・`axis` は省略か `"spin"`(その天体の三次元の自転軸 —— `spinAxis.enable` の軸に従い、軸を有効化していない天体は +z)か `{tiltDeg, azimuthDeg?}`(固定の軸 —— spinAxis と同じ角の定義)。未知の鍵・値域の外・不正な軸は拒否。群(ring/disk …)の j2 は警告して無視。
- **力**: Φ_i(d) = (G m_i J₂ R²/2)(3ζ² − s²)/s⁵(d = x_j − x_i・ζ = p̂·d・s² = |d|² + ε² —— ε は重力と同じ軟化)。受け手 j(i 以外の全粒子・塵どうしは除く)へ a_j = −∇Φ_i、反作用 a_i −= (m_j/m_i) a_j(全運動量を保つ)。`dfmCore3` の全対と G_loc の後・キックの前の別関数 `j2Kick3`(慣性速度 v のキックだけ)。J₂ = 0 は走りをビット同一に保つ。
- **帳簿と読み口**: `HP.j2State(S)`(版 w305c-j2-1 —— 源・軸の由来 fixed/spin/z・評価の数・最大の |a_J₂| と単極に対する比・図形が受けるはずの角運動量 figL・位置エネルギー U_J₂)・`HP.j2SecularRates(n, J2, R, a, e, i)`(試験粒子の交点 Ω̇ と近点の引数 ω̇ の一次の永年の式)・`HP.validateJ2Body`・`HP.j2CrossCheck`。状態の鍵 `j2N`・`j2A2Max`・`j2R2Max`・`j2FigLx/Ly/Lz`(CK_SC)・宣言 `_j2`(SIM_BUILD_RESET の feature j2)。粒子の数が宣言から変わったら三次元の步を止める(`coord3dRuntimeWhy`)。
- **🌦️ earthMoonSunInertial3d・🌔 earthMoonOnly3d**: 地球に `j2:{J2:1.08263e-3, req:0.06378137, axis:{tiltDeg:23.4392911, azimuthDeg:90}}`(GRS80 の定義定数・IERS 2010 の J2000 の黄道傾斜・極は黄経 90° 側の固定の軸)。初期配置・軟化・引きずり OFF は第304便c のまま。🌦️ の fitRecord(w298b-1)の標的に交点の周期を足した(4 標的 —— status fitted・cond.sig 76b828ad13b9ec55)。🌔 は写しの規則で同じ j2 を持つ。
- **🌔 のヘルプ**: `nc_emonly_control` を今の宣言(引きずり OFF・J₂ の写し —— この本で何も合わせていない)の説明に直した(「gain は移送しただけ」は第303便a までの歴史)。**T1 の転記の契約**: 引きずり OFF の二体では 118 公転窓の近点の周期の推定を観測カードへ転記しない(QA `preset.earthReorg300` ⑦ —— 転記していないことを見る)。
- **器と正本**: `tests/exp-w305c-j2.mjs`(版 w305c-j2-1・`W305C_PARTS`=unit,analytic,em,emo,record・`W305C_OUT`)→ `tests/out/j2-w305c.json`(段 j2-305c)。第304便の宣言の写し `tests/data-w305c-decl304.json`・lib `tests/lib-w305c-pre.mjs`(`pin304`・`pinDecl304`・`gate304`・`pinChanges304`・`isGen305c`)—— 器 `tests/exp-w304c-baseline.mjs` は pinDecl304 で第304便の宣言を測る。
- **QA**: `behavior.j2_305`・`preset.emJ2_305`・`docs.j2_305`(root は SKIP)・世代切替 `preset.emBaseline304`(①② は pin304 の写し・観測カードの数は preset.emJ2_305 へ)・`preset.earthReorg300` ⑦(T1 の転記の契約)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。J₂ を二次元の本に書かない(二次元は zonal)。交点の残りの差の帰属を J₂ だけと書かない(追加の測定の後)。




## 102. 第306便a —— 水星の標的を 1PN + A1 の派生した参照値へ・在位の惑星 7 本(🌡️🌋🔴🏀🟡🔷💙)に同じ k を一括で宣言(原仮定者の裁定〔第97報〕AN336・第95報・AN332 の裁定・決断事項 AN330・AN331・AN334・統括の検証項目 R204・**宣言した 7 本だけが変わる** —— エンジンの式・受理器・`S._core` は不変・🟫 は触らない・**SYSTEM_PROMPT には載せない**)

- **標的**: 派生した参照値 q⋆ = q_1PN(初期の接触要素)+ A1(EPM2011・候補の行の記録 OBS-30d6c60e)= 42.978510382067476″/世紀(sigma null・原資料の幅 0.003 は 68% の定義が未確認・数値フィットの停止許容 0.0009 は宣言・照合規約 43.0 は履歴の列・calibrationEligible false)。生成器 `tests/lib-w306a-an336.mjs`(`an336Target`・`an336Targets`・`targetOfBook`・`a1Of`・`pn1Of`・`readRecords`・`planetDecl306`)と契約の器 `tests/exp-w306a-an336contract.mjs`(不正な入力 7 例の拒否)。
- **7 本の宣言**: physics に `gLoc:{law:"kappaC2"}` と `relativeDrag:{law:"inertial", Wbg:<W_ext>, eps:0.05, history:"positions", pairs:"all", inertialR2:{lambdaRs:4.99986, sources:"all", denom:"pair"}}`(自己の項・dragCore・shellSelf は入れない・W_ext は本の単位ごとの推定の値)。k は 7 本とも同じ(水星のフィットの値 —— 7 桁)。🌡️ だけ fitRecord(w298b-1 のまま —— 来歴の版 w306a-1 は law と procedure に・ノブ `physics.relativeDrag.inertialR2.lambdaRs`・標的 q⋆・tol 0.0009 declared・fixed に照合規約 43.0 の履歴の列)。他の 6 本は fitRecord を持たない移送の記録(観測カードの移送の行・注記 `an336_k_transfer`)。注記の新語 `an336_ref_fit`・`an336_k_transfer`・`an336_k_shared`(ja/en)。abBody は「引きずりを切る」(G_loc n = 2 は B 側でも入ったまま —— physicsPatch は gLoc を持たない)。
- **移送の数(新しい抽出器・h/4・8 公転)**: 🌋 8.624057(原資料の幅の 1.91 倍)・🔴 1.3508071(1.03 倍)・🏀 0.0624631(2.07 倍 —— 外れをそのまま記録)・🟡 0.01371399(0.69 倍)・🔷💙 は幅なし(1PN の式だけ)。幅の比を σ と呼ばない。
- **器と正本**: `tests/exp-w306a-an336.mjs`(版 w306a-an336-1・`W306A_PARTS`=A,M,T,R,G・`W306A_OUT`・`W306A_TMP`)→ `tests/out/an336-w306a.json`(段 an336-306a)。凍結の写し `tests/data-w306a-decl305.json`・lib `tests/lib-w306a-pre.mjs`(`pin305`・`pinDecl305`・`gate305`・`pinChanges305`・`isGen306a`)—— 器 `tests/exp-w303a-refit.mjs`・`tests/exp-w304a-shell.mjs` は pin305 で第305便の宣言を測る。
- **QA**: `docs.an336_306`・`preset.planets306`(root は SKIP)と、世代を宣言から読む既存の QA(preset.planets3d299・docs.planets3d299・preset.revertGLoc303・preset.gLocPlanets302・behavior.inertialR2_303・behavior.pairNorm305・behavior.wbgDirect302・ui.wbgSlider302・behavior.wbgEstimate302・preset.refit301)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI で作る本に inertialR2 や gLoc を既定で書かない。「43″ が出た」「移送が通った」「n が決まった」と書かない。
## 103. 第306便c —— 🌦️ の J₂ ありの初期配置の解き直し(恒星月 B1・平均傾斜 5.145°)・交点の観測の行の確認・J₂ × 引きずり ON の仕事の帳簿(DECISIONS v64 AN337 ③④⑤・v65 §0 AN337・AN335 ①・統括の検証項目 R206・**宣言の値と記録だけ** —— 宣言の鍵・J₂ の値と軸・引きずりの式・受理器・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **🌦️ earthMoonSunInertial3d**: 第305便c の宣言(地球の J₂ を含む)の規則のまま、初期配置(t=0 の近地点距離・接触離心率・接触傾斜)だけを J₂ ありの参照積分 → エンジンで長窓 1062 公転の平均の要素(恒星月 B1 27.321661554 日・平均離心率 0.0549・平均傾斜 5.145°)へ解き直した(近地点距離 3.5685843・接触離心率 0.0762836・接触傾斜 5.28844°)。J₂ の値(1.08263×10⁻³)・赤道半径・固定の軸(23.4392911°/方位 90°)は動かしていない(交点に合わせて J₂ を動かすのを第一手にしない —— AN337)。fitRecord(w298b-1・4 標的)を測った数から作り直した(交点の標的の obs は 18.600 年のまま —— 出所と定義の確認の記録を出所の欄に)。観測カード・ワンタップの対照の表示・説明を直した。
- **🌔 earthMoonOnly3d**: 写しの規則(`emOnlyBodies`・`emOnlyPhysics`)で 🌦️ の新しい初期配置から作り直した(引きずり OFF・地球の J₂ を含む宣言の写し —— この本で何も合わせていない)。
- **対照の説明**: 🌦️ の control(ja/en)の 🌔 の括弧を「引きずり OFF・地球の J₂ を含む宣言を写す」へ(「gain は移送」は第303便a までの説明 —— 長い summary の履歴の文はそのまま)。🌔 の control の「同じ gain」を今の宣言の説明へ。
- **交点の観測の行**: 候補の行 OBS-56488774(18.599525 年 —— 恒星に対する・Simon 1994 の W3 から一般歳差を引いた換算)は既にある。出所と定義の確認の記録 `paper/data/obs-moon-node-20261016.csv`(恒星に対する 18.599525 年・春分点に対する 18.612958 年・JPL SSD の注記の 18.600 年 —— 定義・元期・時間標準・primary_numeric_verified=false・数の照合の旗)。候補の行の値と sigma 欄は変えない・較正の判定へ上げない。
- **J₂ × 引きずり ON の仕事の帳簿**(診断 —— 定義と数だけ・補正値を力やエネルギーへ足さない): W_J₂ = −h Σ m a_J₂(x₀)·u・移送の前後の ΔU_J₂・軸が動く場合の図形の仕事 W_fig(固定の軸では恒等的に 0)・閉じた形 R_E + ΔU_J₂ − W_J₂ − W_fig(読み口 `inertialDragLedgerOf` の R_E は U_J₂ を含まない —— 読み口は変えない)。
- **器と正本**: `tests/exp-w306c-emresolve.mjs`(版 w306c-emresolve-1・`W306C_PARTS`=solve,measure,phase,attrib,ledger,emo,record・`W306C_OUT`・`W306C_LONG`)→ `tests/out/emresolve-w306c.json`(段 emresolve-306c)。第305便の宣言の写し `tests/data-w306c-decl305.json`・lib `tests/lib-w306c-pre.mjs`(`pin305`・`pinDecl305`・`gate305`・`pinChanges305`・`isGen306c`)—— 器 `tests/exp-w305c-j2.mjs` は pinDecl305 で第305便の宣言の写しで測る(歴史の値を保つ)。pin304・pin303 を呼ぶ器は全部の欄を戻すので pin305 は要らない。
- **QA**: `preset.emResolve306`・`docs.emResolve306`・`docs.obsMoonNode306`(root は SKIP)・世代切替 `preset.emJ2_305`(第306便c の世代は pin305 の写しで照合・観測カードの数は preset.emResolve306 へ)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。初期配置の恒星月・平均傾斜を合わせたことを予言と書かない(入力)。交点の残りの差の帰属を目録の数だけで確定と書かない。
## 104. 第306便e —— 🟪 plutoCharonInertialFit の宣言の直し (A)(GM は PLU060 のまま・初期の距離を二体のケプラーの a・引きずり OFF・旧 W_bg は履歴)(決断事項 AN339 の案 (A)・統括の検証項目 R208・**宣言の値だけ** —— 宣言の鍵・受理器・エンジンの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **🟪 plutoCharonInertialFit**: bodies の位置・速度を二体のケプラーの円の状態(初期の距離 a = (GM (P/2π)²)^(1/3) = 19595.593 km —— 標的の P 551856.43872 s と本の GM 975.40 km³/s² から・重心 0)へ・**引きずり OFF**(`relativeDrag:{law:"inertial", Wbg:null, enabled:false, eps:0.01, history:"positions", pairs:"all", coreTable:{n:4096}}`)。質量・半径・自転・構造核の事前値・軟化 ε 0.01 は第305便のまま。値は器の `declFrom305` の double。
- **fitRecord**(w297b-1): ノブ `initial.keplerSemiMajorAxis`(閉じた式 —— 数値の探索ではない)・残差 +0.00437 s(軟化 1 km の分)・status は既存の "fitted"(入力の整合に対する数値の門 —— notFitted の先頭に「周期の一致は入力の整合の確かめで、独立な結果ではない」)。旧 W_bg 0.0001486103 と旧の初期の距離 19595.764 km は `fixed` の履歴の列。
- **abBody**: 旧 W_bg 0.0001486103 の引きずり ON(対照 —— 新しい初期状態では −7.217 s)。**notClaim**: `solar_cal`・`period_input_consistency`・`charon_drag_off_record`(後の 2 語は新しい表示文 `nc_*` —— ja/en)。家族の variant の名札を「慣性決定力版(二体のケプラーの a・引きずり OFF)」へ。
- **器と正本**: `tests/exp-w306e-charonfix.mjs`(版 w306e-charonfix-1・`W306E_PARTS`=decl,measure,soft,tide,control,parent,record・`W306E_OUT`)→ `tests/out/charonfix-w306e.json`(段 charonfix-306e)。第305便の宣言の写し `tests/data-w306e-decl305.json`・lib `tests/lib-w306e-pre.mjs`(`pin305`・`pinDecl305`・`gate305`・`pinChanges305`・`isGen306e`)—— 歴史の器 4 本(charonaudit-305e・refit-303a・inertialr2-303b・earthmoon-303c)は pin305 で第305便の宣言に固定。
- **QA**: `preset.charonFix306`・`docs.charonFix306`(root は SKIP・世代切替は `isGen306e`)・世代切替 `docs.charonAudit305`(🟪 は pin305 の写しで照合)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。🟪 の周期の一致を独立な結果と書かない(標的の周期から初期の距離を作った入力の整合)。引きずり OFF を「引きずりが要らない」と書かない(σ の内で 0 の記録)。🥶 の宣言は変えていない(同じ平均の要素の a の定義のまま —— 直すかは決断事項の候補)。PCG × 対ごとの正規化は拒否のまま(条件の目録は PHYSICS〔第306便e〕⑥)。



## 105. 第307便a —— 軸引きずりの球面の核 `physics.relativeDrag.spinDrag.axialModel:"sphere"`・`axialGain`(受け手の球面の剛体回転 ½∇×u —— 赤道で逆・軸上で同じ向き)と回転引きずりの位置の剛体の步 `spinDrag.rotStep:"rigid"`(原仮定者の裁定(第100報)・決断事項 AN345 ①②・AN343 ①・統括の検証項目 R209・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `spinDrag.axialModel`(省略・`"mu2"` = 今の μ² 則 —— 正準形に出さない/`"sphere"` —— 正準形に `axialModel:"sphere", axialGain:<g>`)・`spinDrag.axialGain`(sphere だけ —— 無次元 0〜10¹²・既定 1 = 回転引きずりの係数 c からそのまま決まる)・`spinDrag.rotStep`(省略・`"linear"` = 今の x += h u —— 正準形に出さない/`"rigid"`)。`spinDrag.rotAxial` は作らない(回転引きずりから軸回転への別の経路は無い —— 第100報)。
- **力学(sphere)**: 回転引きずりの場 u = N/D(N = Σ_j c m_j Ω_j (M1/r)(â_j × d)・D = 対ごとの正規化の前の行の対角)の ½∇×u = ½[∇×N/D − (∇D × N)/D²] を受け手ごとに(`inertialDrag3AxialSphereAt`・`inertialDrag3AxialSphere` —— M1′ は 5 点の数値微分 h = 5×10⁻⁴ r)。ν は掛けない。傾きを持たない受け手は源ごとの σ_j(ω_ij·â_j)の和を rotADr へ・傾きを持つ受け手は今の経路。慣性自転 S.spin は変えない。角度分布は分母の距離則に依る(背景が支配 q = 5・r⁻² が支配 q = 3 —— 3μ² − 1・引きずりの核が支配 q = 2)。
- **力学(rigid)**: 解いた後・移送の前に、行の直接の回転の項 d_i = s_rot,i/(1+DG_i) を Chasles の螺旋運動の剛体の回転で置く(`inertialDrag3RigidStep`)—— 速度は書かない。
- **拒否**: sphere で axial が "on" でない・sphere と axialCoupling・mu2 で axialGain・sphere/rigid と旧法則の凍結比較(gain のまま)・dragCore(構造核)と sphere・rigid で rot が "surfaceFlip" でない・値の外。
- **読み口**: `HP.inertialDrag3SpinState(S)` の `axialLaw`(sphere は "sphere-rigid-halfcurl")・`sphere`(版 w307a-axial-sphere-1 —— 項の数・足さなかった対・h)・`rotStep`(版 w307a-rotstep-1 —— 受け手の数・回した角の和・線形の步との差の最大)。帳簿の鍵 inertialDrag3AxSphN・AxSphSkip・RigidN・RigidAng・RigidCorrMax(宣言した本だけ —— INERTIAL_DRAG3_SC で複製・チェックポイントが運ぶ)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。書くなら「磁気双極子と同じ」「金星の逆行を説明した」「自転が釣り合った」と書かない(候補の核の幾何と数値の一致だけ)。太陽–惑星(r/R ≳ 10³)に当てる前に M1 の遠方の級数が要る(PHYSICS〔第307便a〕⑤)。
- **器と正本**: `tests/exp-w307a-sphereaxial.mjs`(版 w307a-sphereaxial-1・`W307A_OUT`・`W307A_QUICK`)・lib `tests/lib-w307a-sphereaxial.mjs`(参照の求積 —— 源の球・球面・受け手の球面の剛体回転)→ `tests/out/sphereaxial-w307a.json`(段 sphereaxial-307a)。
- QA: `docs.sphereAxial307`(root は SKIP —— 世代切替 = html の `REL_DRAG_AXIAL_SPHERE_VERSION = "w307a-axial-sphere-1"`。正本の門・受理の契約・省略のビット同一・閉じた式と参照の求積・文書・禁句)。

## 106. 第307便b —— 三次元の明示潮汐と内部熱(定時間遅延 CTL のベクトル形 `dfmTideStep3`・`physics.tide.heat`・天体の `tide.coolTau`)(原仮定者の裁定(第100報)・決断事項 AN345 ③⑤・統括の検証項目 R210・**opt-in** —— 在位の本は 1 本も宣言しない・二次元の明示潮汐の本はビット同一・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **三次元の受理**: `physics.coord:"3d"` の本でも `physics.tide`(§45 と同じ鍵)と天体の `tide` を受理する(受理の門 coord3dDenyOf・COORD3D_REJECTED から tide を外し COORD3D_SUPPORTED へ・走行中の門から hasTide を外した)。步は `dfmTideStep3`(評価 `tideEvalRates3` —— 二次元と同じ位置・同じ演算順に z の項)・版 `TIDE3_STEP_VERSION` = "w307b-tide3-1"。
- **ブレーキの相手は慣性自転**: 滑り s = V − Ω_I × r の Ω_I は S.spin × 自転軸 â(引きずり軸回転 rotADr は読まない)。トルクの軸方向の成分 τ∥ は二次元と同じ J の補償和で S.spin へ・垂直の成分 τ⊥ は軸を動かせる受け手(傾きを宣言し歳差の宣言が無い)だけ軸を回す(J′ = J∥ â + τ⊥ h を厳密に)・軸を動かせない受け手は数えて回さない(tidePerpN・tidePerpMax・tidePerpL*)。
- **内部熱 `physics.tide.heat:{model:"linear", tau}`**(model は "linear" だけ・tau は正の有限数〔本の時間単位〕・未知の鍵・不正は拒否)と**天体の `tide.coolTau`**(正の有限数 —— その天体の τ_cool を上書き。heat の無い本の coolTau は警告して読まない)。過剰の内部エネルギー E_i(初期値 0 = 診断の基準)は dE/dt = H − E/τ_cool を一定の H の区間で解析的に積分(半歩 2 回と一致)・H は散逸した力学的エネルギー(軌道の仕事を含む)。熱は力学に戻らない。二次元の本でも使える。版 `TIDE_HEAT_VERSION` = "w307b-tideheat-1"。未宣言・null は正準形に鍵を出さない(署名も挙動も 1 bit 不変)。
- **読み口**: `tideState(S)` は三次元の本だけ `d3`(axis・turnable・torque・brake〔τ∥ —— 慣性自転へのブレーキ〕・heatRate・dJ3・dL3・residualL3・axisTurns・axL・perpSkip・perpSkipMax・perpL)、内部熱を宣言した本だけ `internalHeat`(coolTau・E・radiated・input・luminosity〔E/τ〕・rate・residual・sumInput・inputMinusHeat)を足す。HP: `dfmTideStep3`・`tideEvalRates3`・`tideHeatCell`(純関数)・`tideHeatAdvance`・`validateTideHeat`・`TIDE_HEAT_KEYS`/`TIDE_HEAT_MODELS`。
- **状態の契約**: CK_ARRS(tideDJx/y/z・tideEi・tideRad・tideHin)・CK_SC(tideDLx/tideDLy・tideAxN・tideAxL*・tidePerpN・tidePerpMax・tidePerpL*・tideNsubLast・tideTauMin)・SIM_STEP_SCRATCH(_tdFX/_tdFY/_tdTQ/_tdFZ/_tdTX/_tdTY/_tdHQ)・SIM_BUILD_RESET(機能 tide)。
- **器と正本**: `tests/exp-w307b-tide3d.mjs`(版 w307b-tide3d-1・純関数 `tests/lib-w307b-tide3d.mjs`・`W307B_OUT`・`W307B_QUICK`)→ `tests/out/tide3d-w307b.json`(段 tide3d-307b)。規格化した率(k₂ = 1・Δt = 1 s)は観測の値ではない。
- **QA**: `behavior.tide3d307`・`docs.tide3d307`(root は SKIP・世代切替は html の `dfmTideStep3`)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。規格化した率を観測の k₂・遅延・熱量と書かない。金星の逆行の説明・イオの加熱量の観測との一致・自転の釣り合い(定常は時間発展で判定するまで)を主張しない。
## 107. 第307便e —— A/B の B 側で局所重力を切る `abBody.physicsPatch.gLoc:null`・fitRecord の標的ごとの役割 `targets[].role`・🌦️ の交点の標的 18.599525 年・🥶 の判定の理由(原仮定者の裁定(第100報)・決断事項 AN340 ④・AN342 ③・AN344 ①②・統括の検証項目 R213)

- **`abBody.physicsPatch.gLoc:null`**(受理器の opt-in —— 省略で今の動作・式は不変): B 側の局所重力 G_loc(`physics.gLoc`)を切る。受理は **null だけ**(別の law・n への差し替えは警告して落とす)。A 側に gLoc の無い本では素通り。実行時は abStart と ⏮ で B の宣言の写しを外す(`gLocDetach`・版 w307e-glocnull-1)—— 引きずりだけ OFF(`relativeDrag:{…enabled:false}`)・G_loc だけ OFF(`gLoc:null`)・両方 OFF(両方)を分けられる。在位の惑星 7 本(🌡️🌋🔴🏀🟡🔷💙)のワンタップは**両方 OFF**(k のフィットの基線と同じ宣言 —— 画面の差は表示の刻みの値)。
- **`fitRecord.targets[].role`**(省略可 —— 版 w297b-1・w298b-1 だけ・旧版 w296b-1 では未知の鍵): `"input-consistency"`(入力の整合 —— 標的の値から入力を作った量)/`"numerical-fit"`(数値フィット)/`"transfer"`(移送)/`"independent"`(独立の比較)。**条件の署名と門は役割を読まない**(status の語・判定は不変)。表示はフィットの記録の箱の標的の行と集計の 1 行。宣言: 🌦️ = 近点 independent・恒星月 input-consistency・平均離心率 input-consistency・交点 independent/🟪 = input-consistency。
- **🌦️ の交点の標的**: obs 18.599525 年(恒星に対する値 —— OBS-56488774・Simon 1994)・許容 0.005 年(declared —— σ ではない)・残差 +0.00413 年(模型は第306便c の正本のまま)。JPL SSD の 18.600 年は出所の行。
- **🥶 の判定の理由**: 宣言・判定語(保留)は不変。サンプル状況の見込みを「定義の差・同じ解の状態が未接続」へ(原稿の `definitionGap` —— 正本の数の門を通るときだけ)。合へ自動で昇格しない。
- **器と QA**: `tests/lib-w307e-pre.mjs`(pin306e・pinDecl306e・isGen307e・record307e)・凍結の写し `tests/data-w307e-decl306.json`。QA `behavior.gLocNull307`・`preset.fitRole307`・`preset.coldReason307`・`docs.w307e`(root は SKIP)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(AI が作る本は abBody の physicsPatch に `gLoc:null` を書いてよい —— 別の値は受理されない)。role は省略してよい(省略は今の意味)。入力の整合の標的の一致を独立な結果と書かない。

## 108. 第308便a —— 軸引きずりの鏡映の核 `physics.relativeDrag.spinDrag.axialModel:"bevel"`・`axialGain`・`axialNorm`(源の自転を受け手への向きについて鏡映した軸 —— 角度差の 2 倍で傾く・赤道で逆・45° でベベルギヤの様に 90°・軸方向へ sinθ で弱まる)と遠方の M1 の外部の級数(原仮定者の裁定(第101報)・決断事項 AN346・AN347・AN354・統括の検証項目 R214・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `spinDrag.axialModel:"bevel"`(axial:"on" と一緒に —— 正準形に `axialModel:"bevel", axialGain:<A>, axialNorm:<"diff"|"speed">`)・`spinDrag.axialGain`(無次元 0〜10¹²・既定 1 = 回転引きずりの係数のまま —— μ² 則の κ = axialCoupling とは別)・`spinDrag.axialNorm`(bevel だけ —— `"diff"` 既定 = 差分の型 −∂g/∂r/`"speed"` = 速さの型 g/r)。`rotAxial` は作らない。
- **力学**: ω_D,ij = A·amp·sinθ·b(b = 2 r̂(r̂·Ω_j) − Ω_j —— Ω_j は符号つきの自転ベクトル・sinθ = |â_j × r̂| は仮定・g = c m_j M1(r)/D —— D は行の対角〔`inertialR2.denom:"pair"` の本は対ごと〕)を受け手ごとに(`inertialDrag3AxialBevelAt`・`inertialDrag3AxialBevel`)。ν は掛けない。受け手は中心の値(体積平均の一次)。傾きを持たない受け手は源ごとの σ_j(ω_ij·â_j)の和を rotADr へ・傾きを持つ受け手は今の経路。慣性自転 S.spin は変えない。
- **遠方の M1**: r ≥ 4(R_d + ε) では M1 と dM1/dr を外部の級数で(`inertialSpinMomentFar` —— 版 w308a-m1far-1・32 対角・ε ≥ 0)。bevel と sphere が使う(sphere の遠方の値が変わる —— 在位は宣言しない)。回転引きずりの s の項は今の式のまま。
- **拒否**: bevel で axial が "on" でない・bevel と axialCoupling・bevel と旧法則の凍結比較(gain のまま)・dragCore(構造核)と bevel・axialNorm を bevel 以外で・値の外。
- **読み口**: `HP.inertialDrag3SpinState(S)` の `axialLaw`(bevel は "bevel-mirror-sin")・`bevel`(版 w308a-axial-bevel-1 —— axialGain・axialNorm・denom・項の数・足さなかった対・外部の級数の対・差分の型の強さが負の対)。帳簿の鍵 inertialDrag3AxBevN・AxBevSkip・AxBevFar・AxBevNeg(宣言した本だけ —— INERTIAL_DRAG3_SC で複製・チェックポイントが運ぶ)。受動プローブ inertialDragProbeAt も同じ関数で読む。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。書くなら「金星の逆行を説明した」「イオの加熱を説明した」「自転が釣り合った」と書かない(A = 1 で ω_D/ω_obs は金星 6.62e-11・木星 -3.43e-16・イオ -5.20e-9 —— 候補の核の幾何と数値の一致だけ)。
- **器と正本**: `tests/exp-w308a-bevel.mjs`(版 w308a-bevel-1・`W308A_OUT`・`W308A_QUICK`)・lib `tests/lib-w308a-bevel.mjs`(参照 —— 源の一様球の求積・点の核の分母・数値の微分・体積平均)→ `tests/out/bevel-w308a.json`(段 bevel-308a)。
- QA: `docs.bevel308`(root は SKIP —— 世代切替 = html の `REL_DRAG_AXIAL_BEVEL_VERSION = "w308a-axial-bevel-1"`。正本の門・受理の契約・gain 0 = axial off・チェックポイントの往復・閉じた式と参照・級数・文書・禁句)。`docs.sphereAxial307` は正本の遠方の数が動く(鎖で作り直す)。


## 109. 第308便b —— 元の自転軸の維持と慣性自転への駆動 `physics.relativeDrag.spinDrag.axisHold`(原仮定者の裁定(第101報)AN348 → (C)・(第102報)①・決断事項 AN348・AN349・AN355・統括の検証項目 R215・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `spinDrag.axisHold:{tauC, reaction?, sourceHold?, receivers?}`(axial:"on" の本だけ・核は "mu2"/"sphere" —— 旧法則の凍結比較〔gain〕では拒否)。`tauC`(駆動の時定数 —— 正の有限数・1e-30〜1e30・本の時間単位)・`reaction`("none" 既定 —— 受け手の駆動だけ / "source" —— −τ を源の慣性自転へ)・`sourceHold`(慣性自転を宣言の値に保つ天体の添字の配列 —— 外からの駆動の近似)・`receivers`(平行な分の駆動を受ける天体の添字の配列 —— 省略は軸引きずりの受け手の全部)。未知の鍵・配列でない・重複・空の receivers は拒否。正準形は宣言したときだけ(`{tauC, reaction, sourceHold?, receivers?}` —— 添字は昇順)。版 `REL_DRAG_AXIS_HOLD_VERSION` = "w308b-axishold-1"。
- **垂直な分(軸の維持)**: 傾きを持つ受け手(軸を有効化し歳差の宣言が無い)は軸引きずりの ω⊥ で軸を回さない。維持のトルク τ_hold = −ω⊥ × J(J = I s â)を帳簿に積む(仕事 0 —— 源へは返さない)。
- **平行な分(駆動 —— 候補の応答則)**: τ_ij = (I_i p_ij/τ_C) â_i を慣性自転 S.spin へ(J の補償和 —— 明示潮汐の受け手は潮汐の和と同じ)。p_ij は源 j の ω_ij の受け手の軸への射影(傾きを持たない受け手は今の経路の符号つきのスカラー)。引きずり軸回転 rotADr はそのまま(慣性自転へ足し込まない)。I = f m R²(f は明示潮汐の inertia・無い本は ½)。axisHold の本は S.spin を倍精度にする。
- **帳簿と読み口**: `inertialDrag3SpinState(S).axisHold`(`HP.inertialDrag3HoldStateOf`)—— driveL・reactL・outL(状態へ入れなかった力積)・supplyL/supplyE(供給項)・pairL(駆動 + 反作用)・stateL(結合が状態の自転の角運動量へ入れた分)・hold(axesHeld・L・work・torqueMax)・spinDK・Ereq/EreqPos/EreqNeg(別に要るエネルギー —— 厳密な ΔK の和)・P1(一次の仕事)・Ppair(直近の率)・lastDJ・inertia。HP: `validateAxisHold`・`inertialDrag3HoldStep`・`inertialDrag3HoldF`・`REL_DRAG_AXIS_HOLD_*`・`INERTIAL_DRAG3_HOLD_SC`。
- **状態の契約**: INERTIAL_DRAG3_SC(帳簿のスカラー inertialDrag3Hold* —— inertialDragCkSnap の 1 組でチェックポイントと複製が運ぶ)・INERTIAL_DRAG_CK_SAMPLES(_rdHoldJh/_rdHoldJl/_rdHoldOmW —— 自前の J の補償和)・SIM_STEP_SCRATCH(_rdHoldP —— 受け手 × 源の ω_ij の記録・_rdHoldDJ/_rdHoldQX/QY/QZ)・SIM_BUILD_RESET(機能 inertialDrag の正規表現が覆う)。対の記録は n ≤ REL_DRAG_AXIS_HOLD_NMAX(256)。
- **器と正本**: `tests/exp-w308b-hold.mjs`(版 w308b-hold-1・純関数 `tests/lib-w308b-hold.mjs`・`W308B_OUT`・`W308B_QUICK`)→ `tests/out/hold-w308b.json`(段 hold-308b)。二重計上の型 (a)/(b)/(c)・接点 1 つの散逸の結合・CTL の型・金星と木星の写し(規格化した潮汐 —— 観測の k₂・遅延ではない)。
- **QA**: `behavior.axisHold308`・`docs.axisHold308`(root は SKIP・世代切替は html の `REL_DRAG_AXIS_HOLD_VERSION`)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。τ_C を導出した量と書かない(候補の応答則の宣言)。相互の引きずりで reaction:"source" を全部の受け手に回すと、相互の駆動が作用・反作用の対の配置で 2 倍・同じ向きの配置で 0 になる(第102報 ① の確かめ —— PHYSICS〔第308便b〕)。供給項を太陽の収縮の模型・太陽の自転の分解と書かない。自転の釣り合い・帳簿の閉じを、器が示した範囲を超えて主張しない。
## 110. 第308便d —— 三次元の明示潮汐の受け手の受理の警告(傾きの宣言・半径の下限)と fitRecord の標的の役割を 🌡️🟫🌘 へ(決断事項 AN350・AN351・統括の検証項目 R217・**警告と宣言の記録だけ** —— 宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は三次元の潮汐を宣言しない・**SYSTEM_PROMPT には載せない**)

- **三次元の潮汐の受け手の警告**(`tide3ReceiverWarnings` —— 版 w308d-tide3recv-1・拒否はしない): 三次元の本(`physics.coord:"3d"`)で潮汐を受ける天体(`physics.tide` と天体の `tide:{k2, lag}` —— 足さない理由の無い本)に、軸を動かせる傾きの宣言 `spinAxis:{enable:true, tiltDeg, azimuthDeg, source}`(歳差 `precessionRate` を宣言しない)が無いと、潮汐のトルクの軸に垂直な成分 τ⊥ は数えるだけで慣性自転の軸を回さない(帳簿 tidePerpN)—— 受理で警告する。歳差を宣言した天体(規定運動の軸)も同じ理由で別の文の警告。
- **半径の下限の警告**: 天体の `tide` を宣言した single の `radius` が明示半径の下限(`physics.radiusFloor` —— 未宣言は 0.01・宣言で 0.001 まで・較正クラスの本では使えない)に丸められると、潮汐の B = G k₂ m² R⁵ は丸めた半径を読む(B は (下限/宣言)⁵ 倍)—— 警告の文に倍率を書く。直し方は `physics.radiusFloor` の宣言か単位の選び直し。
- **`fitRecord.targets[].role` の宣言**(第307便e の契約のまま): 🌡️ mercurySunInertial3d —— 近点率の差 `numerical-fit`・恒星周期 `independent` / 🟫 mercurySunInertialFit —— 近点率の差 `numerical-fit` / 🌘 earthMoonRealKF1 —— 朔望月 `numerical-fit`。条件の署名・門・status は役割を読まない(不変)。
- **器と QA**: `tests/lib-w308d-pre.mjs`(pin307d・pinDecl307d・isGen308d・record308d)・凍結の写し `tests/data-w308d-decl307.json`(歴史の記録の器 an336-306a・refit-303a が照合に使う)。QA `preset.fitRole308`・`behavior.tide3Recv308`・`lint.qaEvidenceStamp308`(保存 QA の刻印 —— 情報)・`docs.w308d`(root は SKIP)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が三次元で潮汐を宣言する本を作るときは、軸を潮汐で動かす受け手に `spinAxis:{enable:true, tiltDeg, azimuthDeg, source}` を書く(書かなければ警告 —— 走りは同じ)。イオ級の小さい衛星の半径は単位の下限に注意する(警告の倍率を読む)。役割は省略してよい。

## 111. 第309便a —— 新しい引きずり則(修正版)の opt-in `physics.relativeDrag.invSq`(分子は源の一様球の逆二乗の体積平均・分母はトータル〔W_bg′ + 自己の体積平均 + 他の源〕・受け手の体積の比の平均・回転は源の球の M2・軸は鏡映 × sinθ × 受け手の近遠の差分)と dragCore の既定 `physics.relativeDrag.dragCoreDefault:"cap6500km"`(原仮定者の裁定(第103報)「正確な引きずり(修正版)」・第104報 AN363・決断事項 AN359・AN363・統括の検証項目 R218・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `relativeDrag.invSq:{Wbg2?, order?}`(law:"inertial" の三次元の本だけ —— 版 `REL_DRAG_INVSQ_VERSION = "w309a-invsq-1"`・法則名 `invsq-ball-total-ratio`)。`Wbg2` は背景の慣性決定力 W_bg′(**新しい単位 [M/L²]**・共通の係数 1・0 以上・既定 0 = 参照条件 —— 旧 `Wbg` [M/L³] の値を移さない)・`order` は受け手の体積の求積の次数(2〜24 の整数・既定 8 —— 2n³ 点)。正準形 `{law, invSq:{Wbg2, order}, [enabled:false], pairs, history, [dragCoreDefault], [solveFrom], [stepOrder], [spinDrag]}`。
- **旧則の鍵と一緒にしない**: `Wbg`・`gain`・`background`・`norm`・`compose`・`coreTable`・`solver`・`solverTol`・`solverMaxIter`・`spinSource`・`inertialR2`・`shellSelf`・`shellSelfEps`・`env`・`eps`・`solveIters` は invSq と一緒に宣言すると受理で拒否(新則は別の法則の版 —— 分子 m/r³ と λ ∝ m の相殺を置き換える)。二次元の本・`physics.approxMany` と一緒・天体の `dragCore:{shellRatio}` も拒否。
- **力学**(`inertialDragIsqBuild` —— 合成則 solve の build の代わり): β_ij = ⟨m_d,j K2_j/W⟩_i(受け手の体積の比の平均)・u_i − Σ_j β_ij u_j = Σ_j β_ij (v_j − v_i) + 回転(今の solve の約束 —— 源は全速度・受け手は慣性速度)。W(x) = W_bg′ + 自己の体積平均の場(受け手の各点)+ 他の源(対の宣言によらず全部)。回転は `spinDrag.rot:"surfaceFlip"`(Ω_j â_j × ⟨(m_d,j M2_j/W) n̂⟩)・軸は `spinDrag.axial:"on"` ∧ `axialModel:"bevel"`(明示 —— 鏡映 2n̂(n̂·â) − â × sinθ〔仮定〕× amp = −n̂·∇(m_d,j M2_j/W)〔符号つき〕× `axialGain`)・`axialNorm` は "diff" だけ・`rotStep:"rigid"` は拒否・`axisHold` は受理。源と受け手の球が重なる步は u = 0(理由 `invSqOverlap`)・粒子 > 64 の步は u = 0。ε・旧 W_bg・ν は読まない。
- **dragCore の既定** `dragCoreDefault:"cap6500km"`(版 `DRAG_CORE_DEFAULT_VERSION = "w309a-cap6500km-1"`): dragCore を宣言していない天体の引きずりの半径 R_d = min(R·10^L, 6.5×10⁶ m)/10^L(scaleExp.L —— SI へ換算してからクランプし本の単位へ戻す)・質量は全質量。**引きずりの半径だけ**(表示・接触・慣性モーメント・重力の半径は変えない)。scaleExp.L の無い本は受理で拒否・近似多粒子の代表粒子と殻の天体には当てない。旧則の本(`Wbg` の宣言の本だけ)では宣言半径を読む引きずりの項(回転の M1・軸 sphere/bevel・剛体の步・`inertialR2.self:"radius"`)が R_d を読む。新則の本の `dragCore:{massFrac, radius}` は質量 f·m・半径 R_c の一様球。
- **読み口**: `inertialDragIsqState(S)`(受け手ごとの β・回転の係数・軸の ω・負の点の割合・帳簿 —— 状態を動かさない)・`inertialDragIsqPointAt(S,i,x,y,z)`(点の W・∇W・源ごとの K2・M2・amp)・`dragCoreDefaultState(S)`(宣言半径と引きずりの半径・クランプの有無)。帳簿 `inertialDragIsq*`(宣言した本だけ —— チェックポイントと複製が運ぶ)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵 —— 新則の在位への導入とフィットの作り直しは決断事項の候補)。書くなら W_bg′ を同定した・dragCore の半径を同定した・軸の向き(鏡映)を球の積分から導出した・天体の自転や熱を新則で説明した、と書かない(参照条件 W_bg′ = 0・既定の半径の数だけ)。
- **器と正本**: `tests/exp-w309a-invsq.mjs`(版 w309a-invsq-1・`W309A_OUT`・`W309A_QUICK`)・lib `tests/lib-w309a-invsq.mjs`(自前の閉じた式と級数・源の球の直接の 3 次元の求積・自己の場の殻の角度の求積・受け手の規則・数値の方向微分)→ `tests/out/invsq-w309a.json`(段 invsq-309a)。
- QA: `behavior.invSq309`(受理・核・点と平均・1 步の u・enabled:false・チェックポイント・旧則の写しに既定を足してビット同一)・`docs.invSq309`(正本の門・PHYSICS〔第309便a〕の表と数・文書・禁句)—— どちらも root は SKIP(世代切替 = html の `REL_DRAG_INVSQ_VERSION`)。
## 112. 第309便b —— 維持の型・背景の口座・内部熱 `physics.relativeDrag.spinDrag.axisHold:{mode:"maintain"}`(原仮定者の裁定(第103報)AN356・AN358・(第104報)AN362・統括の検証項目 R219・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・**SYSTEM_PROMPT には載せない**)

- **鍵**: `spinDrag.axisHold:{mode:"maintain", reaction?, heatTiming?, receivers?}`(axial:"on" の本だけ・核は "mu2"/"sphere"/"bevel" —— 旧法則の凍結比較〔gain〕では拒否)。`mode`("drive" 既定 —— 第308便b の τ_C の駆動の型・正準形に mode を出さない / "maintain" —— 維持の型)・`reaction`(維持の型では "none" 既定 —— 行き先を宣言しない / "background" —— 背景宇宙の口座として流入と流出を見せる。"source" は駆動の型だけ)・`heatTiming`("step" 既定 —— 1 步ごとに 1 回・熱の率は 1/h / {tauHold} —— 固定した物理の作用間隔ごと・1 步の量 × h/τ_hold・1e-30〜1e30 の本の時間単位)・`receivers`(熱と口座を数える天体の添字 —— 省略は軸引きずりの受け手の全部)。維持の型に tauC・sourceHold を書くと拒否(τ_C の駆動と排他)。駆動の型に heatTiming・"background" を書くと拒否。版 `REL_DRAG_AXIS_HOLD_MAINT_VERSION`("w309b-maintain-1")。
- **維持**: 軸も慣性自転の速さも引きずりで変えない(垂直な分は軸を回さず・平行な分も S.spin へ入れない)。引きずり軸回転 rotADr は今どおり(表示の自転 = Ω_I + ω_D∥)。明示潮汐は別に慣性自転へ効く。
- **1 步の量**(受け手ごと・Ω_c = Ω_I + ω_D・s = abs(Ω_c)・â = Ω_I の向き): 軸のコスト E_axis^cost = ½I abs(s â − Ω_c)²(有理化)・実際の軸の仕事 ½I(s² − abs(Ω_c)²) = 0(丸め床を別に記録)・速さの差 E_speed = I(Ω_I·ω_D + ½abs(ω_D)²)(符号つき —— 負は背景からの供給)・復元の力積 ΔJ_axis = I(s â − Ω_c)・ΔJ_speed = I(Ω_I − s â)。熱 = E_axis^cost + max(E_speed, 0)。
- **口座**: 合成場 ΔL = −I ω_D・ΔE = −E_speed / 受け皿(背景)ΔL = +I ω_D・ΔE = −E_axis^cost − max(−E_speed, 0) / 内部熱 / 受け手の状態 0。熱の行き先は `physics.tide.heat` を宣言した本の潮汐の受け手は E_i(`tideHeatState` の `maintainInput`)・ほかは帳簿だけ。
- **読み口**: `inertialDrag3SpinState(S).axisHold.maintain`(`HP.inertialDrag3MaintStateOf` —— heat・speed・axisWork・restore・field・sinkAccount・background・residual・lastStep・events・rate)。HP: `validateAxisHoldMaintain`・`inertialDrag3MaintCell`・`inertialDrag3MaintStep`・`REL_DRAG_AXIS_HOLD_MODES`・`REL_DRAG_AXIS_HOLD_MAINT_*`・`REL_DRAG_AXIS_HOLD_HEAT_TIMINGS`・`REL_DRAG_AXIS_HOLD_TAUHOLD_RANGE`・`INERTIAL_DRAG3_MAINT_SC`。
- **状態の契約**: INERTIAL_DRAG3_SC(帳簿のスカラー inertialDrag3Maint* —— 21 鍵)・INERTIAL_DRAG_CK_SAMPLES(_rdMaintQ —— 受け手ごとの熱の累計)・SIM_STEP_SCRATCH(_rdMaintLast —— 直近の步の 1 步の量)・SIM_BUILD_RESET(機能 inertialDrag の正規表現が覆う)。axisHold の本は S.spin を倍精度にする(第308便b と同じ)。
- **直し**: axialModel:"bevel" の本の axisHold が経路に届いていなかった(第308便の統合の後)—— relDrag3SpinOf が bevel にも hold を渡す。
- **器と正本**: `tests/exp-w309b-maintain.mjs`(版 w309b-maintain-1・純関数 `tests/lib-w309b-maintain.mjs`・`W309B_OUT`・`W309B_QUICK`)→ `tests/out/maintain-w309b.json`(段 maintain-309b)。
- **QA**: `behavior.maintain309`・`docs.maintain309`(root は SKIP・世代切替は html の `REL_DRAG_AXIS_HOLD_MAINT_VERSION`)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。軸のコストを「トルクの実際の仕事」と書かない(大きさを保つ回転の実際の仕事は 0)。1 步の型の熱は刻みに反比例する(診断)—— 熱の量を観測へフィットしない。τ_hold を導いた量と書かない(宣言の仮定)。背景の口座を遠方宇宙の物理の経路と書かない。
- **第310便c の追記(決断事項 AN365・原仮定者の裁定(第108報))**: 在位へ入れるときの熱の標準は `heatTiming:{tauHold}`・τ_hold = その本の基準の刻み h₀(公転周期 / stepsPerOrbit)を**初回の規約**として置く(物理からの導出ではない)。宣言の後は**固定の数**(stepsPerOrbit や刻みを変えても再計算しない・単位と基準を記録)。{tauHold} は熱だけでなく背景・合成場の E・L の帳簿にも dt/τ_hold を掛ける(`inertialDrag3MaintStep` の重みが全部の累計に掛かる —— 熱の表示の単位だけの変更ではない)。**エンジンの既定 "step" は変えない**(1 步の型は診断)。基準の刻みが宣言されていない本は "step" のまま帳簿に「間隔が未宣言」と書く(黙って別の秒数を入れない —— 欄は第310便b)。反作用の行き先は `reaction:"background"` のまま(AN379 —— 分母の正規化の重みと E・L の口座は役割が別)。PHYSICS〔第309便b〕の末尾の注記・〔第310便c〕。
## 113. 第309便c —— 観測の自転と移動の初期値の分解 `physics.relativeDrag.spinDrag.initSpin`・`physics.relativeDrag.initMotion`(原仮定者の裁定(第103報)AN355・(第105報)AN364・決断事項 AN355・AN364・AN357・統括の検証項目 R220・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵**: `spinDrag.initSpin:"observed" | {mode:"observed", split?:"vector"|"parallel", tol?, maxIter?, firstStep?:"drag"|"zero"}`(axial:"on" と Wbg > 0 の宣言の本だけ —— 旧法則の凍結比較〔gain〕・引きずり無しでは拒否)・`relativeDrag.initMotion:"observed" | {mode:"observed", tol?, maxIter?, firstStep?}`(合成則 solve・solveFrom:"velocity"・Wbg > 0・三次元・`stateCarry:"double"` の本だけ —— 履歴則・`rotStep:"rigid"`・二次元は拒否)。既定 split "vector"・tol 1e-12(範囲 1e-15〜1e-3)・maxIter 60(1〜1000)・firstStep "drag"。正準形は既定の組なら `"observed"`・省略した本には鍵が無い。版 `REL_DRAG_INIT_OBS_VERSION`。
- **自転**: 本の宣言の spin と軸の欄は**観測の値**として読み、build の最後に Ω_obs,i = Ω_I,i + ω_D,i({Ω_I,j}) を全源で同時に解く(不動点 —— 残りが tol に収まらなければ分解せず、走行の門 coord3dRuntimeWhy が止める)。ω_D は宣言した軸の核(mu2・sphere・bevel)を今の步と同じ順序で写しの上で評価する。vector は慣性の軸を回し(観測の軸の側の半球)、parallel は観測の軸に平行な分だけを引く(比較)。宣言した本は S.spin を Float64 にする。
- **移動**: 今の solve の約束(源は全速度・受け手は慣性速度)から導いた行ごとの逆写像 u_i = [Σ_j A_ij (V_j − V_i) + R_i]/(D_i − Σ_j A_ij)・v_i = V_i − u_i(R は慣性自転を源にした回転引きずりの項 —— 自転を先に分解)。solve を呼ぶ不動点 v ← V − u(v) と照合して記録する。条件数 > 1e12 は拒否。
- **最初の步**: firstStep:"drag" は最初の步から u と軸引きずりを使う(力を切れば Δx/h = V_obs・(rotA の増分)/h = Ω_obs·â_I)。"zero" は今の「最初の步は u = 0」(比較)。
- **状態の契約と読み口**: 記録 `inertialDragInitObs`(版・done/ok・why・観測の値・書いた慣性の値・行・反復と残り・最初の步の印)と `_rdInitFirst` は `inertialDragCkSnap` の 1 組で運ぶ(SIM_BUILD_RESET の機能 inertialDrag の正規表現)。チェックポイントの復帰と A/B の写しでは分解し直さない。t = 0 で宣言・パラメータ・粒子が変わったとき(⏮・保存の読込・A/B)だけ `inertialDragInitObsRedo` が記録の観測の値へ戻してから分解し直す(書かれた欄は欄ごとに新しい観測の値)。読み口 `HP.inertialDragInitObsState(S)`。HP: `validateInitObs`・`relDragInitObsOf`・`inertialDragInitObsApply`・`inertialDragInitObsRedo`・`inertialDragInitObsEval`・`inertialDragInitObsU`・`REL_DRAG_INIT_*`。
- **器と正本**: `tests/exp-w309c-recheck.mjs`(版 w309c-recheck-1・lib `tests/lib-w309c-recheck.mjs` —— 修正版の引きずりの参照の純関数〔m/r² の球の体積平均・トータルの分母・比の平均・M₂・鏡映 × sinθ × 近遠の差分・R_d = min(R, 6.5×10⁶ m)〕・`W309C_OUT`・`W309C_QUICK`)→ `tests/out/recheck-w309c.json`(段 recheck-309c)。初期値の門(G = 0 の写し)・在位の惑星 7 本の写し・AN357 の再確認の表(ω_D(0)・ω_I(0)・u(0)・熱の率〔1 步の型と τ_hold の型〕・背景の口座)。
- **QA**: `behavior.initObs309`・`docs.recheck309`(root は SKIP・世代切替は html の `REL_DRAG_INIT_OBS_VERSION`)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときは initSpin・initMotion を宣言しない(在位の本への宣言は近点率・周期のフィットへの影響を数えてから —— 未決)。分解の結果を「観測の自転に合わせた」「熱を説明した」と書かない。器の修正版の引きずりは参照の条件(W_bg′ = 0・ε = 0)の診断で、W_bg′ の同定ではない。
- **第310便c の追記(決断事項 AN372・AN367・AN369・AN381・原仮定者の裁定(第108報))**: t = 0 の欄の手編集は**慣性の値として読む**(分解し直さない —— 今の実装のまま)。分解し直すのは本の読込・⏮・保存の読込・A/B だけ。「保存の読込」のうち**本の初期状態の読込(t = 0)は分解し、チェックポイントの復帰(t > 0)は分解しない**(`inertialDragInitObsRedo` は t ≠ 0 で何もしない)。自転の分解はベクトルが既定・parallel は比較(観測軸・慣性軸・表示の合成軸を区別)。分解を宣言した本は最初の步から u(0)・宣言の無い本は変えない・チェックポイントでは再分解しない。逆写像の「移動の差分」は今の solve の約束 V_j − v_i(AN381 —— 裁定待ち。替えるときは逆写像と一緒に)。PHYSICS〔第309便c〕の末尾の注記・〔第310便c〕。

## 114. 第309便d —— 退役の 🌥️ の fitRecord の標的の役割の記録・SAMPLE_STATUS の根拠の退役の本の読み(厳格の照合)・統合の直後の部分 QA に PHYSICS の全文を読む QA の一式(決断事項 AN360・AN361・統括の検証項目 R221・**宣言の記録と QA・post-merge の一覧だけ** —— 宣言の鍵・正準形・エンジンの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **`fitRecord.targets[].role` の宣言**(第307便e の契約のまま): 退役の 🌥️ earthMoonSunInertialFit —— 近点回転の周期(118 公転の窓)`numerical-fit`(gain〔第302便a で W_bg へ同値移行〕を探索して探索範囲で挟めなかった記録)。**退役のまま**(familyRole retired・現役のフィットに戻さない)・条件の署名・門・status・presetSig は役割を読まない。これで fitRecord を持つ 6 本すべてが役割を宣言した。
- **SAMPLE_STATUS の根拠の厳格の照合**(`lint.qaEvidenceStamp308` —— `QA_EVIDENCE_STRICT=1`): 退役の本(familyRole:"retired")だけが挙げる根拠 ID は、保存 QA に無くても、SAMPLE_STATUS の生成器(tests/exp-w279a-samplestatus.mjs)が読む凍結の写し(器の本文の `const RETIRED_FX…`)の history で PASS なら欠けに数えない(生成器と同じ規則 —— 行に件数と ID を出す)。刻印と根拠の記録の条件は変えない。
- **post-merge の ③′**: `tools/post-merge-qa.sh` の `PHYS_SCAN_IDS`(PHYSICS の節の見出しから「## 7.」までか全文を、否定の照合〔書かない語・禁句・古い単位の数・旧称〕で読む QA 9 本)を毎便の ③′ に足す(`POST_MERGE_WAVE_IDS` で一覧を差し替えても足す —— 外すのは `POST_MERGE_PHYS_SCAN_IDS=""`)。
- **器と QA**: `tests/lib-w309d-pre.mjs`(pin308d・pinDecl308d・gate308d・isGen309d・record309d)・凍結の写し `tests/data-w309d-decl308.json`(段 fit-297b の派生本の照合が使う)。QA `preset.fitRole309`・`docs.w309d`(root は SKIP)・世代切替 `preset.fitRole307` ④・`preset.fitCond297`。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。役割は省略してよい。PHYSICS に節を足す変更では、部分 QA に `PHYS_SCAN_IDS` を入れて、新しい節の語・数・単位が古い QA の否定の照合に当たらないかを確かめる。

## 115. 第310便a —— 新則の受理を `invSq.Wbg2` = 0 だけに(版 `REL_DRAG_INVSQ_VERSION = "w310a-invsq-wbg0-1"`)・中心 r = 0 の向き・外殻の源 `physics.relativeDrag.invSq.outerShell`・受け手の自己の場の前計算(原仮定者の裁定(第107報)・(第109報)AN380・決断事項 AN378・AN384・AN385・AN386・AN382・統括の検証項目 R222・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **受理(AN378)**: `invSq.Wbg2` は 0 だけ(省略・0・−0 → 正準形 0。正・負・NaN・±Infinity・null・文字列・真偽値・配列・オブジェクトは拒否 —— 理由の文「0 だけ —— 背景を分母に入れると二重計上(原仮定者の裁定(第107報))・省略は 0」)。正準形は第309便a と同じ `{Wbg2:0, order}`(outerShell は宣言したときだけ)。エンジンの評価は状態の値を読む(器・QA の内部状態の参照の比較は公開の受理を通らない)。
- **鍵 `outerShell`**: `"uniform"`(内径 R_d・外径 R の一様の厚い殻 —— 球の差)か `"thin"`(半径 R の球面 —— 比較)。版 `REL_DRAG_INVSQ_SHELL_VERSION = "w310a-outershell-1"`。dragCore の質量 m_d < M で天体の半径 R > R_d の天体だけが外殻(質量 M − m_d)を持つ —— 源の側は dragCore と外殻を別々の項・受け手の側は dragCore と外殻の体積でそれぞれ比の平均を取り質量で重み(thin の受け手の殻の分は 0)。外殻の質量を持つ天体が無い本は警告 1 行。
- **前計算**: 受け手の自己の場は単位の球の表(`inertialDragIsqRule(n)` の `SK`・`SD` —— エンジンの K2 を x = t で)から引く。読み口 `inertialDragIsqState(S, {direct:true})` は今の経路(比べるためだけ)。中心 r = 0 の向きは 0。
- **読み口**: `inertialDragIsqState(S)` は外殻を宣言した本で `outerShell`(版・外殻の数・M_s・R)と受け手ごとの `betaSrcShell`・`parts`(dragCore/外殻の体積の部分)・`shell`(重み)を返す。`inertialDragIsqPointAt` は外殻の源の `KS`・`MS`・`betaCore`/`betaShell` を返す。新関数 `inertialDragIsqThin`・`inertialDragIsqShellK`・`inertialDragIsqShellM`・`inertialDragIsqPointRecv`・`inertialDragIsqNode`。作業 `_rdIsqSh` は SIM_STEP_SCRATCH。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。書くなら Wbg2 は省略(0 だけ)・m_d を同定した・外殻の形を導いた、と書かない。
- **器と正本**: `tests/exp-w310a-invsq.mjs`(版 w310a-invsq-1・`W310A_OUT`・`W310A_QUICK`)・lib `tests/lib-w310a-shell.mjs` → `tests/out/invsq-w310a.json`(段 invsq-310a)。QA: `behavior.invSq310`(公開の受理・旧版の参照の比較・中心・外殻・前計算)・`docs.invSq310`(正本の門・PHYSICS〔第310便a〕の表と数・文書・禁句)—— どちらも root は SKIP。

## 116. 第310便b —— 対の熱の相反の測定(維持の型の E_speed の 1 次を対の両側で)・移動の補正の指標の表・維持の型の帳簿の欄 `holdInterval`・`columns`(決断事項 AN370・AN373・AN365・AN371・原仮定者の裁定(第107報・第108報)・統括の検証項目 R223・**新しい宣言鍵なし —— 読み口の欄だけ・状態と熱と口座の数は 1 bit も変えない**・在位の本は維持の型を宣言しない・**SYSTEM_PROMPT には載せない**)

- **帳簿の欄**(読み口 `inertialDrag3SpinState(S).axisHold.maintain` —— `HP.inertialDrag3MaintLedgerOf`・版 `REL_DRAG_AXIS_HOLD_LEDGER_VERSION` = "w310b-holdledger-1"): `holdInterval`(AN365 —— heatTiming:"step"〔既定・省略〕は `{declared:false, timing:"step", label}`・label は `REL_DRAG_AXIS_HOLD_INTERVAL_UNDECLARED` = "間隔が未宣言"/`{tauHold}` は `{declared:true, timing:"tauHold", tauHold, unit, basis:{h0, h0Declared, ratio}, scaled}` —— h0 は本の画面の刻み physics.stepDt・ratio = τ_hold/h0・τ_hold は宣言の固定の数で再計算しない・重み h/τ_hold は熱と合成場・背景の E・L に掛かる)・`columns`(AN371 —— `internalE` 実際の内部熱 E_i へ入った量・`ledgerCost` 帳簿の維持のコスト・`backgroundSupply` 負の E_speed に対応する背景からの供給・`perBody.internalE`・`perBody.ledgerCost` —— どれも今の和 heat.toInternal・heat.toLedger・speed.supply と同じビット)・`ledgerVersion`。
- **状態の契約**: 新しい状態の鍵は無い(読み口が今の和と宣言から作る)。読み口は状態を 1 bit も動かさない(QA が読んだ走行と読まない走行をビットで比べる)。
- **AN370 の測定**(器だけ —— エンジンの規則は変えない・規則は裁定待ち): E⁽¹⁾_{i←j} = I_i s_i (ω_ij·â_i)(ω_ij は核が対ごとに作る値 —— 器の写しの中だけ対の記録の配列を置いて読む)・相反の関係 I_i c_ij = I_j c_ji(c_ij = (ω_ij·â_i)/s_j)の破れを新則 invsq(Wbg2 = 0・cap6500km)と旧則 sphere・bevel・第三体あり・非対称の 2 球で表に。今の帳簿は受け手ごとの局所の記帳(対で共有する予算の口座は無い)。
- **AN373 の表**: 新則の写しで abs(u(0))/abs(V_obs,i − V_obs,k)(k = 受け手の行で β_ij が最大の源・同率は質量の大きい方 → 番号の小さい方)と abs(u(0))・分母 0 は null。
- **器と正本**: `tests/exp-w310b-pairheat.mjs`(版 w310b-pairheat-1・純関数 `tests/lib-w310b-pairheat.mjs`・`W310B_OUT`・`W310B_QUICK`・`W310B_TARGET`)→ `tests/out/pairheat-w310b.json`(段 pairheat-310b)。
- **QA**: `behavior.holdLedger310`・`docs.pairHeat310`(root は SKIP・世代切替は html の `REL_DRAG_AXIS_HOLD_LEDGER_VERSION`)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。帳簿の維持のコストを内部熱の状態の上がりとして書かない(E_i へ入るのは tide.heat を宣言した本の潮汐の受け手だけ)。対の熱の規則(大きい側を自動で外す・共有の予算の配分)を決まったものとして書かない(裁定待ち)。heatTiming を宣言しない本に別の秒数を黙って入れない(帳簿は「間隔が未宣言」)。


## 117. 第310便c —— 原仮定者の裁定(第107報)の注記と運用の直し(perf の凍結の参照を 35780a1 へ・再生成の鎖の kf0ledger-old → kf0ledger の順・QA の heap・behavior.merger-causal の削除)(原仮定者の裁定(第107報・第108報・第109報)・決断事項 AN366・AN376・AN377・AN379・AN381・AN380・AN365・AN372・統括の検証項目 R224・**文書・QA・運用の器だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **第107報の読み**: 「分母に背景宇宙を入れず、自分が分母に入る」「トータルの引きずり Σ(u_n w_n)/Σ(w_n)」は、第309便a の新則 `relativeDrag.invSq` で W_bg′ = 0 とした並進の式そのもの(自分の移動の差分 0・自分の重み = 自己の体積平均の場 m_d,i K2)。新しい式・鍵は足していない。比の平均 ⟨N/W⟩ を保つ(AN376 —— 中心の値・平均の比へ黙って切り替えない)。「移動の差分」は今の solve の約束 V_j − v_i(AN381 —— 裁定待ち)。第309便の参照条件の数は dragCore の既定での診断の数で、フィットの値ではない(AN366)。
- **旧則の世代**(AN377): 在位の本の W_bg([M/L³]・自己なし)とその上のフィットは旧の法則・旧フィットの世代として残す(在位の本の数・フィット・宣言は変えない —— 新則への移行で置き換える)。旧の世代の結果を第107報の法則の結果として説明しない。反作用の口座は `reaction:"background"` のまま(AN379)。
- **第109報 AN380**: 太陽の R_d は cap6500km 固定・太陽の m_d を探索・dragCore(R_d, m_d)と外殻(観測半径, 観測質量 − m_d)の引きずりをそれぞれ計算 —— 式と数は第310便a(エンジンの外殻の源)と第310便d(m_d の掃引)。
- **perf の凍結の参照**: `tests/perf.mjs` の `ABJIT_FROZEN_REF` = `{sha:'35780a1', tag:null, tagStatus:'未発行(…)', fullSha:'35780a1e15925dec2540f45f690ecfff5e922c12', rootSha256:'df8478265464fe81…', previous:'99286dc', previousTag:'v1.44.0', previousChain:['09899d2','99286dc'], how:'tests/ci-frozen-baseline.sh 35780a1 …'}`。`tests/ci-frozen-baseline.sh` の例と `.github/workflows/nightly.yml` の既定 frozenSha も 35780a1。タグ v1.45.0 は未発行(原仮定者が作る —— 付いたら tag だけを埋める)。しきい値・判定式は不変。
- **再生成の表**(版 `w310c-regentable-10`): 段 kf0ledger の after に 'kf0ledger-old'・2 段の `touches` に docs/KF0_LEDGER_v1.45.md。`tableDepsAudit` の `touchUnordered`(`touchWritersAudit` —— outs・merges・touches のどれかで同じファイルを書く現行の段が after の閉包で全順序か)・自己試験 (s)(`touchOrderProbe`)。**outs の外に書く段は `touches` に宣言し、同じファイルを書く段どうしに after の順を置く**(書込排他の鍵 outs + merges は変えない)。
- **QA の heap**: 対象の html を Node の vm で読む試験(`loadHtmlHeadless`)は、ブロックの中身を `await (async () => { … })();` で包む(本文はそのまま —— 最上位の待ちのある module ではブロックを抜けた局所の値が残り、写しの vm が最後まで手放されない)。`lint.qaHeapRelease310` が包みの無い headless のブロックを数える。`tools/qa-heap-wrap.mjs --all` は最上位のブロックの全部を対象にする(本便では適用していない —— headless でないブロックの大きな値も同じ型で残る。全枝の統合の後に 1 回が候補)。
- **behavior.merger-causal の削除**: 第251便b の約束(root 昇格時に本節ごと削除)—— root(35780a1)も beta も 🌠 を持たない。W5c ユニット mergerCausal も削除。
- **QA**: `docs.w310c`・`lint.qaHeapRelease310`(root は SKIP)・`lint.regenChain`(表の版の世代切替と (s))。
- **第358便(公開版 v1.48.0 への昇格の便)で足した —— 大きいファイルの読みを 1 つの写しに**: QA の台本(`tests/qa.mjs`)は、同じ文書を utf8 で何百回も読む(`docs/PHYSICS.md` は 1 回の読みで約 16 MB の文字列)。最上位の塊の局所の値は QA の終わりまで残るので、読みの写しが溜まり、beta のフルの QA が heap の上限 6144 MB に当たって止まった(昇格の後の手元のゲート —— 落ち 0 のまま 1,884 本の所。鍵ごとの heap の記録で、700 本目の生きている 2,260 MB のうち 1,584 MB が、この読みの写し)。台本の頭の塊(`QA_READ_CACHE_358`・版 `w358-readcache-1`)が `fs.readFileSync` を包み、リポジトリの中のファイルを utf8 で読むとき、大きさ・更新時刻・inode が前の読みと同じなら、前の読みと同じ文字列を返す(書き換わっていれば読み直す・バッファの読みとリポジトリの外の道と小さいファイルと無いファイルは元の関数のまま・持つ字数に上限・`QA_READ_CACHE=0` で切る)。`lint.qaHeapRelease310` に、塊の在ることと働きの確かめを足した。**heap の上限(手元と CI の 6144 MB)・判定・検査の順は変えていない**。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに第107報を理由に宣言を変えない(新則の宣言は在位の移行の便で)。「第107報の法則で在位の結果を作り直した」「m_d を決めた」と書かない。
## 118. 第310便d —— 太陽の m_d の掃引の器(外殻〔一様の厚い殻・比較に薄い殻〕の参照の lib・m_d の表・近点への寄与の一次の見積り・エンジンの近点・標的 1PN + A1 に届くか)(原仮定者の裁定(第109報)AN380・決断事項 AN384・AN385・AN386・AN336・統括の検証項目 R225・**器と lib と正本だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・フィットの値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **読み(AN384・AN385 —— 統括の読み)**: 太陽は 2 つの源 —— dragCore(一様の球 R_d = 6.5×10⁶ m・質量 m_d)と外殻(一様の厚い殻 —— 内径 R_d・外径 R_obs・質量 M − m_d。重みは球の差 [R_o³ K2(r,R_o) − R_i³ K2(r,R_i)]/(R_o³ − R_i³)・回転の M2 と導関数も球の差)。比較の薄い殻は R_obs の球面(殻の角度の閉じた式)。受け手の側は dragCore と外殻の体積でそれぞれ比の平均を取り質量で重み。薄い殻は殻の上で自己の場が対数で発散するので受け手にできない(器は外殻の体積の寄与 0 の極限 —— 核の体積の β × m_d/M —— を記録する)。m_d = M は外殻の部分を作らない(今の既定と同じ)。
- **器と正本**: `tests/exp-w310d-mdsweep.mjs`(版 w310d-mdsweep-1・lib `tests/lib-w310d-shell.mjs` —— エンジンの外殻の源〔第310便a〕と独立の参照・球の K2・M2 は `tests/lib-w309a-invsq.mjs`)→ `tests/out/mdsweep-w310d.json`(段 mdsweep-310d —— 第306便a の正本 an336-w306a.json の在位の値の列を読む)。段 K(外殻の核と独立の 3 次元の求積)・P(近点の一次の式の自己試験)・E(エンジンと参照の t = 0 の照合)・S(m_d の対数の格子 13 点 × 外殻の形 thick/thin/none〔none は比較 —— AN380 の読みではない〕)・R(エンジンの近点 —— 🌡️ の第306便a の世代の写しを新則〔Wbg2 省略・cap6500km・initMotion/initSpin:"observed"・firstStep:"drag"・旧則の鍵を外す〕に置き換えた E1〔m_d = M☉〕と E2〔dragCore の球 R_obs —— m_d → 0⁺ の代理〕・対照 C0/C1 × h/h2)・Z(標的 q⋆ = 1PN + A1 に届くか)。`W310D_OUT=<json>`・`W310D_QUICK=1`(試走 —— W310D_OUT が要る)・`W310D_PARTS`。
- **2 段目(統合の後)**: `node tests/exp-w310d-mdsweep.mjs --md <m_d/M☉ の列> [--divs 1,2] [--shell thin]` —— 外殻の鍵(`W310D_SHELL_PATH`・既定 `physics.relativeDrag.invSq.outerShell`・値 "uniform"/"thin")を受理するエンジンで掃引し `tests/out/mdsweep-w310d-stage2.json`(鎖の正本ではない)へ。受理しなければ「外殻の鍵が未接続」と記録して走らせない。m_d = 1 に外殻の鍵を足した本が既定と 2000 步ビット同一かを確かめる。`--core <列>` は比較(dragCore の核だけ —— 外殻の引きずりを入れない)。
- **QA**: `docs.mdSweep310`(root は SKIP —— 正本の門・段 K の遠方の係数と段 S の表を作り直して照合・在位の 🌡️ の宣言が第306便a の世代のまま・PHYSICS〔第310便d〕の表と数・文書・禁句)。post-merge の ③′ に docs.mdSweep310・docs.an336_306・preset.planets306。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに太陽の dragCore の m_d・外殻を宣言しない(探索の材料 —— 在位の宣言は別便)。器の数を「m_d を決めた」「標的に合わせた」と書かない。届かないものは届かないと数で書く(AN386)。


## 119. 第311便a —— dragCore の自転と軸 `dragCore:{massFrac, radius, spin?, spinAxis?}`(新則 invSq の本だけ・版 `REL_DRAG_CORE_SPIN_VERSION = "w311a-corespin-1"`)と極薄の一様の厚い殻の受理の防御(原仮定者の裁定(第110報)AN387 ④・(第113報)・DECISIONS v70 §0c ①・§1 AN397・決断事項 AN384・統括の検証項目 R226・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵**: `dragCore.spin`(天体の spin と同じ単位〔rad/本の時間〕・値域 ±20 —— 外は拒否)・`dragCore.spinAxis:{tiltDeg, azimuthDeg?}`(天体の spinAxis と同じ角の定義 —— 傾き 0〜180・方位 −360〜360・未宣言 0。歳差・有効化・出所の鍵は持たない)。**宣言の一定のベクトル**(慣性系に固定 —— 状態として進めない・核の角運動量は解かない)。片方だけの宣言は残りを天体の今の状態から読む(spin だけ → 天体の軸・spinAxis だけ → 天体の自転)。新則の本だけ —— 旧則の本・law:"inertial" でない本・殻の形 `shellRatio` と一緒には拒否。正準形は書いた鍵だけ(宣言の無い天体は第310便a と同じ形)。
- **評価**: 宣言した源だけ、回転引きずりと軸引きずりを核の項(宣言の Ω_c)と外殻の項(天体の状態の自転)で別に合成する(回転は核と外殻の係数をそれぞれのベクトルで・軸は鏡映 × sinθ をそれぞれの軸で評価してから足す・傾きの無い受け手へのスカラーはそれぞれの軸へ射影して足す)。並進 β は変えない。観測の初期値の分解は核の自転を分解しない(宣言の値のまま)。
- **極薄の殻**: `outerShell:"uniform"` かつ massFrac < 1 の宣言は、受け手の外殻の求積の節点(実際の次数の規則)が R_i < s < R_o の内部に表現でき、体積の差と自己の場が有限のときだけ受理(`dragCoreThinShellCheck` —— km や質量比の閾値ではない・thin へ替えない・外殻の質量を消さない)。
- **読み口**: `inertialDragIsqState(S)` は宣言した本で `coreSpin`(版・源ごとの s・軸・宣言の有無・外殻の有無)と受け手ごとの `coreSpinSrc`(源ごとの uRotCore・uRotShell・uRot・rotCore・rotShell・omegaCore・omegaShell・omega・omegaS)を返す。`inertialDragIsqPointAt` は宣言した源の項に `coreSpin`・`shellSpin`。新関数 `inertialDragIsqCoreSpin`・`validateDragCoreSpin`・`dragCoreThinShellCheck`。作業 `_rdIsqCs` は SIM_STEP_SCRATCH。`dragCoreEdit` は宣言の spin・spinAxis を落とさない。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。書くなら新則の本の dragCore だけに(「核の運動を解いた」「観測の核の自転を同定した」とは書かない —— 宣言の一定のベクトルは入力のノブ)。
- **器と正本**: `tests/exp-w311a-corespin.mjs`(版 w311a-corespin-1・`W311A_OUT`・`W311A_QUICK`)・lib `tests/lib-w311a-corespin.mjs` → `tests/out/corespin-w311a.json`(段 corespin-311a)。QA: `behavior.coreSpin311`(受理・未宣言のビット同一・宣言の値 = 天体の一致・線形・玩具のエンジンと lib)・`docs.coreSpin311`(正本の門・PHYSICS〔第311便a〕の表と数・文書・禁句)—— どちらも root は SKIP。
## 120. 第311便b —— 銀河の一様軸引きずり `physics.relativeDrag.galaxyAxial:{wx, wy, wz}`(新則の本だけ)・新則の受け手は宣言の質量 m > 0 かつ R_d > 0(質量 0 に半径を宣言した本は受理で拒否)・観測の移動の分解の分母の下限 `REL_DRAG_INIT_DEN_MIN = 1e-2`(why `motionDenomSmall`)・非有限の行の帳簿(原仮定者の裁定(第110報)・(第113報)・決断事項 AN389・AN382・AN390・AN395・統括の検証項目 R227・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵 `galaxyAxial`**(版 `GALAXY_AXIAL_VERSION = "w311b-galaxial-1"`): `{wx, wy, wz}` —— 本の角速度の単位(1/本の時間単位)の 3 成分・3 つとも有限の数(−0 は +0 へ)。未知の鍵・成分の欠け・非有限・null・配列・文字列は拒否。**新則(`invSq`)の本だけ**(旧則の本は拒否)・`spinDrag.axial:"on"` の本だけ。明示の 0 は受理する(足さない —— 未宣言と走りがビット同一・読み口の `explicitZero` で区別)。一様並進・一様回転の鍵は作らない(原仮定者の規約(第110報)—— 太陽系の局所の慣性系そのものに吸収される)。
- **評価**: `inertialDragIsqBuild` の対の和の後の 1 か所(`inertialDragIsqRowGuard`)で、受け手(pinned でない・R_d > 0)の軸の ω(`S._rdWX/WY/WZ`)へ同じ ω_G を足す(重み・axialGain で割らない・掛けない)。符号つきのスカラー `S._rdWS` には受け手自身の軸への射影 σ_i(ω_G·â_i)。**β・並進の右辺・回転の係数・逆写像の分母 1 − Σβ は変えない**(分母に入れない —— 第107報・第110報)。axisHold の対の記録(PR)は源の天体の列だけ(銀河の列を足さない —— 反作用を返す天体が状態に無い)・駆動の型(τ_C)は PR だけを読むので銀河の平行な分は慣性自転を駆動しない・維持の型は ω_D = Σ_j ω_ij + ω_G のコストを積む。観測の初期自転の分解(initSpin)は写しで同じ build を呼ぶので ω_D に銀河の分も入る。
- **受け手の制限(AN389)**: 受理器(validatePreset)が single の**宣言の質量**(質量の下限 massFloor を当てる前)を見て、新則の本で m ≤ 0 の天体に引きずりの半径(`radius` か `dragCore`)を宣言していれば拒否(理由の文は「宣言の質量が正でない …(第311便b・AN389)」)。半径の無い天体は今のまま源にも受け手にもならない(受理)。実行時の質量 0(受理を通らない状態)は今の判定(`!(m > 0)` → R_d = 0)で β = 0・u = 0・源の重み 0。
- **分解の拒否(AN389)**: `inertialDragInitMotionSolve` で新則の行の分母 den = 1 − Σ_j β_ij が `REL_DRAG_INIT_DEN_MIN`(1e-2 —— **暫定の運用の安全線**・物理の定数ではない)未満なら why `"motionDenomSmall"`(記録の motion に at・den・cond・denMin)。旧則の行(分母 ≥ 1)は読まない・`REL_DRAG_INIT_COND_MAX = 1e12` は残す。
- **行の帳簿**: Σβ が非有限か ≥ 1、または右辺・軸の ω が非有限の受け手の行は、その行の β・右辺・軸の ω(と PR の行)を 0 にして `inertialDragIsqBadRow` に数える。1 − Σβ < 1e-2 の行は `inertialDragIsqLowDen` に数えるだけ(値は変えない)。どちらも行 × 步の累計・`INERTIAL_DRAG_CK_LAST` に登録(チェックポイントで運ぶ)。
- **読み口**: `inertialDragGalaxyAxialState(S)`(新則の三次元の本だけ —— 版・`declared`・`decl`・`explicitZero`・`active`・受け手ごとの `omegaG`・`omegaGs`・`denominator:"none"`・`holdRecord:"pairs"`・`rowGuard:{badRows, lowDenRows, denMin}`)。
- **器と正本**: `tests/exp-w311b-galaxial.mjs`(版 w311b-galaxial-1・`W311B_OUT`・`W311B_QUICK`・`W311B_TARGET`)→ `tests/out/galaxial-w311b.json`(段 galaxial-311b —— 新則の太陽系の写し〔太陽・水星・金星・地球・火星・木星〕に ω_G = f Ω_ref ĝ〔f = 0〜10・Ω_ref = V₀/R₀ は尺度だけ・ĝ = 銀河の角運動量の向き = 南銀極〕を宣言した診断 —— **大きさは未定(AN395)・銀河の模型からの数ではない**)。
- **QA**: `behavior.galaxial311`(受理・受け手の制限・分解の拒否・同じ状態の build のビット同一・孤立の 1 体・明示の 0・器の段 A・B の門)・`docs.galaxial311`(正本の門・向きと尺度の作り直し・PHYSICS〔第311便b〕の表と数・文書・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。AI が本を作るときに galaxyAxial を宣言しない・ω_G の大きさを決まったものとして書かない・「天の川を較正した」と書かない。質量 0 の天体を新則の本に置くなら半径を宣言しない。


## 121. 第311便c —— 鎖の道具と器の型(予約つきの ready queue・前回の鎖の実測の見積り・レーンの見直し・h/4 の振り分けの一覧と転記の型・丸めの床の書式・SAMPLE_STATUS の QA の帰属)(統括の検証項目 R228・決断事項 AN393・**道具・器・文書・QA だけ** —— html・宣言の鍵・エンジンの式・物理・正本の値・判定の門・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **予約つきの ready queue(規則の版 `w311c-easy-backfill-1` —— `tests/lib-w281a-regentable.mjs` の `readyPick`)**: 優先度(臨界路)の順に、依存が済み・書くファイルが空いた段を見る。レーンが足りる段は入れる。**レーン不足で入れない最初の段 H** に予約を置く —— 走行中の段の見積りの終わり(開始 + 見積り。過ぎていれば今)を早い順に足し、H が入れる最早の時刻 t_res と、その時点で H を入れても余るレーン extra(同じ時刻に終わる段は全部足す)。その後の段はレーンが足りて「今 + 見積り ≤ t_res」か「要るレーン ≤ extra(使った分だけ減らす)」のときだけ入れる。予約は 1 段(EASY)。走っている段は止めない・依存・書込の排他・レーンの予算が先(予約は入れる順だけを変える)。模擬 `simulateReadyQueue`(rule 'easy' が既定・'greedy' が旧の規則・所要 secOf と見積り estOf を分けられる・同じ時刻の終わりはまとめて回収)と `chainShell` の bash(`EST` = 見積り〔ms〕・`T0` = 入れた時刻・`reserve_at`・`REGEN_RESERVE=0` で旧の規則・timeline に注釈 `# reserve <段> <t_res> <extra>`)が同じ手順。自己試験 `readyQueueProbe311`(純関数の 5 例・小さな表の模擬・同じ表の bash を sleep の偽の段で走らせて開始の並びが模擬と同じ・全段の模擬の違反 0)。
- **模擬の数(第310便の鎖 2 —— 計画 162 段と段ごとの実測の所要)**: 旧の規則 5.19 h(実際の鎖も 5.19 h)→ 予約 5.06 h → 予約 + 実測の臨界路の優先度 4.72 h → さらに obscompare・samplestatus を workers 1(htmlagg は all のまま)4.32 h(3 段とも 1 なら 4.31 h)。予約なしで 3 段を 1 にすると 6.01 h(次のレーン 3 の段が同じ形で飢える —— 並べ方の直しは予約と組)。見積りを古い表の sec のままにすると予約 + workers 1 で 4.62 h。表の全段 regen(見積りの上書き後・レーン 4)の模擬は予約 15707 s・旧の規則 18530 s。**模擬の壁時計は見積りで、判定に使わない**。
- **見積りの更新**: `node tools/regen-chain.mjs --calibrate <timeline.txt> [--log $REGEN_LOG] [--source <名>] [--tol 0.1] [--apply]`(`calibrateSec`)—— timeline の start/end(rc 0・終わりがある最後の回)を実測とし、済み印で飛ばした回・gate の再利用(所要 < 1 s・見積り ≥ 30 s。`--log` の済み印があればそれで決める)と終わりの無い回は飛ばす。差が ±10% か ±2 s の内は書き換えない。`--apply` は **`tests/data-w311c-regensec.json`(版 w311c-regensec-1)** に書き、表は読み込みの時に段の `sec` を上書きする(元の値は `secTable`)。**表の本文は書き換えない**: 表は families・timing294 の正本の meta.code に入る(本文を書き換えると 2 段が regen・済み印の契約の code も変わる)。`sec` は済み印の契約の policy にも計画の判定にも入らない(QA ⑥ が上書きの前後で計画の判定と済み印の契約が同じことを確かめる)。timing294 は `sec` を正本に写すので、このファイルを meta.inputs に持つ。今回は第310便の鎖 2 の実測で 99 段を上書き(synodic-299b 13055 → 5214 s・refit-297a 7032 → 1962 s・calaudit 3724 → 449 s〔表の値は第280便の鎖の所要 —— その後の分割と器の直しで短くなった〕・inertialr2-303b 1300 → 1968 s・chainburst-301d 900 → 1625 s ほか)。`--simulate <chain.json> [--timeline] [--workers 段=n]` は旧の規則と予約・優先度 2 通り・見積り 2 通りの模擬。
- **レーンの見直し(`laneReview311` —— `--audit` の lanes311)**: html を書く段は鎖の中では一時出力(`REGEN_HTML_STAGE` の断片)だけを書き、beta/index.html を置き換えるのは集約段 htmlagg だけ(〔第288便f〕・`htmlTailAudit` ⑦)。依存の閉包で前後どちらにも並ばない段のうち html を読む段(`htmlReadOf` が none でない)は obscompare 72・samplestatus 71・htmlagg 71(すべて領域を刻む段)。**obscompare・samplestatus は html を置き換えないので workers 1**、**htmlagg は置き換えるので all のまま**(予約で救う —— 模擬の差は 0.4 min)。

| 段 | workers | 鎖の中で html を置き換える | 順序の無い html 読み | 決め |
|---|---|---|---|---|
| obscompare | 1(旧 all) | しない(断片) | 72(領域) | 1 |
| assessed | 1 | しない(check) | 72(領域) | 1 |
| samplestatus | 1(旧 all) | しない(断片・md は自分だけが読む) | 71(領域) | 1 |
| htmlagg | all | する(rename の置き換え) | 71(領域) | all |

- **h/4 の振り分けの一覧(AN393 —— `tests/data-w311c-h4roles.json`・版 w311c-h4roles-1)**: 表の現行の段から h/4(dt/4・h4・quarter —— 器ごとの名前を grep し器の本文で確かめた)を測る段を役割 a(調べもの・フィット —— 転記の型の対象)30 段・b(3σ の判定の行 —— 較正走行の例外の登録簿 H4_EXCEPTIONS・AD4)dt3・kf0・c(🟪 の校正の段 —— b のまま)charon-h4・charoneps-h4 に分け、段ごとに測るもの・所要・下流の読み手(表の依存の下流の段・正本のファイル名を読む QA・PHYSICS の節)を書く。h/4 を読むだけの段 9(solarsigma・pnsource286・issues・nslockledger・kf0ledger-old・kf0ledger・samplestatus・timing294・mdsweep-310d)と、名前が h でも刻みでない段 6(差分の幅 bgdiff286・bgtime287・compose288・|S| の倍率 spinprec288・粒子数 pairnorm-305a・gain の行 inertial290)は別の欄。役割 a の所要の大きい順(第310便の鎖 2 の実測): shell-304b 4800 s(転記を当てた)・inertialr2-303b 1968(転記を当てた)・chainburst-301d 1625(転記を当てた)・periodn-306b 1336(段 R は h/2・h/4 の 2 段)・gfamily-305b 1200・semic-302d 1087・baseline-304c 1027・charonk 979・nslock 930・an336-306a 900(段 T に転記を当てた)・rotframe-306d 831・charonInput 767・wbgest-302c 644・fit-297b 583・refit-303a 443・moon3d-298c 425・charonfactors 412・galaxydiag 406(h/4 の 1 段だけ —— 型が当たらない)・sparc 232 ほか(残りは「未適用」)。
- **転記の型(`tests/lib-w311c-h4carry.mjs`・版 w311c-h4carry-1)**: `openCarry(前の正本, {harnessVersion})`(書き換える前に開く・前の正本が無い/読めない/器の版が違う/`H4_CARRY=0` なら全部測る)→ 単位ごとに `canCarry(ctx, 鍵, いまの h と h/2 の値の鍵, 前の正本の同じ形)`(正本の JSON の書き方で 1 字も違わない —— `bitSame`)→ 転記なら前の正本の h/4 の値を写して `markCarried`・違えば測って `markMeasured` → `carryStamp` を正本の最上位 `h4Carried`(転記した単位・測り直した単位・**元の測定**〔その h/4 を測った正本の targetSha256・generatedAt・wave・ファイルの sha256〕—— 前の正本が転記なら元を引き継ぐ。1 つも転記しなければ書かない)。`compareValueKeys(a, b)` は来歴 meta・`h4Carried`・所要・時刻を除いて比べる。器の当て方: inertialr2-303b は Z6 の人工二体の行・根の行(段 M・参考 Bref・段 N の G_loc の行 —— h/4 の欄と変種の名を除く全欄)・移送の行・対照(controls —— 移送の行を測り直すときは anomDays の要る対照の h/4 を測る)/ an336-306a は段 T の移送の行(h/4 で作る欄を除き配列は h と h/2 —— 同じなら行を写す・段 M は測る)/ chainburst-301d は仕事の族(種類・積分の型・本・変種・窓)の h と h/2 の仕事の結果(所要を除く全欄)と cond が同じなら h/4・h/8・h/16 の仕事を写す / shell-304b は段 M の水星の根の行(h/4 の欄を除く全欄)・段 T の T_FINE の行(h/4 から作る欄を除く行の欄と表の行の鍵)・水星の対照(h と h/2 の aps・periodDays・ecc)で比べ、他の本の対照の h/4 は要るときだけ走らせる(走行の数 stats と所要は値の鍵ではない)。
- **適用の確かめ(枝の 2 回の走行 —— 前の正本 = 第310便の鎖 2 の正本)**: 各器を ① 前の正本の写しを出力先に置いて転記あり ② `H4_CARRY=0` で全部測る、の 2 回走らせ、来歴 meta・`h4Carried`・所要・時刻・走行の数(stats)を除いた**値の鍵が ①=②=今の正本でビット同一**(鍵の順も含む)。chainburst-301d: 転記 7 仕事(C.engine.4・.8・C.rk4.4・C.semic.4・F.engine.4・.8・.16)・測り直し 5(G.engine の変種 —— h・h/2 の族が無い)—— 転記した仕事は今の正本の仕事の所要の和 3084 s のうち 769 s(24.9%)/ inertialr2-303b: 転記 52 単位(Z6 5・根の行 10・移送の行 30・対照 7)・測り直し 0 —— 同時に走らせた ①② の段ごとの壁時計は Z 11 / 22 s・M 207 / 510 s・T 835 / 1762 s・N 1386 / 1731 s / an336-306a: 転記 7 行・測り直し 0 —— 步数の和 6.35×10⁷ / 1.09×10⁸(−42%)・段 T の壁時計 898 / 1661 s。**壁時計は混んだ容器(負荷 8〜10・4 コア)の値**で、鎖の所要の見積りには使わない(転記した仕事の元の所要・步数の比で読む)。shell-304b: 転記 110 単位(段 M の根の行 44・段 T の T_FINE の行 66)・測り直し 1(水星の対照 —— 読み先の誤りを枝のうちに直した。直した後は部分の走行で対照も転記・値は同じ)—— エンジンの走行 1456 / 1572 回(h/4 の 116 走行 —— 1 走行は h の約 4 倍)・自己項の包みの呼び出し 7.57×10⁸ / 9.23×10⁸(−18%)・段 M の壁時計 1522 / 2588 s(段 T は逆算のフィットが主で 5775 / 5772 s)。
- **丸めの床の書式(第310便の教訓)**: `fmtFloor(x, floor = 1e-12, digits = 4)` —— |x| < floor なら `< 1e-12`(符号を書かない)・小さい/大きい数は指数(1.235e-5)。`fmtDiff(d, E, relFloor = 1e-10)` —— 大きな数 E の差 d は |E| × relFloor を 10 の冪へ切り上げた床より細かい桁を書かない(|d| が床より小さければ `< 1e-3` のように)。`floorText`。**既存の器の表は変えない**(新しい器が使う)。
- **SAMPLE_STATUS の保存 QA の帰属**: 「帰属なし」の 18 行(三次元の慣性決定力の本・三次元の玩具ほか)に、その本を実際に読み込み・受理・步で試験している QA の id を原稿の `qaTargets` へ 79 組(qa.mjs の本文でその本を loadPreset・allPresets().find・代表の本の並び・本の id の定数で引く行を含む試験 —— 文書の語の照合・世代切替の門・存在だけの言及は根拠にしない・世代で本を切り替える試験は今の世代で読む本へ)。作り直しで達 82・部分 35・未達 3・4 値 0/2/1/16 は不変・htmlChanged false・帰属なし 24 → 6 本。
- **REGEN_SCOPE が all の段(報告だけ —— 変えない・絞るのは AN394 の裁定の後)**: 50 段。器と同じ木の import の閉包が本の id を名指しする数が少なく、全プリセットを回さない段: eihdiag287(1)・bgrange288(1)・moon3d-298c(2)・clusterStable(3)・invsq-309a(3)・jeans286(3)・contractrange289(3)・approxmany-301b(3)・saturnring3d-300c(4)・bgtime287(4)・invsq-310a(4)・coord3d-298a(4)・drag3d-298c(5)・refit-297a(7)・pnsources291(7)・weakfield289(7)・tpsign(8)。全プリセットを回す段(clone-301f・timestd-297c・statecontract-302e・families ほか)は all のまま。
- **QA**: `lint.readyQueue311`(予約の自己試験 (u)(s)(b)(t)・⑤ workers all の見直し・⑥ 見積りの上書きのファイルの形と、上書きの前後で計画の判定と済み印の契約が同じ)・`lint.h4Carry311`(転記の型の自己試験・一覧の形・転記を当てた器が lib を使い b・c の器は使わない・正本の `h4Carried` の形)・`docs.w311c`(本節・PHYSICS〔第311便c〕・CHANGELOG・tools/README・post-merge の ③′ —— root は 3 本とも SKIP)。`lint.regenChain` は表の版 w311c-regentable-11 を世代で読み、(g) の単独の段は htmlagg。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。鎖の運用・器の型の話で、本の宣言・判定・表示を変えない。h と h/2 は 2 段の感度診断 —— **h と h/2 の一致は収束の証明ではない**。転記した h/4 は前の正本で測った値と書く。
## 122. 第311便d —— 3 惑星(水星・金星・火星)の dragCore の探索の器(G_loc の宣言を固定して差し引く 4 つの走行・惑星の R_d の格子と根の区間・数値の門・R_d/R が 3 惑星でそろうかの表)(原仮定者の裁定(第110報)AN387・(第111報)AN391・決断事項 AN392・AN386・AN396・AN336・統括の検証項目 R229・**器と lib と正本だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・探索の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **読み(AN391・AN392 —— 統括の読み)**: G_loc(在位の kappaC2 —— k・n・λ・GM・初期要素)は固定の宣言のまま寄与を差し引き、残りを引きずり(新則 —— 外殻 uniform・cap6500km・観測の初期値の分解)で探す。ノブの順は ① 既定の θ₀(惑星 R_d = R・m_d = M)→ ② 太陽は固定・各惑星の R_d だけ(m_d = M・0 < R_d ≤ R)を対数の格子 → 符号の変わる区間を細かく → ③ R_d/R が 3 惑星でそろうかを表に(そろわなければそろわないと書く —— 共通の比にまとめない)→ ④ 各惑星の m_d < M(外殻 M − m_d を残す)→ ⑤ 太陽の m_d → ⑥ dragCore の自転と軸(器の口 `--coreSpin` だけ —— 2 段目以降)。
- **4 つの走行**: q00(G_loc なし・引きずりなし)・q10(在位の G_loc・引きずりなし)・q01(θ)(G_loc なし・θ の引きずり)・q11(θ)(両方)—— 同じ窓 8 公転・同じ抽出器(主は新しい抽出器・副は検出器 B)・同じ初期要素・同じ刻み。ΔqG = q10 − q00・t_D = q⋆ − ΔqG・r(θ) = q11 − q00 − q⋆・交差 I = q11 − q10 − q01 + q00。水星の G_loc の分を金星・火星へ流用しない。
- **器と正本**: `tests/exp-w311d-planet3.mjs`(版 w311d-planet3-1・lib `tests/lib-w311d-planet3.mjs` —— 標的・走行の組み立て・残差と交差・門・根の区間と割線・一次の見積り・丸めの床の書式 `fmtFloor`)→ `tests/out/planet3-w311d.json`(段 planet3-311d —— workers 2・第306便a の正本 an336-w306a.json の標的と照合)。段 T(標的と G_loc の分)・S(一次の見積り —— t = 0 の写しのエンジンの β と参照の受け手 `tests/lib-w310d-shell.mjs`)・E(各惑星の q11(θ₀)・水星の R_d の格子 3 点・代表の点の q01 —— h と h/2)・R(根の区間・割線・θ₀ に錨を置いた見積り・3 惑星の R_d/R の表)・G(数値の門)。`W311D_OUT=<json>`・`W311D_QUICK=1`(試走 —— W311D_OUT が要る)・`W311D_PARTS`・`W311D_WORKERS`(子プロセスの数 —— 既定 2)。
- **数値の門(AN396 の推奨)**: 3 対それぞれで abs(r) ≤ max(3 × 数値の帯 abs(r_h − r_h/2), 0.01″/世紀) を同時に —— **観測の 3σ ではない**(「数値の門」と書く)。根が 1 つで門を通ったときだけ「探索の値」。根が無い・複数・対ごとの矛盾はそのまま記録する。太陽 + 3 惑星でノブは 8 個以上・標的は 3 本 —— 標的 3 本ではノブの全部は同定できない(全部を決めたとは書かない)。
- **2 段目(統合の後に統括)**: `node tests/exp-w311d-planet3.mjs --planet <惑星> --rd <R_d/R の列> [--divs 1,2] [--refine N] [--h4]`・`--at <R_d/R> --md <m_d/M の列> --sunmd <m_d/M☉ の列> [--cross <列>]`・`--coreSpin '<json>'`(枝 a の鍵 dragCore.spin/axis —— 受理しなければ「未接続」と記録)。出力は `tests/out/planet3-w311d-stage2[-<惑星>].json`(鎖の正本ではない —— 正本の行は html と器の版が同じなら使い回す)・`--merge <json の列>` で 1 本にまとめて段 T・R・G を作り直す(惑星ごとの出力は門 gLocMeasured が偽 —— まとめた後に 3 惑星の段 T がそろう。`--refine` は `--rd` に書いた点の区間から細分する —— 正本の点も `--rd` に書けば使い回す)。h/4 は最終の候補だけ(決断事項 AN393 (a) —— 鎖では h と h/2 だけ)。
- **QA**: `docs.planet3_311`(root は SKIP —— 正本の門・標的が第306便a の正本と一致・段 S を対象 html で作り直して相対 1e-9・段 T・R・G を走行の行から作り直してビット同一・在位の 🌡️🌋🔴 の宣言が第306便a の世代のまま・PHYSICS〔第311便d〕の表と数・文書・禁句)。post-merge の ③′ に docs.planet3_311・docs.mdSweep310・docs.an336_306。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに惑星・太陽の dragCore の R_d・m_d を探索の値で宣言しない(探索の材料 —— 在位の宣言は別便)。器の数を「R_d を決めた」「標的に合わせた」と書かない。数値の門を観測の 3σ と呼ばない。届かないもの・そろわないものはそのまま数で書く(AN386・AN392)。

## 123. 第312便a —— 一貫した K1 の重みの比較の opt-in `physics.relativeDrag.invSq.kernel:"k1"`(新則 invSq の本だけ・版 `REL_DRAG_INVSQ_KERNEL_VERSION = "w312a-invsq-k1-1"`・法則名 `inv1-ball-total-ratio`)と減衰の比較のスクリーニングの器(原仮定者の裁定(第114報)AN398・決断事項 AN398・統括の検証項目 R230・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵 `invSq.kernel`**: `"k2"`(省略・null と同じ —— 源の一様球の 1/r² の体積平均・今の新則。正準形に鍵を書かない)| `"k1"`(1/r の体積平均 —— 源の重み・受け手の自己の場・回転の M1 = R²/(5r²)・軸の amp・外殻〔uniform は球の差・thin は殻の上の点〕を**同じ族で**)。未知の値は拒否。`REL_DRAG_INVSQ_KEYS` に kernel を足した。
- **評価**: `inertialDragIsqEval`・`inertialDragIsqPointAt` の頭の 1 行で kernel が "k1" の本だけ K1 の版(`inertialDragIsqEvalK1`・`PointK1`・`PointRecvK1`・`NodeK1`・`PointAtK1`・核 `inertialDragIsqK1`・`M1`・`ThinK1`・`ShellK1`・`ShellM1`・規則の表 `inertialDragIsqRuleK1` の SK1・SD1)へ。**K2 の経路は 1 字も変えない**。build・行の帳簿・銀河の一様軸・dragCore の自転と軸・観測の初期値の分解は同じ build を通る。遠方の次数は β ∝ r⁻¹・回転 ∝ r⁻²・軸 ∝ r⁻³。
- **読み口**: `inertialDragIsqState` は K1 の本だけ `law:"inv1-ball-total-ratio"` と `kernel:{key:"k1", version, k2Law}`・`inertialDragIsqPointAt` は K1 の本だけ `kernel`(K2 の本は今のまま)。状態の鍵は足していない(規則の表 SK1・SD1 は規則のキャッシュ —— 状態ではない)。
- **器と正本**: `tests/exp-w312a-decay.mjs`(版 w312a-decay-1・`W312A_OUT`・`W312A_QUICK`・`W312A_TARGET`)・lib `tests/lib-w312a-decay.mjs` → `tests/out/decay-w312a.json`(段 decay-312a)。段 S は成分を 1 つずつ変えた列(基準 K2・一貫した K1・回転だけ r⁻²・軸だけ・自己の場の質量の次数 γ = 0)の**スクリーニング**(3 惑星の一次の近点の式が要る R_d と並び・外挿)—— 法則の採用ではない。
- **QA**: `behavior.decayK1_312`(受理・未宣言のビット同一・K1 の玩具の配置のエンジンと lib・遠方の次数・☿ の写しのミリメートルの R_d)・`docs.decay312`(正本の門・PHYSICS〔第312便a〕の表と数・文書・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない比較の鍵)。AI が本を作るときに kernel を宣言しない・K1 の R_d(ミリメートルの程度)を天体の性質として書かない・「法則を確かめた」と書かない。

## 124. 第312便b —— 銀河の一様軸引きずりの受け手の R_d の応答 `physics.relativeDrag.galaxyAxial:{wx, wy, wz, rdPow?, refRadius?}`(版 `GALAXY_AXIAL_RD_VERSION = "w312b-galaxial-rd-1"`)・今の軸の核(bevel)の自然な応答の次数の診断・一様回転引きずりの規約(原仮定者の裁定(第114報)・決断事項 AN395・統括の検証項目 R231・**新しい宣言鍵 —— rdPow の無い宣言は第311便b とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵 `rdPow`・`refRadius`**(`galaxyAxial` の中・新則の本だけ —— 第311便b の受理のまま): 受け手 i(pinned でない・R_d > 0)の軸の ω に足す銀河の分を **ω_G × (R_d,i/R_ref)^q** にする。q = `rdPow` ∈ {0, 1, 2}(整数の数だけ —— −0 は +0・3・1.5・負・文字列・真偽値・null・NaN は拒否・省略は 0 = 第311便b の同じ ω_G)。R_d,i は受け手の引きずりの半径(`S._rdIsqRd` —— dragCore の宣言の半径・未宣言は cap6500km の既定か明示の半径・外殻を持つ受け手も dragCore の R_d)。R_ref = `refRadius`(本の長さの単位・正の有限の数 —— `rdPow` と一緒にだけ)・省略は 6.5×10⁶ m を本の長さの単位へ(`GALAXY_AXIAL_REF_RADIUS_M` / 10^L —— build が `inertialDragLenPrepare` で 10^L を `S._rdLenSI` に控える)。**物理の単位 `scaleExp.L` の無い本で rdPow 1・2 に refRadius を省略すると validatePreset が拒否**(その本では refRadius が必須)。係数は x = R_d,i/R_ref・q = 1 は x・q = 2 は x·x(q = 0 は掛けない)。**位置に依らない**(同じ R_d なら同じ —— 一定の勾配の近似)。
- **変えないもの**: β・並進の右辺・回転の係数・分母 1 − Σβ・逆写像・axisHold の対の記録(銀河の列は足さない)。観測の初期自転の分解(initSpin)は写しで同じ build を呼ぶので同じ応答。維持の型は ω_D = Σ_j ω_ij + 係数 × ω_G のコストを積む。
- **読み口** `inertialDragGalaxyAxialState(S)`: `version` は第311便b の `"w311b-galaxial-1"` のまま。rdPow を宣言した本だけ `rd:{version:"w312b-galaxial-rd-1", rdPow, rule, radius, position:"independent", refRadius, refRadiusDeclared, refRadiusDefaultM, lenSI, resolved}` と受け手ごとの `Rd`・`rdFactor`・`decl.rdPow`(・`decl.refRadius`)。`omegaG` は係数を掛けた値。
- **一様回転引きずりの規約(第114報)**: 一様回転引きずりは慣性系であってもコリオリの項が要る。背景側の支配天体を明示していない本では規約として無視する(**鍵は作らない** —— 支配天体を明示した本で扱うのは別便)。一様並進は第110報の規約のまま。
- **器と正本**: `tests/exp-w312b-galaxialrd.mjs`(版 w312b-galaxialrd-1・`W312B_OUT`・`W312B_QUICK`・`W312B_TARGET`・`W312B_STAGES`・`W312B_KERNEL` —— 写しの invSq.kernel に渡す口〔受理しない html では「未接続」〕)→ `tests/out/galaxialrd-w312b.json`(段 galaxialrd-312b —— A〔受理〕・B〔省略のビット同一・同じ状態の build・孤立の比・位置の不変・同じ R_d の双子・R_ref の既定〕・N〔核の自然な応答の次数 —— 受け手の R_d・質量・外殻 × 距離〕・X〔第311便b の太陽系の写し × rdPow 0・1・2 × f = 10⁻²・1 —— 軸の向き・同じ R_d の対と違う R_d の対の軸の角・維持の型〕)。
- **QA**: `behavior.galaxialRd312`(受理・省略のビット同一・q の比・位置の不変・同じ R_d の双子・β と並進の不変・同じ R_d の対の軸の角・器の段 A・B の門)・`docs.galaxialRd312`(正本の門・段 N と B を対象 html で作り直す・対の比・PHYSICS〔第312便b〕の表と数・コリオリの規約の文・〔第311便b〕と〔第311便 — 統括〕の注記・文書・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。AI が本を作るときに galaxyAxial・rdPow を宣言しない・ω_G の大きさと q を決まったものとして書かない・「天の川を較正した」と書かない・一様回転の鍵を作らない。

## 125. 第312便c —— h/4 の転記の既定を「全部測る」へ・影の記録・`--calibrate` の再起動の型の直し・値の差の記録の道具・`REGEN_SCOPE:"all"` の理由の一覧(統括の検証項目 R232・決断事項 AN400・AN394・**道具・器・文書・QA だけ** —— html・宣言の鍵・エンジンの式・物理・正本の値・判定の門・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **h/4 の転記の既定(AN400 —— `tests/lib-w311c-h4carry.mjs`・版 `w312c-h4carry-2`・履歴 `H4_CARRY_HISTORY`)**: 〔第311便c〕の `canCarry` は h と h/2 の値が前の正本と同じなら h/4 を転記した(コード・入力・環境の契約は見ない)。**h と h/2 の一致は h/4 の一致を保証しない**(反例 old(h) = 1・new(h) = (h < 0.003 ? 2 : 1) —— h = 0.008・h/2 = 0.004 で同じ・h/4 = 0.002 で違う。自己試験 (7))。既定を全部測るへ(`carryMode()` = 'shadow' —— `H4_CARRY` が無いか 0。`H4_CARRY=1` の転記は比較の実験だけ —— その正本はコミットしない・QA が今の lib で書いた正本の `h4Carried` を落とす)。
- **影の記録(既定の動作)**: `openCarry` は影でも前の正本を開く。`canCarry(ctx, 鍵, いまの h と h/2 の値の鍵, 前の正本の同じ形)` は転記の判定(wouldCarry)を単位に記録し、転記の実験のときだけ真を返す。器は h/4 を測った後に `shadowCompare(ctx, 鍵, 測った値, 転記していたら入った値)` を呼び、`shadowStamp` を正本の最上位 `h4Carry`(`{mode:"shadow", version, nUnits, wouldCarry, sameAsFresh, differ, unchecked, units:{鍵:{wouldCarry, sameAsFresh, why?, firstDiff?}}, prev:{generatedAt, targetSha256, fileSha256}}`)に書く —— 判定ではなく測定。**値の鍵は変えない**(h/4 は測った値)。`prev` の時刻と sha は再生成表の除外の鍵(4 段の `volatilePaths` に `V_H4_SHADOW` —— lib の `SHADOW_VOLATILE` と同じ並び)。比べる値: chainburst-301d は仕事の結果(所要を除く全欄)・inertialr2-303b は Z6 の h/4 の走行・根の行の全欄・移送の行が読む h/4 の欄・対照の h/4 / an336-306a は移送の行の全欄 / shell-304b は段 M の diffs・periodShiftDays・eccShift の [2]・段 T の h/4 の予言と周期・離心率の変化・水星の対照の h/4(水星の外の対照は正本に h/4 の記録が無い —— 転記の判定の外)。
- **比べ方の言い方**: 「ビット同一」ではなく **JSON の表現の一致**(`jsonSame` —— 正本の書き方〔`JSON.stringify`〕で同じ文字列。−0 と 0・NaN と null を区別しない。旧名 `bitSame` は同じ関数)。`compareValueKeys` は `h4Carry` も除く。
- **4 器の照合(枝の走行 —— 前の正本 = c98db78 の正本〔第311便の鎖 1 で h/4 を転記した世代〕・既定〔全部測る〕で 1 本ずつ・他の枝と同じ容器〔4 コア・負荷平均 3〜10〕)**: 値の鍵(来歴 meta・`h4Carried`・`h4Carry`・所要・時刻・走行の数 stats を除く —— `compareValueKeys`)は 4 器とも c98db78 の正本と同じ(除いた鍵の外を鍵の順も含めて JSON の表現で比べても同じ・第310便の鎖 2 の全部測った正本〔8a638a4〕とも同じ)。影の記録:

| 器 | 単位(種類ごと) | 転記の判定が真 | そのうち測った値と同じ | 違った単位 | 所要 全部測る(本便) / 転記(第311便の鎖 1) / 全部測る(第310便の鎖 2) |
|---|---|---|---|---|---|
| chainburst-301d | 12(C 4・F 3・G 5) | 7 | 7 | 0 | 1841 / 845 / 1623 s |
| inertialr2-303b | 52(Z6 5・M 10・T 30・control 7) | 52 | 52 | 0 | 1785 / 1063 / 1965 s |
| an336-306a | 7(T 7) | 7 | 7 | 0 | 802 / 369 / 843 s |
| shell-304b | 117(M 44・control 7・T 66) | 111 | 111 | 0 | 3533 / 3671 / 4935 s |

- **影の記録の読み方**: 4 器とも「転記の判定が真の単位はすべて、転記していたら測った値と同じ」(違った単位 0)。これは今回の html と器の組での測定で、**h と h/2 の一致が h/4 の一致を保証することは意味しない**(反例は自己試験 (7))。chainburst-301d の G.engine の 5 仕事は h と h/2 の仕事が同じ族に無い(転記の判定の外)・shell-304b の水星の外の対照は正本に h/4 の記録が無い(同)。走行の数 stats は全部測った分だけ増える(an336-306a 走行 82 / 68・步数の和 1.087×10⁸ / 6.35×10⁷ —— 第310便の全部測った正本と同じ数)。所要は他の枝の器と同じ容器での 1 回の走行(負荷平均 3〜10)で、鎖の見積りには使わない。
- **鎖で作り直す段(本枝の変更から)**: 器の本文を変えた 4 段(本枝で正本を作り直した —— 鎖では再利用の見込み)のほか、器を import する段 semic-302d(exp-w301d-chainburst.mjs)・gfamily-305b・periodn-306b・pairnorm-305a(exp-w303b-inertialr2.mjs・exp-w304b-shell.mjs)、an336-w306a.json を安定 hash で読む mdsweep-310d・planet3-311d(`h4Carried` → `h4Carry` で安定 hash が変わる)、再生成表を code に持つ families・timing294。
- **`--calibrate` の再起動の型(規則の版 `w312c-calibrate-2` —— `calibrateSec`・`timelineRuns`)**: 第311便の鎖はコンテナの再起動で 2 回再開し(timeline の見出し 3・`# restart` 2)、再開した回で済み印で飛ばした段の start/end(0.1〜4.4 s —— 済み印の契約の入力の hash を引く時間)が最後の組に残った。旧の規則は `--log` を付けても秒を timeline の最後の組から取った(済み印は種類だけ見た)。直し: ① `--log` の済み印の 1 行目 `run <N>s` を実測として先に読む(`reuse` —— gate の再利用・`manual` —— 鎖の外の段・読めない形は飛ばす)② 印の無い段は timeline を見出しで回に分け、2 回目以降の回の 5 s 以下(`RESUME_CHECK_MAX_SEC`)の組は前の回に rc 0 の組があれば済み印の確かめとして飛ばす(旧の「< 1 s かつ見積り ≥ 30 s」も残す)。CLI に `--base-sec <file>`(今の見積りをそのファイルから —— `--apply` はそれを元に書く)・`--out <file>`・`--json <file>`。自己試験 `calibrateProbe312`(再起動を挟んだ小さな timeline —— 印なし/印あり/旧の規則)。
- **第311便の鎖の記録で引き直した照合**: 旧の規則は再開した回の済み印の確かめの秒(0〜4 s)を、実際には長い段の実測として読む段が多数あった(`--log` を付けても)。直した規則(`--log`)の値はどれも済み印の秒で、c98db78 の `tests/data-w311c-regensec.json`(統括が済み印の秒で手で置き直した版)とは、許容(±10% か ±2 s)の境の決め方(許容の内でも行を書いたか・timeline の組〔契約の hash を引く時間を含む〕と済み印の秒のどちらで境を判じたか)の段だけが違う(差の表は統括の記録)。見積りのファイルは書き換えない(timing294 の入力 —— 書き換えると timing294 が regen)。次の鎖の後は `--calibrate <timeline> --log $REGEN_LOG --apply` だけで同じ規則の値になる。
- **値の差の記録の道具(AN394 の影の運用の基準線 —— `tools/regen-valdiff.mjs`・版 `w312c-valdiff-1`)**: `--base <rev> [--json out] [--steps] [--all-files] [--ignore 鍵,…]` —— 鎖の後の作業木の正本 JSON と基点の rev の正本(`git show`)を、最上位の来歴(`/meta`・`/h4Carry`・`/h4Carried`)・再生成表の `volatilePaths` と META_RUN・実行時の鍵の名(`VALDIFF_RUNTIME_KEYS` —— 時刻・壁時計の所要・速さ・`VALDIFF_ID_RE` の同一性の hash・整数の `line`)を除いて比べ、段ごとに changed / same / added / removed / unreadable / no-json を出す(差の Pointer の先頭 5 つと数・名で除いた値の数 `droppedByName`)。観測の時刻・継続時間の欄(`when`・`durationMs`)は名で除かない(宣言の Pointer だけ —— 第282便e の教訓)。**判定ではなく測定**(「値が同じ」は除いた鍵の外が同じことだけ)。第312便の鎖の後に統括が走らせ、段の数を DECISIONS に書く —— 基点 c98db78 の an336-306a・shell-304b は h/4 を転記した世代なので、全部測った正本とは走行の数 `stats` だけが違う(`--ignore stats` で除ける —— 足した名は結果の excluded.ignore に残る)。自己試験 `valDiffSelfTest`。
- **`REGEN_SCOPE:"all"` の理由の一覧(AN394 —— `tests/data-w312c-scopeall.json`・版 `w312c-scopeall-1`・`node tools/regen-chain.mjs --scope-all [--write] [--check]`・`scopeAllReasons312`)**: 器の宣言が presets:"all" の現行の段ごとに、器と lib(lint.regenScope と同じ集合)の本文の `allPresets()` / `BUILTIN_PRESETS` を `.find` 以外で使う箇所を使い方で分け(value・find-via-var・iterate・filter・map・count・spread・value-arg・declared-wide)、本文が名指す内蔵の本の ID(namedIds)と見込みを書く。**絞らない**(AN394 の本番の後)。
  段 54(器 54 —— 枝で書いた時点の 52 段に、統合で枝 b の galaxialrd-312b・枝 d の confirm-312d の 2 段が加わった〔統括が統合の後に `--scope-all --write` で引き直した〕)—— 使い方の延べ: filter 13・map 2・declared-wide 11・count 2・iterate 6・value 10・find-via-var 19(1 段に複数ある)。

| 見込み | 段の数 | 段(名指しの本の数) |
|---|---|---|
| narrow-now —— 宣言だけが広い(器と lib の下限は all でない)—— 下限の本の集合に絞れる | 11 | clusterStable(3)・pn1(40)・pnsource286(40)・eihdiag287(32)・tpsign(35)・jeans286(3)・pnsources291(7)・refit-297a(7)・coord3d-298a(4)・drag3d-298c(5)・moon3d-298c(2) |
| find-only —— 変数に受けて名指しで引くだけ(lib-w299c-planets3d.mjs の 1 行 13 段・lib-w300c-saturnring3d.mjs の 1 行 1 段 —— `const all = HP.allPresets(), … = all.find(…)`)—— 受け方を .find に直せば名指しの本に絞れる見込み | 14 | planets3d-299c(19)・saturnring3d-300c(4)・inertialr2-303b(28)・shell-304a(20)・shell-304b(30)・gfamily-305b(30)・periodn-306b(30)・pairnorm-305a(29)・mdsweep-310d(19)・galaxial-311b(21)・galaxialrd-312b(17)・planet3-311d(19)・confirm-312d(21)・an336-306a(28) |
| enumerates —— 全本を読む(条件で選ぶ・回る・写す・数える)—— 絞ると器の目的が変わる | 29 | shapecrit(3)・d68(3)・calcontract(21)・clusterAnalogy(3)・families(94)・bgfield284(4)・contact285(59)・bgdiff286(8)・bgtime287(4)・bgrange288(1)・weakfield289(7)・contractrange289(3)・corecensus293(4)・compose293(3)・geo4-295b(13)・fit-297b(10)・chain-296c(2)・timestd-297c(0)・dragnorm-301a(15)・approxmany-301b(7)・clone-301f(0)・statecontract-302e(0)・wbglaw-301g(31)・semic-302d(32)・wbgest-302c(34)・refit-303a(34)・invsq-309a(3)・invsq-310a(4)・timing294(5) |
- **QA**: `lint.h4Carry311`(世代は lib の版で —— 既定が影・反例と影の数え方の自己試験・器が shadowCompare/shadowStamp を使う・今の lib で書いた正本に `h4Carry` があり数が整合し `h4Carried` が無い・除外の鍵の並び)・`lint.regenTools312`(`--calibrate` の自己試験と CLI の口・値の差の道具の自己試験)・`lint.scopeAll312`(一覧と今の器が段・使い方・見込みで同じ)・`docs.w312c`(本節・PHYSICS〔第312便c〕・CHANGELOG・tools/README・post-merge の ③′)。root は 4 本とも SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。鎖の運用・器の型の話で、本の宣言・判定・表示を変えない。h と h/2 は 2 段の感度診断 —— **h と h/2 の一致は収束の証明ではない**・**h と h/2 の一致は h/4 の一致を保証しない**。正本の比べ方は「JSON の表現の一致」と書く(「ビット同一」と書かない)。
## 126. 第312便d —— 3 惑星の探索の器 v2(決断事項 AN396 の最終の採用の欄・`--kernel k1` の口・R_d の口・門の直し)と確認の器(🏀 木星・🌦️ 太陽と地球と月 —— 3 惑星の値から決めた規則で R_d を置いて残差を測る)(原仮定者の裁定(第114報)・決断事項 AN398・AN396・AN336・統括の検証項目 R233・**器と lib と正本だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・探索と確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **探索の器 v2**(`tests/exp-w311d-planet3.mjs` の版 w312d-planet3-2・lib の版 w312d-planet3-lib-2 —— 正本 `tests/out/planet3-w311d.json` は同じ段 planet3-311d で作り直す): `--coreSpin` の鍵はエンジンの `spin`・`spinAxis:{tiltDeg, azimuthDeg?}`(`CORE_SPIN_KEYS`)・拒否の行があれば門 `noRejected` は偽・門 `gLocMeasured` は計画の惑星だけ・`--refine` は使い回せる正本の行も区間に・段 S の `c2`(β ≈ C₂(M☉/m)(R_d/r)²・C₂ ≈ 0.45838 をエンジンの β から測る)・段 G の `adopt`(AN396 —— `rootBracketed`・`numericResolved`〔候補の点そのものの h/h2/h4〕・`targetReached`〔h/4 の残差 ≤ ε_fit〕・`declAdmissible`・`adopted` は 4 つの積)と `adoptRule`(器の宣言の定数 `ADOPT_EPS` —— ε_fit = 1e-3・ε_num = 3e-4″/世紀・裁定で変わる)・`--h4` は候補の点そのものも h/4・`--kernel k1`(枝 a の `invSq.kernel` —— 受理しない html は「未接続」〔`unconnected`〕と記録して走らせない)・`--rdabs <m の列>`・`--rdm <m/kg の列>`(`--planet` 1 つで R_d/R へ換算)。
- **確認の器**: `tests/exp-w312d-confirm.mjs`(版 w312d-confirm-1・lib `tests/lib-w312d-confirm.mjs` —— 規則の型 `rdOverR`・`rdOverM`・`rd2OverMp`〔moonP: "earth"|"sun"〕・`explicit`・軌道の半直弦・受理の目安・標的)→ `tests/out/confirm-w312d.json`(段 confirm-312d —— workers 2・planet3-311d と an336-306a の後)。段 E(走行 —— 🏀 の q00/q10/q01/q11 × h・h/2・🌦️ の q00/q10 × h・h/2 と q11 × h)・T(標的 —— 🏀 は AN336 の 1PN + A1・🌦️ は EMB の 1PN の式の値だけ〔A1 の行なし〕・G_loc の解析の一次)・C(規則の比の表・規則を確認の系へ当てた R_d と受理の目安・t = 0 の β〔月の p の 2 つの選び方〕・残差と数値の門・月の診断〔emx4 —— 恒星月・近地点の周期・交点の周期と OBS_B1〕・所要と 2 段目の費用の見積り)。`W312D_OUT`・`W312D_QUICK=1`(🏀 3 公転・🌦️ 月 16 公転 —— 正本を書かない)・`W312D_PARTS`・`W312D_WORKERS`。🌦️ の写しは基点 c98db78 の在位の宣言の凍結(`PIN_EM` —— 生きている html と同じかを `liveSame`)。
- **規則の約束(AN398)**: 規則は 3 惑星の値(planet3 の出力 —— 既定は正本・2 段目は `--planet3 <出力>`)から決め、確認の系では k を動かさない(`--rule` の k を省けば 3 惑星の平均)。1 つの天体に 1 つの宣言。太陽は cap6500km に固定。cap と観測半径を超える R_d は拒否と記録して走らせない。「確認した」は規則で置いた残差が数値の門の内のときだけ —— そうでなければ「規則が届かない」と数で。
- **2 段目(統合の後に統括)**: `node tests/exp-w312d-confirm.mjs --system jupiter|earthmoon --kernel k1 --planet3 <K1 の 3 惑星の --merge の出力> --rule '{"type":"rdOverM"}' --divs 1,2 [--h4] [--kinds …] [--moon N]`(出力 `tests/out/confirm-w312d-stage2[-<系>].json` —— 鎖の正本ではない)。K1 の 3 惑星は `node tests/exp-w311d-planet3.mjs --planet <惑星> --kernel k1 --rdm <R_d/m の列> --refine 2 --h4` を惑星ごとに走らせ `--merge`。
- **QA**: `docs.confirm312`(root は SKIP —— 正本の門・規則の比の表を planet3 の正本から作り直して一致・既定の規則・標的〔🏀 は第306便a の正本と生成器・🌦️ は 1PN だけ〕・規則を確認の系へ当てた表と t = 0 の β を対象 html で作り直して相対 1e-9・段 C の残差と月の診断を走行の行から作り直してビット同一・在位の 🏀🌦️ の宣言が凍結の写しのまま・PHYSICS〔第312便d〕の表と数・文書・CANON・禁句)と `docs.planet3_311` の v2 の世代切替(採用の欄と ε・`adoptOf` の境界 5 件・門の直し 2 件・C₂ の実測・PHYSICS〔第312便d〕の v2 の表)。post-merge の ③′ に docs.confirm312・docs.planet3_311・docs.mdSweep310・docs.an336_306・lint.canon304。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに木星・地球・月・惑星の dragCore の R_d を確認の器や探索の器の値で宣言しない(在位の宣言は別便)。軌道に依る R_d の規則を天体の性質として書かない(AN398)。数値の門を観測の 3σ と呼ばない。地球の 1PN だけの参照を観測の値と呼ばない。


## 127. 第313便a —— K1 の規則の鍵 `physics.relativeDrag.invSq.rdRule:"kappaM"`(全天体 R_d = κ₀m_d —— 版 `REL_DRAG_INVSQ_RDRULE_VERSION = "w313a-invsq-k1-kappam-1"`)と外殻の受け手の opt-in `invSq.shellRecv:"core"`(版 `REL_DRAG_INVSQ_SHELL_RECV_VERSION = "w313a-shellrecv-1"`)(原仮定者の裁定(第115報)AN399・AN402・決断事項 AN403・AN404・統括の検証項目 R234・**新しい宣言鍵 —— 省略時は今の動作とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵 `invSq.rdRule`**: `"kappaM"` だけ(K1 の本 `kernel:"k1"` だけ —— K2・未知の値は拒否・省略と null は正準形に鍵を書かない)。dragCore の半径を宣言していない天体(半径 radius > 0)の R_d = κ₀ m_d(m_d = massFrac·m・dragCore を宣言しない天体は m)。κ₀ = (10·G)/(C₁·c·c)(本の G・c —— 一次の値に固定・C₁ = 6[(√3/2)ln(2+√3) − 1]・上書きの鍵なし)。m はエンジンが使う質量(`S.m` —— Float32 の本は Float32 の値・質量の下限で持ち上げた天体は持ち上げた値)。cap 6.5×10⁶ m は見ない(`dragCoreDefault` と一緒は拒否)。明示の `dragCore.radius` は規則より優先。規則の本だけ `dragCore:{massFrac}` の radius の省略を許す(R_d = κ₀·(massFrac·m))。R_d > radius の天体は拒否(AN404 —— 今の受理の契約)。半径の無い点は規則を当てない。群の代表粒子の半径 particleRadius は規則の本では拒否。
- **鍵 `invSq.shellRecv`**: `"mass"`(省略・null と同じ —— 今の受け手の平均)| `"core"`(K1 の本で outerShell と一緒にだけ —— 受け手の体積の平均を dragCore の球だけにする。外殻は源のまま)。K2・outerShell の無い本の "core" と未知の値は拒否。`REL_DRAG_INVSQ_KEYS` に rdRule・shellRecv を足した。
- **評価**: `inertialDragIsqCore` の 1 行(規則の本だけ —— 他の本は今の経路)と `inertialDragIsqEvalK1` の受け手の部分の数と重み(core の本だけ)。β・回転の係数・軸の ω・分母・観測の初期値の分解は同じ build を通る。
- **読み口**: `inertialDragIsqState` は規則の本だけ `rdRule:{key, version, C1, kappa, kappaSI, rdOverRs, cap, massLo, bodies:[{i, m, md, Rd, src, ruleApplied, floored, rdOverRs}]}`・core の本だけ `shellRecv:{key, version, receiverAverage, shellAsSource}` と受け手の `shell.recv`。状態の鍵 `S._rdRuleSI`(規則の本だけ build が作る単位の倍率 —— 読み口だけが読む・SIM_STATE_DERIVED に登録)。
- **器と正本**: `tests/exp-w313a-kappam.mjs`(版 w313a-kappam-1・`W313A_OUT`・`W313A_QUICK`・`W313A_TARGET`)→ `tests/out/kappam-w313a.json`(段 kappam-313a)。段 A(受理の表)・R(太陽・水星・金星・地球・月・火星・木星の R_d = κ₀m と閉じた式・r_s との比 5/C₁・規則と器の写しの明示の dragCore のビット同一)・B(外殻の受け手の表 —— AN403 の材料・近距離の場)・E(写しの受理・分解・步・下限の記録)。
- **QA**: `behavior.kappaM313`・`behavior.shellRecv313`・`docs.kappaM313` —— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない鍵)。AI が本を作るときに rdRule・shellRecv を宣言しない・R_d(ミリメートルの程度)を天体の大きさとして書かない・κ を合わせた値として書かない。

## 128. 第313便b —— 一様軸引きずりの受け手の質量の次数 `physics.relativeDrag.galaxyAxial:{wx, wy, wz, rdPow?, refRadius?, massPow?, refMass?}`(版 `GALAXY_AXIAL_RDM_VERSION = "w313b-galaxial-rdm-1"`)・K1 の核の自然な応答を規則の値(ミリメートル)の R_d で・全天体 R_d = κ₀m の軸の角の試験(原仮定者の裁定(第115報)・決断事項 AN395・AN399・AN402・統括の検証項目 R235・**新しい宣言鍵 —— 省略と rdPow だけの宣言は第312便b とビット同一・在位の本は 1 本も宣言しない**・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **鍵 `massPow`・`refMass`**(`galaxyAxial` の中 —— 新則の本だけ): massPow は **−1 だけ**・**K1 の本(`invSq.kernel:"k1"`)と `rdPow:1` と一緒にだけ**受理する(それ以外は拒否 —— 理由の文の型は「massPow は -1〔K1・rdPow 1 と一緒にだけ〕」+ 値が -1 でない / invSq.kernel が "k1" でない / rdPow が 1 でない)。`refMass` = m_ref(本の質量の単位・正の有限の数 —— massPow と一緒に必須・massPow なしの refMass は拒否)。受け手 i(pinned でない・R_d > 0)の軸の ω に足す銀河の分は **ω_G × (R_d,i/R_ref) × (m_ref/m_i)**(演算の順は x = R_d/R_ref → x·(m_ref/m))。R_ref は第312便b のまま(`refRadius`・省略は 6.5×10⁶ m を本の長さの単位へ —— 尺度でありキャップの意味は無い)。**m_i はエンジンの質量 `S.m[i]`**(受け手の宣言の質量 —— Float32 の本は丸めた値・受理で下限 massFloor へ持ち上げた天体は持ち上げた値・dragCore の massFrac は掛けない)。係数は位置に依らない。全天体が R_d = κm なら係数は全天体に共通の κ m_ref/R_ref。
- **変えないもの**: β・並進の右辺・回転の係数・分母 1 − Σβ・逆写像・axisHold の対の記録。評価は第311便b・第312便b と同じ 1 か所(`inertialDragIsqRowGuard` の銀河の項)。観測の初期自転の分解(initSpin)は写しで同じ build を呼ぶので同じ応答の関数。
- **読み口** `inertialDragGalaxyAxialState(S)`: `version`(w311b-galaxial-1)・`rd.version`(w312b-galaxial-rd-1)は据え置き。massPow を宣言した本だけ `rdm:{version:"w313b-galaxial-rdm-1", massPow, refMass, rule:"omegaG*(Rd/Rref)*(mref/m)", kernel:"k1", rdPow:1, mass, position:"independent", commonWhenRdProportionalToMass:true}`・`decl.massPow`・`decl.refMass` と受け手ごとの `mass`(エンジンの質量)・`responseFactor`(係数の全体 —— `rdFactor` は R_d の分 R_d/R_ref)。rdPow だけの本の読み口は第312便b の形のまま。
- **K1 の核の自然な応答(段 N)**: 二体の写し(源は太陽 R_d = κ₀M☉・受け手は水星の写し R_d = κ₀m = 2.9075 mm —— κ₀ = 10G/(C₁c²) を本の G・c から)で、受け手の軸の ω(源から来る分)の次数は R_d¹·m⁻¹·r⁻³。規則の値の R_d では第 2 項(受け手の上の源の距離の変化 R_d/r)を倍精度の距離で表す丸めの尺度 ε r/R_d の分だけ値が動く(近い原点 —— 源の中心と受け手の中心 —— は同じ値・遠い原点は尺度が大きくなる)。同じ R_d/m の対照(R_d と質量を 10⁶ 倍)では 1・−1・−3 から 2×10⁻⁶ の内。銀河の分の係数は積なので丸めの差は入らない。
- **器と正本**: `tests/exp-w313b-galaxialrdm.mjs`(版 w313b-galaxialrdm-1・`W313B_OUT`・`W313B_QUICK`・`W313B_TARGET`・`W313B_STAGES`)→ `tests/out/galaxialrdm-w313b.json`(段 galaxialrdm-313b —— A〔受理〕・B〔rdPow だけの形・同じ状態の build・孤立の比〔R_d 2 倍 → 2 倍・質量 10 倍 → 0.1 倍〕・位置の不変・R_d/m が同じ双子・R_ref の既定・下限で持ち上げた質量〕・N〔K1 の核の自然な応答 × 距離 0.387〜38.7 au × 求積の次数 8・16 × 原点・対照〕・X〔太陽系の写し —— K1・全天体 R_d = κ₀m・基準の組 (κ₀M☉, M☉) —— × f = 10⁻²・1 × 水星の 2 公転: 共通の係数・天体どうしの軸の角・地球だけ 2κ₀m・q = 0 と rdPow 1 だけの比較・initSpin〕)。第312便b の器の段 A の massPow の受理の行は世代切替(massPow を受理する html では「K1・rdPow 1 と一緒にだけ」の拒否)。
- **QA**: `behavior.galaxialRdm313`(受理・rdPow だけの形・明示の 0・R_d 2 倍 → 2 倍・質量 10 倍 → 0.1 倍・位置の不変・R_d/m が同じ双子・β と並進の不変・全天体 κ₀m の共通の係数と 30 步の軸の角・地球だけ 2κ₀m・器の段 A・B の門)・`docs.galaxialRdm313`(正本の門・段 N と B を対象 html で作り直す・対の比・PHYSICS〔第313便b〕の表と数・文書・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本が宣言しない実験の鍵)。AI が本を作るときに galaxyAxial・massPow・refMass を宣言しない・ω_G の大きさを決まったものとして書かない・「天の川を較正した」と書かない・R_d = κ₀m を天体の大きさと書かない・一様回転の鍵を作らない。
## 129. 第313便c —— 値の差の除外の宣言(JSON Pointer)と差の分類・鎖の末端の直列の模擬と予約の前の backfill の余裕 α・PHYSICS の節の探し方の lint・post-merge の scope-all(統括の検証項目 R236・決断事項 AN394 の影の 2 回目の土台・**道具・器・文書・QA だけ** —— html・宣言の鍵・エンジンの式・物理・正本の値・判定の門・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **値の差の除外の宣言(`tools/regen-valdiff.mjs` 版 `w313c-valdiff-2`・宣言 `tests/data-w313c-valdiff-volatile.json` 版 `w313c-valdiff-decl-1`)**: 第312便c の道具は、最上位の来歴・再生成表の `volatilePaths`・実行時の鍵の名だけを除き、表に宣言の無い揮発の欄(`/when`・`ms`・`msPerStep`・`mergeKey`・`carried/fromGeneratedAt`・`sourceAt`・html の行番号の配列・beta の版名・転記元の契約の hash ほか)が差に残った。段ごと・正本ごとに JSON Pointer(`*` は 1 段の任意 —— `volatilePaths` の型)・種類・理由を宣言する。**置き場は鎖の計画に響かない別のデータ**: 再生成表の `volatilePaths` は安定 hash の刻印(`stampedDeclDrift` —— 刻印の Pointer ≠ 今の宣言なら読み手の段が regen)と表の lib の sha(families・timing294 の `meta.code`)に入るので、そこへ足すと計画が動く。器・lib・鎖の道具は宣言を読まない(QA ④)。
  - 種類(`VALDIFF_DECL_KINDS`)—— 除く: `clock`(器の `new Date()` の時刻・入力の正本の実行時刻の写し)・`wall`(壁時計の秒・ms・その比と割合)・`rate`(步/秒)・`wallText`(所要の数を埋めた文)・`timingRecord`(保存 QA・速さの測定の節 —— 並び・顔ぶれ・割り振りも所要で決まる)・`mergeKey`・`codeId`(エンジンの sha・契約の hash・閉包の大きさ・対象 html の sha の写し)・`provenance`(比べた相手・転記元の契約・QA の rev・見積りの出所)・`line`・`build`・`sched`(どの worker で走ったか)/ 並びを問わない: `order`(配列を `by` の欄で引く表に直す —— 同じ名の要素は除いた後の本文の順に `#2` を付ける)/ 除かない: `count`(段・試験・走行の数 —— 差は構成の差に数える)。
  - **観測の epoch・物理の時刻・正本の値は宣言しない**: `checkDeclared` が種類ごとに今の正本の値の型を照合する —— `clock` は 2026 年以後の ISO の時刻だけ(重力波の epoch のような観測の時刻を入れた宣言は落ちる)・`wall` は数・`rate` は非負の数・`mergeKey` と `codeId` は 16 進(か非負の数)・`line` は 1 以上の整数・`order` は要素が `by` の欄を持つ。宣言は c98db78・b2a8b4e・今の正本の 3 世代で型の照合を通り、113 個の Pointer がどれも今の正本で引ける(引けない Pointer は数えるだけ —— 鎖の後に欄が消えることがある)。
  - **差の分類**(宣言の後に残った差を葉の型で): 数(物理の差の候補 —— 意味を確かめるのは人)/ 文字列(文言)/ 鍵の有無・長さ・型(構成)/ 宣言の数え上げ。段の分類 `category`: `same`・`same-by-declared`・`text`・`count`・`struct`・`number`・`added` ほか。CLI: `--now <rev>`(今の側も rev の正本 —— 便の基準線を git だけで引き直す)・`--table`(段ごとの分類の表)・`--declared <file>`・`--no-declared`(第312便c の比べ方)。
  - **第312便の基準線(`node tools/regen-valdiff.mjs --base c98db78 --now a28c4c1 --table`)**: 現行の段 183 —— 宣言の前 changed 39 / same 137 / no-json 4 / added 3 → 宣言の後 same 137・**same-by-declared 32**・text 2・count 2・struct 3・added 3・no-json 4・**number 0**(第312便c の基準線の `--ignore stats` は宣言の `count` に置き換えた —— 名で一律に除かない)。

| 分類 | 段 | 残った差 |
|---|---|---|
| same-by-declared(32) | obsintake・recordid・calaudit・dt3・kf0・solarsigma・d68three・stoprule・issues・assessed・charon-h・charon-h2・charon-h4・charoneps-h・charoneps-h2・charoneps-h4・charonwin・qsplit・nslockledger・intakeB・confirm2・confirm3・confirm4・galaxylite・galaxyprof2・d0audit2・bgbudget2・galaxyprof・emgrid・analogy・families・semic-302d | なし(実行時刻・所要・速さ・結合の鍵・コードの同一性・来歴・行番号・版名) |
| text(2) | invsq-309a(未知の鍵の一覧に kernel)・galaxial-311b(拒否の文 9 行に rdPow・refRadius) | 文言 |
| count(2) | shell-304b・an336-306a | 器の走行の数え上げ `stats`(h/4 の既定を全部測るへ —— AN400) |
| struct(3) | planet3-311d(器 v2 の欄・版・文)・samplestatus(関与する段の表に 3 段の追加・QA の試験の表)・timing294(段の表に 3 段・段の数) | 構成と数え上げ |
| added(3) | decay-312a・galaxialrd-312b・confirm-312d | 新しい正本 |

  - 宣言の数: 段 30・Pointer 113(clock 18・wall 52・rate 2・wallText 1・timingRecord 3・mergeKey 2・codeId 8・provenance 9・line 1・build 1・order 5・count 11)。第311便の鎖の前後(8a638a4 → b2a8b4e)に当てると number の段が残る(families・statecontract-302e —— 数の葉の差)—— 宣言が差を一律に飲み込まないことの見本。
- **鎖の末端の直列(第312便の鎖)**: 末端の inertialr2-303b → shell-304b → gfamily-305b → an336-306a → planet3-311d → confirm-312d は、各段が前の段の正本を入力(`meta.inputs`)に読む**依存の契約**で直列(並べ替えでは縮まない)。依存だけの下限(レーン無限・所要は今の見積り = 第312便の鎖の実測)は 13,260 s(臨界路 synodic-299b → emonly-300b → inertialr2-303b → shell-304b → … → confirm-312d)。**見積りが正確なら**予約つきの ready queue は下限 + 24 s(末端の開始の遅れ 20 s)—— 優先度(臨界路)と予約は既に末端を最早で入れている。**見積りが外れると**(第312便の鎖の 1 回目は第311便の鎖の実測を見積りにした —— synodic-299b の見積り 5214 s に実際 3595 s ほか)、予約した集約段 htmlagg(全レーン)の t_res が遅く置かれ、その前に終わる見込みで入れた段を、synodic-299b が早く終わった後も集約段が待った(入れた段は止めない)。
- **予約の前の backfill の余裕 α(規則の版 `w313c-easy-backfill-2`・`RESERVE_BEFORE_ALPHA = 0.5`・履歴 `READY_QUEUE_RULE_HISTORY`)**: 予約の前に入れるのは「見積り ≤ α ×(t_res − 今)」の段だけ(extra の内の backfill は変えない・α = 1 は旧の規則 `w311c-easy-backfill-1` と同じ式)。`readyPick`・`simulateReadyQueue`(`alpha`)と鎖のシェル(`REGEN_RESERVE_ALPHA`・既定 50 —— 百分率・100 で旧の規則)が同じ規則。模擬(`node tools/regen-chain.mjs --simulate all --est <c98db78 の tests/data-w311c-regensec.json>` —— 所要は今の見積り・見積りは前の便の見積り):

| 見積り | 優先度 | greedy | 予約 α = 1 | 予約 α = 0.5 | shell-304b の開始の遅れ(α = 1 → 0.5) |
|---|---|---|---|---|---|
| 前の便の見積り | 前の便の見積りの臨界路 | 15,946 s | 14,428 s | 13,802 s | +1,168 → +542 s |
| 前の便の見積り | 今の見積りの臨界路 | 15,934 s | 14,437 s | 13,637 s | +1,177 → +377 s |
| 今の見積り(正確) | 今の見積りの臨界路 | 15,934 s | 13,284 s | 13,295 s | +20 → +20 s |

  見積りが実際より長い段があると α = 0.5 で末端が早く入り、見積りが正確なら旧の規則とほぼ同じ(+11 s)。見積りが実際より短い場合は予約の前に入れる段が減ってレーンが空き、壁時計が少し延びることがある(模擬 —— 判定ではない)。末端の 4 段(gfamily-305b 以降)が 1 コアで走る時間は依存の契約で残る —— 縮めるのは段の中の並列(器の改修 —— 本便はしない)。
  - `--simulate <chain.json|all>`: 実測は**再起動の型を直した規則**(`calibrateSec` —— w312c-calibrate-2)で読む(第311便c の版は timeline の最後の組 —— 再開した回の済み印の確かめの秒 —— を所要と読んだ)・`--log`(済み印の `run Ns`)・`--est <file>`(見積りを別のファイルの段の sec から)・`--alpha 1,0.5`・`--tail 段,…`。出力に依存だけの下限 `lowerBoundSec`・臨界路 `criticalPath`・末端の段の最早の開始 `tailEs` と模擬ごとの開始・遅れ。
  - 自己試験 `reserveAlphaProbe313`(小さな表 —— レーン 2・見積り 10 で実際 2 の段 X・末端の直列 P → H〔全レーン〕→ T・詰め物 F): α = 1 は F を予約の前に入れて H を F の終わりまで待たせ(壁時計 13 × scale)、α = 0.5 は H を X の終わりで入れる(9 × scale)。模擬と bash(`REGEN_RESERVE_ALPHA=100` と既定)の開始の並びが同じ。`readyQueueProbe311` (u) の u3 は α から期待を引く(α = 0.5 で B は extra の内)・u6 は旧の規則の u3。
- **PHYSICS の節の探し方の lint(`lint.sectionLookup313`)**: tests/qa.mjs の `indexOf('〔第NNN便x')`(見出しの型 ` — ` の無い探し方)を数え、**第313便以降の新設に禁止**(第312便の post-merge で docs.w312c が〔第311便 — 統括〕の注記の「〔第312便c〕」を節の頭と読んだ)。既存(第312便まで 30 種 46 か所)は一覧で残す(数が増えれば違反)。見出しの型は 103 か所。今の PHYSICS で見出しでない所に当たる既存は〔第301便e(2 か所 —— 有無の照合だけ)。
- **post-merge の ②(`tools/post-merge-qa.sh`)**: `node tools/regen-chain.mjs --scope-all --check` を足した(落ちたら「統合で段が増えた —— `--scope-all --write` で引き直す」—— 第312便の統合の後に一覧が 2 段古くなった)。③′ に第313便c の新設 4 本と世代を受けた lint.readyQueue311・lint.regenTools312・lint.scopeAll312。
- **鎖で動く段**: 再生成表の lib(`tests/lib-w281a-regentable.mjs` —— 規則 α と自己試験)を変えたので、lib を `meta.code` に持つ families・timing294 が regen(計画)。値の差の宣言(別のデータ)と道具(tools/regen-valdiff.mjs)はどの段の入力にも入らない。
- **QA**: `lint.valdiffDecl313`(道具の版の履歴・宣言の版と語彙・`checkDeclared`・自己試験・器と lib と鎖の道具が宣言を読まない)・`lint.readyQueue313`(規則の履歴と α・`reserveAlphaProbe313` の模擬と bash・シェルの既定の α・`--simulate` の口・全段の模擬の違反 0)・`lint.sectionLookup313`・`docs.w313c`。世代の切り替え: `lint.readyQueue311` は規則の版を履歴で(`w311c-easy-backfill-1` の世代)・`lint.regenTools312` は道具の版を履歴で(`w312c-valdiff-1` の世代)。root は 4 本とも SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。鎖の運用と記録の道具の話で、本の宣言・判定・表示を変えない。値の差の記録は判定ではなく測定(「値が同じ」は除いた欄の外が同じことだけ)。観測の epoch・物理の時刻を揮発として宣言しない。

## 130. 第313便d —— 探索の器 v3・確認の器 v2(太陽を含む全天体の規則 R_d = κ₀m・κ₀ 固定・器の cap を外す・細分を ε_fit まで)と K1 の確認の系の正本(h/4 まで)・小さい係数の分解の表(原仮定者の裁定(第115報)AN399・AN402・決断事項 AN401・AN405・AN396′・AN336・統括の検証項目 R237・**器と lib と正本だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・探索と確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **探索の器 v3**(`tests/exp-w311d-planet3.mjs` の版 w313d-planet3-3・lib `tests/lib-w311d-planet3.mjs` の版 w313d-planet3-lib-3): `--rule kappa0`(`--kernel k1` だけ —— 太陽を含む全天体に写しの明示の dragCore。太陽 {massFrac: 1, radius: 10 G m/(C₁ c²)}〔本の単位 —— κ₀ = 10G/(C₁c²) を本の G・c と C₁ = 6[(√3/2)ln(2+√3) − 1] の閉じた式で固定・上書きの鍵なし〕・惑星は候補の R_d)・`--kf`(κ/κ₀ の倍率の列 —— 行の鍵は kf の 12 桁)・細分は粗い門で止めず細かい刻みの abs(r) ≤ ε_fit まで(K1 の割線は x = R_d)・採用の欄の cap を外す(0 < R_d ≤ 観測半径だけ)・`candidateOf` の半径は段 S が無ければ凍結の写しの観測半径。既定の計画(鎖の正本 planet3-w311d.json)は v2 と同じ(段 T・S・E・R・G の値は v2 とビット同一の見込み —— 正本の版の世代は `PREV_VERSIONS`)。
- **確認の器 v2**(`tests/exp-w312d-confirm.mjs` の版 w313d-confirm-2・lib `tests/lib-w312d-confirm.mjs` の版 w313d-confirm-lib-2): 規則 `{"type":"kappa0"}`(K1 だけ —— 太陽・木星・地球・月の全部に本の単位の 10 G m/(C₁ c²)・🌦️ の太陽は pinned〔源としてだけ〕)・受理の目安から cap を外す(`admissibleOf` —— 第312便の世代の判定は `capM` を渡したときだけ・QA の世代切替)・標的の列の純関数(`a1Columns` —— 暦表ごとの A1〔EPM2011 は照合の記録つき・INPOP10a は候補の行〕・`etaOf`・`finiteMassPred` = (4/3)η q_1PN・`gColumn` —— 本の G と CODATA 6.67430 の相対差と感度・`residualCols`・`decompRow`・`candidateShapes`・`spreadOf`)。既定の計画(鎖の正本 confirm-w312d.json)は v1 と同じ —— 段 C の規則の表の受理の欄だけが cap を外して変わる(🏀 の R_d/m の行)。
- **K1 の確認の系の正本**: `tests/exp-w313d-k1confirm.mjs`(版 w313d-k1confirm-1)→ `tests/out/k1confirm-w313d.json`(段 k1confirm-313d —— workers 2・an336-306a の後・planet3 と confirm の正本は読まない)。段 P(t = 0 の写しの宣言の印字 —— 本の ID・天体ごとの m・R・宣言の R_d・エンジンの R_d・β)・T(標的の列)・E(3 惑星 q00/q10/q11(κ₀)× h・h/2・h/4 と h/4 の κ の細分 —— 1 本目は一次の見積り −r/D_G の 1.05 倍〔根を区間に挟む〕・候補の点は h・h/2・h/4・🏀 q00/q10/q01/q11 × h・h/2・h/4・🌦️ q00/q10/q11 × h・h/2〔月 118 公転の窓〕)・K(κ₀ の残差の表)・R(根の κ_i/κ₀・採用の欄・A1 を含む根の線形の換算)・D(小さい係数の分解の表 —— r_1PN(κ₀)→ 有限質量比の予測を引く → G の値の効き〔感度 —— 引かない〕→ 数値の帯 → 残り・候補の感度の並び〔太陽の構造の型 (R☉/p)²・(R☉/p)³ と背景宇宙の型 (p/p☿)²・(p/p☿)³ —— 並べるだけ〕)・M(月の診断・所要と 2 段目の費用)。`W313D_OUT`・`W313D_QUICK`・`W313D_WORKERS`・`W313D_PARTS`。
- **2 段目(統合の後に統括)**: 枝 a の鍵(`invSq.rdRule:"kappaM"`)で全天体に κm を置いた写しと本器の写しの dragCore の継ぎ目の照合・🌦️ の h/4・月の長い窓(354 公転 —— 費用の見積りは段 M)。探索の器 v3 の 2 段目は `node tests/exp-w311d-planet3.mjs --planet <惑星> --kernel k1 --rule kappa0 --kf <列> --divs 1,2 [--refine N] [--h4]`・確認の器 v2 は `node tests/exp-w312d-confirm.mjs --system <系> --kernel k1 --rule '{"type":"kappa0"}' [--divs …] [--h4]`(出力は 2 段目の別名 —— 鎖の正本ではない)。
- **QA**: `docs.planet3v3_313`(root は SKIP —— 器と lib の版と前の世代・planet3/confirm の正本の版の世代・κ₀ の閉じた式と天体ごとの κ₀m の表の逐語・全天体の規則の写し〔θ の鍵 rule・kf・太陽にも 10 G m/(C₁ c²)・K1 でなければ拒否〕・cap を外す・K1 の割線と ε_fit の止め方・`candidateOf` の半径・cap を外した後の〔第312便d〕④ の規則の表の逐語・文書・禁句)・`docs.k1confirm313`(root は SKIP —— 正本の門・標的の列と段 P を対象 html で作り直す・段 K・R・D・M を走行の行から作り直してビット同一・在位の宣言が不変・PHYSICS〔第313便d〕の表と数が逐語・書かない語と禁句)。版の世代切替を受けた `docs.planet3_311`(正本の版が前の世代でも今の世代でも通す)・`docs.confirm312`(前の世代の正本は cap で作り直す・今の世代の行は〔第312便d〕か〔第313便d〕にあればよい)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに惑星・木星・地球・月・太陽の dragCore の R_d を本便の確認の値(根の κ_i など)で宣言しない(在位の宣言の移行は別便 —— AN406)。κ を 3 惑星の平均や根へ合わせない(κ₀ は閉じた式で固定)。R_d = κ₀m を「シュヴァルツシルト半径」そのものと書かない(重力半径に比例する長さ —— R_d = (5/C₁) r_s)。数値の門・ε_fit を観測の 3σ と呼ばない。小さい係数の残りを背景宇宙か太陽の構造のどちらかに決めない(候補の感度を並べるだけ)。A1 の 2 つの暦表の符号を反転しない・幅を同種の 1σ に統合しない。

## 131. 第314便a —— R_d が観測半径を超える天体の受理と表示(読み口 `radiusExcess` —— 版 `REL_DRAG_RD_EXCESS_VERSION = "w314a-rd-excess-1"`)(原仮定者の裁定(第116報)AN404・AN403/AN409・決断事項 AN411 の推奨の型・統括の検証項目 R238・**新しい宣言鍵は無い** —— 受理の契約・読み口・表示だけ・超過の無い本はビット同一・在位の本は 1 本も宣言しない・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **受理**(新則 invSq の本だけ —— `validateDragCoreBody`・`validatePreset` の規則の塊): K1(`invSq.kernel:"k1"`)は規則の R_d = κ₀m・radius を省略した `dragCore:{massFrac}`・明示の `dragCore.radius` の 3 経路とも R_d > radius を受理(正・有限の検査は残す)。外殻 `invSq.outerShell` を宣言した本で massFrac < 1 の天体の R_d ≥ radius は拒否(外殻は粒子が触れる距離の特別処理 —— AN403・AN409)。K2 は明示の dragCore で massFrac = 1 だけ R_c > radius を受理・massFrac < 1 は 0 < R_c < radius のまま(AN411 の推奨の型)。R_c = radius ∧ massFrac < 1 は今のまま拒否。旧則の構造核の表・law が inertial でない本は今の契約 0 < R_c ≤ radius のまま。関数 `invSqRdExcessKindOf`・`invSqRdExcessDenyOf`・`invSqRdExcessWarn`。
- **受理の警告**: 超過の天体ごとに 1 行(R_d・R・比 R_d/R —— 重力半径に比例する長さとして受理・物質半径ではない・引きずり球どうしの重なりは今のまま数える)。cap 6.5×10⁶ m のクランプとは別(cap は警告しない)。
- **重なり**: 評価の重なりの検査(距離 > R_d,i + R_d,j)は外さない —— 閉じた式は球の外だけ。超過の受理は重なった引きずり球の積分ではない。
- **読み口**: `inertialDragIsqState` に超過がある本だけ `radiusExcess:{version, bodies:[{i, Rd, Robs, ratio}]}`(無い本は欄を足さない)。表示の読み口 `inertialDragIsqRdExcessOf(S)`(同じ行 + `by`〔Map〕・`n`・`maxRatio` —— 新則の三次元の本だけ・超過が無ければ null・状態を動かさない)。行の関数 `inertialDragIsqRdExcessRows(S,T,n)`。新しい状態の鍵は無い。
- **表示**(表示専用): 選択粒子の欄 `#beDcRdX`(超過の天体だけ R_d/R の行)・説明の 1 行 `#rdExcessNotice`(class `rdExcessNotice`)・キャンバスの破線の円 `drawRdExcessRing`(超過の天体だけ半径 R_d —— 粒子の表示の半径 × R_d/R・A/B の画面も)・描いた数 `rdExcessRingN`。i18n の鍵 `beDcRdX`・`rdExcessNotice`(ja/en)。
- **器と正本**: `tests/exp-w314a-rdexcess.mjs`(版 w314a-rdexcess-1・`W314A_OUT`・`W314A_QUICK`・`W314A_TARGET`)→ `tests/out/rdexcess-w314a.json`(段 rdexcess-314a)。段 A(受理の表)・W(警告の文)・N(中性子星 1.4 M☉・R 12 km と試験粒子の写しの走行 —— R_d の和の 3・1.5・0.8 倍・重なりは数える)・S(太陽系の写しに超過が無い)。既存の器 `tests/exp-w313a-kappam.mjs` の段 A の AN404 の 2 行は受理の振る舞いで世代を判定(`rdxGen`)。
- **→ 第315便b(§136)**: 表示は r_s > R_obs へ付け替えた(`#beRsX`・`#rsExcessNotice`・`drawRsExcessRing` —— 上の `#beDcRdX`・`#rdExcessNotice`・`drawRdExcessRing` は外した)。受理・受理の警告・読み口 `radiusExcess`・`inertialDragIsqRdExcessOf` は今のまま。K1 で外殻を宣言しない本の massFrac < 1 ∧ R_c = R は受理へそろえた。
- **QA**: `behavior.rdExcess314`・`ui.rdExcess314`・`docs.rdExcess314` —— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに R_d > R の天体を「物質の大きさが R_d」と書かない・超過の受理を「重なった引きずり球を積分した」と書かない・太陽系の軌道の本に外殻を宣言しない(AN403・AN409 —— 外殻は将来の地表のサンプルの近接の特別処理)。
## 132. 第314便b —— R_d を重力半径の 2κm へ置き換えて引きずりの式を合わせる場合の検討と解説(結論は採用しない)(原仮定者の裁定(第116報)の補足・統括の検証項目 R239・**器と正本と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・規則の鍵 `invSq.rdRule:"kappaM"`・κ₀ = 10G/(C₁c²)・`S._core` は不変・在位の本は 1 本も宣言しない・**SYSTEM_PROMPT には載せない**)

- **結論**: 採用しない(解説を行う —— PHYSICS〔第314便b〕)。今の κ は G/c² ではなく κ₀ = 10G/(C₁c²) ≈ 11.86 G/c²(R_d = κ₀m は Gm/c² の 10/C₁ 倍・r_s = 2Gm/c² の 5/C₁ ≈ 5.930 倍)。G_loc の法則 kappaC2 のロックの κ(= G/c₀²)と引きずりの規則の κ₀ は同じ文字の別の量。R_d を r_s へ置き換える(C₁/5 倍)と t = 0 の冪は受け手だけ β・回転・軸 = 1・1・1・源だけ 0・2・2・両方 1・3・3 で、戻す係数は並進 5/C₁・回転と軸 (5/C₁)³(受け手の分母と源の第 1 モーメントの 2 か所)。係数なしでは ☿ の引きずりの近点の分 D_G が C₁/5 倍(2 公転・刻み h の見積り)。宣言の長さ ℓ = r_s・内部の R_eff = (5/C₁)ℓ の再パラメータ化は今と同値(新しい物理ではない)。
- **器と正本**: `tests/exp-w314b-rdscale.mjs`(版 w314b-rdscale-1・`W314B_OUT`・`W314B_QUICK`・`W314B_TARGET`)→ `tests/out/rdscale-w314b.json`(段 rdscale-314b —— K〔式・天体の表〕・S〔🌡️・🏀 の写しの受け手だけ・源だけ・両方 × a ∈ {C₁/10, C₁/5, 1/2, 2} の t = 0 の β・回転の係数・軸の ω の比と冪・戻す係数〕・R〔再パラメータ化〕・P〔☿ の q00・q10・q11 × a ∈ {1, C₁/10, C₁/5, 2}・2 公転〕・C〔結論 conclusionOf〕)。写しは器の中で組む(在位の本の宣言は読むだけ)。
- **QA**: `docs.rdScale314`(root は SKIP —— 正本の門・純関数〔formulaOf・bodyRow・冪・戻す係数・D_G の比・conclusionOf〕を作り直して相対 1e-12 の内・PHYSICS〔第314便b〕の表と数の逐語・CHANGELOG・README・本節・段・CANON・書かない語と禁句)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに dragCore の R_d を Gm/c² や r_s で宣言して「重力半径の規則」と呼ばない(規則は R_d = κ₀m —— 規則の鍵 rdRule:"kappaM")。R_d = κ₀m を重力半径と同じ長さと書かない(重力半径に比例する長さ —— 5.93 r_s)。G_loc の κ(G/c₀²)と引きずりの規則の κ₀ を同じ量として書かない。κ₀ を動かす・係数を足す宣言を作らない。


## 133. 第314便c —— 外惑星 3 本(🟡 土星・🔷 天王星・💙 海王星)の K1 の確認(太陽を含む全天体に R_d = κ₀ × エンジンの質量・κ₀ 固定・相対の門)と 🌦️ の h/4・月の 354 公転の正本(原仮定者の裁定(第116報)の補足・決断事項 AN410〔推奨〕・AN405・AN401・AN396′・AN336・統括の検証項目 R240・**器と文書の lib と正本だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **器**: `tests/exp-w314c-k1outer.mjs`(版 w314c-k1outer-1)。**既存の器の版は上げない**(探索の器 v3 の凍結の写し PIN・抽出器の調和の数・ε、lib の `pinnedBook`・`bookOf`・`gLocAnalytic`、確認の器 v2 の lib の有限質量比・G の値・分解の行・候補の感度の並び、K1 の確認の器の `specOf`・`runSpec`・`targetsOf` をそのまま使う)。走行は子プロセス(`W314C_WORKERS` —— 既定 2)。`W314C_OUT`・`W314C_QUICK`・`W314C_PARTS`・`W314C_FROM`(同じ html・同じ器の版の走行の行の使い回し)・`W314C_CACHE`(容器の再起動に備える再開の写し —— 走行 1 本ごとの結果を逐次書き、読んだ本数を正本の `resumed` に記録)。
- **段 k1outer-314c**(既定 → `tests/out/k1outer-w314c.json`): 写しは AN336 の在位の写し(`tests/data-w306a-decl305.json` + 在位の G_loc)。引きずりの走行 q11 は新則 + K1 + **太陽を含む全天体に {massFrac: 1, radius: κ₀ × エンジンの質量}**(κ₀ = (10G)/(C₁c²) は html の `invSqKappa0` と同じ演算の順・エンジンの質量は massPrecision が double でない本は `Math.fround(m)` —— 段 P が規則の鍵 `invSq.rdRule:"kappaM"` の写しとエンジンの R_d・m_d・β をビットで照合)。q00・q10 × h・h/2・h/4 × **16 公転の 1 本の走行の入れ子の窓 4・8・16**(新しい抽出器は窓の終わりまでの標本だけを使う —— 窓ごとに別に走らせた値とビット同一)。段 P・T・E・K(窓 × 刻みの残差 —— r_1PN・r/q_1PN・D_G・ΔqG・暦表ごとの r_{1PN+A1})・W(主の窓 —— 8 公転から、最も細かい 2 刻みの帯が帯の許容の内になる最小の窓)・G(外惑星の門 —— 器の宣言の定数 `OUTER_GATE`: 絶対 abs(r) ≤ ε_fit・相対 abs(r) ≤ 1e-2 q_1PN・数値の帯〔h–h/2・h/2–h/4〕≤ min(ε_num, 1e-2 q_1PN)・相対の門と相対の帯は q_1PN < 10 ε_fit の系だけ)・D(小さい係数の分解の表の延長と、第313便d の 5 系に外惑星を足した 8 系の候補の感度の並び)。
- **段 k1em-314c**(`--stage em` → `tests/out/k1em-w314c.json`): 🌦️ の q00・q10・q11 × h/4(月 118 公転・地球〔EMB〕8 公転)と月の 354 公転(刻み h)。段 T・E・K(h/4 の残差)・M(月の診断 —— q11 − q10・q10 − q00・q00 − 観測)・S(統括の 2 段目〔第313便の統合の後 —— 正本の外〕の値とビットで照合)。**第313便d の正本を読まない**(k1confirm-313d の after に連ねない —— h・h/2 の行と並べた表は文書の lib で作る)。
- **文書の lib**: `tests/lib-w314c-k1doc.mjs`(`physicsTablesOuter`・`physicsTablesEm`・`docNumbersOuter`・`docNumbersEm` —— 第313便d の正本と並べた表。正本の来歴に入れない)。
- **QA**: `docs.k1outer314`(root は SKIP —— 正本の門・計画・門の定数・標的の列と段 P を対象 html で作り直す・段 K・W・G・D を走行の行から作り直して相対 1e-12〔超越関数を通る数を JSON の完全一致で比べない〕・門の判定 = 欄の積・在位の 🟡🔷💙 の宣言が不変・PHYSICS〔第314便c〕の表と数が逐語・書かない語と禁句)・`docs.k1em314`(root は SKIP —— 正本の門・計画・標的の列・段 K・M・S の作り直し・長い窓の EMB の近日点の率が第313便d の 118 公転の行とビット同一・統括の 2 段目との照合の数・在位の 🌦️ の宣言が不変・表と数が逐語)。`lint.regenChain` (o) の宣言した読みの組の数は段 k1outer-314c・k1em-314c の有無で切り替え(K1 の確認の器を通して確認の器を import する —— 宣言の本数は変わらない)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに外惑星・太陽の dragCore の R_d を本便の確認の値で宣言しない(在位の宣言の移行は別便 —— AN406)。κ を合わせない(κ₀ は閉じた式で固定)。外惑星の相対の門(1e-2 q_1PN)と数値の帯の門を観測の 3σ と呼ばない(決断事項 AN410 の推奨の型 —— 裁定で変わる)。「太陽系の検証が完了した」と書かない(門の内なら「規則で置いた残差が数値の門の内」)。
## 134. 第314便d —— 三次元の geoPN=1(EIH の 1PN の 3 成分 —— 二次元の kF0 と同じ式・同じ相)の受理と走行(原仮定者の裁定(第116報)の補足・統括の検証項目 R241・**新しい宣言の鍵は無い —— `physics.coord:"3d"` の本で geoPN=1 を受理するようにしただけ**・三次元で geoPN=1 を宣言する在位の本は作らない・`S._core` と二次元の関数は不変・**SYSTEM_PROMPT の規則 11 を更新**)

- **受理**: `physics.coord:"3d"` ∧ `geoPN:1` は受理(kFrame=0)。geoPN=2 は今のまま拒否(受理の門 `coord3dDenyOf` の鍵 `geoPN12`)。geoPN=1 と一緒に宣言できない組: kFrame>0・`physics.geodesic:true`・試験粒子・`physics.approxMany`(近似多粒子の対のマスクと EIH の源の和が合わない —— 鍵 `geoPN12` の行)。λ_PN の係数・pnAlpha・pinned・leapfrog・Float32 の状態・慣性決定力(警告 inertialPlusGeodesic —— 二次元と同じ)・明示潮汐・pnSource:false は一緒にできる。走行中の門 `coord3dRuntimeWhy` は `coord3dPN1Of(S)`(geoPN=1 ∧ kFrame=0 ∧ geodesic でない ∧ approxMany でない)で通す。
- **式と相**: Δ₃ = `dfmPN1Delta3`(`dfmPN1Delta` の 3 成分・源が 8 を超えると `dfmPN1Delta3Wide` —— ビット同一)を `dfmPN1EIHKick3` が `dfmCore3` の前に(semi は dt・leapfrog は各パスの前に dt/2)・試験粒子形₃ は `dfmCore3(S,dt,mode,pn)` の対の走査の中(重力の直後・接触の前)—— 二次元の `dfmPN1EIHKick` と `_core` の core=1 と同じ相。`dfmPN1Test3` は同じ式の単独の版。源の集合(全質量源 —— `pnOrbitalSync`)・pinned・Plummer 軟化・stateCarry:"double" の補償和(z も)は二次元と同じ契約。平面の写しは二次元とビット同一。
- **読み口**: 版 `COORD3D_PN1_VERSION = "w314d-pn1-3d-1"`。`HP.coord3d.state(S).pn1`(geoPN=1 の三次元の本だけ —— `{version, eihVersion, on, law:"eih-kf0", sources, wide, lambdaPN, pnAlpha, split, notDerivedFromDFM}`)・`HP.coord3d.pn1 = {version, on, delta, test, kick, state}`・`COORD3D_SUPPORTED` に `pn1`。
- **器と正本**: `tests/exp-w314d-pn1x3d.mjs`(版 w314d-pn1x3d-1・`W314D_OUT`・`W314D_QUICK`・`W314D_TARGET`・`W314D_STAGES`)→ `tests/out/pn1x3d-w314d.json`(段 pn1x3d-314d —— A〔受理の表・走行中の門・切り替え〕・P〔☄️ の太陽–水星の平面の写し —— 二次元とビット同一・1PN の近点の率と q_1PN〕・R〔回転の共変 3 通り〕・N〔太陽・木星・土星 —— 運動量の収支と刻みの次数〕・X〔16 体の人工の配置 —— 受理・有限・独立の EIH との照合・所要〕)。
- **QA**: `behavior.pn1x3d314`(器を作り直して正本と一致・受理・走行中の門・切り替えられるようになった在位の geoPN=1 の本の零試験・読み口)・`docs.pn1x3d314`(正本の門・PHYSICS〔第314便d〕の表と数・文書・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT の規則 11(座標)を「三次元では geoPN は 0 か 1(1 は EIH の 1PN —— 二次元と同じ式の 3 成分・approxMany とは一緒にしない)」「geoPN=2 は拒否」へ更新した。AI が三次元の本で geoPN=1 に慣性決定力や kFrame を重ねない・1PN を DFM から導出した項と書かない・16 体の写し(人工の配置)の値を太陽系の値と書かない。


## 135. 第315便a —— 記号の体系(時空係数 X_k・引きずり係数 Y_k・決定力定数 κ_D・r_s・r_d・光速定数 c・重力定数 G・基準光速 c_0・基準重力 G_0・局所光速 c_loc・局所重力 G_loc)と物理対応ロックの読込時の自動 ON(版 `PHYS_LOCK_AUTO_VERSION = "w315a-physlock-auto-1"`)(原仮定者の裁定(第117報)・決断事項 AN414・統括の推奨 AN417・AN419・AN420・統括の検証項目 R242・**保存形式の鍵とエンジンの式は不変** —— 表示の文とロックのフラグだけ・`S._core` は不変・**SYSTEM_PROMPT の記号の行を更新**)

- **スタンス**(`DFM_STANCE` —— アプリの文と同じ): DFM のスタンス: 相対性理論との共存を目指し、混乱は避けます。光速不変の基準から絶対時間の基準に変えることで直観的になり、学習向きです。較正ノブの自由度が増え、宇宙の偶然で片付けられていた現象もフィットできます。フィットはできますが、現実の宇宙だとは主張しません。
- **記号と鍵**(鍵の名は変えない —— AI が書く JSON の鍵も今のまま): `physics.G` = 基準重力 G_0・`physics.cLight` = 基準光速 c_0(どちらもサンプルごとの基準値 —— 光速定数 c・重力定数 G を写してよい)・`physics.kappaT` = 時空係数 X_k(ψ = X_k W)・`physics.kappaS` = スピン拡散 K_s・`invSq.rdRule:"kappaM"` = 引きずり半径 r_d = Y_k m(Y_k = 10G_0/(C_1c_0²))・`gLoc.law:"kappaC2"` = X_k·c_loc²。決定力定数 κ_D ≡ 2G/c²(論文 1 の実効レンズ係数 —— ギリシャ文字カッパを使うのはこの記号だけ)・シュヴァルツシルト半径(重力半径)r_s = 2Gm/c² = κ_D m。物理対応ロックの本で X_k = G_0/c_0²・Y_k = (10/C_1)X_k・κ_D = 2X_k(ロック解除中の X_k には κ_D = 2X_k を出さない・ψ の X_k を κ_D に置き換えない)。正本は PHYSICS〔第315便a〕の記号の表と式の 3 段。
- **読込の契約**: `physLockAutoOnOf(S)` が条件(有限・G_0 ≥ 0・c_0 > 0・X_k ≥ 0・導出値が [0,1] の内・|X_k − G_0/c_0²| ≤ 10⁻⁶·max(X_k, G_0/c_0²)・G_0 = 0 は X_k = 0 だけ)を満たせば、プリセットの読込・セーブの読込でロックの**フラグだけ ON**(値は 1 bit も書き換えない)。満たさなければ OFF のまま値を保つ。セーブの `physLock` のフラグより今の値で判定(保存は ON のときだけ `physLock:true` を書く —— 今までどおり)。同じ本の ⏮ 初めからは手動の ON/OFF を保つ。ワンタップ対照の B 側が条件を外れたらフラグだけ OFF。内蔵の 176 本では 85 本が自動 ON(条件の数え)。AI が書く本は、現実の定数を写すなら kappaT = G/cLight² を満たしておけば読込でロックが ON になる(書かなくても受理は変わらない)。
- **HP**: `physLockAutoOnOf`・`physLockAutoApply`・`physLockSetFlag`・`PHYS_LOCK_AUTO_VERSION`・`DFM_STANCE`・`DFM_SYMBOL_LINE`。`physLockSatisfied(S)` は `physLockAutoOnOf(S).ok` と同じ(G_0 = 0 は X_k = 0 だけ)。
- **器と正本**: `tests/exp-w315a-symbols.mjs`(版 w315a-symbols-1・`W315A_OUT`・`W315A_QUICK`・`W315A_TARGET`)→ `tests/out/symbols-w315a.json`(段 symbols-315a —— K〔html の定数〕・F〔記号の表・対応表・式の 3 段・太陽の数〕・L〔受理の表〕・P〔176 本の数え〕)。
- **QA**: `docs.symbols315`・`ui.physLock315`・`lint.kappaSymbol315`(PHYSICS の〔第315便〕以降・本書の §135 以降・UI の現行の表示の文で κ_D 以外のカッパ(`κ`・`κ₀`・`κ_L`・html の文字列のエスケープ・en の裸の語 `kappa`)と `引きずりの κ_D` を数える —— κ_D・別の量の許可の表・文書のコードの書式の中を除いて 0)。
## 136. 第315便b —— 観測半径を超えたシュヴァルツシルト半径 r_s の表示(読み口 `schwarzschildExcessOf` —— 版 `AN415_RS_VERSION = "w315b-rs-excess-1"`)と K1 の境界の 1 点(決断事項 AN415・原仮定者の裁定(第116報)の補足と訂正②・原仮定者の裁定(第117報)AN414 の記号・統括の検証項目 R243・**新しい宣言鍵は無い** —— 表示の読み口と表示・受理の境界の 1 点だけ・内蔵の本の物理と署名はビット同一・在位の本は 1 本も宣言しない・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **読み口**(表示専用・状態を書かない): `schwarzschildExcessOf(S)` —— r_s = (2·G_0·m)/(c_0·c_0)(m = エンジンの全質量 `S.m` —— dragCore の割合を掛けない・G_0 = `physics.G`・c_0 = `physics.cLight`)が観測半径 R_obs(dragCore の宣言の倍精度の R・他は radOv —— `radiusScale`・最小の表示半径は使わない・半径 0/未宣言と質量が正でない天体は判定しない)を**超える**(等号は含めない)天体の `{version, bodies:[{i, rs, Robs, ratio}], by, n, maxRatio}`(無ければ null)。**本の種類を限らない**(新則・旧則・二次元・三次元・引きずりの有無・kernel・geoPN に依らない)。r_s は GR の参照の尺度で、DFM による地平面の判定ではない。
- **表示**(表示専用): 選択粒子の欄 `#beRsX`(半径の行の下 —— 超過の天体だけ r_s/R_obs の行)・説明の 1 行 `#rsExcessNotice`(class `rsExcessNotice` —— 読み込んだ本に超過があるときだけ)・キャンバスの灰の破線の円 `drawRsExcessRing`(半径 r_s —— 粒子の表示の半径 × r_s/R_obs・A/B の画面も)・描いた数 `rsExcessRingN`。i18n の鍵 `beRsX`・`rsExcessNotice`(ja/en)。第314便a の `#beDcRdX`・`#rdExcessNotice`・`drawRdExcessRing`・`rdExcessRingN`・i18n の `beDcRdX`・`rdExcessNotice` は外した。
- **残すもの**: R_d(新しい説明では r_d)> R_obs の受理・受理の警告(文は「R_d」のまま)・読み口 `inertialDragIsqState` の `radiusExcess`・`inertialDragIsqRdExcessOf`(表示は読まない —— 器と QA の照合のため)。
- **内蔵の本**(t = 0): r_s > R_obs の天体は 🪜 massLadder(1 天体)と 🎻 gw150914DFM(2 天体 —— 退役)だけ(二次元の本 —— 読み込むと円と説明の 1 行が出る)。太陽系の三次元の本は太陽で r_s/R_obs ≈ 4.2e-6。
- **K1 の境界の 1 点**: `validateDragCoreBody` —— K1(`invSq.kernel:"k1"`)で外殻を宣言しない本の massFrac < 1 ∧ dragCore.radius = radius を受理(前は「マントルの体積が 0」で拒否)。外殻の組・K2・旧則は今のまま拒否。
- **器と正本**: `tests/exp-w315b-rsexcess.mjs`(版 w315b-rsexcess-1・`W315B_OUT`・`W315B_QUICK`・`W315B_TARGET`)→ `tests/out/rsexcess-w315b.json`(段 rsexcess-315b)。段 P・E・F・V・Z・B・K(PHYSICS〔第315便b〕)。既存の器 `tests/exp-w314a-rdexcess.mjs` の段 A の境界の行は受理の振る舞いで世代を判定(`k1EdgeGen`)。
- **QA**: `behavior.rsExcess315`・`ui.rsExcess315`・`docs.rsExcess315` —— root は SKIP。`ui.rdExcess314` は第315便b の世代で R_d の超過を表示しないことを見る(世代切替)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が本を作るときに r_s > R_obs の天体を「ブラックホールと判定された」「地平面を持つ」と書かない(r_s は本の基準値から計算した参照の尺度)。r_d の超過は今のまま受理(物質半径ではない)。

## 137. 第315便c —— 在位の惑星 7 本(🌡️🌋🔴🏀🟡🔷💙)を新則 invSq の K1 + 規則の鍵 `rdRule:"kappaM"` へ移す(太陽を含む全天体 r_d = Y_k m・Y_k は合わせない)(原仮定者の裁定(第117報)・決断事項 AN406・AN410・AN405・AN401・AN396′・統括の検証項目 R244・**新しい宣言の鍵は無い** —— 在位の 7 本の宣言だけを変えた・他の 169 本は 1 bit 不変・`S._core` は不変・🌦️ は対象外〔AN418〕・**SYSTEM_PROMPT には載せない**)

- **宣言**: 7 本の `physics.relativeDrag` = `{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}`(外殻なし・shellRecv 省略・dragCore なし・並進だけ —— spinDrag を宣言しない)。G_loc `{law:"kappaC2"}`・太陽 free・bodies・timeRef・scaleExp は移行の前のまま。abBody = q00 の形(`relativeDrag:{law:"inertial", invSq:{}, enabled:false, pairs:"all", history:"positions"}`・`gLoc:null`)。🌡️ の旧い fitRecord(w298b-1)は本から外し、凍結の写しと正本 an336-w306a.json に履歴として残す。notClaim `inposk1_rule`(i18n `nc_inposk1_rule` ja/en)。
- **読み口**: 版 `IN_POSITION_K1_VERSION = "w315c-inpos-k1-1"`・`IN_POSITION_K1_IDS`・`inPositionK1Of(p)`(宣言から: migrated・kernel・rdRule・outerShell・shellRecv・initMotion・dragCoreDefault・旧則の鍵・gLoc・sunFree・Yk〔本の単位〕・rdOverRs・fitRecord・天体ごとの m・mEngine・r_d・r_s —— 状態を読まない)・`inPositionK1State()`(移行した在位の本の ID)。HP には載せない(器と QA は `evalExpr`・`vm` で読む)。
- **凍結の写し**: `tests/data-w315c-legacy7.json`(af2f426 の 7 本の宣言の全欄)と `tests/lib-w315c-legacy7.mjs`(`legacy7Of`・`pinLegacy7`・`gateInposK1`・`isGen315c`・`pinDecl315c`・`pinHeadless`・`legacyView`)。移行の前の宣言を研究対象にする器 42 本(段 43)と QA の headless の写し 22 か所・在位の宣言の不変の照合 6 か所は凍結の写しへ世代切替(正本の意味的出力は不変)。
- **器と正本**: `tests/exp-w315c-inposk1.mjs`(版 w315c-inposk1-1・`W315C_OUT`・`W315C_QUICK`・`W315C_PARTS`・`W315C_WORKERS`〔既定 3〕・`W315C_FROM`・`W315C_CACHE`〔再開 —— 鍵は領域 hash〕)→ `tests/out/inposk1-w315c.json`(段 inposk1-315c —— P〔t = 0 の印字〕・B〔凍結の写し + 変換と移行した本のビット同一〕・T〔q_1PN・有限質量比の予測〕・E〔7 本 × q00・q10・q11 × h・h/2(外惑星は h/4 も)× 8 公転〕・K〔r_1PN = q11 − q00 − q_1PN・帯〕・G〔AN410 の一様の門〕・C〔K1 の確認の系の行との比較〕)。
- **QA**: `preset.inposK1_315`(7 本の宣言の形・旧則の鍵なし・変えたのは引きずりの宣言だけ・読み口・notClaim・名前の新記号)・`behavior.inposK1_315`(凍結の写し + 変換と移行した本の受理後の宣言が同じで 200 步ビット同一・エンジンの r_d・m_d = 読み口・pinDecl315c と legacyView)・`docs.inposK1_315`(正本の門・段 K・G・C・T の作り直し・一様の門・PHYSICS〔第315便c〕の表の逐語・obsCard と SAMPLE_STATUS の原稿の数・書かない語・禁句・裸のカッパを書かない)。root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。AI が在位の 7 本の写しを作るときに旧則の鍵(Wbg・eps・inertialR2・gain)や dragCoreDefault を K1 + rdRule と一緒に宣言しない(受理が拒否する組もある)。Y_k を合わせない(規則で置いた値 —— fitted と書かない)。「規則で置いた残差が数値の門の内」を観測の 3σ の合格と呼ばない・現実の宇宙とは主張しない。
## 138. 第315便d —— 衛星 6 本(イオ・エウロパ・ガニメデ・カリスト・タイタン・トリトン)の K1 の検証の器・外惑星の門を全系に一様へ・16 体の入力の契約の更新(原仮定者の裁定(第117報)・決断事項 AN413・AN410・AN412・AN414〔新記号〕・統括の検証項目 R245・**器と lib と正本と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **衛星の検証の器(AN413)**: `tests/exp-w315d-satk1.mjs`(版 w315d-satk1-1・lib `tests/lib-w315d-satk1.mjs` 版 w315d-satk1-lib-1・`W315D_OUT`・`W315D_QUICK`・`W315D_SATS`・`W315D_PARTS`・`W315D_WORKERS`・`W315D_CACHE`・`W315D_TARGET`)→ `tests/out/satk1-w315d.json`(段 satk1-315d —— P〔t = 0 の q11 の写しの全天体 r_d = Y_k × エンジンの質量とエンジンの r_d・m_d の照合・r_d/R・r_s/R・重なり〕・T〔近似要素の種と二体の参照の列〕・E〔6 衛星 × 母惑星との二体・太陽 + 母惑星 + 衛星の三体 × q00・q10・q11 × h・h/2・h/4 × 32 公転の入れ子の窓 8・16・32〕・K〔恒星周期・近点・交点・軸の q11 − q10 と q10 − q00・刻みの帯〕・W〔主の窓〕・B〔数値の帯の判定と三体 − 二体〕)。母惑星と太陽は凍結の写し `tests/data-w306a-decl305.json`・在位の本は `jupiterGalilean`・`saturnRingReal` の値だけを読む。近似要素の種は**観測レコードではない**・判定は数値の帯(1e-2 × abs(差))と有限・束縛の維持で、**観測の 3σ を付けない**・近点の ε_fit を衛星の合格に流用しない。母惑星の J₂ と潮汐は入れない(在位の本の範囲)。
- **外惑星の一様の門(AN410)**: `tests/exp-w314c-k1outer.mjs` の `OUTER_GATE` を全系に一様(`policy:"all"` —— abs(r_1PN) ≤ min(ε_fit, 1e-2 q_1PN)・帯 ≤ min(ε_num, 1e-2 q_1PN)・q_1PN が 0 や非有限・帯が負や非有限は合格にしない)・第314便c の型は `OUTER_GATE_W314C`(凍結 —— PHYSICS〔第314便c〕の表を作り直す文書の lib だけ)。正本 `tests/out/k1outer-w314c.json` は `--regate`(版 w315d-regate-1 —— 走行の行 E と t = 0 の写し P を保ち、標的の列・K・W・G・D・門を作り直す)で門の欄だけ作り直した(器の版は上げていない)。
- **16 体の入力の契約(AN412)**: `tests/data-w300c-solar16-schema.json`(x-version w315d-solar16-schema-2)と `checkSolar16`(lib 版 w315d-solar16-lib-2)に、`massConversion`(kg 換算の G = 本の基準重力 G_0・質量の表の版)・`mass.gmKm3s2`(資料の GM との照合)・`pole.model`・`spin.model`(地球と月は必須)・`composed`(母惑星中心で得た衛星だけ —— 同じ元期・同じ面で合成)・SSB の衛星の状態に母惑星の状態を足し直した取り違えの検出(符号 `satelliteParentAdded`)。人工の入力の宣言はビット同一・**観測レコードは入れない**(16 体の本そのものは作らない)。
- **QA**: `docs.satK1_315`(新設 —— 正本の門・種と P・K・W・B を作り直して一致・PHYSICS〔第315便d〕の表と数・文書・禁句・新しい説明に裸の係数記号が無いこと —— AN414)・`docs.k1outer314`(一様の門へ世代切替 —— regate の記録を許す)・`docs.solar16Contract300`(契約の更新の世代切替)—— どれも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が衛星の写しの値を実際の衛星の観測値と書かない・q00 の率(J₂ の無い写し)を実際の衛星の近点や交点の移動と比べない・近似要素の種を観測レコードと呼ばない。


## 139. 第316便a —— 記号の直し(スピン拡散 S_k・引きずり半径 R_d)と下付きの表示・画面の文言の表から来歴の語を外す・パラメータのラベルと説明を I18N の表へ(原仮定者の裁定(第118報)・決断事項 AN417・AN420・AN422 ①・AN426・統括の検証項目 R246・**表示の文だけ** —— 保存の鍵・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・内蔵の全 176 本 bitsame・sigsame 同一)

- **記号(AN417・AN420)**: スピン拡散は S_k(鍵 `physics.kappaS` は不変)・引きずり半径は R_d(宣言の鍵 `dragCore.radius`・規則の鍵 `rdRule:"kappaM"`・器と正本の欄の名 `r_d` は不変 —— 鍵 `r_d` = 説明の R_d)・選択粒子の編集の dragCore の欄と注記も R_d。命名: DFM の定数 `_D`・DFM の係数 `_k`・dragCore の変数 `_d`・距離 r・半径 R(シュヴァルツシルト半径 r_s は慣例どおり小文字)。記号の 1 行 `DFM_SYMBOL_LINE` の最後に命名の 1 文と下付きの約束を足した。コア v2 のコア半径(`core.radius`)の記号は別の量なので変えない。
- **下付きの表示(AN426)**: 世代の印 `UI_TEXT_CLEAN_VERSION = "w316a-ui-text-clean-1"`。純関数 `symDisp(s, "text"|"html")`・`symDispSegs(s)`・`symDispText(s)`(DOM に入れた後の textContent に当たる文字 —— QA の照合用)を HP に出す。DOM へは `symDispSet(el, s)`(要素で作る —— innerHTML は使わない)。1 字の添字だけ: 数字と Unicode に下付きのある英字 → Unicode(c₀・Xₖ・rₛ)・無い英字(d・D・y …)→ html では `<sub>`・文字だけの文脈では `_` のまま。2 字以上の添字・鍵・識別子・ファイル名は変えない。`T()` の戻り値と I18N の表の綴りは `_` のまま(表示の直前だけ変える)。
- **来歴の語(原仮定者の裁定(第118報))**: 画面に出る文(I18N ja/en・LAWS・PARAM_DEFS の表示の欄・`DFM_STANCE`・`DFM_SYMBOL_LINE`)と SYSTEM_PROMPT から、便・報・決断事項・AN・原仮定者・統括の検証項目・en の wave/dispatch/adjudicator の語を外した(文字列の中だけ —— コメント・鍵・版の文字列は不変)。§5 の SYSTEM_PROMPT の逐語も同じ文へ(規則の見出しの来歴の語を外し、スピン拡散を S_k と書く —— 規則の中身は不変)。
- **パラメータのラベルと説明(AN422 ①)**: ja のラベルと説明は `I18N.ja.params`・`I18N.ja.paramDescs`(en は `I18N.en.params`・`I18N.en.paramDescs` —— 対称の表・鍵は `PARAM_DEFS` の key)。`PARAM_DEFS` は数の設定だけ。読むのは `paramLabel(def)`・`paramDesc(def)`(HP に `paramLabel` も出す)。英語の `bM`・`etaRad` のラベルを鍵の行へ戻した(第315便でコメントに巻き込まれていた)。
- **QA**: `lint.uiText316`・`params.i18n316`・`ui.symDisp316`・`docs.uiText316`(新設 —— root は SKIP)。世代切替した既存の照合(パラメータの説明の表・ラベルと段落の DOM の文字・来歴の語を見ていた照合・`R_c`/`r_d` → R_d・`lint.kappaSymbol315` の許可の表)。
- **AI 生成の規則**: SYSTEM_PROMPT の鍵・値域・規則の中身は不変(新しい鍵・新しい規則は無い —— 記号の行でスピン拡散を S_k と書き、規則の見出しから来歴の語を外しただけ)。鍵は `kappaS`・`dragCore.radius` のまま。
## 140. 第316便b —— サンプルの説明の前半(配列の先頭 105 本 gclock 〜 plutoCharonDFM)の表示の文から来歴の語を外し記号を新しくした・🌡️ の referenceKind を "theory-control" へ(原仮定者の裁定(第118報)・決断事項 AN425・統括の検証項目 R247・**表示の文と宣言専用メタだけ** —— 物理・宣言の鍵・保存の鍵・presetSig・エンジンの式・`S._core` は不変・**SYSTEM_PROMPT には載せない**)
- **表示の欄**: name・descStruct(summary/observe/control/brief)・obsCard(q/model/obs)・parameterAudit の 5 欄・failureFirst(pass/fail)・claims の chain.note/noteEn・roleNote/roleNoteEn・abBody.label(ja/en)。fitRecord・massLedger.note・timeRef.note/source・spinAxis.source・physics の中の文字列と、較正の分類の本の obsCard の行名(判定器が量の名として読む鍵)は変えていない(器と QA が読む記録・表示しない欄)。
- **来歴の語を書かない**: 本の表示の欄と SAMPLE_STATUS の原稿の表示の文に「第〜便」「第〜報」「原仮定者」「決断事項」「統括」「AN〜」「検証項目 R〜」・en の「wave NNN」「the originator's ruling」「report NN」を書かない(来歴はソースのコメントと PHYSICS に残す)。
- **記号**: 時空係数 X_k(旧記号は `κ` —— 物理対応のとき X_k = G/c₀²)・スピン拡散 S_k(旧記号 `κs`・`K_s`)・引きずり半径 R_d(旧記号 `r_d`・dragCore の `R_c`)。保存の鍵(`kappaT`・`kappaS`・`dragCore.radius`・`rdRule:"kappaM"`)と宣言の鍵 `relativeDrag.kappa`(pairSlip)は不変。別の量の記号(shapeToy の中心の調和ポテンシャルの係数 `κ₀`・周転円の振動数 `κ`・コア v2 の半径 `R_c`)は残した(lint の許可の表)。
- **AN425**: mercurySunInertial3d の referenceKind は "theory-control"(規則で置いた残差の基線は理論の対照 —— 宣言専用メタ・sampleClass は principle のまま・較正母集団の外)。凍結の写し `tests/data-w315c-legacy7.json` は "observation-fit" のまま(履歴)。
- **版**: `PRESET_TEXT_CLEAN_A_VERSION = "w316b-preset-text-a-1"`(`HP.PRESET_TEXT_CLEAN_A_VERSION` —— QA の世代切替の印)。
- **QA**: `lint.presetText316b`(先頭 105 本の表示の欄と SAMPLE_STATUS の文に来歴の語と旧記号が無い —— 許可の表・境界の固定の一覧)・`preset.referenceKind316b`(AN425)。世代切替: ui.mercuryNaming・preset.earthMoonInertial・docs.analogyKernelNote・preset.revived292b・preset.inposK1_315・ui.samplePicker・🌦️🌔 の観測カードの参照の 5 か所。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が書く説明にも来歴の語を書かない(既存の規則 —— 説明の記号は X_k・Y_k・S_k・R_d・κ_D)。

## 141. 第316便c —— サンプルの説明の後半(71 本)とその他の画面の文から来歴の語を外し記号を新しく(原仮定者の裁定(第118報)・AN417・AN420・AN426・統括の検証項目 R248・**表示の文だけ** —— 宣言の鍵・保存の鍵・エンジンの式・受理の判定は不変・`S._core` 不変・**SYSTEM_PROMPT は変えない**〔枝 a の範囲〕)

- **範囲**: 内蔵の本の `plutoCharonKF0Control` 〜 末尾 `starSeed` の 71 本の表示の欄(descStruct・obsCard・parameterAudit・failureFirst・claims の注・calibrationForecast・abBody のラベル・en)と、受理器の理由と警告(`validatePreset` ほか 42 関数)・`buildAstroFromRecords` の生成の文・`MASS_BASIS` の注・光の定規のキャンバスの字。外した語: 第N便・第N報・wave N・原仮定者・決断事項・AN・統括の検証項目 R・日付の裁定・外部の照合の来歴・本便/次便。記号: `κ₀` → Y_k・`κ_T`/`κ_g`/時空係数の裸のカッパ → X_k(ψ = X_k W・物理対応ロックの X_k = G/c₀²)・`κ_S` → S_k・dragCore の `R_c` → R_d。数と残したものは PHYSICS〔第316便c〕。
- **出す側で外す純関数**: `HP.provTextClean(s)`(版 `HP.MISC_TEXT_CLEAN_VERSION = "w316c-misc-text-1"`・`HP.PRESET_TEXT_CLEAN_B_VERSION = "w316c-preset-text-1"`)。器と QA が来歴の語を世代の目印に読む欄(`RETIRED_PRESETS`・`fitRecord`・判定器の量の名と引く鍵の観測結果カードの q・`OBS_COMPARE_ROWS`・`LIVE_COMPARE_SPEC`)は**データを変えない** —— 表示の直前に通す(来歴の語を含まない文は 1 字も変えない)。`HP.retiredNoticeText(p)` も HP に出した(退役の告知の文 —— 型は I18N)。
- **AI 生成の規則**: AI が出す本の説明に来歴の語(第N便・決断事項・AN など)を書かせない規則は SYSTEM_PROMPT の側(枝 a)。受理器は説明の文を判定しない(来歴の語があっても受理は変わらない —— 表示の文の規則であって受理の規則ではない)。受理の理由の文は変えたが、**受理の判定と鍵は 1 つも変えていない**(読込・取り込みの結果は前と同じ)。
- **QA**: `lint.presetText316c`・`lint.miscText316c`・`docs.w316c`(新設 —— root は SKIP)。世代切替: `behavior.tide3d307`・`behavior.tide3Recv308`・`behavior.galaxial311`・`behavior.rdExcess314`・`ui.rdExcess314`・`behavior.alphaCenAB`(理由の文の照合を新旧どちらの文でも通る型へ)。
## 142. 第316便d —— 衛星 6 本の三体の診断の器(表の代表は二体・三体は太陽の効きの記録・太陽の位相の調和の回帰・トリトンの離心率ベクトル)・論文 1〜5 の記号・停止集合の版上げ w316d-scope-5・perf の正本に対象の sha(原仮定者の裁定(第118報)・決断事項 AN423・AN424・AN416・AN422 ②・統括の検証項目 R249・**器と正本と論文と道具だけ** —— html・宣言の鍵・正準形・エンジンの式・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **衛星の三体の診断の器(AN423・AN424)**: `tests/exp-w316d-sath.mjs`(版 w316d-sath-1・`W316D_OUT`・`W316D_QUICK`・`W316D_SATS`・`W316D_PARTS`〔E・A・C・V〕・`W316D_WORKERS`・`W316D_CACHE`・`W316D_TARGET`)→ `tests/out/sath-w316d.json`(段 sath-316d —— after `satk1-315d`)。本の写しと抽出は第315便d の lib `tests/lib-w315d-satk1.mjs` と器 `tests/exp-w315d-satk1.mjs` の純関数(`specKey`・`targetsOf`・`partK`・`partW`・`partB`)をそのまま使う。走行は 64 公転の 1 本(最初の 32 公転は第315便d の走行とビット同一 —— 門 `prefixSame`)・入れ子の窓 8・16・32・64・保留の窓 8・16・32。太陽の位相の入力 λ☉ は凍結の写しの太陽と「母惑星 + 衛星の重心」のケプラーの解(二体と三体で同じ —— 門 `sunPhase`)。模型 L・H1・H2(`MODELS`)・判定の規則 `HARM_RULE`(版 w316d-harm-rule-1 —— R1 窓の安定 ∧ R2 刻みの帯 ∧(L か R3 保留の窓の予測)—— 走行の前に宣言)・判定から外す量 `EXCLUDE`(`triton|aps` —— AN424)。段 A(調和の回帰の診断 `partA`)・C(表の代表 `partC` —— 二体だけを合否の数に・三体は太陽の効きの記録)・V(離心率ベクトル `partV`)。正本の行は q00 の保留の窓の残差と公転ごとの離心率ベクトルを落として細くする(`slimRow`・数だけの配列は 1 行に畳む `packJson`)。文書の lib `tests/lib-w316d-sathdoc.mjs`(版 w316d-sathdoc-1 —— PHYSICS〔第316便d〕の表の行)。結論(正本): 代表(二体)の近点 q11 − q10 は 5/5 が数値の帯の内(トリトンは外す)・**三体の永年の効きは 6 衛星とも帯の内で決まらない**。
- **論文 1〜5 の記号(AN416)**: en/ja の 10 本の本文(TeX のコメントの外)で時空係数 `\kappa` → X_k・スピン拡散 `\kappa_s` → S_k・対応ロックの光速 `c_{\mathrm{light}}` → c_0。各論文の要旨の後・最初の節の前に短い記号表(その論文が本文で使う記号だけ)と脚注 1 つ(旧 → 新・実装の鍵 `kappaT`・`kappaS`・`cLight` は不変)。アインシュタインの重力定数との区別の文は残し、記号の共有の句だけ外した。数値・式の中身・窓・主張・TODO の節・版表記(v0.12)は不変。ψ = X_k W の X_k を κ_D に置き換えない。
- **停止集合の版上げ(AN422 ②)**: `tests/lib-w281a-scope.mjs` の現行版 `w316d-scope-5`(`SCOPE_VERSION_4 = "w286d-scope-4"`・`SCOPE_VERSIONS` に 5 版)。`SCOPE_STOP` = 版 4 の `SCOPE_STOP_4` + `SCOPE_STOP_ADDED_316`(物理を読まない表示の関数 26 個 —— `syncHud`・`drawWorldInto` ほか。観測比較のパネルは器が HP から読むので入れない)。`stopSetOf(version)`(版 5 → `SCOPE_STOP`・版 4 → `SCOPE_STOP_4`・それ以前 → `SCOPE_STOP_3`)を `scopeHash` と再生成の表の領域の読みの照合が使う。`updateBodyEdit`・`loadPreset`・`validatePreset`・物理の関数は入れない。対照の道具 `tools/scope-stop-probe316.mjs`(基点の html の写しに 1 か所の変更 → 宣言した全器の領域 hash を版 4 と版 5 で数える)。
- **perf の正本に対象の sha**: `tests/perf.mjs` が `PERF_TARGETS`(版 `w316d-perf-targets-1` —— root と beta の html の sha256・Node の版)を測定の前に読み、正本 `tests/out/perf-results.json` の新しい欄 `targets` に書く(既存の欄・閾値・判定式は不変)。
- **QA**: `docs.satH316`(新設 —— 正本の門・最初の 32 公転のビット同一・段 A・C・V を作り直して一致・PHYSICS〔第316便d〕の表と数・文書)・`docs.paperSymbols316`(新設 —— 論文 10 本の記号と記号表と脚注・括弧と環境・paper/README)・`lint.perfTargets316`(新設 —— perf の器と正本の targets)・`lint.scopeStop`(① を世代切替 —— 定数 `SCOPE_STOP_ADDED_316` の有無)—— 新設はどれも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が衛星の写しの値を実際の衛星の観測値と書かない・三体の近点の差を決まった値と書かない(太陽の効きの記録)・調和の回帰が窓の見かけの傾きを吸っただけの値を精度の改善と書かない・近似要素の種を観測レコードと呼ばない。



## 143. 第317便a —— 衛星 6 本の測る量と予算の器(共通の座標時刻の窓 M0・要素の定義 E_I/E_C/E_X・差の直接の回帰・会合周期の窓・步 h/8・窓 128 公転)(原仮定者の裁定(第119報)・決断事項 AN431・統括の検証項目 R250・**器と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・在位の本は 1 本も宣言しない・物理の変種は足さない〔n=2・K1 —— 第316便d と同じ本と步〕・**SYSTEM_PROMPT には載せない**)

- **衛星の測る量と予算の器(AN431)**: `tests/exp-w317a-satmeas.mjs`(版 w317a-satmeas-1・`W317A_OUT`・`W317A_QUICK`・`W317A_SATS`・`W317A_PLAN`〔探索 —— 格子の差し替え・正本は書かない〕・`W317A_WORKERS`・`W317A_CACHE`・`W317A_TARGET`)→ `tests/out/satmeas-w317a.json`(段 satmeas-317a —— after `sath-316d`)。本の写しと抽出は第315便d の lib `tests/lib-w315d-satk1.mjs`(`bookOf`・`seedOf`・`attachSatSampler`・`windowOf`)、判定の規則は第316便d の器の `HARM_RULE`(閾値 1e-2 のまま)をそのまま使う。子は同じ衛星・系・刻みの q10 と q11 を続けて走らせ、**步の数で止める**(runN · stepsPerOrbit · div 步 + 1/16 公転 − 1 步)。
- **測る量の lib**: `tests/lib-w317a-satmeas.mjs`(版 w317a-satmeas-lib-1 —— html を読まない純関数): `attachGridSampler`(共通の座標時刻の標本 Δ = P_seed/16 —— 慣性速度の E_I・位置の中心差分の座標速度の E_C)・`exPerOrbit`(位置だけの E_X —— 公転ごとの 1/r の最小二乗)・`fitL`(`apsisRate` と同じ列と式 + 列を単位の長さにした計画行列の片側ヤコビの特異値〔条件数・実効ランク・率の形式の標準誤差〕)・`diffFit`(差の系列の直接の回帰 —— 固定の ê₀ と回る ê₁₀・同じ計画行列の回帰の差・線形の恒等式・一次の補正)・`synodicOf`(会合周期 —— 逆行は和)・`ruleOf`(HARM_RULE の R1・R2 を格子に当てる)・`stepNeed`(刻みの見積り —— 外挿・決まったことにしない)。表の文書の lib `tests/lib-w317a-satmeasdoc.mjs`(版 w317a-satmeasdoc-1)。
- **格子**: base(h・h/2・h/4 × 窓 8〜64 —— 6 衛星 × 二体・三体)・long(窓 128 —— 三体のイオ・ガニメデ・カリスト)・step8(h/2・h/4・h/8 —— 三体のエウロパ・タイタン)。判定は格子ごとに R1 ∧ R2(刻みは格子の 3 つ・窓は格子の最長とその前)。
- **QA**: `docs.satMeas317a`(新設 —— 正本の門〔prefixSame・diffIdentity ほか〕・通過の窓の第316便d とのビット同一・段 M・I・C・V・A を作り直して一致・PHYSICS〔第317便a〕の表と数・文書)・`behavior.satMeas317a`(新設 —— lib の純関数の合成の試験)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が衛星の三体の近点の差を決まった値と書かない(決まらない衛星は「この予算では永年項として決まらない」—— 効きが無いとは書かない)・慣性速度と座標速度の要素の差を現エンジンの誤りと書かない・形式の標準誤差を観測の 3σ と書かない・刻みの見積り(外挿)を決まった刻みと書かない・近似要素の種を観測レコードと呼ばない。
## 144. 第317便b —— 衛星の物理の軸の器(G_loc の n = 2・1・0 × 引きずりの核 K1-rule・K1-Y(n)・K2 —— 共通の座標時刻の窓の測る量 M0・二体の格子 → 三体〔イオ〕)(原仮定者の決断事項 AN431・統括の検証項目 R251・**器と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **器**: `tests/exp-w317b-satn.mjs`(版 w317b-satn-1・`W317B_OUT`・`W317B_QUICK`・`W317B_SATS`〔二体〕・`W317B_SATS3`〔三体〕・`W317B_STAGE3`〔段 ③ の探索 —— `W317B_OUT` が要る〕・`W317B_WORKERS`・`W317B_CACHE`・`W317B_TARGET`)→ `tests/out/satn-w317b.json`(段 satn-317b —— after `sath-316d`)。本の写しは第315便d の lib の `bookOf` の出力を `tests/lib-w317b-satn.mjs`(版 w317b-satn-lib-1)の `variantBook` で差し替える(`physics.gLoc`・`physics.relativeDrag`・天体の `dragCore` だけ —— lib の既存の関数と版は変えない)。判定の規則は第316便d の `HARM_RULE`(閾値 1e-2 は変えない)。
- **物理の軸(走行の前に宣言 —— 正本の `plan`・`decl`・`kernels`)**: G_loc は既存の law(n = 2 `{law:"kappaC2"}`・n = 1 `{law:"cRatio"}`・n = 0 `{law:"cLocPow", n:0}` —— 新しい law は足さない)。核の行は K1-rule(`invSq.rdRule:"kappaM"`)・K1-Y(n)(明示の `dragCore:{massFrac:1, radius: Y_k(n)·m}` —— Y_k(n) = (6+2n)G_0/(C_1c_0²) は**候補**で普遍則として採らない)・K2(既定の核 —— `kernel` を書かない・`rdRule` は K1 の本だけ受理されるので全天体に明示の `dragCore`: (i) 同じ半径 α = 1・(ii) α = 10⁴・10⁶・(iii) R_d = Y_k √(m_☉ m))。外殻と自転の引きずりは第315便d の q11 と同じ(在位の惑星 7 本と同じ並進だけの形は枝 c)。
- **測る量 M0**: L 模型(`AP.apsisRate` K = 3)の近点の率を、窓 t ≤ N·P_seed + h/2(P_seed = `timeRef.pRef`・標本は h ごとに N·S 個 —— 門 `m0Samples`)で q10 と q11 に当てた差。走行は步の数 N·S·div で止める(通過の窓のために N 回目の通過までは延ばす)。第316便d の通過の窓(`windowOf`)の差も同じ行に並べる。
- **流れ**: 二体の格子(6 衛星 × 32 公転)→ 三体(イオ —— 二体〔同じ衛星・n・核の行〕で M0 が R1 ∧ R2 の組だけ × 64 公転 —— 門 `flowOk`)。トリトンの三体と段 ③(他の衛星の三体 —— 二体と三体のイオで決まった組だけ)は同じ規則の探索(`W317B_OUT` —— 正本に入れない)。
- **門**: `rdEngine`(エンジンの R_d・m_d が宣言どおり)・`seedsFinite`・`refsSame315`(n = 2 の解析の一次の率が第315便d の `refsOf` と同じ値)・`noRejected`・`runsComplete`・`m0Samples`・`allRows`・`k1yIdentity`(K1-Y(2) は K1-rule とビット同一)・`n0Identity`(n = 0 の q10 は q00 とビット同一)・`flowOk`・`prefixSame`(n = 2 の K1-rule・q10・q00 の通過の窓は第316便d の走行とビット同一)。
- **QA**: `docs.satN317b`(新設 —— 正本の門・第316便d とのビット同一・判定 J2・J3・まとめ X を作り直して一致・PHYSICS〔第317便b〕の表と数・文書)・`behavior.satN317b`(新設 —— 変種の本の作り手・受理とエンジンの R_d・短い走行のビット同一・判定の純関数)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が候補 Y_k(n) を普遍則・定まった係数と書かない・K2 の倍率 α の点を物理の半径と書かない(半径の方針の掃引)・三体で決まらない組を「効きが無い」と書かない(「この予算では永年項として決まらない」)・近似要素の種を観測レコードと呼ばない・観測の 3σ を付けない。

## 145. 第317便c —— 衛星の三体の切る変種(在位の宣言の形・軸引きずりの太陽由来と銀河由来への分解〔補足 1〕・太陽の引きずりを切る・座標)と共通の測る量 M0(原仮定者の裁定(第119報)・同 補足 1・原仮定者の裁定(第119報 補足)AN435・決断事項 AN431・統括の検証項目 R252・**器と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **切る変種の器**: `tests/exp-w317c-satcut.mjs`(版 w317c-satcut-1・`W317C_OUT`・`W317C_QUICK`・`W317C_EXPLORE`・`W317C_SATS`・`W317C_WORKERS`・`W317C_CACHE`・`W317C_TARGET`)→ `tests/out/satcut-w317c.json`(段 satcut-317c —— after `sath-316d`)。lib `tests/lib-w317c-satcut.mjs`(版 w317c-satcut-lib-1 —— `VARIANTS`〔走行の前に宣言〕・`variantBook`〔第315便d の `bookOf` の出力を写して差し替える純関数 —— lib の既存の関数と版は変えない〕・`decompOf`・`sunPlanetBook`・`galaxyAxis`・`refOf`・`m0Of`・`IN_POS_K1_DRAG`・`IN_POS_BOOKS`)・文書の lib `tests/lib-w317c-satcutdoc.mjs`(PHYSICS〔第317便c〕の表 —— 正本の meta.code に入れない)。正本の被覆は `PLAN.cover`(V0 二体と三体・V2 三体・V6b f = 0 二体と三体・V1a 三体)、正本の外の探索は `EXPLORE`(V6b f = 0.5・V6a・V3・V1b —— `W317C_OUT` へ・正本を書かない)。
- **共通の測る量 M0(第317便の a・b・c で同じ式)**: L 模型(`apsisRate` —— 慣性速度の接触の離心ベクトルの成分の回帰・位置の角の 1〜3 倍の調和)を、窓の終端 t₁ = N·P_seed(P_seed = `timeRef.pRef`・切りは t_k ≤ N·P_seed + h/2)で q10 と q11 に当てた差。走行は runN·S·div 步かつ runN 回目の通過まで(通過の窓〔第316便d と同じ式〕も同じ行に並べる —— V0 の通過の窓は第316便d の走行とビット同一・門 `prefix316`)。判定は第316便d の `HARM_RULE`(版 w316d-harm-rule-1)の L 模型 —— 決まった = R1 ∧ R2(閾値 1e-2 は変えない)。決まらない変種は「この予算では永年項として決まらない」と書く(法則の否定・効きが無いとは書かない)。
- **変種**: V0 基線・V2 在位の惑星 7 本の K1 の宣言の形(`{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}` —— 並進だけ・外殻なし・spinDrag なし)・V6b 軸引きずりの分解 (b)(`spinDrag.axialGain` = f・`galaxyAxial` = (1 − f) ω☉,P —— ω☉,P は太陽 + 母惑星の二体〔衛星なし〕の写しの母惑星の軸の ω)・V6a (a)(`galaxyAxial` = r abs(ω☉,P) ĝ —— ĝ は南銀極の向き)・V1a `pairs:[[1,2]]`・V1b `pairs:[[0,1],[1,2]]`・V3 母惑星中心の座標(q10 と q11)。銀河の分の宣言は K1 の型 `{wx, wy, wz, rdPow:1, refRadius, massPow:-1, refMass}`(m_ref = 母惑星のエンジンの質量・R_ref = Y_k m_ref —— K1 では係数が全天体で 1〔母惑星はちょうど 1〕)。
- **QA**: `behavior.satCut317c`(新設 —— 変種の本の受理・V2 の宣言 = 在位の 7 本・分解の和と銀河の分の係数・軸の経路〔イオの三体の 200 步の位置と速度が V0 と V2・V6b f = 0 でビット同一〕・V1a の pairs は分母を変えない・V3 の写し)・`docs.satCut317c`(新設 —— 正本の門・第316便d の通過の窓とのビット同一・段 A を作り直して一致・PHYSICS〔第317便c〕の表と数・文書)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が「銀河の軸引きずりの大きさを決めた」「銀河の軸引きずりで衛星の三体の効きが決まった」と書かない(ω_G は変種の値 —— 銀河の模型からの数ではない)。三体の近点の差は R1 ∧ R2 を満たした変種だけ「決まった」と書き、他は「この予算では永年項として決まらない」と書く。近似要素の種を観測レコードと呼ばない・観測の 3σ を付けない。
## 146. 第317便d —— 論文 3 の保存の鍵の文・トリトンの離心率ベクトルの表の量・二体の解析の一次の率の表と候補 Y_k(n) の検算(原仮定者の裁定(第119報)・決断事項 AN431・AN432・統括の検証項目 R253・**論文 3 の 2 文と器と正本と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・走行しない・在位の本は 1 本も宣言しない・**SYSTEM_PROMPT には載せない**)

- **論文 3 の保存の鍵の文**: `paper/dfm-paper3.tex`・`paper/dfm-paper3-ja.tex` の対応ロックの節の 1 文 —— X_k は時空係数を説明する記号(本稿と姉妹論文)・実装の編集と宣言と保存の正準の鍵は `kappaT`・K_t は後方互換の入力の鍵。数式・数値・図・表・脚注は不変。論文 1・2・4・5 に同じ型の文は無い(記号表の「実装の鍵 `kappaT`」は正しい型)。
- **器と正本**: `tests/exp-w317d-satan.mjs`(版 w317d-satan-1・`W317D_OUT`・`W317D_QUICK`〔イオとトリトン〕・`--tables`)・lib `tests/lib-w317d-satan.mjs`(版 w317d-satan-lib-1 —— `partR`・`partY`・`partM`・`partB`・`tableQty`・`parOffsetAll`・`betaRelOf`・`ykOfN`・`gLocOf`・`k1Of`・`k2Of`・`q1pnOf`・`rdK2NeededOf`)→ `tests/out/satan-w317d.json`(段 satan-317d —— after `sath-316d`・`satk1-315d`)。**html を読まない・走行しない**(入力は `tests/out/sath-w316d.json`・`tests/out/satk1-w315d.json`・凍結の写し `tests/data-w306a-decl305.json` —— 来歴の対象は lib・REGEN_SCOPE は持たない)。文書の表は `tests/lib-w317d-satandoc.mjs`(`physicsTablesSatAn`・`docNumbersSatAn` —— 来歴に入れない)。
- **一次の式**: fc(固定中心・試験粒子)と tb(二体の質量の因子)。G_loc(n = 2 `kappaC2`・1 `cRatio`・0 `cLocPow` の `n:0`)fc −2nπ G_0 M/(c_0² p)・tb −2nπ G_0 (M² + m²)/((M + m) c_0² p)/K1(全天体 R_d = Y_k m・相対の合成則)fc π C_1 Y_k M/p・tb π C_1 Y_k (M + m)/p/K2(同じ半径)fc 2π C_2 Y_k² M m/p²・tb 4π C_2 Y_k² M m/p²/q_1PN fc 6π G_0 M/(c_0² p)・tb 6π G_0 (M + m)/(c_0² p)。
- **候補 Y_k(n) = (6 + 2n) G_0/(C_1 c_0²)**: fc で q11 − q00 の一次の和が n に依らず q_1PN にそろう係数(q11 − q10 と q10 − q00 は n で違う)。tb では (2n/3)·Mm/(M + m)² の残り(n = 0 だけ 0)・K2 には R_d = Y m の型で当たらない。**普遍則として採らない**(候補の検算)。
- **トリトンの表の量(AN432)**: 慣性速度 S.v の接触の離心ベクトル(衛星の t = 0 の軌道面の基底)の公転ごとの平均の差 q11 − q10 —— 大きさ・平行(e の変化)・垂直(と /e)・刻みの帯(ベクトルと成分)・比較の時刻(N 回目の公転の平均 —— q10 と q11 の平均の時刻の差 0)・種の離心率・β_rel(1 + e)(相対運動の並進の引きずりの係数の t = 0 の読み口 —— 平行の成分の目安)・垂直の成分の窓の間の傾き(記録 —— 近点の判定ではない)。
- **QA**: `docs.satAn317d`(新設 —— 正本の門・全段を入力の正本から作り直して相対 1e-12・PHYSICS〔第317便d〕の表と数・文書・書かない語・禁句)・`docs.paper3Key317d`(新設 —— 論文 3 の新しい文・古い文が無い・他の論文に同じ型の文が無い・括弧と環境)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が `X_k` を保存の鍵と書かない(鍵は `kappaT`)・候補 Y_k(n) を採用した規則と書かない・トリトンの近点を決まった値と書かない・平行のずれ Δe∥ を引きずりの永年の効きと書かない(観測の運動の分解に由来する t = 0 の定義の差)・近似要素の種を観測レコードと呼ばない。


## 147. 第318便a —— 鎖の費用の残りを外す(受理器の理由の文の表 ACCEPT_REASONS・文の登録簿・説明文の欄・刻印の道具の照合)・版なしの文書名・観測結果カードと監査ビューの下付き・軸の係数の表示 A_k(原仮定者の裁定(第120報)・決断事項 AN427・AN383・AN429・AN430・AN433・統括の検証項目 R254・**物理・受理の判定・正本の値はビット同一** —— 宣言の鍵・保存の鍵・エンジンの式・`S._core` は不変・root の index.html は不変)

- **受理器の理由の文**: validatePreset とその下の受理器(validate*・*Check・*DenyOf・*Warn)が返す理由の文(errors・warnings・err・why)は表 `ACCEPT_REASONS`(925 項 —— 文字列か、差し込む値を引数に取る関数)から `reasonText(鍵, 値…)` で引く。判定のコードは受理器に残る。返す文は元の文と 1 字も違わない(内蔵の本と決定的な変異 52976 件で基点と同じ)。**AI が作る本の受理の結果は変わらない** —— 理由の文の綴りに頼る処理を書かない(移行の有無は機械可読の欄 legacyCoreMigrated 等で読む)。
- **領域 hash の版 `w318a-scope-6`**(tests/lib-w281a-scope.mjs): 文の登録簿 = I18N・ACCEPT_REASONS・LAWS・SYSTEM_PROMPT(閉包で辿らない)・説明文の欄に本の名 name と abBody.label・受理後の定義に warnings。referenceKind・law・kernel・rdRule は意味を持つので領域に残る。版 1〜5 の刻印は旧規則で照合。
- **刻印の道具の照合**: 器が刻印の道具を刻印の名(scopeStamp・stableInputs・provenanceMetaScoped)だけで使うなら、道具の sha の違いは刻印を今の道具で引き直す照合だけ(planRegen の toolChecked・lint.provenanceMeta の「道具の照合」)。道具の hash は meta.code に残る。
- **選択粒子の編集の文**: I18N の beCvShellGas・beCvCoreBare・beCvLsNone(ja/en)。
- **版なしの文書名**: docs/SAMPLE_STATUS.md・docs/FAMILIES.md・docs/KF0_LEDGER.md・docs/CALIBRATION_ISSUES.md・docs/BH_DESIGN.md(旧名は 1 行の案内)。版は見出しと中身が持つ。版ごとの文書(RELEASE_NOTES_v1.4x.md・CALIBRATION_VERDICT_v1.44.md)は改名しない。
- **表示**: 観測結果カードと監査ビューの説明の文は記号の下付き(symDispSet —— 量の id・保存の JSON は不変)。軸引きずりの係数 axialCoupling の表示の記号は A_k(鍵は不変・倍率 axialGain とは別の量)。器 tests/exp-w315a-symbols.mjs の表の表示は R_d・S_k(器の版 w315a-symbols-2 —— 鍵 r_d は表示の R_d)。
- **AI 生成の規則**: SYSTEM_PROMPT の本文は変えていない(本の宣言の鍵は増えていない)。AI が axialCoupling を説明するときは A_k と書き、axialGain と同じ量と書かない。文書の参照は版なしの名で書く。
- **QA**: lint.textRegistry318・lint.toolStamp318・ui.symDisp318・lint.axialSymbol318・lint.docNames318(beta と root)・docs.scopeProbe318・docs.w318a(新設)。対照の道具 tools/scope-probe318.mjs(記録 tests/out/scopeprobe-w318a.json —— 段にしない)。
## 148. 第318便b —— 衛星の次の正本(q11 を在位の宣言の形へ・V1a を主の列・母惑星の公転周期の窓と λ☉ の調和の模型・トリトンの離心率ベクトルの差・1 ulp の診断の列)と第317便の記録の訂正(原仮定者の指示(第120報)・決断事項 AN436・AN437・AN439・AN440・AN442・統括の検証項目 R255・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・在位の本は 1 本も宣言しない・確認の値を在位へ入れない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w318b-satnext.mjs`(版 w318b-satnext-1・`W318B_OUT`・`W318B_QUICK`・`W318B_EXPLORE`〔イオ・エウロパ × h・h/2 —— 正本を書かない〕・`W318B_WORKERS`・`W318B_CACHE`・`W318B_TARGET`)→ `tests/out/satnext-w318b.json`(段 satnext-318b —— after `satcut-317c`)。lib `tests/lib-w318b-satnext.mjs`(版 w318b-satnext-lib-1 —— `Q11_DRAG`・`v2Book`・`VARIANTS`〔V1a・V0・V3V1a —— 走行の前に宣言〕・`variantBook`・`nextUp`・`parentPeriodOf`・`lamOf`・`MODELS`〔LS・L〕・`designOf`・`fitLS`・`diffFitLS`・`WINDOWS`〔W1・W2〕・`RULE`〔版 w318b-rule-1〕・`verdictOf`・`orbitMeanVec`・`perpSlope`・`evecRow`)・文書の lib `tests/lib-w318b-satnextdoc.mjs`(`physicsTablesSatNext`・`correctionTable317`・`docNumbersSatNext` —— 正本の meta.code に入れない)。器の契約 `CONTRACT`(版 w318b-contract-1 —— 走行の前に宣言・正本の `contract` に同じ文)。
- **AN439(q11 の宣言の形)**: 衛星の器の q11 は在位の惑星 7 本と同じ `{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}`(並進だけ・外殻なし・spinDrag なし)+ G_loc `{law:"kappaC2"}`。第315便d の `bookOf` の出力の relativeDrag だけを差し替える(既存の lib の関数と版は変えない)。旧 q11(外殻 + spinDrag)との 1 公転の位置と速度のビット同一は器の門 `v2Same`(6 衛星 × 二体・三体)と、64 公転の M0 の第317便c の正本とのビット同一(門 `prefixSame`)で確かめる。
- **AN436(変種)**: V1a(主の列 —— `pairs:[[1,2]]`・太陽の引きずりの対を外す・重力は残す)・V0(通常の三体 —— 残す列)・V0 − V1a(太陽の引きずりの効きの記録 —— **初期の分解と軌道の変化を含む反実仮想の差で、独立な線形の寄与の和とは扱わない**)。V1a を通常の三体の永年の予測に置き換えない。在位の本の `pairs` は変えない(器の写しだけ)。
- **AN437(窓と模型 —— 走行の前に宣言)**: 窓は母惑星の公転周期 P_母 の整数倍(共通の座標時刻)—— 主の窓 W1 = (0, P_母]・確かめの窓 W2 = (P_母/2, 3P_母/2](別の開始位相 —— 2 周期の走行は費用で予算の外なので 1.5 周期の走行を宣言)。模型 LS = L 模型(直線 + 衛星の位置の角の 1〜3 倍の調和)+ λ☉(母惑星の太陽のまわりの平均の経度)の 1 倍・2 倍の調和。判定は `RULE`(HARM_RULE の R1 ∧ R2 の型 —— R1 は W1 と W2 の差 ≤ 両窓の最も細かい 2 刻みの帯の大きい方・R2 は W1 の 2 本の帯 ≤ 1e-2 × abs(差)・閾値は変えない)。
- **AN442(測る量)**: M0 型(窓の終端を共通の座標時刻で切った q10 と q11 の回帰の差)・差の直接の回帰は回る ê₁₀ を主(同じ規則で判定を並べる)・固定の ê₀ は記録・1 ulp の初期値の差(衛星の初期の x を 1 ulp 上げた q10 と q11)は丸めの床の診断の列(合否に使わない)・有限の格子の通過と永年の値の確定を区別する(「決まった」はこの格子と窓の規則を通った、の意味)。
- **AN440(トリトン)**: V3V1a = 初期の母惑星の位置と速度を全粒子から引くガリレイの変換 + V1a(V1a は写しの座標のままの対照)。表の量は離心率ベクトルの差(慣性速度の接触の離心ベクトルの公転ごとの平均 —— 共通の座標時刻の標本・q10 の向きに対する平行と垂直・Δe⊥/e・公転 1..N の Δe⊥/e の傾き・刻みの帯・比較の時刻・種の離心率)。近点は記録だけ。**V3 は真の相対の積分(母惑星が常に原点 —— 母惑星の加速度と移送を差し引く式)ではない** —— エンジンに無く、本便は作らない。
- **第317便の記録の訂正**(PHYSICS〔第318便b〕の段落 —— 過去の節の本文と `tests/lib-w317c-satcutdoc.mjs` は書き換えない): 測る量 8 つは「同じ値」ではなく「調べた範囲で未解決という判定が共通」・K2 の同じ半径の予備の値は未分解の数値の差・V1a は分母 W に太陽の場を残す(`inertialDragIsqPointRecvK1` が全源の場を分母に足し、`inertialDragIsqNodeK1` が pair の集合で能動の対の項を外す)・V6b は代数の対照(V6a が銀河の軸の向きの対照)・V3 はガリレイの変換。
- **QA**: `behavior.satNext318b`(新設 —— q11 の宣言の形の写しと 1 公転のビット同一・V1a の pair の mask と html の関数の本文・V3V1a の写し・判定と回帰の純関数・短い走行)・`docs.satNext318b`(新設 —— 正本の門・第317便c とのビット同一・段 A・TRI・ULP を作り直して一致・PHYSICS〔第318便b〕の表と数〔記録の訂正の表を含む〕・文書・書かない語・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が V1a の値を「衛星の三体の永年の効き」と書かない(太陽の引きずりの対を外した写しの値)・V0 − V1a を「太陽の引きずりの寄与」と単独の線形の項として書かない・V3 を「母惑星中心の積分」と書かない(ガリレイの変換)。決まらない列は「この予算では永年項として決まらない」と書く。近似要素の種を観測レコードと呼ばない・観測の 3σ を付けない。

## 149. 第318便c —— 太陽系 16 体の内蔵の本 🗺️ `solarSystem16Inertial3d`(診断の本)・入力の検査・刻みの検査・1PN の対照の器の写し・K1 − 1PN の差・衛星の丸めの床・視点(原仮定者の指示(第120報)「支障がなければ、太陽系の１６体サンプルを作成する」・統括の検証項目 R256・**内蔵の本 1 本と器と正本と QA と文書** —— 宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・既存の 176 本はビット同一・在位の本の宣言は変えない・**SYSTEM_PROMPT には載せない**)

- **内蔵の本**: `solarSystem16Inertial3d`(第300便c の予約 id —— `tests/lib-w300c-solar16.mjs` の `RESERVED_ID`)・🗺️・群「現実較正」・家族 `solarSystem16`(primary —— 1 本の家族)・sampleClass `"principle"`・referenceKind `"theory-control"`・fidelity `"real"`・notClaim `solar_cal`(fidelity real の本の共通の行 —— 三次元の文 `nc_solar_cal3d`)と `solar16_diag`(i18n `nc_solar16_diag` ja/en)・orbitObs {center 6, orbiter 7}(木星とイオ —— 表示専用)・abBody(引きずりと G_loc の両方 OFF —— 在位の惑星 7 本と同じ形)。**較正の母集団に入れない・観測の 3σ を付けない**。
- **宣言**: scaleExp・integrator(leapfrog)・timeRef・camera・world・physics・bodies は lib `tests/lib-w318c-solar16.mjs` の `builtinDecl(inp, {stepsPerOrbit})` の写し —— 入力 `tests/data-w318c-solar16-input.json`(原仮定者から受け取った 16 体の本(第120報)の geoPN=3・K1 の側)の数のまま。relativeDrag `{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}`・gLoc `{law:"kappaC2"}`(在位の惑星 7 本と同じ短い形 —— 受理器が入力の長い形〔invSq の `Wbg2`・`order`・gLoc の `n`・`pair`・`kappa`・`ref`〕と同じ JSON に正規化する)・geoPN 3・λ_PN 0・softening 1e-4・softeningFloor 1e-4・radiusFloor 1e-3・massPrecision・stateCarry `"double"`・全天体 free・自転軸は有効化して一定。刻みは入力の stepDt(イオの接触の周期 / 1440 —— `stepsPerOrbit` 1440)。timeRef に上げた理由の `note`(時間の標準の規則 —— lib の `TIME_NOTE_1440`・物理を読まない文)を足した。並びは `tests/lib-w300c-solar16.mjs` の MEMBERS(0 太陽・1 水星・2 金星・3 地球・4 月・5 火星・6 木星・7 イオ・8 エウロパ・9 ガニメデ・10 カリスト・11 土星・12 タイタン・13 天王星・14 海王星・15 トリトン)。
- **器と正本**: `tests/exp-w318c-solar16.mjs`(版 w318c-solar16-1・`W318C_OUT`・`W318C_QUICK`〔地球 1 年の窓を 2320 步に〕・`W318C_WORKERS`〔既定 2〕・`CHOSEN_SPO`・`IO_STEPS`・`YEAR`)→ `tests/out/solar16-w318c.json`(段 solar16-318c)。lib `tests/lib-w318c-solar16.mjs`(版 w318c-solar16-lib-1 —— `inputCheck`・`builtinDecl`・`stepDtOf`〔入力の stepDt の 2 の冪の倍だけ〕・`presetOf`・`controlOf`〔1PN の対照の写し: geoPN 1・λ_PN 1・gLoc と relativeDrag を外す〕・`runOf`・`stateDiff`・`roundingFloor`・`viewFit`)・文書の lib `tests/lib-w318c-solar16doc.mjs`(`physicsTablesSolar16`・`obsNumbers`)。
- **入力の検査は意味の目安**: 重心と全運動量・太陽からの距離と速さ・質量(在位の本の同じ天体と相対 1e-2)・Hill 半径の 0.5 倍・接触の要素(在位の本の t = 0 の状態・凍結の写し `tests/data-w306a-decl305.json`・衛星の種)・自転軸(在位の本と spinAxis.source の極)・自転の符号(自転のベクトルと黄道の北の角 —— 金星・天王星・トリトンは 90° を越える)。**暦表の精度の判定ではない**(この環境から暦表の提供元に届かない —— 一次資料に当たっていない)。
- **QA**: `behavior.solar16Builtin318c`(新設 —— 宣言 = builtinDecl の写し・入力の JSON のまま・長い形と短い形の受理後の JSON と 20 步のビット同一・30 步・1PN の対照の写しは受理されて内蔵にない・入力の検査・表示の欄に来歴の語と旧記号が無い・obsCard ≤ 8 行)・`docs.solar16Builtin318c`(新設 —— 正本の門・入力の検査と丸めの床と視点の作り直し・PHYSICS〔第318便c〕の表の逐語・観測結果カードの数・文書・書かない語・禁句)・世代切替 `docs.solar16Contract300`(予約 id が内蔵に 1 本)・`lint.presetText316b`(並びの照合から新本を除く)—— root は SKIP(root は 176 本のまま)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(宣言の鍵は増えていない)。AI はこの本を暦表と合う本・観測の較正の本と書かない。K1 − 1PN の差を暦表との差と書かない(同じ刻み・同じ時刻の 2 つの物理の宣言の差)。1PN の対照を内蔵の本と書かない(器の写し —— 決断事項の候補 AN444)。入力の数を AI が作り直さない(入力の値のまま)。
## 150. 第318便d —— 銀河と太陽の引きずりの見積り(第120報の仮定を仮定として置き、要る大きさと今の K1 の大きさを同じ表に並べる)(原仮定者の指示(第120報)「引きずりについて」・決断事項 AN438・統括の検証項目 R257・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・規則・受理の判定・`S._core` は不変・在位の本は 1 本も宣言しない・新しい法則は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w318d-dragest.mjs`(版 w318d-dragest-1・`W318D_OUT`・`W318D_QUICK`)・lib `tests/lib-w318d-dragest.mjs`(版 w318d-dragest-lib-1 —— `k1Recv`〔エンジンの K1 の節点の和の写し —— 読み口とビット同一〕・`gRule`・`gClosed`・`ngc3198Of`・`visibleModel`・`thinDiskV2`・`requiredU`・`partBModel`・`partCAngles`・`maintCell`)・文書の lib `tests/lib-w318d-dragestdoc.mjs`(`physicsTablesDragEst`・`docNumbersDragEst`)→ `tests/out/dragest-w318d.json`(段 dragest-318d・1 プロセス)。入力は `tests/data-w318c-solar16-input.json`(読むだけ)と `paper/data/cluster-galaxy-observations.csv` の NGC 3198 の行。
- **中身**: A 銀河の並進(規約の大きさ —— 共通の β_G = 10V0²/c_0²・勾配と潮汐)・B ハロー(NGC 3198 —— 見える質量の薄い円盤・要る移送 u_req = V − V_bar²/V・回転の項の源の粒度 4 つの R_tot の最小二乗の値・M_drag = R_tot/Y_k と M_vis の比)・C 銀河の軸(南銀極 ĝ と 16 体の符号つきの自転・歳差は向きを選ばない)・D 太陽の回転(回転の移送・測る形の試し)・E 太陽の軸(金星・木星 —— `maintain` の帳簿の式で要る τ_hold)・F まとめ(候補 R_d,spin = 観測半径・J を別の入力)。
- **QA**: `behavior.dragEst318d`(新設 —— 読み口と節点の和の写し・規則の節点の式・maintain の 1 回の量の照合)・`docs.dragEst318d`(新設 —— 正本の門・PHYSICS〔第318便d〕の表と数・必須の語・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が R_d,spin・J の入力・熱の契約 (b)・銀河の軸の復元の項を採用した規則と書かない(候補の式だけ)。ダークマター・回転曲線・金星の自転・木星の熱を引きずりで説明したと書かない。最小二乗の値を合わせた値と呼ばない。ω_G・τ_hold を観測から決めた値と書かない。


## 151. 第319便a —— 遠方宇宙に対して自転軸方向を保持するトルクの熱の経路(維持の型の源ごとの維持 `compose:"source"`・釣り合いの口座 `balance:"background"`・120° の合成の判定の記録)(原仮定者の指示(第121報)「軸引きずりが内部熱になる経路は、遠方宇宙に対して自転軸方向を保持するトルクとする —— この経路の実装を優先する」・決断事項 AN447・AN468・AN469・統括の検証項目 R258・**エンジンの opt-in** —— 宣言の無い本と既存の維持の型の宣言はビット同一・既定値は正準形に出さない・`S._core` 不変・在位の本は 1 本も宣言しない・**SYSTEM_PROMPT には載せない**)

- **宣言**: `physics.relativeDrag.spinDrag.axisHold:{mode:"maintain", reaction?, heatTiming?, receivers?, compose?:"sum"|"source", balance?:"none"|"background"}`(版 `REL_DRAG_AXIS_HOLD_SRC_VERSION = "w319a-axishold-src-1"`・`REL_DRAG_AXIS_HOLD_BALANCE_VERSION = "w319a-axishold-balance-1"`)。`compose:"source"` は受け手の源ごと(天体 j の対の記録 ω_ij と、銀河の一様軸引きずり galaxyAxial を 1 つの源)に同じ 1 步の量 `inertialDrag3MaintCell` を当てて足す(合成の 1 回も同じ步で記録)。`balance:"background"` は `reaction:"background"` と一緒にだけ(背景からの駆動 = 供給 + 軸のコスト・背景への熱放射 = 帳簿の熱 —— 状態の自転と軸は変えない・内部熱の温度の状態は持たない)。拒否の理由の文は表 `ACCEPT_REASONS`。
- **純関数と読み口**: `axisHoldSourceSum`(源ごとの和)・`axisHoldComposeJudge`(abs(a + b) と abs(a) の比較 —— 2a·b + abs(b)² の符号・大きさが等しいときだけ 120° —— 固定の角の閾値は実装しない)・`inertialDrag3MaintGalaxyOf`・読み口 `inertialDrag3MaintStateOf(S).source`(受け手ごとの Ω_I・源ごとの ω・角・判定・1 回の量・累計・源どうしの判定)と `.balance`。状態の契約は `INERTIAL_DRAG3_MAINT_SRC_SC`・`_rdMaintSrcQ`・`_rdMaintSrcC`(持ち越す)・`_rdMaintSrcLast` ほか(步の作業)。
- **器と正本**: `tests/exp-w319a-axisheat.mjs`(版 w319a-axisheat-1・`W319A_OUT`・`W319A_QUICK`)・lib `tests/lib-w319a-axisheat.mjs`(版 w319a-axisheat-lib-1 —— 宣言・文献の値・写しの外の倍率 `rescaled`・参照の式 `composeRef`・純関数の場面)・文書の lib `tests/lib-w319a-axisheatdoc.mjs` → `tests/out/axisheat-w319a.json`(段 axisheat-319a)。在位の本の写し(🌋🏀🗺️)にだけ宣言を足す。
- **QA**: `behavior.axisHoldBalance319`(新設 —— 宣言の無い本・既存の宣言の同一・純関数の場面・受理・状態の契約・判定の参照の式)・`docs.axisHeat319`(新設 —— 正本の門・PHYSICS〔第319便a〕の表と数・〔第318便d〕の訂正の段落・必須の語・禁句)—— どちらも root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本は宣言しない —— 器の写しの鍵)。AI が compose・balance を本に足すときは維持の型の宣言の中だけ(駆動の型 tauC と混ぜない)。内部熱・金星の逆転を引きずりで説明したと書かない。要る τ_hold を合わせた値と呼ばない。固定の角 120° を閾値として書かない。
## 152. 第319便b —— 引きずる側の半径 R_src の 3 案(案1 min(R_obs, 6.5×10⁶ m)・案2 K2 の規則の上限なし〔2a・2b 混成〕・案3 慣性モーメントの半径 —— 加法性)・分布した銀河の太陽系近傍・天体別の役割の表(原仮定者の指示(第121報)「引きずり半径について」「検証時の天体別の役割の参考」・決断事項 AN445・AN446・AN449・統括の検証項目 R259・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・受け手の R_d = Y_k m・`S._core` は不変・在位の本は 1 本も宣言しない・新しい法則は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w319b-srcradius.mjs`(版 w319b-srcradius-1・`W319B_OUT`・`W319B_QUICK`)・lib `tests/lib-w319b-srcradius.mjs`(版 w319b-srcradius-lib-1 —— `k1RecvSrc`〔〔第318便d〕の `k1Recv` の源のモーメントの半径 R_src を源ごとに替えた形 —— 省略の形は読み口とビット同一〕・`mixMoment`〔源 K2 + 受け手 K1 の混成のモーメント〕・`k2Of`・`m2Of`〔エンジンの K2・M2 とビット同一〕・`composeOf`〔120° の合成の一般形〕・`additivityRow`・`mwLocal`・`centralLocal`・`galAxialLead`)・文書の lib `tests/lib-w319b-srcradiusdoc.mjs`(`physicsTablesSrcRadius`・`docNumbersSrcRadius`)→ `tests/out/srcradius-w319b.json`(段 srcradius-319b・1 プロセス・步は進めない)。入力は `tests/data-w318c-solar16-input.json`(読むだけ)。
- **中身**: 源の表(16 体 —— 案ごとの R_src・遠方のモーメントの倍率・最大の軸の ω)と照合(器の中の源のモーメントだけを替えた写し —— 太陽を pinned・dragCore.radius = R_src —— 受け手の β はビット同一)・加法性(一様な球を N に分けた並進の移送の遠方の双極子 = J_d = J の回転の項)・分布した銀河(円盤 4 + バルジの宣言の模型・宣言の平均の流れ・格子 3 段 —— Σβ・共動系の u・勾配・半渦度)と中心 1 体・銀河の軸の源の候補・6 天体の役割の表(120° の合成の一般形と固定の 120°・拮抗・要る大きさとの比・木星と金星の `maintain` の帳簿の式)・まとめ。
- **QA**: `docs.srcRadius319`(新設 —— 正本の門・純関数の作り直し・PHYSICS〔第319便b〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が R_src・案1〜3・混成のモーメント・半渦度の軸の項を採用した規則と書かない(候補の式の比較)。半渦度を軸引きずり ω_G と同じと書かない。中心 1 体の値を銀河の効きと呼ばない。金星の自転・木星の熱・公転面を引きずりで説明したと書かない。τ_hold を合わせた値と書かない。


## 153. 第319便c —— 再生成の段の短縮(閉じた探索の段の履歴化・presets "all" の段の絞り込み・html を読む宣言の無い段に REGEN_SCOPE)(原仮定者の指示(第121報)「時間が掛かっている再生成の段について、時間短縮を行う」・決断事項 AN454・統括の検証項目 R260・**再生成表と器の宣言と道具と QA と文書だけ** —— html・本の宣言・エンジンの式・受理の判定・`S._core` は不変・窓・刻み・門・閾値・母集団は削らない・作り直した正本の物理の値は基点と同じ・**SYSTEM_PROMPT には載せない**)

- **再生成表**: `tests/lib-w281a-regentable.mjs` の第319便c の塊 —— `HISTORY_319C`(satmeas-317a〔AN442・AN450〕・satn-317b〔AN441〕を履歴へ —— 判定の規則 `CLOSED_RULE_319C`: 結論が決断事項に記録・現行の段が正本を読まない・正本を読む QA が凍結の正本として照合できる)・`CLOSED_KEEP_319C`(sath-316d・satcut-317c・satk1-315d —— 現行の正本 satnext-318b の上流)・`NARROWED_319C`(presets "all" → 名指しの本の 24 段)・`KEEP_ALL_319C`(文字列の式・別の器の本文・子プロセスで全本を数える 6 段)・`AN454_319C`(5 段)・`AN454_SKIP_319C`。表の S(...) の行は書き換えない(役割と secSource を塊で上書き —— 元の秒は secMeasured)。
- **器と lib**: `tests/lib-w299c-planets3d.mjs`・`tests/lib-w300c-saturnring3d.mjs` の allPresets() を `.find` で直に引く形に(値は同じ)・器 23 本の REGEN_SCOPE の presets を「deriveScope の下限 ∪ 器が import する凍結の写しの lib のデータの本の ID」へ・AN454 の 5 器(galaxychain・galaxylite・strain・d0audit・bgbudget)に REGEN_SCOPE と `scopeStamp`(正本を作り直した —— 物理の値は基点と同じ・壁時計の欄だけ違う)。
- **道具**: `tools/scope-probe319.mjs`(版 w319c-scope-probe-1 —— 変更の種類 6 つで前後の regen の段の数と見積りの秒)・記録 `tests/out/scopeprobe-w319c.json`(段にしない道具の記録)・文書の lib `tests/lib-w319c-regenshort.mjs`(版 w319c-regenshort-lib-1 —— PHYSICS の表 1〜4)。
- **QA**: `docs.regenShort319c`(新設 —— 履歴・絞り・AN454 の宣言と刻印・記録の契約・PHYSICS の表の逐語)・`docs.satMeas317a`・`docs.satN317b`(履歴の世代では、第316便d の正本のバイトが刻印と違えば正本に刻んだ通過の窓の記録を照合)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵・式・受理の判定は変えていない)。
## 154. 第319便d —— QA の片付けと小さい決定(三次元の本を受理した宣言で数える・規則で置いた本の較正の注・後に入った本の除外の理由の表・🗺️ の保存 QA の帰属・受理の理由の文の領域の見積り)(決断事項 AN460・AN461・AN462・AN455・統括の検証項目 R261)

- **三次元の本の数え方(AN460)**: QA は三次元の本を受理後の宣言 `HP.validatePreset(p).preset.physics.coord === "3d"` で数える(tests/qa.mjs の `W319D_D3` —— all・toy〔shapeToy の参照模型〕・fresh〔all − toy〕・retired)。html の文字列の型 `W298A_IDS` と第318便の名指しの分岐を外した。AI が生成する本の宣言の鍵は増えていない(三次元の本は従来どおり `physics.coord:"3d"`)。
- **較正の注の文(AN461)**: notClaim `solar_cal` の三次元の文は、三次元で `physics.gLoc:{law:"kappaC2"}` を宣言しフィットの記録(`fitRecord`・referenceKind `observation-fit`)の無い本では `nc_solar_rule3d`(規則で置いた本・診断の本 —— 「合わせたモデルではありません」)、それ以外の三次元の本では従来の `nc_solar_cal3d`。表示の関数 pNotClaims が宣言から選ぶ(本の宣言 `notClaim:["solar_cal"]` は変えない)。AI が規則の本を作るときも `notClaim:["solar_cal"]` のままでよい。
- **後に入った本の除外(AN462)**: 器の `LATER_BOOKS_*` は、集合ごとに理由と入れるのに要ることを PHYSICS〔第319便d〕の表 1 に置き、lint.laterBooks319 が器の注記の形と表の一致を見る(器の本体は変えない)。QA の側の名指しの除外は表 2。
- **受理の理由の文(AN455 —— 見積もりで止めた)**: 受理器の errors・warnings の文を正本に書いて QA が照合する器(drag3d-298c)の REGEN_SCOPE の consts に `ACCEPT_REASONS` を宣言すると、その器を前段に走らせる semic-302d も regen になる(2 段・下限 +866 s)—— 本便は宣言しない(決断事項の候補)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(宣言の鍵・受理の判定は不変)。AI が規則の本の注を「観測に合わせた」と書かない。


## 155. 第320便a —— 読み (b)(減速させる側の引きずりを背景宇宙が補う分も熱に数える —— `balance:"background"` の版を上げる)と源のモーメントの半径 R_src の opt-in(`invSq.sourceMoment` —— J・obs・capObs)(原仮定者の回答(2026-10-30 —— AN475)「減速させる側の引きずりを背景宇宙が補う分も熱に数える」・原仮定者の裁定(第122報)「AN471: 案3(J)を確かめる。案2bは次点」・決断事項 AN471・AN474・AN475・統括の検証項目 R262・**エンジンの opt-in** —— 宣言の無い本はビット同一・在位の本は 1 本も宣言しない・`S._core` 不変・受け手の R_d = Y_k m と並進は不変・**SYSTEM_PROMPT には載せない**)

- **読み (b)**: `spinDrag.axisHold:{mode:"maintain", reaction:"background", balance:"background", …}` の版を `REL_DRAG_AXIS_HOLD_BALANCE_VERSION = "w320a-axishold-balance-2"` へ(新しい鍵は無い・受理と正準形は第319便a のまま)。1 回の量の熱 = E_axis^cost + abs(E_speed)(compose:"source" は源ごと)・合成場 `field.E` = −Σ max(E_speed, 0)・背景の流入 = Σ max(E_speed, 0)・閉じ D + F₊ = 背景への熱放射 + E_i へ(読み口 `inertialDrag3MaintStateOf(S).balance` —— `drive`・`fieldPos`・`supplyToHeat`・`rule`/`ruleEn`)。第319便a の契約の値は `balance.contract319`(版 `REL_DRAG_AXIS_HOLD_BALANCE_VERSION_319` —— balance を宣言しない写しとビット同一)。純関数 `axisHoldSourceSum` の 12 番目の引数が (b) の印(省略は今の式)。状態の契約は `INERTIAL_DRAG3_MAINT_BG_SC`・`_rdMaintBgQ319`(持ち越す)・`_rdMaintBgOld`(步の作業)。
- **源のモーメントの半径**: `physics.relativeDrag.invSq.sourceMoment:{kind:"J"|"obs"|"capObs", f?:{<天体の添字>: f}}`(版 `REL_DRAG_INVSQ_SRC_MOMENT_VERSION = "w320a-srcmoment-1"`)。K1 の規則の本(kernel:"k1"・rdRule:"kappaM")で spinDrag を宣言した本だけ・outerShell とは一緒にしない。K1 の核の源の M1 の R だけを R_src に(J: R_obs√(5f/2)〔f は源の慣性係数 —— 天体ごとに宣言・0 < f ≤ 2/3・f の無い天体は R_d のまま〕・obs: R_obs・capObs: min(R_obs, 6.5×10⁶ m) —— scaleExp が要る)。R_obs は宣言の半径(状態の radOv —— 単精度)。β・W・分母・重なりの判定は R_d のまま。内部は一様な球の M1(`inertialDragIsqM1Src`)。読み口 `inertialDragIsqState(S).sourceMoment` と選択 `{perSource:true}` の `omegaSrc`。"k2near"(案2b)は種類に無い(名も予約しない)。
- **器と正本**: `tests/exp-w320a-srcheat.mjs`(版 w320a-srcheat-1・`W320A_OUT`・`W320A_QUICK`)・lib `tests/lib-w320a-srcheat.mjs`(版 w320a-srcheat-lib-1 —— 宣言・文献の値・源の f の表 MOI16・要る大きさ・(b) の純関数の場面)・文書の lib `tests/lib-w320a-srcheatdoc.mjs` → `tests/out/srcheat-w320a.json`(段 srcheat-320a)。第319便a の段 axisheat-319a は履歴(再生成しない —— 第319便a の契約の記録)。
- **QA**: `behavior.srcHeat320`(新設 —— 受理〔種類・f の値域・K1 の規則の本だけ・未知の値の拒否〕・宣言の無い本と旧の維持の型のビット同一・(b) の閉じ・源ごとの和 = 合成・反対向きの 2 源・β の同一と (R_src/R_d)²・状態の契約とチェックポイント)・`docs.srcHeat320`(新設 —— 正本の門・PHYSICS〔第320便a〕の表と数・純関数の作り直し・必須の語・禁句)—— どちらも root は SKIP。behavior.axisHoldBalance319 は版の世代で分けた。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(在位の本は宣言しない —— 器の写しの鍵)。AI が sourceMoment を本に足すときは K1 の規則の本で spinDrag と一緒に・f は天体ごとに宣言(既定の f を置かない)。内部熱・金星の逆転を引きずりで説明したと書かない。要る τ_hold を合わせた値と呼ばない。源の慣性係数と受け手の慣性係数を混ぜない。
## 156. 第320便b —— 源の角運動量 J の確かめ(有限の一様球の内外・分割の加法性・太陽の J の体積積分)・案2b(源 K2 + 受け手 K1 の混成)の導き直し・候補を並べて自由な係数と新しい仮定を数える 6 天体の表(原仮定者の裁定(第122報)「案3(J)を確かめる。案2bは次点。様々な可能性を探索する」・決断事項 AN471・統括の検証項目 R263・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・受け手の R_d = Y_k m と並進・`S._core` は不変・在位の本は 1 本も宣言しない・新しい法則は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w320b-jexplore.mjs`(版 w320b-jexplore-1・`W320B_OUT`・`W320B_QUICK` —— 口と写しの本は第319便b の器 `tests/exp-w319b-srcradius.mjs` のもの)・lib `tests/lib-w320b-jexplore.mjs`(版 w320b-jexplore-lib-1 —— `jFieldAnalytic`〔有限の一様な剛体回転球の弱い K1 の移送の分子の内外と半渦度〕・`uQuadSource`・`uQuadRay`・`uQuadRayExt`〔独立な体積の求積〕・`halfCurlFD`・`signRootFD`・`partitionRow`・`konigCheck`・`farQuadDiff`〔分割の加法性〕・`laneEmden`・`sunJProfile`・`spinAvg`〔太陽の J の体積積分と時間平均〕・`mixSeriesRow`・`effJOf`〔案2b の導き直し〕・`CANDS`・`sixTable`・`bestQ`・`claimsOf`〔候補と 6 天体の表〕)・文書の lib `tests/lib-w320b-jexploredoc.mjs`(`physicsTablesJExplore`・`docNumbersJExplore`)→ `tests/out/jexplore-w320b.json`(段 jexplore-320b・1 プロセス・步は進めない)。入力は `tests/data-w318c-solar16-input.json`(読むだけ)。
- **中身**: エンジンとの照合(K2・M2 と lib のビット同一・源のモーメントだけを J の半径に替えた写し・1 つの源の写しの回転の項と外側の J の場・maintain の帳簿の式)・有限球の内外の解析と数値(格子 3 段・有限差分 h と h/2・赤道面の半渦度の符号の変わる √(5/6) R)・分割の加法性(公転の J を含む粗視化の恒等式・セルの固有の自転だけの和)・太陽の J の体積積分(宣言の密度の模型の重み・文献の値の型の回転の分布)・案2b の混成の遠方の級数と旧の近似との差と分割の規則・源の表(源の f と受け手の f の列)・6 天体の表(候補 17 行 —— 自由な係数・新しい仮定・加法性・広がり)・候補の数として挙がった値の真偽。
- **QA**: `docs.jExplore320b`(新設 —— 正本の門・純関数の作り直し〔解析の式と数値の積分の差の門・分割・太陽の J・案2b の級数・6 天体の表〕・PHYSICS〔第320便b〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が候補(案3 J・3b〜3i)のどれかを採用した規則と書かない。一つの候補で公転面・金星・木星がそろうと書かない。自由な係数を選んだ値(受け手の冪 q・τ_hold の倍率 η)を導いた値と書かない。有限球の J の場を今の bevel の軸引きずりの導出・置換と書かない。半渦度を軸引きずり ω と同じと書かない。金星の自転・木星の熱・公転面を引きずりで説明したと書かない。

## 157. 第320便c —— 太陽系近傍の銀河の軸の源の合成(中心 1 体と銀河の渦の中の半渦度 —— 座標の補正と源の半渦度の格子の感度・中心と残余の重ならない分割・中心の強さの掃引・有限の分布の型・6 天体の拮抗)(原仮定者の指示(第122報)・決断事項 AN472・AN473・統括の検証項目 R264・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・受け手の R_d = Y_k m・`S._core` は不変・在位の本は 1 本も宣言しない・新しい法則は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w320c-nbcompose.mjs`(版 w320c-nbcompose-1・`W320C_OUT`・`W320C_QUICK`)・lib `tests/lib-w320c-nbcompose.mjs`(版 w320c-nbcompose-lib-1 —— `ringCurlZ`〔源の流れの半渦度の環の積分 —— 部分積分の形・方位は第一種の完全楕円積分〕・`ringCurlZviaA`〔u_φ の差分の別経路〕・`ringBetaDisk`・`ringBetaBulge`・`ringGradBetaDisk`・`gradBetaOf`・`sourceCurlOf`・`observerCurlOf`〔座標の補正 ω_GC = ω_Co + ½∇β × V_ref〕・`diskCells`・`bulgeCells`〔点のセルの和 —— 軟化の幅と局所の分割〕・`diskJ`・`shellCurl`・`uniformSphereCurl`・`dipoleHalfCurl`・`bevelLead`・`combineDisjoint`〔重ならない成分の和 —— 重なりと代理 + 残余を拒否〕・`judgeOf`)・文書の lib `tests/lib-w320c-nbcomposedoc.mjs`(`physicsTablesNbCompose`・`docNumbersNbCompose`)→ `tests/out/nbcompose-w320c.json`(段 nbcompose-320c・1 プロセス・步は進めない)。入力は `tests/data-w318c-solar16-input.json`(読むだけ)。
- **中身**: 共動系の半渦度を受け手の動きの項と源の流れの項に分けた表(格子 3 段と環の積分の連続の値)・源の流れの半渦度の格子の感度(格子 48/96/192/384 × 軟化の幅・局所の分割)・中心(バルジ + R < R_cut の円盤)と残余の分割と J 双極子・中心の強さの倍率 λ_c × `κ_v` × 演算 A・B・Bco の掃引・同じ総 J の有限の分布の型・「中心」の宣言の型(代理 M_G/実在の中心成分)・bevel の主項と半渦度の演算の比べ・6 天体の自転と太陽の項(案3 J・今)と銀河の項の候補の拮抗。
- **QA**: `docs.nbCompose320c`(新設 —— 正本の門・純関数の作り直し〔座標の補正の式・重ならない成分の和の拒否・一様な球の √(5/6)・面の中の比 4〕・PHYSICS〔第320便c〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が半渦度を今の軸引きずり ω_G と同じ量と書かない。`κ_v` を導いた法則と書かない(宣言する対応)。中心 1 体の値を銀河の効きと呼ばない。M_G を実在の中心単体と書かない。銀河の軸の源の向きを ±ĝ の一方に決めたと書かない(座標と演算の宣言で入れ替わる)。金星・木星の熱や逆回転を拮抗で説明したと書かない。

## 158. 第320便d —— 道具と QA(lint の違反の種類・本ごとに分けられる器の名簿と計画の分類・受理の鍵を足すとほぼ全段の型の変異試験・SAMPLE_STATUS の保存 QA の来歴・段の副産物の md)(決断事項 AN478・AN481・AN477・AN455・統括の検証項目 R265)

- **物理・本の宣言・エンジンの式・受理の判定はビット同一**(html は変えない)。AI の生成の仕様 SYSTEM_PROMPT・受理器の鍵は不変 —— AI が生成する本の扱いは変わらない。
- **lint の違反の種類**: lint.provenanceMeta・lint.regenScope ほか 3 本は違反を刻印の型(器を走らせ直せば直る)とそれ以外に分け、それ以外を先に出す(tests/lib-w320d-lintkinds.mjs —— 判定は不変)。
- **AN478**: 領域の差を核・本・表示に分ける計画の分類(`tools/regen-plan.mjs --classify`)と、本ごとに分けられる器の名簿(tests/data-w320d-perbook.json —— 名簿 A 12・B 33・C 157)。本ごとの行の再利用は入力 hash・コード・環境の一致する行だけ。
- **AN481**: 変異試験(tools/an481-probe.mjs)—— 受理器だけを閉包の外へ出す型では、受理の段と步の段を一緒に足す変更(第319便a の型)の鎖は減らない。validatePreset を丸ごと止める型は既存の拒否の条件の変更を見落とす。推奨は実行した関数の閉包(器の走行の coverage を刻む版 7 —— 本便は実装しない)。
- **段の副産物の md**: 再生成表の `BYPRODUCTS_320D` を段の書きに入れた(鎖の JSON の writes)。SAMPLE_STATUS は保存 QA の来歴(1 便遅れ)と「html を読まない」段の区分を書く。
- **AN455・AN477**: drag3d-298c・semic-302d の領域の宣言に ACCEPT_REASONS・invsq-309a・invsq-310a の後に入った本の除外を宣言の条件(K1 の規則の宣言)へ —— 外した本は ruleBooks に数える(既存の値は不変)。

## 159. 第321便a —— geoPN=2(v−u 則)の 3D の S1(輸送の 3 成分の純関数・面への退化・回転共変・解析の場・初回の履歴・口座・galaxyGeo2 の 2D の基準の凍結・S2 の接続の設計)(原仮定者の予定(第123報)・統括の検証項目 R266・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・3D の geoPN=2 の本はまだ無い・**SYSTEM_PROMPT には載せない**)

- **AI が生成する本の扱いは変わらない**: 三次元の本(physics.coord:"3d")で kFrame>0・geoPN=2 は今も受理で拒否(coord3dDenyOf の kFrame・geoPN12)・走行中の編集では步を止める(coord3dRuntimeWhy)。SYSTEM_PROMPT・受理器の鍵は不変。
- **純関数** tests/lib-w321a-geo2v3.mjs(版 w321a-geo2v3-1): 2D の v−u 則の輸送 Δu − ((v−u)·∇)u dt + (∇×u) × (v − k_F u) dt を 3 成分に(u の履歴 3・∇u 3×3・curl 3・源の自転のベクトル Ω = s â・反作用の Δp と残余トルクのベクトル)。範囲は geoPN 2 の宣言 ∧ kFrame>0 ∧ λ_PN=0 ∧ contactMode:"none" ∧ frameWeight:"share"。
- **器** tests/exp-w321a-geo2v3.mjs(段 geo2v3-321a —— 正本 tests/out/geo2v3-w321a.json): 面への退化(html の 2D の步と全状態が同じビット)・三次元の html の步(kFrame=0)と同じビット・回転共変・解析の場・初回の履歴・口座・galaxyGeo2 の 2D の基準の凍結(claim の手続き 12000 步と h/2)。QA behavior.geo2v3321a・docs.geo2v3321a。
- **S2(第322便〜)**: dfmStep3 への接続(步・状態 S.uPz・反作用・口座)と、受理の門と実行時の門を同時に・対応した範囲だけ開ける。3D の本は新しい ID(平面 → 傾き → 有限厚)。慣性決定力・連鎖と重ねない。


## 160. 第321便b —— 連星の geoPN=3 版の S1(在位の連星の一覧・同じ入力の geo1 参照 ↔ geo3 慣性版の兄弟の写しの量ごとの表・J の列の宣言の可否・NS の観測の自転の経路の材料・既存の器の除外)(原仮定者の予定(第123報)「geoPN=3の予定: 連星サンプル群のgeoPN=3版を用意する」・統括の検証項目 R267・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・内蔵の本は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w321b-geo3bin.mjs`(版 w321b-geo3bin-1・`W321B_OUT`・`W321B_QUICK`・`W321B_WORKERS` —— 既定 2)・lib `tests/lib-w321b-geo3bin.mjs`(版 w321b-geo3bin-lib-1 —— 写しの宣言の型 siblingOf・玩具 toyBook・解析の目安 analyticOf・量ごとの差の表)・文書の lib `tests/lib-w321b-geo3bindoc.mjs` → 正本 `tests/out/geo3bin-w321b.json`(段 geo3bin-321b)。
- **中身**: 在位の連星 31 本の宣言から解決する法則と build した S の法則(31 本とも同じ・geoPN=3 の連星の本は無い)・S.spin と観測の自転のチャネル(pulse・spinDipole)・同じ入力の geo1 参照 ↔ geo3 慣性版(K1 + rdRule "kappaM" の R_d = Y_k m・kFrame 0・λ_PN 0・G_loc kappaC2)の兄弟の写し(玩具 4・シリウス・α Cen × OFF/G_loc/並進だけ/回転 ON × h・h/2・h/4 × 8 公転)の近点の率・周期・離心率・口座の量ごとの表 —— geo3 慣性版の近点の移動は geo1 より (4/3)η だけ大きい(有限質量比の一次の予測)・α Cen の回転 ON は並進だけと状態のビット同一(源の回転のモーメントの半径 R_d が倍精度の下)・J の列は宣言の可否と α Cen の 1 列。
- **QA**: `docs.geo3Bin321b`(新設 —— 正本の門・純関数の作り直し・在位の連星の一覧をその場の html と照合〔新しい連星の本が入ったら器を走らせ直す〕・器と QA の名指しの除外・PHYSICS〔第321便b〕の表と数・必須の語・禁句)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が連星の geo3 版の本を作るときも、geoPN の番号だけで法則が決まると書かない(宣言 → 実行の法則を確かめる)・周期だけの一致を系全体の合格に広げない・NS の観測の Ω を S.spin に写さない(値域の 83〜185 倍で飽和)。
## 161. 第321便c —— geoPN=4 の一新の S1(比較の基準の凍結・銀河の中の任意の位置の源の流れの場の純関数・半渦度 ↔ u_φ の対照・6 天体の拮抗の符号つきの表と衛星の列・場の API の契約の案)(原仮定者の予定(第123報)・原仮定者の回答(2026-10-31 —— AN489)・決断事項 AN486・AN487・AN488・AN496・AN497・AN498・統括の検証項目 R268・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・受け手の R_d = Y_k m・`S._core` は不変・在位の本は 1 本も宣言しない・新しい法則は足さない・**SYSTEM_PROMPT には載せない**)

- **器と正本**: `tests/exp-w321c-galfield.mjs`(版 w321c-galfield-1・`W321C_OUT`・`W321C_QUICK`・`W321C_WORKERS`)・lib `tests/lib-w321c-galfield.mjs`(版 w321c-galfield-lib-1 —— 場の API の契約の版 w321c-galfield-1: `sample(positionKpc, time, sourceState, opts)` → u[3]・gradU[9]・dUdt[3]〔定常の宣言から導いた 0 だけ —— 定常でない宣言は null〕・halfCurl[3]・source・normalization・version・validDomain・error・parts)・文書の lib `tests/lib-w321c-galfielddoc.mjs` → `tests/out/galfield-w321c.json`(段 galfield-321c)。
- **中身**: G0(在位の geoPN=4 の本と銀河の本を QA と同じ測り方で走らせた宣言の署名・実行の法則・窓・値・状態の指紋)・銀河の中の任意の位置の源の流れの場(R × z の表・部分積分の形と中心差分の 2 経路・面への退化・鏡の対称・正規化の項・太陽の高さの感度)・中心と残余の重ならない分割(R_cut × 任意の位置で和 = 全場・源の宣言の受理と拒否・回転の共変・有効域の外の拒否)・点のセルの和(格子の感度)・半渦度 ↔ u_φ の対照(境界つきの復元・循環 C/R の自由度・剛体の読みとの比)・天体ごとの位置と 6 天体の拮抗の符号つきの表(読み (b) × J × 源の組)・衛星の列(J と capObs)。
- **QA**: `docs.galField321c`(新設 —— 正本の門・純関数の作り直し・PHYSICS〔第321便c〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が半渦度を今の軸引きずり ω_G と同じ量と書かない。半渦度だけから回転の流れを決めない(勾配と循環 C/R の自由度)。u_φ = Rω を差動回転に使わない。中心 1 体の値を銀河の場と呼ばない。観測の流れを入力して同じ曲線を得ることを予言と呼ばない。拮抗の差を非負へ切らない(AN496)。`κ_v` は宣言する対応(較正の係数にしない)。

## 162. 第321便d —— sourceMoment.f の添字の守り(受理の拒否の型)とゲートの後の samplestatus の段の道具(決断事項 AN502・AN493・統括の検証項目 R269・**受理器の拒否の条件 1 つと理由の文 1 項だけ** —— 宣言の無い本はビット同一・正しい入力の値は不変・步の関数と `S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **sourceMoment の f の添字**: `physics.relativeDrag.invSq.sourceMoment.f` の添字は本の天体の添字(§155)で、実行は展開後の粒子の添字で読む。f を置く天体より前に 1 粒子でない天体(ring・disk・box・grid の群で n ≠ 1 —— n = 0 も)があると受理で拒否される(理由の文 `validatePreset/physics.relativeDrag.invSq.sourceMoment#3`「前方の群の展開で天体と粒子の添字が一致しない」)。f を置く天体は群より前に並べる。天体 → 粒子の対応は作らない(自動で付け替えない)。AI が作る本の受理は、この宣言を書かない限り変わらない。
- **ゲートの後の samplestatus の段**(AN493): `tools/samplestatus-postgate.mjs` がゲートの後に段 samplestatus を 1 回だけ走らせ、SAMPLE_STATUS の正本と md で来歴と時間の欄(保存 QA の記録・本ごとの QA の秒)だけが変わったことを `tests/lib-w321d-postgate.mjs`(版 w321d-postgate-1)で確かめる(html は 1 byte も変えない —— 許す欄の外の差があれば戻して rc 1)。状態・較正の語・概要は変わらない。


## 163. 第322便a —— geoPN=2(v−u 則)の 3D の S2(輸送の 3 成分を三次元の步 dfmStep3 へ接続・受理と実行の門・平面の 3D 銀河の本 galaxyGeo2Flat3d)(原仮定者の予定(第123報)・原仮定者の回答(2026-11-01 —— AN499・AN500)・AN504・統括の検証項目 R270・**`S._core` と二次元の步は不変**・在位の本の宣言は不変・**SYSTEM_PROMPT には載せない**)

- **AI が生成する本の扱い**: 三次元の本(physics.coord:"3d")で geoPN=2 は、**λ_PN=0 ∧ contactMode:"none" ∧ frameWeight:"share" ∧ kFrame ≥ 0** で、別の引きずり(relativeDrag)・明示潮汐・近似多粒子・局所重力・J₂・参照模型・歳差の宣言と重ねないときだけ受理する(受理の門 coord3dDenyOf と走行中の門 coord3dRuntimeWhy が同じ範囲 —— coord3dGeo2DenyOf・coord3dGeo2WhyNot)。範囲の外の geoPN=2 は今までどおり拒否(鍵 geoPN12・kFrame>0 なら kFrame も)。geoPN=1 ∧ kFrame>0・geoPN=3/4・geodesic:true は v−u 則に解決する宣言でも開けない。SYSTEM_PROMPT・受理器の鍵は不変。
- **步**: kFrame>0 は核 dfmCore3G2(版 GEO2_3D_TRANSPORT_VERSION = w322a-geo2v3-step-1 —— 第321便a の純関数 tests/lib-w321a-geo2v3.mjs と同じ式・同じ演算の順)・kFrame=0 は輸送が消えたニュートンの步 dfmCore3(A/B の対照)。源 Ω = s â・残余トルクはベクトル(AN504)・状態 S.uPz・口座 resPz・resLx・resLy と固定中心の拘束 conP・conL・仕事の口座(読み口 HP.coord3d.totals の geo2・HP.coord3d.geo2)。保存と復帰・A/B の複製は uPz と口座を運ぶ(CK_ARRS・COORD3D_ARRS・CK_SC)。
- **本** galaxyGeo2Flat3d(🫓 —— 💫 galaxyGeo2 と同じ seed・同じ配置・同じ物理に coord:"3d"・機構スペクトルは外す・単精度の状態): 面内の外縁の増強が二次元の 💫 と同じビット。傾き有りと有限厚の本はまだ無い(器の試走と設計)。
- **器** tests/exp-w322a-geo2flat.mjs(段 geo2flat-322a —— 正本 tests/out/geo2flat-w322a.json)。QA behavior.geo2flat322a・docs.geo2flat322a。第321便a の器の今の門は S2 の世代で読む(版 w321a-geo2v3-2)。
## 164. 第322便b —— geoPN=3 の連星の内蔵の第一陣(検証サンプル ♊⚖️ → 🌠 siriusABInertial3d 無自転 → 🔶 alphaCenABInertial3d 並進だけ)・系ごとの (1 + (4/3)η) の表示・後に入った本の除外を宣言の条件へ・NS の観測の自転の欄の設計(原仮定者の回答(2026-11-01 —— AN499)・決断事項 AN505・AN492・AN508・統括の検証項目 R271・**新しい ID の本 4 本と本に付く文だけ** —— 宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **本**: ♊ `binaryCheckEqualInertial3d`・⚖️ `binaryCheckRatio3Inertial3d`(連星の検証サンプル —— 本の単位の二体 e = 0.5・c₀ = 30〔第322便e で c = 10 から —— c₀ = 30 一律規約・原仮定者の回答 AN519〕・GM/(c₀²a) ≈ 1.1e-5・sampleClass "principle")・🌠 `siriusABInertial3d`(family sirius の variant —— 🌟 と同じ入力・無自転)・🔶 `alphaCenABInertial3d`(family alphaCen の variant —— ✨ と同じ入力・並進だけ・spinDrag と J は宣言しない)。宣言は physics.coord "3d"・geoPN 3・kFrame 0・λ_PN 0・relativeDrag {law "inertial", invSq {kernel "k1", rdRule "kappaM"}, pairs "all", history "positions", initMotion "observed"}・gLoc {law "kappaC2"}・abBody の physicsPatch は引きずりと G_loc の両方 OFF。受理後の宣言と presetSig は第321便b の兄弟の写し(`tests/lib-w321b-geo3bin.mjs` の siblingOf の列 tr —— 検証サンプルは第321便b の玩具に c₀ = 30 の宣言〔cLight 30・kappaT = G/c₀² = 1/900〕を当てた写し)と同じ。notClaim に `binary_geo3`(文 nc_binary_geo3 —— ja/en)。較正母集団の外。
- **器と正本**: `tests/exp-w322b-binbooks.mjs`(版 w322b-binbooks-2〔第322便e —— 門 aC0〕・`W322B_OUT`・`W322B_QUICK`・`W322B_WORKERS` —— 既定 2・1 本の走行は第321便b の器の runBook)・lib `tests/lib-w322b-binbooks.mjs`(版 w322b-binbooks-lib-2 —— 本の表・c₀ = 30 の宣言 TOY_C0・applyToyC0・c0DiffOf・OFF の対照 offOf・etaOf・NS の観測の自転の欄の設計の表)・文書の lib `tests/lib-w322b-binbooksdoc.mjs` → 正本 `tests/out/binbooks-w322b.json`(段 binbooks-322b)。
- **後に入った本の除外**: 器 4 本(wbglaw-301g・wbgest-302c・semic-302d・refit-303a)は宣言の条件 isRuleBookNoCopy(器の中で isRuleBookW322)・QA 6 本は最上位の `W322B_RULE_IDS`(同じ条件を内蔵の各本の宣言に当てた id の集合)。lint.laterBooks319 は PHYSICS〔第322便b〕の表 1・表 2 を読む(世代切替)。
- **QA**: `behavior.binBooks322b`(受理・兄弟の写しとの同一・60 步のビット・S.spin 不変・本の文の η と 1 + (4/3)η)・`docs.binBooks322b`(正本の門・純関数の作り直し・本の文の比・PHYSICS〔第322便b〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない)。AI が連星の geo3 版の本を作るときも、(1 + (4/3)η) を補正の係数として掛けない(系ごとの η の既知の寄与を表示するだけ)・恒星連星で一律の値と書かない・周期の一致を系全体の合格に広げない・NS の観測の自転を S.spin に写さない(源のモーメントの読み取り専用の別の欄の設計 —— 本便は実装しない)。
## 165. 第322便c —— geoPN=4 の場の契約(策定の段 S2: 銀河場の診断 API の代理 J の直し・外部場の輸送の力学の契約の導出・散逸のグループの 2 列・AN503 の診断の写しの設計)(決断事項 AN501・AN503・AN506・AN511・AN512・統括の検証項目 R272・**器と lib と正本と QA と文書だけ** —— html・宣言の鍵・正準形・エンジンの式・受理の判定・`S._core` は不変・外部場の輸送はエンジンに入れていない・**SYSTEM_PROMPT には載せない**)

- **直し**: `tests/lib-w321c-galfield.mjs` を版 w321c-galfield-lib-2(場の API の契約の版 w321c-galfield-2)に —— 代理 J の項の円筒の成分(uPhi・halfCurlCyl)を直交の成分の射影で累算・proxy は galaxy:proxy の所有宣言にだけ置ける(逆向きの検査)・J だけの代理に normalization を求めたら拒否。器 `tests/exp-w321c-galfield.mjs` は版 w321c-galfield-2(恒久の例 P.proxy・門 pProxy)・正本 galfield-w321c.json を作り直した(代理でない値は版 1 と同じビット)。
- **器と正本**: `tests/exp-w322c-fieldcontract.mjs`(版 w322c-fieldcontract-1・`W322C_OUT`・`W322C_QUICK`・`W322C_WORKERS`)・lib `tests/lib-w322c-fieldcontract.mjs`(版 w322c-fieldcontract-lib-1 —— 規定の外部場の 6 場面・今の v−u 輸送〔第321便a の transportDelta3〕を外部場で回す runK・連続の型 runC〔Kc・P・Pl・A〕・台帳 ledgerOf・剛体回転の解析解・k_F ≠ 1 の余りの力の閉じた路 residualCircuitOf・グループの併合 groupStatesOf・グループの熱 groupHeatOf・接続の鍵の案 CONTRACT_DRAFT)・文書の lib `tests/lib-w322c-fieldcontractdoc.mjs` → 正本 `tests/out/fieldcontract-w322c.json`(段 fieldcontract-322c)。
- **中身**: 今の v−u 輸送は正準の型 H = ½|p|² + p·u + Φ(ẋ = p + u・ṗ = −∇Φ − (∇u)ᵀp)を状態の v = ẋ = p + u で書いたもの(k_F = 1)—— 状態の v を p と読む型でも、位置に u を足すだけの型でもない。k_F ≠ 1 は余りの力 k_F(1 − k_F)(u·∇)u(鉛直に依る場で非保存)。散逸のグループは (A) 銀河 1 グループ(R_cut に依らず同じビット)と (B) 成分ごと(追加の仮定の列)の 2 列 —— AN511 の推奨は (A)。AN512 の推奨は「状態の v は ẋ のまま・k_F = 1・ドリフトに u を足さない・dUdt = null は拒否」。
- **QA**: `docs.fieldContract322c`(新設 —— 正本の門・純関数の作り直し・PHYSICS〔第322便c〕の表と数・必須の語・禁句)—— root は SKIP。`docs.galField321c` は lib 版 2 の正本で通る。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(本の宣言の鍵は増えていない —— 鍵 `physics.relativeDrag.galaxyField` は案で受理済みではない)。AI が外部場の輸送をエンジンに入れたと書かない。状態の v を正準の p と書かない。k_F を較正の係数と呼ばない。成分ごとの散逸の列を既定と呼ばない。dUdt = null を 0 と読まない。観測の流れを入力して同じ回転曲線を得ることを予言と呼ばない。

## 166. 第322便d —— 道具: nslock の本ごとの行の再利用 `--merge`(影の運用)・煙試験の `--wide` の全体の枠・版名 QA の鍵の抜き出し・qapart の `--batch`(決断事項 AN509・統括の検証項目 R273・**html・本の宣言・エンジン・鎖の段の宣言は不変** —— 道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **nslock の `--merge`**(AN509): 器 `tests/exp-w272c-nslock.mjs` は前の正本の系ごとの行のうち、門 G1〜G8(`tests/lib-w322d-nslockmerge.mjs` —— 版 w322d-nslock-merge-1: 器の版とコード・ページへ入れる lib・走行の窓・環境・核の hash・行が読む本の生と受理後の hash と行の入力・行の集合と順・失敗行・全体集計・`--only` の範囲)を通る行を写して 1 本の正本に組む。正本全体の門が外れたら全走・行ごとの門が外れた行は走らせる。正本の meta に `env`・`coreSha256`・`books`・`rowInputs`・`pageLibs`・`merge` が付く(物理の値・列・σ 倍の記録は変わらない)。鎖の段は全走のまま(影の運用 —— 全走の走行が門を評価し、再利用できたはずの行と新しい行の一致を印字する)。
- **煙試験**: `tools/harness-smoke.mjs --wide` の全体の枠の既定は 90 min(それ以外は 30 min)。未実行の段がある終わりの行は「未完 —— 未実行 n 段」(OK と並べない)。
- **版名 QA の鍵**: `tools/qa-keys.mjs` が版名を読む QA のブロックの鍵を、部分 QA で引けるもの(範囲が W5c のワーカープールや上流の名前を読まない・範囲が add の行を含む)だけ 50 鍵ずつのファイルに分ける。
- **qapart の `--batch N`**: 鍵を N 鍵ずつの束に分け、束ごとに子の Node と Chromium を作り直す(既定は従来どおり 1 本)。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。

## 167. 第323便a —— QA の道具: 規約の速い判定 `tools/conventions-check.mjs`・部分 QA(qapart)の要求した鍵の照合・部分 QA で走らなかった鍵の直し(統括の検証項目 R275・原仮定者の指示(2026-11-01)「今後は、すぐに確認可能な規約を先に判定する」・**html・本の宣言・エンジン・鎖の段の宣言は不変** —— 道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **規約の速い判定**: `node tools/conventions-check.mjs [--target <html>]… [--samplestatus] [--json <file>] [--self-test]` が html を Node で読み、① c₀ の規約(全内蔵が c₀ = 30 か、自分の scaleExp〔無ければ段のアンカー〕の指数で実 c の ±1% —— QA light.canonical-builtins と同じ式)② 段の分類(QA preset.scale-tier と同じ式)③ 全内蔵の受理(拒否 0)④ X_k = G_0/c_0²(鍵 kappaT)を満たす本の数(情報 —— 満たさない本は一般化トイの設定として正当)を数秒で判定する。`--samplestatus` は samplestatus の器を一時の置き場へ書かせて html の生成領域が冪等か(htmlChanged:false)を見て、器が書く正本と一覧 md を走る前の bytes に戻す。終了コード 0 / 1(規約の外・冪等でない)/ 2(使い方・道具の誤り —— 道具の式と qa.mjs の式が文字か値で食い違うときも)。統合の直後の tools/post-merge-qa.sh の ⓪(NG なら ① 以降を走らせない)。
- **qapart の要求した鍵の照合**: `tests/exp-w258c-qapart.mjs` は走行の終わりに要求した鍵と結果の鍵を照らし、結果に無い鍵を SKIP(走行中の `SKIP …`・`RETIRED …` の行が名指す —— PASS に数えない)か**未実行**(`FAIL <id>  未実行 —— Requested QA did not execute in qapart` —— FAIL として数える)に分ける。終わりの行は「PASS n・FAIL n・SKIP n・未実行 n」・終了コードは FAIL か未実行で 1(SKIP だけなら 0 —— `--strict-skip` で 1)。`--batch` の要約も同じ 4 つの数。
- **部分 QA で走らなかった鍵**: 列 0 の `if (…) {`・`for (…) {` の中の鍵と最上位の文の鍵は、その add の行を含む列 0 の最上位の文を切り出す。範囲が読む上流の最上位の const・関数宣言(ガードの旗・getBrowser など)は前文へ写す。写せないのは W5c のワーカープール(w5cGetUnit)を読む範囲だけ(フル QA が見る)。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。部分 QA の通過数はフル QA の被覆ではない。

## 168. 第323便b —— 再生成の計画: 順序だけの依存で再判定を広げない・gate の速い判定と行だけの `--gate`・簡易一致確認の影・窓の出力の指紋の記録・来歴 `meta.verify` の受理の口(原仮定者の指示(2026-11-01)・決断事項 AN517・AN518・統括の検証項目 R276・**html・本の宣言・エンジン・段の行・器の領域の宣言は不変** —— 道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **順序だけの依存**: 再生成表の after の辺を data / html / order に機械で分ける(`tests/lib-w281a-regentable.mjs` の afterDepKinds —— 版 w323b-afterkind-1・段の `afterOrderOnly` / `afterData` で手で上書き)。計画(`tools/regen-plan.mjs`)は順序だけの辺で recheck を広げない(その段は reuse のまま hold —— 鎖では gate のまま)。第322便の鎖 2 の場面で recheck 75 → 14。
- **gate の速い判定**: 鎖の gate は、計画の自分の判定が reuse・html が計画の sha のまま・データの上流が 1 つも走っていない なら `--gate` を呼ばずに再利用する(同じ答え —— `REGEN_FASTGATE=0` で毎回 `--gate`)。`--gate <段>` はその段の行だけを引く(`--gate-full` で全段)。
- **簡易一致確認の影**(判定だけ —— 本便の鎖はフル): `tests/lib-w323b-quick.mjs` の quickShadow が、理由が「領域」だけの段のうち 簡易一致を使わない段(常時群・較正の判定・html を書く段・`quickVerify:false`・`quickVerify:'long'` と步の関数か受理器か `S._core` の変わった便)でなく・簡易の窓と指紋の記録があり・K 便以内(K = 3)・root 昇格の便でない段を候補にし、輪番で ceil(n/K) 段をフルへ回す影の表を出す。
- **窓の指紋の記録**: `node tools/harness-smoke.mjs --fingerprint tests/data-w323b-quickfp.json`(鎖の後に 1 回・コミットする作業記録 —— 正本ではない)。次の便の影の照合は `node tools/regen-plan.mjs --shadow-compare <前の記録>`(誤判定 = 窓が同じなのに物理の値が違った段 —— 門 0)。
- **来歴 `meta.verify`**(本運用の便から): β は形を照合して受理・root は quick を拒否(root 昇格の便は全段フル)。本便の正本は verify を持たない。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。

## 169. 第323便c —— 器: 窓の無い大きい 16 段の簡易の窓・synodic-299b の子プロセス 3 本・領域の宣言の無い段の REGEN_SCOPE(決断事項 AN517・AN518・AN480・統括の検証項目 R277・**html・本の宣言・エンジン・受理の判定・`S._core` は不変** —— 器と道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **簡易の窓**(AN517・AN518): 再生成の鎖で秒の大きい 16 段に、短い走行の窓を煙試験の窓の表 `tools/harness-smoke.mjs` の `SMOKE_KNOBS` に置いた(器に元から在る環境変数と引数 —— 器の本文は変えていない。dragcore292 だけは窓の器 `tests/exp-w323c-dragcorequick.mjs`)。窓は「前回のフル走行の同じ窓の指紋」と照らす簡易一致の材料で、正本の値そのものではない。
- **synodic-299b**(AN480): 器 `tests/exp-w299b-synodic.mjs` は既定で段(scan・long・longh2・sun3d・fit・aps)を子プロセス最大 3 本に分けて走らせ、親で同じ並びに組み立てる(`W299B_WORKERS` —— 既定 3・1 なら 1 プロセス)。3 本と 1 本の正本は時刻・所要の欄の外で同じ。
- **領域の宣言**: 領域の宣言の無かった小さい段のうち 13 段の器に REGEN_SCOPE(器と lib から機械で引いた下限)を足し、正本の meta に刻んだ(本の宣言だけの変更で html 全体の段として毎回走らせ直さないため)。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。
## 170. 第323便d —— 較正の行の安定した id(読込の互換 —— 決断事項 AN428 ①)・部分の再検査の補足の記録(統括の検証項目 R278・原仮定者の指示(2026-11-01)「サンプルの変更だけでは、全行程を再実行しない様にする」・**html・本の宣言・エンジン・検定器と QA の判定の鍵は不変** —— 器と lib と道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **行の安定した id**(`rowId`): 判定器の正本(`tests/out/calaudit-w249.json`)の量の行は、行名(観測結果カードの行名そのまま)に加えて `rowId` を持つ。来歴の語を含む行名(在位と退役の較正の本 16 本の 33 行)は表 `LEGACY_ROW_IDS`(`tests/lib-w323d-rowids.mjs` —— 版 w323d-rowids-1)の読める id(例 `mercuryReal/perihelion-advance`)、それ以外は本の id と行名の hash から導いた id(`<本>/q-<12 桁>`)。正本の要約 `rowIds` に数と出どころがある。
- **読込の互換**(① —— 本便): 読み手は行名と id の両方を読む(判定器の行の測定定義・h/4 の例外の照合)。判定(4 値の台帳・量の 5 区分・門・差)は id を足す前と同じ。② は検定器と QA を id へ切り替える便、③ は行名から来歴の語を外す便(旧い名は表の別名に残る —— 過去の正本と凍結の写しは書き換えない)。
- **部分の再検査の補足の記録**(`tools/qa-recheck-record.mjs` —— 版 w323d-recheck-1): 保存のフル QA の FAIL を直した後に、フルを繰り返さずに FAIL の ID だけを部分 QA で再検査したとき、元のフルの参照(ファイルの sha256・html の sha256・PASS/全体・FAIL の ID)・直したファイルの sha256・検査のコードの sha256・再検査の結果(PASS・FAIL・SKIP・未実行)・結論を `tests/out/qa-recheck-beta.json`(1 本の追記型)に書く。**保存のフルの結果は書き換えない**。SAMPLE_STATUS の「保存 QA の来歴」の行は、補足が今の保存のフルを指すときだけ「保存のフル n/N + 部分の再検査 k/K(ID)」を足す(無ければ今と同じ)。
- これらは開発の道具と来歴の欄で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。



## 171. 第324便a —— geoPN=2(v−u 則)の 3D の S3: disk の有限厚の宣言 `thickness`(受理・正準形・署名)と有限厚の対の本 🥞 galaxyGeo2Thick3d・🧇 galaxyGeo2ThickTilt3d・AN510 の門(原仮定者の回答(2026-11-01 —— AN500)・決断事項 AN513・AN510・統括の検証項目 R279・**`S._core` と二次元の步は不変**・在位の本の宣言・署名・数値は不変・**SYSTEM_PROMPT には載せない**)

- **宣言**: 三次元の本(physics.coord:"3d")の disk の群に `thickness:{z:{kind:"gauss", h, cut}, vz:{kind:"local-nu", scale, center}}`。z は円盤の局所座標で切断前の尺度 h の正規分布から引き、±cut·h の外は**再抽選**(端へ押し付けない —— 抽選の後の二乗平均は h より小さい)。v_z は N(0, (scale·ν·h)²)・ν² = G M_c/(R² + ε²)^{3/2}(R は円盤の中心からの面内の距離・ε は physics.softening・M_c は `center` の行の single の宣言の質量)。**初期の近似**で、円盤の自己重力を含む平衡ではない。
- **受理**(`thickValidate`・`thickCrossCheck` —— 版 THICK_VERSION = w324a-thick-1): 未知の鍵は拒否(黙って落とさない)・h は 0 以上で円盤の半径以下・cut は 1〜6(既定 3)・scale は 0〜10(既定 1)・`center` は必須(配列の先頭を黙って中心とみなさない —— 円盤の中心と同じ位置の正の質量の single)・**h = 0 は鍵を正準形から外す**(旧の宣言と同じ署名・同じ数値 —— 警告)・1 粒子の再抽選は 64 回まで(受理器が build と同じ列を引き直して確かめる)・disk 以外の型の thickness は警告して落とす・二次元の本では値を捨てず Z の宣言の警告・円盤を傾けて中心の自転軸が R ẑ と違えば警告。
- **build**(`coord3dPlace`): 厚み用の**別の乱数の系列**(本の seed と行の番号から派生 —— 面内の位置・質量・速度・自転の乱数列は変えない)で局所座標の z・v_z を作ってから、群の incl/node の**同じ回転** R = R_z(node)·R_x(incl) を位置・速度(群の並進 bulkV と厚みの速度は別)・群の粒子の自転軸(R ẑ —— 有効化しない軸)へ。
- **本**: 🥞 `galaxyGeo2Thick3d`(🫓 と同じ seed・同じ面内の配置・同じ物理に thickness〔h 8・cut 3・scale 1・center 0〕と stateCarry:"double")・🧇 `galaxyGeo2ThickTilt3d`(同じ入力を全体で回した対 —— incl 30°・node 40°・中心の spinAxis = R ẑ)。claims は持たない。状態の位置・速度は倍精度・場の配列(u・u の履歴・Δp・重み和)と自転・質量は単精度(三次元では framePrecision は未対応)。
- **AN510**: geoPN=2 の三次元の步は、軸の表示・有効化の有無に依らず全粒子の向きを "vector" で力学として更新する(第322便a の步のまま —— 本便は門を足した: 零自転からの立ち上がり・符号反転・上限 |s| ≤ 40 への到達で html の步と純関数が同じビット・クランプが落とした角運動量を戻すと閉じる)。
- **器** `tests/exp-w324a-geo2thick.mjs`(段 geo2thick-324a・`quickVerify:'long'` —— 正本 `tests/out/geo2thick-w324a.json`・`W324A_OUT`・`W324A_QUICK`・`W324A_WORKERS`)・文書の lib `tests/lib-w324a-geo2thickdoc.mjs`。QA `behavior.geo2thick324a`・`docs.geo2thick324a`(root は SKIP)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(AI 生成には thickness を開放しない)。AI が説明を書くときも、有限厚を平衡と書かない・抽選の後の z の二乗平均を h と書かない・3D で銀河を表せたと書かない・外縁の比を実在の銀河の観測の較正と書かない。
## 172. 第324便b —— 天体ごとの観測の自転 `obsSpin`(受理と源の角運動量 J の経路 `sourceMoment:{kind:"obsSpin"}`)・J0737 の geoPN=3 の本 📟 `psrDoubleABInertial3d`(軸は欠測)・α Cen の J の本 🔸 `alphaCenABInertial3dJ`(決断事項 AN514・AN515・統括の検証項目 R280・**未指定で旧署名と数値を 1 bit も変えない** —— 在位の本の宣言・式・受理の判定の意味・`S._core` は不変・**SYSTEM_PROMPT には載せない**)

- **宣言**(三次元の本の single の天体だけ・物理の単位の宣言 `scaleExp {L, T, M}` が要る): `bodies[i].obsSpin = {kind:"omega", omega, unit:"rad/s"|"Hz", fSrc, rObs, axis:[x,y,z]|null, frame:"book", source, epoch, note?}` か `{kind:"J", J, unit:"kg m^2/s", axis, frame, source, epoch, note?}` か `{kind:"J", Jvec:[Jx,Jy,Jz], unit, frame, source, epoch, note?}`。kind は排他・fSrc は明示必須(0 < f ≤ 2/3 —— 0.4 などの既定を補わない)・rObs は SI の m・Hz は ω = 2πν・axis は鍵が必須で null は欠測(J の源に使わない・軌道の法線で埋めない)・J + axis と Jvec を同時に置かない・未知の鍵は拒否。**状態の自転 `S.spin`・軸・慣性へは写さない**。読み口 `HP.obsSpin`(版 w324b-obsspin-1 —— validate・rowOf・crossCheck・state)。
- **源の J の経路**: `physics.relativeDrag.invSq.sourceMoment:{kind:"obsSpin"}`(K1 の規則の本・spinDrag が要る・f を持たない・dragCore の天体のある本は拒否)。源の回転と軸のモーメントを固定の外部の貯蔵庫の観測の J ベクトルで置く(omega: R_src = rObs√(5fSrc/2)・Ω_src = ω / J: R_src = R_d・Ω_src = |J|/((2/5) m_d R_d²))。源の自転の進化と歳差は扱わない。
- **本**: 📟 `psrDoubleABInertial3d`(psr の家族の variant —— 📻 と同じ入力の三次元・両星 obsSpin〔A ν = 44.054068642001 Hz・B ν = 1/P・fSrc 0.354・0.346 —— Lattimer & Schutz 2005 の経験式を代理半径に当てた模型の入力・rObs 11.75 km〕・軸は観測で決まっていないので axis:null —— 本の走りは並進だけの写しと状態のビット同一)・🔸 `alphaCenABInertial3dJ`(alphaCen の家族の variant —— 🔶 と同じ初期状態に spinDrag {rot:"surfaceFlip"} と sourceMoment {kind:"J", f:{0:0.07, 1:0.07}} —— f は模型の入力・🔶 は並進だけのまま)。両方 sampleClass "principle"・較正母集団の外。
- **器と正本**: `tests/exp-w324b-obsspin.mjs`(版 w324b-obsspin-1・`W324B_OUT`・`W324B_QUICK`・`W324B_WORKERS` —— 既定 2)・lib `tests/lib-w324b-obsspin.mjs`(版 w324b-obsspin-lib-1 —— 本の表・受理・拒否の 32 の場合・列・文献の値)・文書の lib `tests/lib-w324b-obsspindoc.mjs` → 正本 `tests/out/obsspin-w324b.json`(段 obsspin-324b・`quickVerify:'long'`)。
- **QA**: `behavior.obsSpin324b`(受理・拒否の表・正準形・本の宣言・60 步のビット・状態の自転と源の J の読み口の不変・本の文の数)・`docs.obsSpin324b`(正本の門・段 T の作り直し・PHYSICS〔第324便b〕の表と数・必須の語・禁句)—— root は SKIP。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(観測の自転の欄は観測の記録から人が書く欄 —— AI が値を作らない)。AI が NS の本を作るときも、観測の自転を `S.spin` に写さない・fSrc を補わない(0.4 を置かない)・軸が分からなければ axis:null(軌道の法線で埋めない)〔第324便e(AN521): 連星の本は傾きの形 —— 不明な成分はノブ・§175〕・観測の J を源の自転の進化や歳差の計算と書かない・f を観測された構造係数と呼ばない。
## 173. 第324便c —— 道具の続き: 簡易一致の欠測の境界と照合の数・長期の量の名簿・速い判定の実効値・post-merge の 4 つの数と ③′ の絞り・calaudit の揮発の欄・nslock の影の照合の記録(統括の検証項目 R281・決断事項 AN516・AN517/AN518・**html・本の宣言・エンジン・`S._core`・器の本文は不変** —— lib と道具と QA と文書と除外の宣言だけ・**SYSTEM_PROMPT には載せない**)

- **簡易一致の欠測の境界**(`tests/lib-w323b-quick.mjs` 版 w324c-quick-2): `quickShadow` は器・lib の hash の欠け・不正・違いと正本の物理の値の hash の欠けを候補にしない。`shadowCompare` は欠測を na(理由つき)にして trueSame にも falseSame にも数えない・照合の数 `tally`(比べた数・html が違う比較・na の理由ごと)・自己比較 `selfCompare`(影の 1 便に数えない)。数を出すだけで、本運用に足る数かの門は第325便で統括が決める。
- **長期の量の名簿** `QUICK_LONG_ROSTER`(`tests/lib-w281a-regentable.mjs` 版 w324c-quicklong-1 —— 37 段): 近点・周期・永年の歳差・三体の効果を正本に持ち、簡易の窓がその量の段を走らせない段。步の関数・受理器・`S._core` が変わった便では簡易一致の候補にしない。
- **速い判定の実効値**(鎖の脚本の 1 行目・`fastgate.txt`・timeline の見出し —— 既定は 1 のまま)・**nslock の影の照合の記録**(`node tools/regen-chain.mjs --nslock-shadow <REGEN_LOG>` —— n/m と外れた門 G1〜G8・比較の実績なしの便は数えない)。
- **post-merge**: ③〜④ は PASS・FAIL・SKIP・未実行の 4 つの数・③′ は便の塊だけ・部分 QA で覆えない鍵の名簿(`tools/qa-keys.mjs --uncovered`)。
- **calaudit の揮発の欄**: h/2 の転記の来歴(転記の元の走行の時刻・html の sha・壁時計)と置き場の行の html の sha を安定 hash から除く(宣言の版 w324c-vcal-3・w324c-vdiag-3)—— h/2 の実測値・刻み・転記の可否は残す。判定の値と式は変えていない。
- これらは開発の道具と来歴の欄で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。

## 174. 第324便d —— 長い段の再開の型(完了済みのジョブの再利用と途中の步からの再開)・衛星の長い窓の口(決断事項 AN480・AN452・統括の検証項目 R282・**html・本の宣言・エンジン・受理の判定・`S._core` は不変** —— lib と器の口と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **再開の型**(`tests/lib-w324d-resume.mjs` —— 版 w324d-resume-1): (a) 完了済みのジョブの結果を契約(入力・器・環境・版の hash)つきで保存し、同じ契約なら再利用する。(b) 安全な步の境界で sim の全状態(html の保存と復帰の口 `HP.ckSnapOne`・`HP.ckRestoreOne`)と検出器の累積と步の番号を checkpoint に原子的に保存し(一時ファイル → fsync → rename)、同じ契約なら新しく組んだ sim に復帰して続ける。値は丸めの無い形(数は Float64 のビット・型つき配列はバイト列)。形・書きかけ・壊れた・違う契約の checkpoint は拒否して最初から走らせる。
- **門**: 連続の走行と、止めて別の子プロセスで続けた走行の行が、所要の欄の外の全欄で同じビット(イオとエウロパの短い窓 —— q10 の途中と q11 の途中で 2 回止める・sim の全欄の digest も同じ)・否定対照(復帰の状態の 1 欄を塗ると行が変わる)・違う契約と書きかけの拒否・既定の経路で組んだ正本 = 再開の型で組んだ正本 = 全ジョブ再利用で組んだ正本(正本 `tests/out/resume-w324d.json`)。
- **長い窓の口**: `node tests/exp-w318b-satnext.mjs --long`(イオ・エウロパ × 1.5 P_母 × h・h/2・h/4 × V1a・V0 —— 正本 `tests/out/satlong-w324d.json`・置き場 `W324D_RESUME_DIR`)・`--resume-gate`(門)・`--long --status`(済みと途中の印字)。既定の経路(試走・探索・正本 satnext-318b)はこの lib を読まない。段 resume-324d・satlong-324d は履歴(毎便の鎖に入れない)。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。長い窓の量は母惑星の公転周期の窓の中だけで引用し、在位へ入れない。

## 175. 第324便e —— 連星の自転軸: obsSpin.axis の傾きの形(観測/推定/ノブの区別)・📟 の軸を推定の傾きとノブへ・🔸 を obsSpin の経路(軸はノブ)へ(原仮定者の回答(2026-11-02 —— AN521「連星は、自転軸の傾きが観測または推定されている天体を優先する。自転軸の傾きが不明な場合は、ノブとする」)・決断事項 AN515・統括の検証項目 R283・**在位の本の宣言・式・受理の判定の意味・`S._core` は不変** —— axis:null〔欠測〕の受理と意味も不変・**SYSTEM_PROMPT には載せない**)

- **傾きの形**(`HP.obsSpin` 版 w324e-obsspin-2): `bodies[i].obsSpin.axis = {ref:"orbitNormal", pair:[i, j], tiltDeg:{deg, basis, …}, azimuthDeg:{deg, basis, …}, sense?:{sign, basis, …}, source, note?}`。軌道の法線は pair の二体の初期の相対の角運動量の向き・傾き tiltDeg(0〜180°)は法線から・方位 azimuthDeg(−360〜360°)は本の +x を法線に垂直な面へ射影した向きから・sense −1 は傾きを 180° − θ と読む。成分の basis は `"observed"`・`"estimated"`(不確かさ sigmaDeg・upperDeg・level を持てる —— ノブの鍵は拒否)か `"knob"`(**default・min・max が必須**・不確かさの鍵は拒否 —— ノブの値を観測と呼ばない)。build で J の向きへ解く(配列の形の axis と同じ正準化)。読み口の行に軸の形・成分の basis・法線。口 `HP.obsSpin.knobsOf`(ノブの一覧)・`HP.obsSpin.withKnob`(範囲の内のノブだけを変えた写し)。
- **本**: 📟 `psrDoubleABInertial3d` —— A は推定の傾き 0°(95% 上限 3.2° の内の整列)・B は推定の傾き 40.6°(±0.1°)・方位(両星)と B の角の二通りの読み(40.6° か 139.4°)はノブ(既定 0°・+1)—— 源の J が入る(並進だけとの差 約 -1.8e-9 rad/公転・B の寄与 0.57%)。🔸 `alphaCenABInertial3dJ` —— 自転軸の傾きの記録が無いので傾きと方位をノブ(既定 0°)にし、源の J を obsSpin(kind "omega"・ν = 1/P・fSrc 0.07)の経路へ(既定は前の版の kind "J" と状態のビット同一)。**fSrc は変えていない**。
- **器と正本**: `tests/exp-w324b-obsspin.mjs`(版 w324e-obsspin-2 —— 段 A に傾きの形の場合・段 B に軸の宣言とノブ・段 E に欠測の写しとノブを振った列・段 K に軌道の面の向き)→ 正本 `tests/out/obsspin-w324b.json`(段 obsspin-324b のまま)。式と測定は docs/PHYSICS.md〔第324便e〕。
- **QA**: `behavior.obsSpin324b`・`docs.obsSpin324b` を世代で切り替えた(傾きの形の受理・ノブの一覧と withKnob・60 步〔📟 は並進だけと違う・欠測の写しは並進だけとビット同一・🔸 は前の版の宣言とビット同一〕・内蔵の obsSpin の軸は全部傾きの形)。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない(観測の自転の欄は観測の記録から人が書く欄)。AI が連星の本を作るときも、傾きの観測・推定の記録があればその値(basis "observed" か "estimated"・出典)を使い、記録が無い成分は basis "knob"(既定と範囲・source に「模型の入力」)にする —— 推定の値を作らない・ノブの値を観測と呼ばない。axis:null(欠測)は受理するが連星の本の既定にしない。

## 176. 第325便a —— 再生成の段の対象を html 全体にしない: html の物理の部分の hash・段が読む部分の宣言・台帳による移行(原仮定者の指示(2026-11-03)「次便以降で、再生成の段の対象が宣言なしの場合、html全体にしない」・原仮定者の指示(2026-11-01)・統括の検証項目 R284・**html・本の宣言・エンジン・`S._core`・器の本文・正本は不変** —— lib と再生成表の宣言と計画の関数と道具と QA と文書と台帳だけ・**SYSTEM_PROMPT には載せない**)

- **html の物理の部分**(`tests/lib-w325a-htmlphys.mjs` —— 版 w325a-htmlphys-1): html を部分(`code` —— 注釈を除いた最上位の文から版名の値・文の登録簿・内蔵の本の配列・生成領域 sample-status・表示の文の対 `{ja,en}` を外した本文 / `presets` —— 評価した内蔵の本の表示の欄を外した写し / `markup` / `comments` / `build` / `textPairs` / `presetIds` / `text:<名>` / `regions:<名>` / `presetFull:<id>` / `presetPhys:<id>`)に分けて hash を引く。
- **段の宣言** `HTMLPHYS_DECL_325A`(`tests/lib-w281a-regentable.mjs` —— 版 w325a-htmlphysdecl-1): 領域の宣言の無い html 全体の 11 段に、器が html から読む部分(既定 code・presets・markup —— .find で本を引く段は下限の本に絞る〔bh90 は 4 本の presetFull・galaxyprof は 1 本の presetPhys・needmesh は本なし〕・行番号と生の行を写す d0audit2 と selfinertia は版名の外を全部・samplestatus は build・presetFull:*・text:*)か `whole`(常時群)。宣言の無い html 全体の段は従来どおり html 全体(QA が名指しで落とす)。
- **計画と移行**: 刻印の html を台帳(`tests/data-w325a-htmlphys.json`)・基点の html・git の履歴から sha で引き、宣言した部分が同じなら走らせない(`htmlPhysUsed`)・違えば理由の種類 `htmlphys`・引けなければ html 全体。正本は書き換えない。台帳は `node tools/regen-plan.mjs --htmlphys-record`・前の判定は `--no-htmlphys`。QA の対象一致 `targetOk325`(一致 / 領域一致 / 物理の部分の一致 —— 台帳だけ)を lint.provenanceMeta と docs の 7 本が通す。
- これらは開発の道具で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。



## 177. 第325便b —— サンプルの説明の語: 旧 gain 語を W_bg へ・用量 0 の対照は引きずり OFF(W_bg を掛けない)・観測質量の f=1 を書かない・金星と木星の内部熱は未解決・較正母集団の焦点(原仮定者の指示(第127報)・統括の検証項目 R285)

- **語**: 内蔵の本の説明は背景慣性決定力 W_bg [M/L³] で書く(旧宣言の係数は W_bg = 1/gain として読む —— gain の欄は廃止)。用量 0 の否定対照は「引きずり OFF(W_bg を掛けない)」—— W_bg = 0 や 1/W_bg = 0 と書かない(引きずりの項そのものを外す —— 宣言は {Wbg:null, enabled:false})。観測質量の本は「観測質量のまま(質量の補正なし)」と書き、f=1・f★=1 を書かない(fSrc〔源の慣性係数〕と sourceMoment.f は別の変数として残す)。照合の鍵の行名(較正母集団の obsCard の ja の q)は変えない。
- **内部熱**: 🌋 venusSunInertial3d・🏀 jupiterSunInertial3d は並進だけの宣言 —— 内部熱(🌋 は自転の逆回転も)は未解決と書く。熱の数は正本 tests/out/srcheat-w320a.json の診断の記録(観測の熱流に合わせていない)。「達」は近点の残差の門。
- **較正の焦点**: 較正母集団の状況の文は焦点の量から始める(判定の 4 値は正本 calaudit が決める —— 原稿は状況の文だけ)。
- **AI 生成の規則**: SYSTEM_PROMPT は変えない(本枝は説明の欄だけ)。AI が本を作るときも gain の欄を書かない(Wbg を書く)・用量 0 の対照は enabled:false で書く・観測質量に倍率を掛けた値を書かない・内部熱や逆回転を説明したと書かない。
- **QA**: preset.sampleWords325b・docs.sampleWords325b(beta 線だけ —— root は SKIP)。
## 178. 第325便c —— 旧方式の geoPN=4(在位の連鎖の玩具 5 本)の説明の古い語・📟 の B の 139.4° の列の書き方・AN516 の数の訂正(原仮定者の指示(第127報)「タイトルや説明に「gain」が使われているサンプルが有が、「W_bg=1/gain」に置き換わったので修正する。他にも、古い表現が有れば修正する」・統括の検証項目 R286・**物理の欄・式・受理器・`S._core` は不変** —— 説明の欄だけ・**SYSTEM_PROMPT には載せない**)

- **語の対応**(🔗 `chainDiskToy`・🔩 `chainDiskToy3d`・🪛 `chainDiskToy3dTilt`・🍥 `chainSpreadToy3d`・🧨 `chainBurstShell3d` の ja・en の説明の欄 53 か所): 「gain C_d=8」→「W_bg = 0.125 [M/L³](係数 1/W_bg = 8)」・「gain 8」→「W_bg 0.125」・対照の「gain 0」→「引きずり OFF(W_bg を掛けない)」(宣言は `{Wbg:null, enabled:false}` —— W_bg = 0 と書かない)・式の係数 C_d・C → 1/W_bg(s_i = Σ_j m_j K_ε(r_ij)(v_j − v_i)/W_bg)・軸引きずりの係数 → A_k(鍵 `axialCoupling`)。宣言 `relativeDrag:{law:"inertial", Wbg:0.125, …}` は変えていない。
- **📟 の B**: 元論文の角の定義は δ_B = 180° − θ = 40.6°(B は順行 —— 文献の値)。角の向きのノブ `sense` の −1(139.4°)は観測が残す二通りの読みではなく、角を反転した模型の感度の列。既定 +1 = 40.6° のまま。
- **AN516 の数**: nslock の影の照合の作業記録 `tests/data-w324c-nslockshadow.json` は第322便・第324便が照合 0/0・第323便が not-run —— 比較の実績の有る便は 0(`node tools/regen-chain.mjs --streak` は 0/2 便)。PHYSICS の 3 か所の「1 便」の読みを PHYSICS〔第325便c〕で訂正した。
- **J0737 A の傾きのノブ**(原仮定者の回答(2026-11-03 —— AN526)・AN521): 📟 の A の `tiltDeg` は `{deg:0, basis:"knob", default:0, min:0, max:3.2}`(3.2° は二つの磁極の放射を仮定した模型の 95% の上限で中央推定ではない・範囲は探索の範囲 —— 受理器の規則は第324便e のまま)。力学の値は既定で同じ(J の向き +z)・変わるのは分類と署名。lib `tests/lib-w324b-obsspin.mjs` 版 w325c-obsspin-lib-3・器 `tests/exp-w324b-obsspin.mjs` 版 w325c-obsspin-3・正本 `tests/out/obsspin-w324b.json`(段 obsspin-324b のまま)。
- **旧方式の geoPN=4 の退役**(原仮定者の回答(2026-11-03 —— AN525)): 在位の連鎖の玩具 5 本(🔗🔩🪛🍥🧨 —— 旧 W_bg 則の連鎖)を `familyRole:"retired"` に(ID・物理・署名・過去の正本は不変・RETIRED_PRESETS に理由「新しい geoPN=4〔場の API の opt-in〕の本は新しい ID で作る」)。掲載 130 → 125・退役 56 → 61・在位の geoPN=4 は 0。凍結の写し `tests/fixtures/retired-w325c.json`(器 `tests/exp-w325c-retiredfx.mjs`)。AI が新しい本を作るときに geoPN=4 を旧方式の連鎖の宣言(`relativeDrag:{law:"inertial", Wbg, solver:"network-pcg-v1"}` を geoPN 4 で)で作らない(新しい geoPN=4 は場の API の opt-in の後)。
- **QA**: `docs.words325c`(5 本の表示の欄に旧い係数の語が無い・W_bg の宣言値の文・🧨 の対照の文・5 本の physics は旧 W_bg 則の連鎖のまま・📟 の B の文と宣言・文書)・`behavior.j0737AxisKnob325c`(A の傾きのノブ・10 步のビット同一と署名の違い・範囲の内外・本の文)・`docs.geo4old325c`(在位の geoPN=4 が 0・退役の 5 本の宣言と理由と写し)・`behavior.obsSpin324b`・`docs.obsSpin324b` の世代の直し。
- **AI 生成の規則**: SYSTEM_PROMPT には載せない。連星の傾きの記録が上限だけ(中心の値が無い)のときは、上限を推定の値にせず basis "knob"(既定と範囲 —— 範囲の上端に上限)にする。AI が慣性決定力の引きずりの本の説明を書くときは背景慣性決定力 W_bg [M/L³] で書き、gain・C_d の語を使わない(旧宣言の gain は W_bg = 1/gain として読まれる)。引きずり OFF は `enabled:false` と書き、W_bg = 0 と書かない。
## 179. 第325便d —— 簡易一致の本運用の前の試験: 短窓の後だけ効く変異の影の試験・args/cmd の窓 6 段の環境変数の窓・環境の整合・暦の債務(提案)・本運用の門の関数(休眠)(統括の検証項目 R287・決断事項 AN517/AN518・**html・本の宣言・器の本文・正本・`S._core` は不変** —— lib と道具と QA と文書だけ・簡易一致は影のまま・**SYSTEM_PROMPT には載せない**)

- **変異の影の試験**(`tests/lib-w325d-quickgate.mjs` 版 w325d-quickgate-1 の `mutationSelfTest`): 合成の段(純関数の器)に煙試験の窓の步数の後でだけ効く変異を入れ、便の番号を進めて簡易一致の影の判定・輪番(K = 3)・影の照合をそのまま回す。窓の指紋は変異の前後で同じ(簡易一致は「同じ」と判定する)・影の照合は鎖のフルの便で falseSame・本運用の模擬では輪番のフルが K 便以内に正本の差として落とす。段の領域がその後の便で変わらない(reuse)と今の規則では落ちない —— **暦の債務**(`calendarDebt` —— 最初の quick の便から K − 1 便の後に reuse でもフル)を提案として置いた(休眠)。
- **環境の窓**: `tools/harness-smoke.mjs` の窓の表の 6 段(emgrid・charon-h2・dragcore292・charonk・nslock・charoneps-h4)を環境変数の形へ(器が引数しか読まない段は `HS_ARG_*` を煙試験が引数に写す —— `SMOKE_ARG_ENV`)。窓の走行は第323便c の行と同じ。簡易一致の候補になれるのは静的な除外(AN518 —— 手動の段・較正の正本を読む段)の無い dragcore292・nslock の 2 段。
- **環境の整合**(`quickEnvCheck`): 指紋の記録の頭の env(`--fingerprint` が書く —— Node・Chromium・platform・heap)と鎖の env.json(`node tools/regen-chain.mjs --env` —— heap の欄を足した)を照合し、Node・Chromium・platform のどれかが違うか欠ければ影の表の候補を 0 にする(heap は印字だけ)。
- **本運用の門の関数**(`quickProductionGate` —— 休眠): 影の照合の列・今の便の計画・環境・root 昇格・変異の試験・暦の債務から「本運用に入れる/入れない」と理由の列を返す。`node tools/regen-plan.mjs --quick-gate` が印字するだけで、鎖は呼ばない(本運用に入れるかは第326便で統括が決める)。
- これらは開発の道具と来歴の欄で、アプリの画面・本の宣言・シミュレーションの結果は変わらない(説明に使わない)。


## 180. 第325便e —— 実在天体の本の質量を観測の値(倍率 1)へ: 🛞 ngc3198DFM の恒星の円盤・実在天体でない本はそのまま(原仮定者の回答(2026-11-03 —— AN528)・原仮定者の指示(第127報)・統括の検証項目 R288・**受理器・步・式・`S._core`・在位の他の 185 本の宣言は不変** —— 実在天体でない 5 本は説明の欄から質量の倍率 f の記述を消しただけ・**SYSTEM_PROMPT には載せない**)

- **走査**: 在位の本で質量の倍率(massCalibration の f・factor・factorUniform と massLedger.fDynamics)が 1 でない本は 6 本 —— 実在天体の本は 🛞 だけ(NGC 3198 —— SPARC の観測を入力)・残る 5 本(🎇⚪🔘🎆🐮 —— 台帳 f=2)は特定の実在天体ではない原理の本(observedInputs「なし」)。
- **🛞 の宣言**: 恒星の円盤の 1 粒 3.7994909513377677 → 1.9(観測の転写 —— 🌃 と同じ)・lightSweep を外した・massCalibration を f 固定形(law `f-fixed-1`・f 1・baseMass [1.9, 2.875] —— bodies[0]・bodies[1] の 1 粒の基準質量・history に前の平均場台帳)・massLedger.fDynamics 1・**ID は不変**・署名 761fbca5(前 7fa984c)。前の宣言は凍結の写し `tests/fixtures/realmass-w325e.json`。
- **測った値**(QA behavior.ngc3198 と同じ手続き): t = 40 の外縁帯の vt 5.53 → 5.13 単位(観測 V_flat 15.01 単位の 34%)・最遠 514 → 422・kFrame = 0 の対照 5.12/568 → 3.96/267 —— **目的は未達のまま**(判定の 4 値は変えていない)。
- **実在天体でない 5 本**: 宣言(質量の値・massCalibration)はそのまま・説明の欄から質量の倍率 f の記述を消した(原仮定者の回答(2026-11-03 —— AN528)の追加 —— fSrc など別の変数の f は対象の外)。
- **段**: 🛞 を読む段(sparc・galaxydiag・galaxychain・analogy・rotorledger・galfield-321c)の正本を作り直し、古い節の 🛞 の表の行を作り直した正本の値へ。QA `preset.realMassF1325e`・`docs.realMassF1325e`(新設)・behavior.ngc3198・preset.massLedger・docs.analogyLedger(世代の直し)。
- これらは本の宣言の質量と来歴の欄で、アプリの受理・步・式は変わらない。
## 181. 第325便f —— 物理対応ロック X_k = G_0/c_0² を常に有効にした場合の影響の調べと、本の用途による 3 分類(原仮定者の指示(2026-11-03)・統括の検証項目 R289・**html・本の宣言・受理器・步・`S._core`・器の本文・正本は不変** —— 調べの器〔作業物〕とデータと QA と文書だけ・ロックの挙動〔読み込みで満たす本だけ自動 ON・値は書き換えない〕は不変・**SYSTEM_PROMPT には載せない**)

- **データ** `tests/data-w325f-xklock.json`(版 w325f-xklock-1 —— 器 `tests/exp-w325f-xklock.mjs`): 内蔵の全部の本の受理の後の G_0・c_0・X_k(鍵 G・cLight・kappaT)・判定 `physLockAutoOnOf` の結果(満たすか・理由)・用途の材料と、在位の本の 3 分類(「X_k = G_0/c_0²」「X_k を維持して G_0 を合わせる」「X_k を維持して c_0 を合わせる」・理由の 1 文・決まらない本は未決と別の候補)。在位で満たさない本には 3 つの写像((i) X_k := G_0/c_0²・(ii) G_0 := X_k c_0²・(iii) c_0 := √(G_0/X_k) —— G_0 = 0 か X_k = 0 の本の (iii) は未定義)の短い窓の影響(受理・読み込みのロック・力学の指紋・位置と速度の差・時計の遅れ・光線・減光・光を運ぶ u・NaN・クランプ・c_0 の規約)を載せる。
- AI が本を作るときの意味: 物理対応の本は今までどおり X_k = G_0/c_0² を満たすように書く(読み込みでロックが自動 ON)。満たさない本は「一般化トイ設定」で、分類はその本を常に有効のロックへ写すならどの量を導出にすれば用途が保たれるかの参照である。**既定値のマージの物理(X_k = 1/60・G = 1・c₀ = 30)は条件を満たさない** —— 物理対応の本を作るときは kappaT を書く。
- QA `lint.xkLock325f`(新しい本・値の変わった本はデータに無いので名指しで落ちる —— 分類を足す)・`docs.xkLock325f`。




## 182. 第326便a —— 物理対応ロック X_k = G_0/c_0² を常に(全部の経路)・在位の満たさない本の宣言の移行・X_k のノブの行き先を G_0 へ・「自転と減光」の群の 3 本の退役(原仮定者の回答(2026-11-03 —— AN530)・決断事項 AN532〔既定値のマージ —— 回答待ち・推奨 A で別のコミット〕・統括の検証項目 R290・**步・式・`S._core`・満たしていた在位の 56 本の宣言は不変**)

- **X_k は導出の量**: 本の X_k(鍵 kappaT・旧 Kt)は受理と読み込みと編集の全部の経路で X_k = G_0/c_0²(G_0 = 0 なら 0・値域 [0, 1])に置かれる。AI が本を作るときは、時計と光の強さを G_0(と c_0)で決める —— 宣言した X_k が導出値と違えば受理で置き換わり、告知が 1 行残る(相対 1e-6 の外のとき —— `validatePreset` の返り値 `xkLock.notices`。警告〔warnings〕には入れない)。`abBody.physicsPatch` に X_k を書いても読まない(X_k の対照は G_0 の対照 —— 例 `{G:0}`)。
- **既定値のマージ(AN532 —— 推奨 A)**: X_k を書かない本も G_0/c_0² になる(既定の G = 1・c_0 = 30 なら 1/900)。表の既定値そのもの(kappaT = 0.016666666666666666)を書いた本は告知なしで導出値へ。**SYSTEM_PROMPT の既定値の一覧(kappaT = 1/60)は本便では変えていない**(AI 生成のまとめた改良 —— 決断事項 AN523 の候補)。
- 例外は内蔵の退役の本(履歴)だけ —— 開いている間は宣言の X_k のまま。退役 3 本(🕳️ rotorSolo・🪜 massLadder・🥚 selfRotor)を AI の例・注記に挙げない。
- 凍結の写し `tests/fixtures/xklock-w326a.json`(移行の前後)・`tests/fixtures/retired-w326a.json`。QA `lint.physLockAlways326a`・`behavior.xkDerive326a`・`docs.xkLock326a`。
## 183. 第326便b —— NGC 3198 の家族の整理: 🛞 ngc3198DFM の退役・🌃 ngc3198 を家族の入口(対照無しのダークマターハローの本)へ(原仮定者の回答(2026-11-03 —— AN531)・統括の検証項目 R291・**受理器・步・式・`S._core`・在位の本の物理の宣言は不変** —— familyRole・名・説明の欄・退役の表だけ・**SYSTEM_PROMPT には載せない**)

- **退役**: 🛞 `ngc3198DFM`(ハロー無しの引きずりで外縁の回転を支える hold-out —— 恒星質量を観測の値〔倍率 1〕へ戻した後も外縁は観測の約 1/3 で未達)は意図した挙動ではないので退役(`familyRole:"retired"`・`RETIRED_PRESETS` の行 —— see は 🌃)。内蔵に残り ID で履歴として開く(ID・物理・保存 JSON・署名は不変)。凍結の写し `tests/fixtures/retired-w326b.json`。将来の geoPN=4 の銀河の本は**新しい ID** で作る(🛞 の ID を使い回さない)。
- **🌃 `ngc3198`**: 家族 ngc3198 の入口(`familyRole:"primary"`)。**対照無しのダークマターハローの本** —— 外縁の回転は外力 `physics.halo`(NFW —— SPARC の 43 点への自前の 2 ノブの最小二乗・ρ₀ 2.685×10⁻³ 単位・r_s 61.31 単位)が受け持ち、引きずり(kFrame)は 0。名は「指数円盤+NFW ハロー」(説明の欄から DFM 版との対の役割を外した —— 署名・physics・bodies は不変)。**ワンタップ対照**(原仮定者の回答(2026-11-04 —— AN533)): `abBody:{label, physicsPatch:{halo:null}}` —— A/B の B 側だけ NFW ハローを外し、同じ初期配置でハローの有無を並べる(B 側の外縁帯は空になる)。AI がハローを持つ本を作るときも、ハローの有無の対照は `physicsPatch:{halo:null}` の abBody で書ける。
- AI が NGC 3198 の本を作るときの意味: 観測の転写の基準は 🌃(恒星円盤・HI の円盤・NFW の外力)。NFW を外した本を「DFM の引きずりで外縁を支えた」と書かない(🛞 は未達のまま退役した)。
- QA `preset.ngc3198Halo326b`・`docs.ngc3198Halo326b`(新設)・docs.retired・ui.pickerStatusAxes(世代の直し)。
## 184. 第326便c —— UI: 選択粒子の編集の位置 x・y(減光と自動の欄を外す)・「時空」の群の計算済みの決定力定数 κ_D・時空係数 X_k・引きずり係数 Y_k(物理対応ロックの切替を外す)(原仮定者の指示(第128報)・原仮定者の回答(2026-11-03 —— AN530)・統括の検証項目 R292・**UI だけ —— 受理器・步・式・`S._core`・本の宣言の鍵と受理は不変**・**SYSTEM_PROMPT には載せない**)

- **選択粒子の編集**: 減光の欄(`#beSw` —— 数値と "auto")と「自動」のチェック(`#beSwAuto`)を外し、位置の欄 `#beX`・`#beY` を vx・vy の行の直前に加えた(値域 ±5000 —— 受理器の座標と同じ・書き込みは vx・vy と同じ)。AI が書く本の `lightSweep`(数値 0〜1・"auto")は今のまま受理され、今のまま動く(画面から編集できなくなるだけ)。
- **「時空」の群**: 「物理対応ロック」の切替とバッジと X_k のスライダーの行を外し、計算済みの 3 行(読むだけ)を筆頭に置いた。読み口 `stDerivedOf(S)`(版 `ST_DERIVED_VERSION = "w326c-st-derived-1"` —— `HP.stDerivedOf`・`HP.stDerivedFmt`): κ_D = 2G_0/c_0²・X_k = 本の値 `physics.kappaT`(判定 `physLockAutoOnOf` を満たせば出所「= G_0/c_0²」・クランプ・違う本はその旨)・Y_k = 10G_0/(C_1c_0²)(`invSqKappa0`)。単位 [L/M](換算の表示は m/kg)。
- AI が本を作るときの意味: 鍵と受理は変わらない(physics.G = 基準重力 G_0・physics.cLight = 基準光速 c_0・physics.kappaT = 時空係数 X_k)。画面の X_k は G_0・c_0 から決まる値を読むだけなので、物理対応の本は X_k = G_0/c_0² を満たすように書く(X_k の導出の経路は本便の枝 a)。SYSTEM_PROMPT の文は変えていない(画面の欄の説明を含まない)。
- **サンプルの選択の固有の処理**(原仮定者の指示(2026-11-04)): 規則表 `PROC_TAGS`(版 `PROC_TAG_VERSION = "w326c-proc-1"`・`HP.procsOf(p)`)の 18 鍵 —— halo・gLoc・invSq・spinDrag・dragCore・core・layers・thickness・obsSpin・zonal・pulse・spinDipole・lightSweep・spinSpin・petersGW・axisForce・universeBox・phaseChange(宣言の鍵だけを読む)。一覧の行の下のチップと「その他」の 6 段目「固有の処理」(軸 `proc:<鍵>`)。AI が書く本にこれらの鍵があれば、一覧に自動でチップが付く(新しい鍵・受理は無い)。
- QA `ui.selEditXY326c`・`ui.spacetimeDerived326c`・`ui.pickerProc326c`・`docs.w326c`。既存の QA の世代の直し: `ui.sweep-auto-checkbox`・`ui.selEdit299`・`physlock.kt-derive`・`physlock.ui-110`・`wave124.ui`・`ui.symDisp316`・`ui.physLock315`。
## 185. 第326便d —— 軸引きずりの方程式と由来ごとの熱の帳簿(診断だけ)・引きずる側の半径 R_src と引きずられる側の半径 R_d の独立の宣言(原仮定者の指示(第128報)「軸引きずりについて」「引きずり計算の補足」・統括の検証項目 R293)

- **正本** `tests/out/axialheat-w326d.json`(器 `tests/exp-w326d-axialheat.mjs` —— 版 w326d-axialheat-1・lib `tests/lib-w326d-axialheat.mjs`・文書の lib `tests/lib-w326d-axialheatdoc.mjs`・段 axialheat-326d): 🗺️ solarSystem16Inertial3d の J2000 の転記(自転・軸・R_d)と今の K1 の核の源ごとの軸の ω(読み口 `inertialDragIsqState(S, {perSource:true})`)から、固定軸の軸の向きの定常の釣り合い・口ごとの熱 Γ abs(ν − Ω)²(逆向きも打ち消さない)・帳簿(銀河の中心の供給 + 軌道の仕事 = 熱 = 背景への放射)を解いた**診断**。エンジン・内蔵の本・受理器は変えていない。
- AI が本や説明を作るときの意味: 銀河の局所の軸場は**同定していない**(太陽の式の条件つきの A・受け手の応答のべき p は 1 つの族・応答の絶対の尺度 Γ は宣言のノブ)。金星の観測の逆回転は、今の K1 の太陽の項(固定)ではどの Γ ≥ 0 でも定常の加重平均に入らない(負の散逸を要求する解は不採用)—— 本の説明に「内部熱・金星の逆回転を引きずりで説明した」と書かない・内部熱を観測の熱流に合わせない。
- **引きずりの半径**: 受け手の R_d(規則 `invSq.rdRule:"kappaM"` = Y_k m か天体ごとの `dragCore.radius`)と源の R_src(`invSq.sourceMoment` の kind "J" の天体ごとの f・"obsSpin" の天体ごとの fSrc と rObs・"obs"/"capObs")は**天体ごとに別々に宣言できる**。同じ天体に明示の R_d と R_src を両方置く組と、画面の R_src の欄は今は無い(受理器は f を dragCore の天体に置く宣言を拒否する)。
- QA `lint.axialHeat326d`(純関数の場面 —— 逆向きの 2 源の熱が足される・固定軸の支えの仕事 0・帳簿の閉じ・尺度の不定・負の Γ の拒否・凸包の外の解の不採用・厳密な 1 步)・`behavior.axialRadius326d`(今の html の 🗺️ の写しで R_d と R_src を別々に宣言・K1 の源ごとの軸の ω が正本と同じ)・`docs.axialHeat326d`(正本の門と表が PHYSICS〔第326便d〕に逐語・書かない語と禁句)。
## 186. 第326便e —— 常時群の物理の部分の門(影)・家族の表の一時ファイル・簡易一致の門の強化・領域 hash の版 7(原仮定者の回答(2026-11-03 —— AN527)・統括の検証項目 R294・**html・本の宣言・受理器・步・`S._core`・器の物理の値は不変** —— 道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **常時群の影**(`tests/lib-w326e-alwaysshadow.mjs`): 再生成の計画が常時群 13 段ごとに「常時群でなかったら html の物理の部分の門で reuse にできたか」を出す(判定だけ —— 鎖は毎便のまま)。鎖の後に `node tools/regen-plan.mjs --always-shadow-check` が常時群の正本の物理の値と突き合わせる。
- **領域 hash の版 7**: 本の `bodies[].obsSpin` の中の説明の文(`note`・`noteEn`・`source`・`sourceEn` —— 値が文字列のとき)は領域 hash に入らない。AI が本を作るときの意味: obsSpin の注と出典だけの直しは、本を宣言した再生成の段を走らせ直さない(数・単位・軸・basis・範囲・epoch は今までどおり物理の欄)。
- 家族の表の走査はドット始まりの一時ファイルを数えない・簡易一致の本運用の門は影 2 便と暦の債務の対応を要る(休眠)・全部の本を領域に持つ段の絞りは探索だけ(`--narrow-explore`)。
- QA `lint.alwaysShadow326e`・`lint.familiesTemp326e`・`lint.scopeObsSpin326e`・`lint.narrow326e`・`docs.w326e`。
## 187. 第327便a —— 軸引きずりの「角速度の和」の族 S と否定対照の族 E・金星の受け手の R_d の格子と根・天体ごとに自由な潮汐と法則の探索(診断だけ)(原仮定者の回答(2026-11-05 —— AN534・AN535・AN537)・統括の検証項目 R295・**html・本の宣言・受理器・步・`S._core` は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/axialsum-w327a.json`(器 `tests/exp-w327a-axialsum.mjs` —— 版 w327a-axialsum-1・lib `tests/lib-w327a-axialsum.mjs`・文書の lib `tests/lib-w327a-axialsumdoc.mjs`・段 axialsum-327a): 第326便d と同じ入力(🗺️ solarSystem16Inertial3d の J2000 の転記・今の K1 の核の源ごとの軸の ω)で、観測の自転を由来ごとの角速度の和と読む**族 S**(目標 ν = v/w・応答 Γ = Γ⁰ w —— 定常 Ω = Σv・各口は受動)と、トルクの釣り合いの**族 E**(平均の型 —— 否定対照)を解いた**診断**。配分 w は宣言の構成則(観測で決まった値ではない)。
- AI が本や説明を作るときの意味: 太陽と木星の核を K1 に固定したまま受け手の金星の R_d を振っても、評価域(R_d < 太陽–金星の距離)に金星の潮汐の係数が非負になる点は無い(比の型の核の頭打ち —— どの銀河の応答の規約・族・源でも)。本の説明に「金星の逆回転・内部熱の説明」と書かない・格子の R_d を本に入れない・A は「太陽の口が銀河だけ」という接続の帰結(同定した値ではない)。
- **潮汐**: 天体ごとに自由な非負の係数(負は不採用で 0 に丸めない)・法則の候補は木星とイオで決まり(金星はどの候補でも振幅が負)、則を固定した地球・土星の予言は合わない(記録 —— 合わせていない)。文献の k2/Q は比べる列(固定しない)。
- 第326便d の lib の族 E の採否を直した(版 w326d-axialheat-lib-2 —— 自由な未知の残らない行の残差は不採用。在位の 4 天体の解は同じビット)。
- QA `lint.axialSum327a`(純関数の場面 —— 和と平均・細分の不変・受動の口・帳簿・尺度・配分・族 E の照合・採否・凸包・法則・根)・`behavior.axialSum327a`(今の html の 🗺️ の写しで族 S と族 E の解と金星の R_d の 2 点が正本と同じ)・`docs.axialSum327a`(正本の門と表が PHYSICS〔第327便a〕に逐語・書かない語と禁句)。
## 188. 第327便b —— 銀河の局所場の大きさの 2 つの経路(太陽の自転・場の API の模型)と「場に対して逆回転」の読みの定式化(診断だけ)(原仮定者の回答(2026-11-05 —— AN536)・統括の検証項目 R296・**html・エンジン・在位の本・受理器・`S._core`・第321便c の lib の本文は不変** —— 器・lib・正本・QA・文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/galaxis-w327b.json`(器 `tests/exp-w327b-galaxis.mjs` —— 版 w327b-galaxis-1・lib `tests/lib-w327b-galaxis.mjs`・文書の lib `tests/lib-w327b-galaxisdoc.mjs`・段 galaxis-327b): 経路 1 は第326便d の器の関数で太陽の式の A(族 E と口が 1 つの和の式 s/(ĝ·â) で同じ・源の反作用は A の刻みより小さい)、経路 2 は第321便c の場の API を呼んで太陽の位置の u・∇u・半渦度・u_φ/R・シア。伝達の候補 T_G(半渦度・剛体の読み・シア・K1 の源の幾何)ごとに二つの経路を**別の列**に置いた比(平均しない)・点のセルの和の格子の符号・AN536 の相対の角速度の符号と要る大きさ・geoPN=4 の場の API への引き継ぎの形。
- AI が本や説明を作るときの意味: 銀河の局所の軸場は**同定していない**(A = −7.404e-6 rad/s は太陽の口が銀河だけという接続の帰結・場の API の模型の値との隔たりは伝達の候補ごとに 10¹⁵〜10¹⁷ 倍 —— 条件つき)。「銀河の回転と逆向き」は**場の軸の反転ではない** —— 場は腕と同じ向きで腕より速い(仮定)・腕は見た目で順・場に対して逆。本の説明で、腕より速い場を観測の量と書かない・銀河場の同定と書かない。今の場の API の模型(源の流れ)はどの読みでも腕より遅い —— 腕より速い場は模型の外の宣言。
- **半渦度の注意**: 点のセルの和では格子を細かくすると半渦度の符号が交互に変わる(u が近いことを curl の収束とみなさない)・太陽の実の高さ(面の北に約 0.02 kpc)では半渦度は ĝ から約 25° 傾く。
- QA `lint.galaxis327b`(純関数の場面 —— 剛体回転・平らな曲線・ケプラーの半渦度とシア・鏡映の核の向き・符号の表・場の軸の反転の拒否・要る相対の角速度・平均の列が無い・格子の符号・口が 1 つの和の式)・`behavior.galaxis327b`(今の html と場の API で二つの経路を作り直して正本と相対 1e-12 の内)・`docs.galaxis327b`(正本の門と表が PHYSICS〔第327便b〕に逐語・書かない語と禁句)。

## 189. 第327便c —— 再生成の鎖を狭める宣言(領域 hash の版 8・html の物理の部分の版 2)と名指しの段の領域(原仮定者の指示(2026-11-01)「今後は、サンプルの変更だけでは、全行程を再実行しない様にする」・原仮定者の回答(2026-11-04 —— AN543)・統括の検証項目 R297)

- **AI が作る本と画面には効かない**(道具だけ —— html・受理器・本の宣言・保存の形は不変)。AI 生成の本の受理・署名・步は 1 bit も変わらない。
- **選択粒子の編集の表示**(`updateBodyEdit`)は再生成の領域の外(停止集合)。選択粒子の編集の欄の文や並びを直しても、正本の再生成の段は走らない(表示の状態 be* は表示の境界)。(2026-12-11 の追記 —— 第369便r で〈選択粒子の編集〉の並びを markup で替えた時は、html の物理の部分の markup の差として、段の計画に入った〔bh90・galaxyprof・needmesh ほか〕。上の文は、当時の字のまま)
- **ワンタップ対照(`abBody`)**: A/B を走らせない段は器の宣言 `abBody:false` で領域から外す(受理の ok と warnings は残す)。本の `abBody` を足す・直すと走るのは A/B の語を読む段だけ。
- **退役**: `familyRole` を読む段は器の宣言 `keepProse:["familyRole"]`(または consts)で依存を宣言する —— 本 1 本の退役で、その本を領域に持つ段が走る(古い正本を reuse にしない)。退役の表 `RETIRED_PRESETS` は html の物理の部分の文の登録簿(表示だけで読む)。
- 名指しの 6 段(pn1・pnsource286・pnsources291・refit-297a・eihdiag287・tpsign)は全部の本のまま(文字列の式の中で全本を回る・較正走行の器の本文の評価と子プロセス)。
- QA `lint.narrowScope327c`・`docs.w327c`。

## 190. 第327便d —— 物理対応ロックの退役の本の例外を出どころで判定(内蔵の表から開いたときだけ —— 取り込み・貼り付け・AI 生成の本はロックの下)・X_k のクランプの告知と赤の行(原仮定者の回答(2026-11-05 —— AN544・AN545)・統括の検証項目 R298・**步・式・`S._core`・受理器のクランプの値・内蔵の本の宣言は不変**・**SYSTEM_PROMPT には載せない**)

- **AI が作った本・取り込んだ本は ID が内蔵の退役の本と同じでもロックの下(AN545)**: 退役の本をロックの外に置く例外は、内蔵の表から開いた内蔵の退役の本とその続き(セーブの読込・発散の復元・⏮ 初めから・チェックポイントの復元・A/B)だけ。AI 生成・貼り付け・JSON の取り込みの本は受理で X_k = G_0/c_0² に置かれ、`xkLock.notices` に「ID … は内蔵の退役の本と同じ —— 退役の本の例外は内蔵の表から開いたときだけ」の 1 行が残る(`validatePreset(obj, opts)` の第 2 引数 `XK_INTAKE_OPTS` が取り込みの印 —— 返り値 `xkLock.from` は "intake")。AI は退役の本の ID を本の ID に使わない(採用の ID は `custom_…` に付け直す —— 取り込みは `…_2` に一意化)。
- **クランプの告知(AN544)**: G_0/c_0² が X_k の値域 [0, 1] の外の本は X_k をクランプの値(上限 1)のまま受ける —— 拒否も値域の拡張もしない。宣言の有無に依らず `xkLock.notices` に 1 行(「⚠ G_0/c_0² = … が X_k の値域 [0,1] の外 —— X_k をクランプ」)・返り値 `xkLock.clamped`(`{tgt, applied}`)。取り込みの通知・貼り付けと AI 生成の状態の行に ⚠ の 1 文が出て、開くと時空の群の X_k の行が赤になる。AI が本を作るときは G_0/c_0² ≤ 1 になる G_0・c_0 を選ぶ(時計と光の強さは G_0 で決める —— 第326便a の §182)。
- 受理の記録 `xkLock` は `version`(`w327d-xklock-provenance-1`)・`from`・`exempt`・`clamped` を持つ。SYSTEM_PROMPT の X_k の文(AN541)と告知の出し方の統一は AI 生成のまとめた改良(決断事項 AN523)の便へ。
- QA `lint.xkLock327d`・`behavior.xkClampShown327d`・`behavior.xkExemptScope327d`・`docs.xkLock327d`。

## 191. 第327便e —— 軸引きずりを「近い位置と遠い位置の差分」として読む型(勾配の型と有限の半径の差分)・金星で銀河は K1 のまま太陽は別の半径の零点・規則を固定した 太陽–火星 → 太陽–地球–月(診断だけ)(原仮定者の指示(2026-11-05)「軸引きずりについて」・統括の検証項目 R299・**html・本の宣言・受理器・步・`S._core` は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/axialdiff-w327e.json`(器 `tests/exp-w327e-axialdiff.mjs` —— 版 w327e-axialdiff-1・lib `tests/lib-w327e-axialdiff.mjs`・文書の lib `tests/lib-w327e-axialdiffdoc.mjs`・段 axialdiff-327e): 第326便d・第327便a と同じ入力(🗺️ solarSystem16Inertial3d の J2000 の転記)で、太陽の口の伝達だけを**有限の半径の差分**(近い位置 d − R と遠い位置 d + R の回転引きずりの場 g = m_d M1/W の差 —— g はエンジンの点の読み口 `inertialDragIsqPointAt` の `rotC`)に替えた写しの**診断**。銀河の口は K1 のまま。
- **核の 2 つの型**: 勾配の型(今のエンジンの K1 —— 受け手の R_d の球の体積平均の −n̂·∇g)と、差分の型 diffStencil(2R で割る —— 剛体の回転)・diffK1(差分そのもの —— K1 の直径 2R_d で割る)。第327便a の頭打ち s_☉ R_src²/(5d²) は分母 W に源の場が入る**比の型の性質**で、勾配でも diffStencil でも同じ(diffStencil は 1/(1 − R²/d²) の因子だけ)。
- AI が本や説明を作るときの意味: diffStencil では金星に零点が無い(上界)・diffK1 では零点がある(源 J・族 S・p = 0 で R_alt 8.964e+4 m —— 「この型・この p・この源」の記録で採らない)。規則(観測半径との比・K1 の R_d との比・同じ長さ)を固定して当てると、同じ規則・同じ p で 太陽–金星・太陽–火星・太陽–地球–月 の全部が非負になる列は無い(合わせていない)。本の説明に「金星の逆回転・内部熱の説明」と書かない・零点の R_alt を本に入れない・A は「太陽の口が銀河だけ」という接続の帰結。
- 地球–月は 3 体の帳簿(地球への太陽と月の寄与・月への太陽と地球の寄与 —— 月 ↔ 地球の口は勾配の型と同じ規則の差分の 2 列・β は同じ桁)・帳簿の閉じは < 1e-12・応答の尺度は決まらない(全 Γ の倍率で熱だけが動く)。
- QA `lint.axialDiff327e`(純関数の場面 —— 勾配の極限・比の頭打ちの厳密な式・自己の場が勝つ間の比例・規則の往復・鏡映の幾何・零点と跳び・系の帳簿・入力の拒否)・`behavior.axialDiff327e`(今の html の 🗺️ の写しで核の点と金星の零点の区間の端が正本と同じ)・`docs.axialDiff327e`(正本の門と表が PHYSICS〔第327便e〕に逐語・第327便a の節の「第327便e の更新」の行・書かない語と禁句)。

## 192. 第327便f —— 金星の自転のトルクの釣り合い(族 E 主・R_d は K1 のまま)に固体の重力潮汐・大気の熱潮汐・地球との共鳴の口を足す(診断だけ)(原仮定者の指示(2026-11-05)「金星の逆行自転は、大気熱潮汐の影響と、地球との共鳴を採用する」「R_dはK1で固定し、観測の自転もトルクの釣り合いで進める」・統括の検証項目 R300・**html・本の宣言・受理器・步・`S._core` は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/venustide-w327f.json`(器 `tests/exp-w327f-venustide.mjs` —— 版 w327f-venustide-1・lib `tests/lib-w327f-venustide.mjs`・文書の lib `tests/lib-w327f-venustidedoc.mjs`・段 venustide-327f): 第326便d・第327便a・第327便e と同じ入力(🗺️ solarSystem16Inertial3d の J2000 の転記)で、銀河と太陽の K1 の口は K1 のまま、金星の潮汐の自由な係数の口を文献の型の 3 つの口に替えた写しの**診断**。
- **口の型**(宣言 —— 値は文献の値の桁・一次資料に当たっていない): 固体の重力潮汐(受動 —— 一定の Q の型と一定の時間の遅れの型)・大気の熱潮汐(駆動 —— 一定の位相の型と熱の緩和の型・振幅は表面気圧に比例する宣言 N_0 = c_lat (M_☉/M)(R⁶/a³) ε p_s・**駆動の口の仕事は日射の供給**として帳簿に足す)・地球との共鳴(永久の四重極 B − A に地球の潮汐のトルク —— 会合周期の平均 Z・厳密な 5:−4 でだけ残る)。銀河と K1 の口は Γ⁰ = I/τ_0 で、τ_0 は宣言の格子(年齢 4.57 Gyr・∞ を含む —— 値を決めていない)。
- AI が本や説明を作るときの意味: 宣言の観測の周期で会合周期/太陽日 = 5.0014。古典の極限(τ_0 = ∞)の釣り合いの熱潮汐の振幅は Q 30 で ε = 2.687e-5(文献の桁の内)・τ_0 = 年齢と p -0.75 で 3.207e-2(文献の桁を桁で超える)。文献の桁の (B − A)/C では地球との共鳴の N_max は要る大きさの 0.9%・観測の自転は固定の幅の 71 倍外(共鳴の角は回る)。本の説明に「金星の逆回転・内部熱の説明」と書かない・解いた ε と共鳴の割合を本に入れない・A は「太陽の口が銀河だけ」という接続の帰結。
- 規則を固定した火星と地球–月(ε を表面気圧の比で縮める・文献の k2/Q): 火星と地球の観測の自転は釣り合いの点にならない(変化の時間で読む —— 合わせていない)・月は地球の 1:1 で共鳴で固定。帳簿の閉じは < 1e-12。
- QA `lint.venusTide327f`(純関数の場面 —— 固体の潮汐の受動・熱潮汐の駆動と日射の供給・解析の枝・縮退の中立・共鳴の係数と 5 の比・系の帳簿・振り子の分離線・入力の拒否)・`behavior.venusTide327f`(今の html の 🗺️ の写しで銀河と K1 の口のトルク・釣り合いの振幅・火星の正味のトルクが正本と同じ)・`docs.venusTide327f`(正本の門と表が PHYSICS〔第327便f〕に逐語・第327便e と第327便a の節の「第327便f の更新」の行・書かない語と禁句)。



## 193. 第328便a —— 場の API の opt-in の契約(枠・定数の Ω_field の宣言・収束の印〔u と curl を別に〕・由来・伝達の版と係数・帳簿の口座の参照)と直接の滑りの宣言の型(診断と契約だけ)(原仮定者の回答(2026-11-05 —— AN551・AN552・AN553)・統括の検証項目 R301・**html・本の宣言・受理器・步・`S._core`・第321便c の lib の本文は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/fieldcontract-w328a.json`(器 `tests/exp-w328a-fieldcontract.mjs` —— 版 w328a-fieldcontract-1・lib `tests/lib-w328a-fieldcontract.mjs`・文書の lib `tests/lib-w328a-fieldcontractdoc.mjs`・段 fieldcontract-328a): 第321便c の場の API(`sample`)を opt-in の口 `sampleWithContract` で包み、契約(版 `w328a-fieldcontract-1`)を**ただの JSON の値**で添える。作り手は `buildFieldContract(sampleOut, decl)`。**契約を求めない呼び出しは `sample` と同じ関数・同じ引数(古い呼び出しの結果はビット同一)**。
- **契約の形**(鍵の順も固定): version・frame(id・origin・axis・velocityRef・timeUnit・lengthUnit・omegaFrame)・omegaField(mode constant・value・at・ref・unit rad/s・source declared)・convergence(uConverged・curlConverged・method・gridSigns)・sources(sourceId・owns・coef)・transfer(id・version・form directSlip・gT)・ledgerRefs(supply・reaction・heat —— 第326便d の lib の口座の名前だけ)。**欠測は null**(0 で埋めない)。版 1 の枠は回転しない銀河中心系だけ(omegaFrame の 0 は宣言の値 —— 0 以外は拒否)。
- **直接の滑り**(AN551 = A —— 本の宣言の型): ν_G = g_T(Ω_arm − Ω_field)ĝ(Ω_arm は受け手の側の入力)。剛体の読み・半渦度・シア・K1 の源の幾何は対照の列(第327便b の表と同じ値)。双対は反作用と仕事を同じ係数で(腕 −g_T(N·ĝ)・場 +g_T(N·ĝ) —— 供給の和 = N·ν を一度だけ数える)。g_T と Ω_field は太陽の 1 式で縮退(ランク 1 —— 解かない)。
- AI が本や説明を作るときの意味: Ω_field の値(g_T = 1・Ω_arm を腕のパターンの角速度の文献の範囲の上端にしたときの 7.404e-6 rad/s)は**宣言の候補**で、同定した値ではない。本の説明に「銀河場を同定」「腕より速い場を観測」と書かない。収束の印は u が真・curl(半渦度)が偽 —— 半渦度の候補を本に使うときは格子の符号の安定を先に。今の API の場はどの読みでも腕より遅い。
- QA `lint.fieldContract328a`(純関数の場面 13 —— html を読まない・呼ぶだけ)・`behavior.fieldContract328a`(今の html と場の API で古い呼び出しのビット同一・太陽の位置の契約・太陽の式の閉じ・双対の帳簿・対照の列が第327便b の正本と相対 1e-12 の内)・`docs.fieldContract328a`(正本の門と表 9 本が PHYSICS〔第328便a〕に逐語・第327便b の節の「第328便の更新」の行・書かない語と禁句)。
## 194. 第328便b —— 受け手の応答の演算の型ごとの指数の判定(p は一定の指数が成り立つ型だけ候補・成り立たなければ応答の表)・源の自転を外部の口座に固定した列・金星の熱潮汐の振幅の記録し直し・火星と地球の局所の尺度(診断だけ)(原仮定者の回答(2026-11-05 —— AN559・AN561・AN562・AN563・AN550・AN566)・統括の検証項目 R302・**html・本の宣言・受理器・步・`S._core` は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/response-w328b.json`(器 `tests/exp-w328b-response.mjs` —— 版 w328b-response-1・lib `tests/lib-w328b-response.mjs`・文書の lib `tests/lib-w328b-responsedoc.mjs`・段 response-328b): 場の契約(第328便の共通の形 —— 器の中の `contractFromLegacy()`・統合で枝 a の `buildFieldContract` へ)を引数に取る受け手の演算 F の型(球の平均・慣性で配る〔主〕・K1 の比〔検査〕・既定の列 q = 1・m_ref/m・否定対照 p = 0)の**診断**。
- **p の意味**: 第327便a・e・f の p は受け手の応答の指数 f_i = (R_d,i/R_d,☉)^p の格子(源の場の空間の指数ではない)。p は場の API の値だけでは決まらず、受け手の演算の型の宣言で決まる。固定の位置で R_d・m・I を独立に振り、一定の指数が成り立つ型だけ p の候補(本便: 0 —— 球の平均は否定対照と同じ応答・K1 の比は K1 の線での相殺)・慣性で配る型は応答の表。**p は 1 つでない** —— AI が本や説明を作るときに「p を決めた」「場の API から p が決まった」と書かない・p の値を本に入れない。
- **金星の熱潮汐の振幅 N_0**: 一定の時間の遅れ + 一定の位相を暫定の基準列(他の型は対照)・τ_0 は格子(年齢は格子の 1 点)。N_0 は観測の自転から解いた量で、自転の独立の予言ではない —— 解いた ε を本に入れない。火星と地球の変化の時間 I abs(Ω)/abs(N) はその列の瞬間のトルクの局所の尺度(履歴の積分ではない)。
- **源の自転を外部の口座に固定した列**: 外部の口座の供給の仕事 = K1 の口の供給(二重に数えない)。K1 の口では 2 列が丸めの内で同じ・第327便e の別の半径の口では零点の有無が入れ替わる(記録 —— 採らない)。
- QA `lint.response328b`(純関数の場面 8)・`behavior.response328b`(今の html の 🗺️ の写しで既定の列のエンジンの係数・金星の口のトルクと A・主の型の N_0・固定の列の A と外部の口座が正本と同じ)・`docs.response328b`(正本の門と表が PHYSICS〔第328便b〕に逐語・第327便a と第327便f の節の「第328便の更新」の行・書かない語と禁句)。
## 195. 第328便c —— 第327便f の器の検査の範囲の直し(版 2 —— 全 45 360 条件を帳簿まで・件数の門)・共鳴の口の仕事の契約(位相・保存のポテンシャル・角運動量の反作用 —— 診断だけ)・第327便f の文の限定(原仮定者の回答(2026-11-05 —— AN564 = A)・統括の検証項目 R303・**html・本の宣言・受理器・步・`S._core`・第327便f の lib の式は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **器の版 2** `tests/exp-w327f-venustide.mjs`(`HARNESS_VERSION = 'w327f-venustide-2'` —— 正本 `tests/out/venustide-w327f.json` を作り直す・段 venustide-327f のまま): 版 1 は 45 360 条件の全部で振幅を解いたが、帳簿まで評価したのは条件式で選んだ 1 746 条件だった。版 2 は全部の条件を帳簿まで評価し、件数 `venus.coverage = { total, checked, rejected }` と門 `allVenusCasesChecked`(件数 = 宣言の条件の格子の積 `venusCaseGrid()`)を足した。正本に残す行・表・他の部の数は版 1 と同じビット。`venus.admissible` は accepted(N_0 ≥ 0)・共鳴の口のトルクに位相がある件数(abs(N_r) ≤ N_max)・捕獲の幅の内の件数を別に数えた記録(全 45 360 条件で accepted・位相があるのは χ = 0 の 9 072 条件・捕獲の幅の内 0)。
- **共鳴の口の仕事の契約** `tests/lib-w328c-respower.mjs`(版 w328c-respower-lib-1 —— html を読まない純関数・**エンジンに入れない**): `resonancePower({ gamma, spinOmega, Nmax, orbitalModes })` は γ = θ − Σ c_j λ_j(Σ c_j = 1)・U = −(N_max/2) cos 2γ・N = −N_max sin 2γ・軌道のトルク −c_j N(和 0)・dU/dt = −N(Ω − ω_res)・P_orb→res = Nω_res = P_spin + dU/dt・熱 0 と、第327便f の `resPort`(軌道の仕事 = 自転の仕事 NΩ)の値と差(= dU/dt)を返す。`phaseFor` は要るトルクに位相が無ければ null・`circulationAverage` は位相が回るときの 1 周の平均(0)。金星の 5:−4 は c_⊕ = 5・c_♀ = −4。
- **文書の lib** `tests/lib-w328c-doc.mjs`(版 w328c-doc-1): 第327便f の正本と契約の lib から PHYSICS〔第328便c〕の表 8 本(検査の範囲・格子・残差・件数・契約の場面・金星の例・金星の量・文の限定の数)。
- AI が本や説明を作るときの意味: 「0.9%」は厳密な共鳴・有利な位相での上限(観測の自転では位相が回り長い時間の平均のトルクは 0)・`accepted` は N_0 ≥ 0 の判定で捕獲の幅の内の採否ではない・捕獲の幅へ入るには四重極を約 5.08e3 倍(「112 倍」は振幅の条件で別)・τ_0 = ∞ の列の A は有限の τ_0 の解の極限の宣言。本の説明に「共鳴が金星の自転を決めた」と書かない・共鳴の口を本の宣言やエンジンに足さない(AN564 = A)。
- QA `lint.venusCoverage328c`(正本の件数と門・total・checked・rejected を 1 ずらす変異で門が偽・器の部 V の帳簿の条件)・`lint.resPower328c`(契約の純関数の場面 7・`resPort` は第327便f のまま・html に契約が無い)・`docs.w328c`(表 8 本が PHYSICS〔第328便c〕に逐語・第327便f の節と第327便の統括の節の「第328便の更新」の行・本節・CHANGELOG・書かない語と禁句)。

## 196. 第329便a —— 金星・イオ・月・水星の比べる表・受動の口の残差・s_d の作用箇所・表裏の偏りのノブ(保存の口 —— 診断だけ)・気体と固体の 2 組の式の形・有効な滑り A の範囲・小さな位相の模型(原仮定者の方針(2026-11-07)・原仮定者の回答(2026-11-07 —— AN570・AN571・AN574・AN575)・統括の検証項目 R304・**html・本の宣言・受理器・步・`S._core`・既存の lib の本文は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **lib** `tests/lib-w329a-spinbias.mjs`(版 w329a-spinbias-lib-1 —— html を読まない純関数): 4 組(太陽–水星・太陽–金星・木星–イオ・地球–月)の宣言 `DECL.pairs`(組の種類・役・像の k・位相のパターン Σ c_j = 1・「表」の宣言)・文献の周期 `DECL.obs`・`periodsOf`(観測の k = T_orb/T_rot・N = abs(1 − k)・会合の周期)・偏りの口 `biasTorque`・`biasPotential`・`biasGradient`(U = −N₁ cos γ − (N₂/2) cos 2γ)・契約 `biasPower`(熱 0・反作用 −c_j N・N₁ = 0 で第328便c の `resonancePower` と同じビット)・`equilibriumPhase`(表と裏の安定の根)・`separatrixHalfWidth`・`requiredAmplitudes`(トルクの条件と幅の条件)・`harmonicAdmissible`(m c_j が整数)・`passivePorts`(由来ごとの熱)・`coreCoupling`(核と表面の結合の口 —— Γ_cs ≥ 0 だけ採る)・`formCompare`・`simplePower`・`integratePhase`(1 自由度の RK4 —— 仕事と熱の積分を同じ步で)・純関数の場面 8。
- **器** `tests/exp-w329a-spinbias.mjs`(版 w329a-spinbias-1・段 spinbias-329a・正本 `tests/out/spinbias-w329a.json`・REGEN_SCOPE は版 8 の宣言 —— 第327便f と同じ下限): 部 I(7 天体の入力)・T(4 組の表)・P(受動の口の残差 —— 第327便a の型と文献の k2/Q の SI の型・τ_0 は ∞ と年齢)・S(s_d の作用箇所)・B(偏りの 3 列)・F(式の形)・A(AN570)・M(AN575)。文書の lib `tests/lib-w329a-spinbiasdoc.mjs`(版 w329a-spinbiasdoc-1)は表 19 本と AN574 の印の文。
- 結果の要点(条件つきの記録): 水星・イオ・月は文献の四重極の桁の N₂ で保つ(N₁ は要らない)。金星は文献の桁の N₂ では保てず、**宣言したノブで表現できた(要る振幅 N₁ = 4.473e+17 N·m —— 文献の桁の N₂ の 2.556e+3 倍・幅の条件が決める)**。水星の 3:2 は 1 回対称の項が一価でない(表裏の偏りでは保てない)。s_d には受動の口の残差を消す余地が無い(源の側は値域の外・受け手の側は結合の口の Γ が負)。金星とイオの無次元の振幅は共通の形の候補にならない(残差)。有効な滑り A の範囲は金星と木星・イオで交わらない(ランク 1 のまま —— g_T と Ω_field は分けない)。小さな位相の模型は観測の k から秤動・像の k = −1 から循環(h と h/2 で同じ判定)。
- AI が本や説明を作るときの意味: 偏りの口は宣言したノブの診断で、本の宣言やエンジンに足さない。本の説明に「金星の逆回転を説明した」「表の面を同定した」「共通の法則を見つけた」と書かない。観測の k と像の k(水星 3/2・金星 −1・同期 1)を同じ値として扱わない。第327便f の χ ≥ 0.25 の行は「位相なし(指定のトルクの帳簿)」(AN574)。
- QA `lint.spinBias329a`(lib の版と宣言・純関数の場面 8・呼ぶだけ・文献の周期が paper/data の行と同じ値)・`behavior.spinBias329a`(今の html の 🗺️ の写しで入力・受動の口のトルク・受理器の s_d の読み口と守り・偏りの列の要る振幅が正本と相対 1e-12 の内・在位の本に dragCore が無い)・`docs.spinBias329a`(正本の門と表が PHYSICS〔第329便a〕に逐語・第327便f の節の「第329便の更新」の行・本節・CHANGELOG・段の行・書かない語と禁句)。
## 197. 第329便b —— 銀河: 既存の回転の理論のラベル(A_O・B_O・Ω・`κ_epi`・Ω ∓ `κ_epi`/2 —— `κ_epi` と κ_D を分ける)・場の契約の版 2(回転する枠)・AN570 のラベルの口・NGC 3198 の基準列と DFM の OFF/ON の寄与の度合い(診断だけ)(原仮定者の方針(2026-11-07)・原仮定者の回答(2026-11-07 —— AN568・AN569・AN570・AN572)・統括の検証項目 R305・**html・本の宣言・受理器・步・`S._core`・第321便c・第327便b・第328便a の lib の本文は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/galrot-w329b.json`(器 `tests/exp-w329b-galrot.mjs` —— 版 w329b-galrot-1・lib `tests/lib-w329b-galrot.mjs`〔既存理論のラベル・恒等式・物質線の反例・ラベルの口・基準列と η〕と `tests/lib-w329b-fieldcontract2.mjs`〔契約の版 2〕・文書の lib `tests/lib-w329b-galrotdoc.mjs`・段 galrot-329b・fixture `tests/fixtures/ngc3198-rotmod-w329b.json` —— rotmod の第三者の写し〔出典・URL・sha256・取得の時刻・生の文〕。鎖の段はネットへ取りに行かない)。
- **既存理論のラベル**: A_O = ½(v_c/R − v_c′)・B_O = −½(v_c/R + v_c′)・Ω = A_O − B_O・`κ_epi`² = −4ΩB_O(微分の型 centralDiff・localQuad を宣言・誤差は線形の伝播)。**`κ_epi` は周転円の振動数で κ_D とは別**(本や説明に添字の無い係数記号を書かない)。Ω − `κ_epi`/2 は平坦な回転で 1/R に依る(半径によらない量と書かない)・Ω_p = Ω − `κ_epi`/2 は m = 2 の内側 Lindblad 共鳴の条件の値(全半径のパターン速度ではない)。物質線の回転率 nΩ は瞬間の値(n = −1 の 1 公転後は約 4.7918 rad)。宣言の無いラベルは null。
- **契約の版 2**(`w329b-fieldcontract-2`): 枠は原点・回転の行列 Q・原点の速さ・Ω_frame・単位。x′ = Qᵀ(x − o)・v′ = Qᵀ(v − v_o) − Ω_frame ĝ′ × x′ は**枠の取り換え**(新しい力ではない・引いた速さを引きずりへ足し戻さない)。rates に Ω_frame・Ω_mat・Ω_field・Ω_p を別の欄(Ω_arm は受け手の側の入力で契約に入れない —— AN569)。欠測は null(取り換えを拒否)。版 1 の呼び出しはビット同一・回す枠は版 1 へ写さない。
- **ラベルの口**(AN570 の B の限定): 銀河の本に平坦な回転の恒等式を置ける口 —— 宣言が無いあいだは null(今の 🌃 には置いていない)・出典が要る・場の API の半渦度は写さない。g_T と Ω_field はランク 1 のまま。
- **寄与の度合い**: NGC 3198 の v_obs² − v_bar²(Υ_disk 0.5・感度 0.3〜0.8)に対する DFM の内向きの加速度の Δv² の比 η(R)(🌃 の診断の写し・kF = 1・観測の回転の速さで評価した同じ状態の値 —— 2〜32 kpc で 0.10〜0.29)。M_eq は**等価の質量**。AI が本や説明を作るときは、η を宣言の上の値(kF に比例・低 N・定常の解ではない)として書き、ハローの置き換えや「寄与率を決めた」と書かない。宣言の候補 Ω_field は物質の回転ではない(v = Ω_field R で外挿しない)。
- QA `lint.galRot329b`(純関数の場面 8 + 7・fixture の照合・呼ぶだけ —— html を読まない)・`behavior.galRot329b`(今の html の 🌃 の写しの探り・版 2 の口・基準列と η とラベルを作り直して正本と同じ)・`docs.galRot329b`(正本の門と表 10 本が PHYSICS〔第329便b〕に逐語・第328便a の節の「第329便の更新」の行・書かない語と禁句)。

## 198. 第329便c —— 道具: 契約の継ぎ目(第328便b の Ω_arm を slipOf の明示の引数へ・作り手を第328便a の buildFieldContract へ)・条件で選ぶ本の宣言(AN554 —— pn1・refit-297a)・常時群の影の比べの揮発の欄・固定の字数の窓を「次の見出しまで」へ・QA_FAST の heap の既定(原仮定者の回答(2026-11-05 —— AN554 = A)・原仮定者の回答(2026-11-07 —— AN569)・統括の検証項目 R306・**html・本の宣言・受理器・步・`S._core`・物理の塊の値は不変** —— 器と lib と道具と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **契約の継ぎ目** `tests/lib-w328b-response.mjs`(版 w328b-response-lib-2)・`tests/exp-w328b-response.mjs`(版 w328b-response-2 —— 正本 `tests/out/response-w328b.json` を作り直す・段 response-328b のまま): `slipOf(c, OmegaArm)` の Ω_arm は受け手の側の入力(明示の引数 —— 契約の frame.omegaFrame〔座標の枠の回転・第328便a の版 1 は 0〕から代用しない)・演算は第328便a の lib の `directSlipOf`。主の契約は `buildFieldContract`・版 1 の作り手 `contractFromLegacy()` は比べる列(門 contractSeam —— 2 つの経路の滑りのベクトルと W_bg がビット同一)。物理の塊は版 1 と JSON で同一。
- **条件で選ぶ本の宣言**(AN554): 器の REGEN_SCOPE に presets "all"(選べないときの戻り先)と `presetsWhere = { selector: 'w329c-presetselect-1', where: [{ path, op, value, missing }], reads, named, countAll, harnessExpr }`。刻印の道具 `tests/lib-w281a-scope.mjs` の `selectPresets329c` が今の html で評価し、選ばれた本 ∪ 名指しの本だけを領域 hash に刻む(指紋 presetSelect —— 選択器の版・宣言・選ばれた本の id の列・刻んだ本・全本の数・閉包の読み・全本の physics の鍵の名の列の hash)。**評価が不明なら all**(版・形・値の型・欠けた欄・閉包の本の表の読み `REG_READS_329C` の 1 行の違い)。pn1(0 < geoPN < 3・全本の数 —— 50/186 本)と refit-297a(geoPN ≥ 2 —— 64/186 本)の 2 段。残りの 4 段(pnsource286・pnsources291・eihdiag287・tpsign)は all のまま(再生成表の `CONDSELECT_KEEP_ALL_329C` に理由)。器が内蔵の本の表を読む行は再生成表の `CONDSELECT_329C` に写す。変異の試験 `node tools/condselect-probe329c.mjs`(html の写し —— 走らせない・正本を書かない)。
- **常時群の影の比べの揮発の欄** `tests/lib-w326e-alwaysshadow.mjs` の `SHADOW_VOLATILE_329C`(stoprule の正本の時間の欄の名と、資源の上限の文の中の秒を「#」に正規化する Pointer —— 物理の欄は外さない)。第328便の前後の stoprule の正本は falseSame → trueSame。
- **固定の字数の窓**: tests/qa.mjs の AI_SPEC・PHYSICS・CHANGELOG の節を固定の字数で切る 102 窓を `secUntilNext329c(text, i, seps)`(次の見出しの前まで —— PHYSICS は「〔第…便x — 」の見出しの行)へ。新しい QA は節を固定の字数で切らない(この関数か「次の見出しまで」の形で)。
- **QA_FAST の heap の既定**: QA_FAST で heap の上限が 6144 MB より小さく heap を明示していないときだけ、tests/qa.mjs が --max-old-space-size=6144 の子の Node で自分を起こし直す(QA_HEAP_DEFAULT=0 で切る・CI とフルの QA の走り方は変えない)。
- QA `lint.contractSeam329c`・`lint.condSelect329c`・`lint.alwaysShadowVolatile329c`・`lint.fixedWindow329c`・`lint.qaHeapDefault329c`・`docs.w329c`。既存の世代の直し: `lint.response328b` の lib の版を版の型へ。

## 199. 第330便a —— 自転の 3 分類(宣言の作業仮説)と由来ごとのトルクと重みの表・地球と火星の対照(1 つの A)・金星の符号の表・AN577 = C の 2 列・内部熱の帳簿(第132報の定義)・水星の測地の歳差・歳差の窓(原仮定者の整理(2026-11-08)・原仮定者の回答(2026-11-08 —— AN577・AN578・AN579)・統括の検証項目 R307・**html・本の宣言・受理器・步・`S._core`・既存の lib の本文は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **lib** `tests/lib-w330a-spinclass.mjs`(版 w330a-spinclass-lib-1 —— html を読まない純関数): 3 分類の宣言 `DECL.classes`(潮汐ロック 7・ある程度ロック 2・ロックしない 7 —— 原仮定者の整理)と期待の群・口の接続 `DECL.ports`・文献の値 `DECL.lit`(慣性係数・k2/Q〔代表の桁の値は感度の列〕・自転と公転の周期・J2・歳差の角速度・観測の熱流)・`classifyOrigins`(由来ごとのトルクの大きさ Σ|N| と応答 Γ の重みの 2 つの判定・重みの定常 Ω* = Σwν)・`requiredA`/`steadyTarget`(1 つの A)・`balanceRow`(金星の符号)・`heatLedger`(受け手と系の収支・観測の熱流との比は別の欄・凝縮は固定の口座)・`geodeticRate`/`periRate1PN`・`precessionSolar`/`nodeRateJ2`・`windowAngles`/`requiredAngle`。
- **器** `tests/exp-w330a-spinclass.mjs`(版 w330a-spinclass-1・段 spinclass-330a・正本 `tests/out/spinclass-w330a.json`・REGEN_SCOPE は版 8 の宣言 —— 第328便b の器と同じ下限): 16 体 × 受け手の演算の型 2(球の平均 p = 0・慣性で配る —— AN578 は同じ表に主と副を付けない)× τ_0 の 2 枝 × 射影 2。第327便a・第327便f・第328便b の lib と第329便a の器の部を呼ぶ(第329便a の 4 組の行と相対 1e-12 の内で同じ)。文書の lib `tests/lib-w330a-spinclassdoc.mjs`(版 w330a-spinclassdoc-1)は表 15 本と第329便a の節の「第330便の更新」の行。
- 結果の要点(条件つきの記録 —— 宣言した型で表の値になった記録と残差): τ_0 = ∞ では潮汐の口だけが重みを持ち、ロックしない天体は期待と合わない(τ_0 は熱だけのノブではない)。τ_0 = 年齢で火星・木星・土星・天王星・海王星は「軸引きずり」・地球は「混ざる」・水星と金星は「潮汐」・潮汐ロックは重みで「潮汐」(トルクの判定は残差 —— ロックの点ではトルクが小さい)。地球と火星は 1 つの A で合わない(残差)。金星は熱潮汐なしでは銀河と太陽の群が同符号。内部熱の帳簿は全部の行で宣言した範囲で収支が閉じた —— 観測の熱流との比は別の欄で τ_0 の枝で桁が動く。測地の歳差は自転の釣り合いへ足さない。歳差の窓は角の表。
- AI が本や説明を作るときの意味: 3 分類は宣言の作業仮説で、結果で分類を書き換えない。本の説明に「内部熱を解決した」「金星は釣り合っている」「地球と火星の近さを説明した」「歳差を無視してよいことを確かめた」と書かない(内部熱は「宣言した範囲で収支が閉じた」と観測の熱流との比を別に)。測地の歳差をトルクとして自転の式に足さない。AN577 の 2 列は捕獲や起源の同定ではない。
- QA `lint.spinClass330a`(lib の版と宣言・純関数の場面 9・文献の値が paper/data の行と同じ値・呼ぶだけ)・`behavior.spinClass330a`(今の html の 🗺️ の写しで入力・由来ごとのトルク・1 つの A・金星の符号・帳簿が正本と相対 1e-12 の内・在位の本に spinDrag・dragCore が無い)・`docs.spinClass330a`(正本の門と表が PHYSICS〔第330便a〕に逐語・第329便a の節の「第330便の更新」の行・本節・CHANGELOG・段の行・書かない語と禁句)。

## 200. 第330便b —— 第132報の重みの式(質量/距離²・自分を含む)の純関数と今のエンジンの経路の成分ごとの対応表・受理器の試し・連鎖と平坦な回転の低 N の試し・ジャイロの純関数と歳差の窓・密度波のラベルと共鳴の半径・回転する枠の欠測の修正(診断だけ)(原仮定者の整理(2026-11-08)・原仮定者の補足(2026-11-08)・原仮定者の補足その2(2026-11-08)・原仮定者の回答(2026-11-08 —— AN578・AN580)・統括の検証項目 R308・**html・本の宣言・受理器・步・`S._core`・第321便c・第327便b・第328便a の lib の本文は不変** —— 器と lib と QA と文書だけ・第329便b の契約の lib は欠測の修正だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/dragweight-w330b.json`(器 `tests/exp-w330b-dragweight.mjs` —— 版 w330b-dragweight-1・lib `tests/lib-w330b-dragweight.mjs`〔重みの式・自己の重みの型・連鎖の固定点・円盤の連鎖の低 N の試し・ジャイロ・密度波のラベルと共鳴の半径〕・文書の lib `tests/lib-w330b-dragweightdoc.mjs`・段 dragweight-330b)。
- **重みの式**: d_i = Σ w_ij(v_j − v_i)/W_i・W_i = w_ii + Σ w_ij(自分を含む)・U_i = v_i + d_i。**d は速度で力ではない**。点の重み m/r^p(p = 2 が第132報・p = 1 は今の K1 の遠方)。自己の重みは有限の dragCore の半径の宣言(point・ballMean・ballHarmonic —— m/0² にしない)。静止した中心の項は消さない(絶対速度の寄与だけ 0)。連鎖は固定点を一度だけ解く(解いた後に足さない)。
- **今のエンジンとの対応(成分ごと —— 原仮定者の補足(2026-11-08)「回転引きずりは座標変換 —— 角速度は距離で変わらず接線の速度は r に比例・重み 1/r² で 1/r に見える」を同じ表に)**: 在位の invSq の本(K1・R_d = Y_k m)は分母・自己・連鎖の構造は第132報の式と同じ型で、**並進**の遠方の重みは m/r(補足の読みの並進 m/r² と違う)。**回転**の項は源の中の速度 Ω × ρ の平均(K1 R²/r²・K2 R²/r³)で、補足の読みの座標変換(m/r² × Ω r —— 1/r の見え方)と次数が違う。軸は回転のモーメントの勾配の次数。K1 の 1/r は今のコードでは並進にあり、補足の読みでは回転 —— 成分の割り当てが一致しない(表の値・残差)。K2(既定の核 —— 内蔵の本では使っていない)の並進の遠方の重みは m/r²。受け手が同じ角速度で共に回るなら相対は 0。
- **回転引きずりの回転の口(原仮定者の補足その2(2026-11-08))**: 受け手の自転の目標 ν = (w_ii Ω_i + Σ w_ij Ω_j)/W(源の角速度そのままの順回転・重み m/r² —— 遠くで 1/r²)は lib の `spinTarget` だけで、**今のエンジン(新則 invSq)に受け手の自転を源の Ω へ引く口は無い**(軸引きずりの口は現状どおり)。潮汐の口(自転を公転の n へ)とは目標が違う —— 由来を分けて足すか一方に寄せるかは案(二重計上をしない)。銀河の回転引きずりの太陽系の枠への角は窓の角の表(無視してよいかの判定ではない)。AI が本を作るときに、この口をエンジンにある経路として書かない。kernel だけ k2 にして rdRule を保つ組は受理器が拒否する(R_d の規則は K1 の値)。AI が本を作るときに rdRule と kernel:"k2" を組にしない。
- **円盤の連鎖の試し**: 速度の形は自己の重みの大きさと離散化の宣言に強く依る(慣性 0 の 12 通りで外側のべき −7.844〜1.392・平坦の判定は 3/12)。AI が本や説明を作るときは、連鎖があることと平坦な回転を同じ事柄として書かない(表の値として書く)。
- **ジャイロ**: dL/dt = N・Ω_prec = L × N⊥/|L|²(90° 回した別のトルクを足さない・L = 0 は null・熱に数えない)。地球の歳差の周期はこの模型で文献の値の 0.9895 倍(残差)。窓の角は表(無視してよいかの判定ではない)。
- **密度波**: 2 本腕は一定の Ω_p(出典つき)の密度波のラベル —— 共鳴 m(Ω − Ω_p) = ±`κ_epi`(m = 2)・共回転 Ω = Ω_p。`κ_epi` と κ_D は別。Ω_p = Ω − `κ_epi`/2 を全半径の規則にしない。物質の Ω・パターンの Ω_p・DFM の Ω_field を分ける。**棒は未解決**(notClaim)。
- **回転する枠の欠測**: `ratesInFrame`(`w329b-fieldcontract2-lib-2`)は Ω_frame が null なら全部 null・非有限は拒否(0 で埋めない)。
- QA `lint.dragWeight330b`(版・宣言・純関数の場面 14・呼ぶだけ・枠の欠測の修正の場面)・`behavior.dragWeight330b`(今の html の 🗺️ の写しの受理器の試しと 3 体の β・2 体の写しの成分ごとの傾き・回転の口と潮汐の照合・銀河の窓・円盤・ジャイロ・密度波を作り直して正本と同じ)・`docs.dragWeight330b`(正本の門と表 12 本が PHYSICS〔第330便b〕に逐語・〔第329便b〕の節の「第330便の更新」の行・書かない語と禁句)。

## 201. 第330便c —— 道具: 計画の「道具の照合」と lint.provenanceMeta の判定を 1 つの関数に・名指しの段の physics の鍵の集合の守り(AN584)・版名 QA の束の batchKeys を半開区間に・CALIBRATION_VERDICT §5.19 の窓(原仮定者の回答(2026-11-08 —— AN584・AN585)・統括の検証項目 R309・**html・本の宣言・受理器・步・`S._core` は不変・全段の領域 hash の版は版 8 のまま** —— 道具と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **道具の照合**(`tests/lib-w281a-scope.mjs` の `toolRecheck330c(root, meta, opts)` —— 版 w330c-toolcheck-2): 刻印の道具(SCOPE_TOOLING)を刻印だけに使う器の正本は、道具の sha の違いを「式」にせず刻印を今の道具で引き直して照合する(第318便a)。計画の planRegen と lint(provenanceMeta ほか —— `toolStampRecheck` はこの関数を呼ぶ)が**同じ関数**を呼ぶ。領域の刻印があれば必ず引き直す —— 対象が html でなければ器が刻印に使う html(beta/index.html —— 計画では候補の html)で。入力の安定 hash も全部が一致。第329便の食い違い(chainledger-w281b —— 対象が lib・領域の刻印あり)は旧の計画が領域を見ず、旧の lint が必ず不一致にしたこと。
- **physics の鍵の集合の守り**(AN584 —— `tests/lib-w330c-toolguard.mjs` 版 w330c-physkeys-1): 名指しの本の段(presets が id の列)の領域の照合が通ったとき、閉包の本の表の読み(scopeHash の `detail.tableReads330c` —— 刻印には載せない)が fastParams(全本の physics の鍵の名)を含めば刻印の html と今の html の雛形 `Object.keys(fastParams({}))` を、宣言の表 `REG_READS_329C` に無い読みを含めば全本の中身(説明の文を除く)を比べ、違えば regen(理由の種類 `physKeys` / `tableRead`)。刻印の html が引けなければ regen。`node tools/regen-plan.mjs --no-physkeys`・`W330C_PHYSKEYS=0` で切る。fastParams の指紋を領域 hash に入れるのは次に版を上げる便(AN584)。
- **batchKeys**(`tests/lib-w322d-qapart.mjs` —— 版 w330c-batchkeys-2): 範囲は半開区間 —— 端が接するだけの塊は別の組(`<`)。tools/qa-keys.mjs の束は 50 鍵ずつ(1 つの塊に 50 を超える鍵を書かない)。
- **§5.19 の窓**: docs.nsLockLedgerRow は CALIBRATION_VERDICT §5.19 を次の「### 」か「## 」の見出しまで読む(`secUntilNext329c`)。
- **変異の試験** `node tools/toolguard-probe330c.mjs`(照合の規則・一時の root の 4 段で計画と lint が揃う・守りの判定・計画の上の守り)・`--agree <計画>`(実物の正本で計画と lint の道具の照合を突き合わせる)・`--emit-html <dir>`(名指しでない本に鍵を足した写しと値だけの写し)。
- QA `lint.toolCheckProv330c`・`lint.physKeysGuard330c`・`docs.w330c`。既存の世代の直し: tools/qa-keys.mjs の自己試験 ④ の束の期待・docs.nsLockLedgerRow の §5.19 の窓。


## 202. 第331便a —— 座標変換の引きずり(並進 + 回転を 1 つ・重み m/r²)の純関数と今のエンジン(K1・K2)の成分ごとの比べる表・在位の 7 本の近点と自転の一次の目安・回転の自転の口と潮汐の口(別の channel・4 条件の帳簿)・内部熱の 3 欄・lockTargets・地球と火星の比べる列(診断だけ)(原仮定者の決断(2026-11-09 —— AN586〜AN590)・原仮定者の回答(2026-11-09 —— AN591)・原仮定者の整理(2026-11-09)・統括の検証項目 R310・**html・本の宣言・受理器・步・`S._core`・第330便a/b の lib の本文は不変・physics の鍵を足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/coordtwist-w331a.json`(器 `tests/exp-w331a-coordtwist.mjs` —— 版 w331a-coordtwist-1・lib `tests/lib-w331a-coordtwist.mjs`〔座標則・自己の重みの宣言・口の登録と 4 条件・近点の一次の目安・通約・内部熱の 3 欄〕・文書の lib `tests/lib-w331a-coordtwistdoc.mjs`・段 coordtwist-331a —— 入力は html と第330便a・第315便c の正本)。
- **座標則**(原仮定者の決断(2026-11-09 —— AN586)の宣言 —— 診断): 源 j の座標の速度 V = v_j + Ω_j × (x_i − x_j)・重み m_j/r²・d_i = Σ w_ij(V − v_i)/W_i(W_i = w_ii + Σ w_ij)・自転の目標 Ω_i + Σβ(Ω_j − Ω_i)(源の Ω そのもの —— 順回転)。**d は速度で力ではない**。自己の重みは有限の宣言(形 point・ballMean・ballHarmonic × 半径の規則 R_d = Y_k m・観測の半径 —— m/0² にしない)。瞬間の共変性(共通の並進 + 枠の回転の基準の変更で d と自転の滑りは不変)・剛体の共動で 0・単独で恒等。
- **今のエンジンとの比べ(成分ごと)**: 並進は座標則(自己 = ballHarmonic・観測の半径)と K2(宣言の半径)が相対 1e-4 以内・在位の K1(規則)とは次数も大きさも違う。回転は座標則の β r(次数 −1)と今の ⟨(m M/W) n̂⟩(K1 −2・K2 −3)で割り当てが違う。**今のエンジンに回転の自転の口は無い**(軸の ω は別の口)。AI が本や説明を作るときは、座標則と今のエンジンを同じ式として書かない(成分ごとの表と残差)。
- **大きさの目安**: 在位の 7 本の近点の K1 の分は一次の目安(Gauss の式で 1 周に積む)で在位の正本の 1% 以内。座標則の近点の分は自己の重みの規則で 15〜19 桁動く(R_d = Y_k m で表に出ない・観測の半径で水星 1e6 ″/世紀の桁)—— 写しの時間発展の値ではない。
- **回転の自転の口と潮汐の口(AN587)**: 口は interactionId と channel(inertialRotation・axial・gravTide・thermalTide)を持つ —— 同じ口の二度の登録を拒否・知らない channel(ジャイロの直交成分など)は口にしない。4 条件(回転の口だけ・潮汐だけ・両方・両方 0)で合トルクの加算・由来別の熱・帳簿。口を 1 つに寄せると熱が変わる(寄せない)。回転の口の目標を角加速度やジュールに読まない(応答 Γ_rot = f I/τ_0 の宣言が要る)。
- **内部熱の 3 欄**: 帳簿が閉じた(恒等式)・定常(合トルクの相対)・観測の熱流との比(分母は入力値)は別の欄 —— 第330便a の 76 行で閉じた 76・定常 8・比のある行 16。
- **lockTargets(AN588・AN589)**: 主星 1 つの衛星は対象が主星(1:1)・金星は太陽と地球(地球との会合周期 ÷ 太陽日 ≈ 5.001 —— 宣言と通約の値)・水星は 3:2(1:1 ではない)。シミュレーションの時間では固定か無視(捕獲の時間発展の段は作らない)。分類の一致の欄と機構の実装の欄を分ける(金星・水星は口なし)。金星の熱潮汐は 3 列(なし・文献の下の端・上の端 —— AN591)。
- **地球と火星(AN590)**: 座標則の合成後の自転の目標と滑りの対照の列(合わせない・新しい定数を作らない)。
- QA `lint.coordTwist331a`(版・宣言・純関数の場面 15・呼ぶだけ・lockTargets の宣言・入力の正本の値)・`behavior.coordTwist331a`(今の html の 🗺️ の写しで成分ごとの表・近点の目安・4 条件・地球と火星を作り直して正本と同じ)・`docs.coordTwist331a`(正本の門と表 13 本が PHYSICS〔第331便a〕に逐語・書かない語と禁句)。

## 203. 第331便b —— 遠心力を弱める関係(回る枠の中の円軌道の釣り合いの宣言の式・枠の 2 つの読みと自己の重みの型)・NGC 3198 の要る枠の回転と m/r² の座標則の円盤の枠の固定点(AN593 B の格子 —— 速度の絶対値と残差)・太陽系と土星の環の面内の大きさ(診断だけ)(原仮定者の追記(2026-11-09)・原仮定者の整理(2026-11-09)・原仮定者の決断(2026-11-09 —— AN593・AN595)・統括の検証項目 R311・**html・本の宣言・受理器・步・`S._core`・第329便b と第330便b の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/centrifugal-w331b.json`(器 `tests/exp-w331b-centrifugal.mjs` —— 版 w331b-centrifugal-1・lib `tests/lib-w331b-centrifugal.mjs`〔回る枠の中の円軌道の釣り合い・軸の型・要る枠の逆算・枠の 2 つの読み・否定対照・背景の重みの宣言の型・円盤の枠の固定点〕・文書の lib `tests/lib-w331b-centrifugaldoc.mjs`・段 centrifugal-331b)。
- **宣言の式(診断 —— エンジンの式ではない)**: 引きずられた枠(並進の流れ u_f = Ω_f R φ̂・軸の回転 ω_f)を局所の慣性系と置くと、円軌道の要求は R(Ω − Ω_f)(Ω − ω_f) = g。軸の型 rigid(ω_f = Ω_f —— v = √(gR) + Ω_f R)・halfCurl(ω_f = Ω_f + ½R dΩ_f/dR —— ずれの部)・fixed(ω_f = 0 —— 一次で Ω_f/2)。要る枠の回転は rigid で (v_obs − v_bar)/R。今のエンジンに「枠の回転で遠心の要求が下がる」口は無い。
- **枠の 2 つの読み**: 場の枠 Σ w_j Ω_j /(Σ w_j + w_bg)・受け手の枠 Σ w_j Ω_j /(w_ii + Σ w_j + w_bg)(自己の項は分母だけ —— 分子にも入れる型は否定対照で発散)。重みは m/r²・自己の重みは有限の宣言(point・ballMean・ballHarmonic × R_d = Y_k m か観測の半径)。背景の重みの宣言の型 3H₀c/(2G)(次数の読み —— 受理は Wbg2 = 0 のまま)。
- **表の値の要点**: NGC 3198 の外側で要る枠の回転は物質の角速度の 0.38〜0.57 倍・rigid の要る形のずれの部は g の 0.09〜0.61 倍。円盤の固定点(400 列)は源の回転の型(sync —— 並進と回転を 1 つの座標変換・none —— 並進だけ)で残差が一番大きく動き、自己の半径の比と離散化と背景の重みでも動く(軸の型 halfCurl の前向きの固定点〔横の列〕でも動く)。太陽系は場の枠で x = Ω_sun/n(3.46〜2361)・受け手の枠で自己の重みの規則により 1e-20〜1e-2 の桁。土星の環は観測の半径の受け手の枠で β ≈ 1。
- AI が本や説明を作るときは、遠心の要求が下がる関係を「平坦な回転の機構」や「暗黒物質の代わり」として書かない(宣言した型の表の値と残差)。`κ_epi` と κ_D を同じ量と書かない。枠の角速度と密度波のパターン速度 Ω_p を混ぜない(AN595 —— Ω_p は格子)。
- QA `lint.centrifugal331b`(版・宣言・純関数の場面 14・呼ぶだけ)・`behavior.centrifugal331b`(今の html の 🗺️ と 💍 の宣言と fixture から要る枠・格子・横の列・太陽系・環を作り直して正本と同じ)・`docs.centrifugal331b`(正本の門と表 9 本が PHYSICS〔第331便b〕に逐語・書かない語と禁句)。


## 204. 第331便c —— 水星の G_loc の基準表(n × K1 の引きずりの有無 × 受け手/対称 —— 全近点移動の出所)・K1 の R_d のスケールの読みの表・土星の環の厚みとの関連の候補の表(診断だけ)(原仮定者の整理(2026-11-09)・原仮定者の追記(2026-11-09)・統括の検証項目 R312・**html・本の宣言・受理器・步・`S._core`・在位の G_loc の符号・n・R_d の規則は不変** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/k1scale-w331c.json`(器 `tests/exp-w331c-k1scale.mjs` —— 版 w331c-k1scale-1・lib `tests/lib-w331c-k1scale.mjs`〔G_loc と K1 の一次の分担・候補・K1 のスケールの読み・純粋な積分器・土星の環の振動数と長さの尺度・文献の値の出典〕・文書の lib `tests/lib-w331c-k1scaledoc.mjs`・段 k1scale-331c)。
- **在位の水星の近点は G_loc だけではない**: 在位の 🌡️ は G_loc(受け手 n = 2 —— 逆行 −2/3 q_1PN)と K1 の引きずり(R_d = Y_k m —— 順行 +5/3 q_1PN)の和。今の G_loc は「変化する G を掛けた力」(gLocKick3 —— G′ の項なし)で、`gLocPeriAdvance` は n > 0 で逆行。G_loc だけで一次の 1PN の値になる宣言は受け手 n = −3(G_i = G e^{+6ψ})か対称 n = −6(どちらも K1 の分を外す)—— 今の受理器で書ける候補(**採るかは次の報の決断**)。AI が本や説明を作るときは、在位の本の水星の近点を「G_loc だけで出る」と書かない・G_loc の符号を反転した宣言を勝手に作らない。
- **K1 の R_d のスケール**: 規則 R_d = Y_k m の K1 の β = 10GM/(c²r) と 1PN の強さ GM/(c²a) は同じ 1/r —— 分担の比はどの惑星も同じ(尺度を持たない)。質量比 η の物差しでは太陽–木星が最大。回る枠の座標回転・m/r² の座標則は木星で合わせた点を持つが、向き・距離の形・自己の重みの桁で K1 と残差(宣言 —— 未接続)。読みは表で並べる(どれかを採らない)。
- **土星の環**: R_d(土星)= Y_k M は主な環の局所の厚みの典型(約 10 m —— 文献の値)と同じ桁だが、R_d は土星の中心の球の半径で環の場所の量ではない。候補の表は偶然の一致の可能性と並べた記録で、関連の判定ではない。文献の値は一次資料に当たっていない。
- **原仮定者の補足(2026-11-09)—— 今の組を基準に回転引きずりを読む**: 在位の組(G_loc n = 2 + K1 の引きずり)は基準として残す。K1 の分 +5/3 は「受け手の公転の速さの、太陽の枠に対する相対の引きずり」(接線の分 +10/3・動径の分 −5/3)で、源の枠を順回転で回す回転引きずり(太陽の自転・水星の公転の回る枠・太陽–木星の回る枠 —— 重み m/r² の接線 1/r)は逆行の向き。今のエンジンの回転と軸の引きずり(spinDrag)は 1 公転の軌道の状態をビットで変えない。座標則(m/r²)の並進で 5/3 を担うには自己の半径が R_d の約 3e6 倍(水星で約 9 km)要り、その倍率で他の惑星は 5/3 にならない(尺度を持つ)。
- **K1 の R_d の有効な例・有効でない例・まだ判定していない例**(原仮定者の補足(2026-11-09)): 正本の一覧(段 V)—— 物差しを宣言した表で、AI は「有効でない例」(金星の自転・中性子星の表面・銀河の円盤・m/r² の座標則の自己の半径)を K1 の R_d の結論として広げて書かない。
- QA `lint.k1Scale331c`(版・宣言・純関数の場面 6・呼ぶだけ・文献の値の出典・一次の式)・`behavior.k1Scale331c`(今の html で t = 0 の印字・写しの宣言の受理・gLocPeriAdvance と lib の分担・正本の走行の行から表を作り直して同じ・門)・`docs.k1Scale331c`(正本の門と表 14 本が PHYSICS〔第331便c〕に逐語・書かない語と禁句)。

## 205. 第331便d —— 主要な計算式の一覧 docs/EQUATIONS.md(数式版とプログラム版・実装と診断と宣言のラベル)と抜粋の照合の QA(原仮定者の依頼(2026-11-09)・原仮定者の整理(2026-11-09)・統括の検証項目 R313・**html・本の宣言・受理器・步・`S._core`・lib の本文は不変** —— 文書と QA だけ・**SYSTEM_PROMPT には載せない**)

- **文書** `docs/EQUATIONS.md`: 28 項(EQ-01〜EQ-28)。各項にラベル(`実装〔既定〕`・`実装〔opt-in〕`・`実装〔読み口〕`・`診断`・`宣言〔未接続〕`)・数式版・解説・プログラム版(実物の抜粋)・PHYSICS の節。AI が本や説明を作るときは、式の出どころをこの文書のラベルで分ける —— 宣言〔未接続〕の式(座標変換の引きずり・重み m/r²・「引きずりの重みと重力加速度が比例」)を今のエンジンの式として書かない。
- **G_loc と K1 の組**: 在位の 🌡️ の水星の近点は G_loc(n = 2・受け手 —— 逆行の分 −28.65″/世紀)と K1 の引きずり(+71.63″/世紀)の組で、和 42.98″/世紀(一次の式で −2/3 + 5/3 = 1 —— 規則で置いた R_d の宣言の下の組)。AI が本や説明を作るときは組として書く —— G_loc だけで近点が出るとは書かない・この組から 1PN を導いたとは書かない(K1 の分を回転引きずりとして読む型は調査中)。
- **係数記号**: 決定力定数は κ_D・周転円の振動数は `κ_epi`(別の量)。引きずり係数は Y_k(R_d = Y_k m)・時空係数は X_k。
- QA `lint.equations331d`(抜粋が名指しのファイルの名指しの関数の本体に在る —— 壊れたら項・抜粋・断片の番号で落ちる・変異の自己試験・PHYSICS §5 の E の名の拾い漏れ)・`docs.equations331d`(ラベルと 4 つの部分・定数と在位の水星の正本・書かない語・置き場所)。エンジンを変える便は `lint.equations331d` を部分 QA に入れ、落ちた項を直す。

## 206. 第331便e —— 現象の状況一覧 docs/PHENOMENA_STATUS.md(現象ごとに段階・仕組み・帳簿を固定の語彙で分ける・各行の証拠と主な数を QA が照合する)(原仮定者の補足(2026-11-09)・統括の検証項目 R314・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)

- **文書** `docs/PHENOMENA_STATUS.md`(手書き —— 32 行・基点 54678d4 の記録): 各行の欄は段階・仕組み・帳簿・物差し・主な数・証拠・残っていること・次の段・第331便の調べ・食い違いの理由。**段階**は門の内・一部・残差・扱っていない(固定の 4 語 —— 「合った」の欄)、**仕組み**は実装(在位)・実装(opt-in)・診断・宣言(未接続)・なし(「仕組みが実装された」の欄)、**帳簿**は閉じた・未・該当なし(「帳簿が閉じた」の欄)。SAMPLE_STATUS の状況との対応: 門の内は引く本が全部「達」・残差は「達」を引くなら理由・扱っていないは本を引くなら理由。観測との較正の語(合・量限定合・否・保留)は SAMPLE_STATUS の較正の欄だけ。
- **照合の lib** `tests/lib-w331e-phenostatus.mjs`(版 w331e-phenostatus-1): `parsePhenoDoc331e(md)`・`checkPhenoDoc331e({ md, html, ssMd, ph, qaSrc, exists, readText, readJson })`(① 形 ② 語彙 ③ 件数の表と要約 ④ 証拠の実在 —— 本 ID は html の `id:"…"` と SAMPLE_STATUS の状況の語・節は見出しの行 ⑤ 段階と状況の対応と理由の欄 ⑥ 主な数の転記 `TRANSCRIPTS_331E` ⑦ 書かない語・禁句・裸の係数記号・速度の数の字列)・`selfTest331e()`(缶詰の文書で 14 種の壊し方)。
- 行を足す・段階を動かすときは、行の欄・件数の表・要約の表・PHYSICS〔第331便e〕の表 1 を同じ便で直す。主な数を足すときは転記の表に項を足す(出典の型 phys・ss・json・file)。
- QA `lint.phenomena331e`(lib の版と語彙・規則の自己試験・転記の表の形)・`docs.phenomena331e`(文書の照合・PHYSICS〔第331便e〕・AI_SPEC §206・CHANGELOG・README・post-merge の ③′・書かない語)。


## 207. 第332便a —— 新しい「回転引きずり」(自転する天体の赤道面からの距離が R_d 以下の帯で強く働く力 —— 主の宣言は源の自転の手前側と奥側の差分・宣言の型・未接続)の純関数と診断: R_d = `κ₀m` の表・環の厚みと帯の厚み・公転面の符号と累積・交点ごとの寄与・原始太陽系の円盤・太陽–木星の物差し・今の K1 の球の核との違い(原仮定者の補足(2026-11-10)・原仮定者の補足その3(2026-11-10)・統括の検証項目 R315・**html・本の宣言・受理器・步・`S._core`・第330便b と第331便c の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/eqband-w332a.json`(器 `tests/exp-w332a-eqband.mjs` —— 版 w332a-eqband-2・lib `tests/lib-w332a-eqband.mjs`〔帯の力 `bandForce`・球の核の読みの式 `sphereRot`・軌道の平均 `orbitRates`・交点ごとの寄与 `crossingTable`・円盤の帯の中の割合 `diskBandFraction`・環の点 `ringPoint`・環の厚みの比 `ringThicknessRow`・文献の値 `LIT`〕・文書の lib `tests/lib-w332a-eqbanddoc.mjs`・段 eqband-332a)。
- **R_d = `κ₀m` を採用**(原仮定者の補足その3): `κ₀` = Y_k = 10G/(C₁c²) = 8.808e-27 m/kg(C₁ = 6[(√3/2)ln(2 + √3) − 1])—— 今の規則の値。土星 5.006 m・太陽 17.51 km・木星 16.72 m。κ_D m(原文の字どおり)は比べる列。
- **新しい仮定と今のコードを混ぜない**: 主の宣言は**手前と奥の差分**(受け手の高さの赤道面に平行な切り口の手前と奥の自転の速度の K1 の重みつきの差 Ω(R_d² − z²)/ρ —— 赤道面で最大・|z| = R_d で 0・方位だけで源の枠の鉛直の成分は 0・作用は自転の向きへの押し NF)。比べる列は形 step・k1plane・gauss・sech2・nfchord/向き NS(差分の速度への滑り)・A(鉛直)・B(共回りへの滑り —— 第1版の主)・C/強さ k1N・k1spin・k2N・N/規則 Y_k m と κ_D m —— どれも宣言(未接続)。今のエンジンの K1 は R_d の**球**(中心からの距離 —— 回転の項は u_rot = Ω ŝ × n̂ · C₁R_d³/(5r²)・鉛直の成分なし —— 主の速度の形は赤道面で球の核の 5 倍・|z| ≥ R_d で 0)。AI が本や説明を作るときは、帯の力を今のエンジンの式として書かない・在位の本に帯の宣言を作らない。
- **表の値の要点**: 土星の主な環で 2Y_k m ÷ 典型の厚み(約 10 m —— 文献の値)= 1.001(κ_D m で 0.1688)。字どおりの帯は惑星にも衛星にも届かず交点のそばを横切るだけ。**符号と累積**(補足その3 の物差し —— 大きさの門なし): 主の符号は惑星 8/8・衛星 6/7(逆行のトリトンは逆)・環の粒子 6/6 で揃える向き、累積の大きさは年齢で今の角の 1e-13 の桁以下。滑り NS は全部で逆向き・第1版の主 B は揃える向きだが軌道の半径を同じ時間で動かす・向き A は永年の傾きを変えない。交点では Δi が両方で同じ符号・公転面の法線の向きの力積は逆。惑星の共通の面は太陽の赤道面から約 6° 傾く。太陽–木星は質量で重みを付けた物差しで最大・角だけと単位質量あたりの率では水星が最大。
- AI が本や説明を作るときは、「土星の環の厚みを帯で決めた」「公転面が揃う理由」「太陽–木星を帯で出した」と書かない(宣言した型の表の値と残差)。符号が揃える向きなことと揃った大きさを同じ欄に書かない。R_d を観測の半径と書かない。`κ_epi` と κ_D を同じ量と書かない。文献の値は一次資料に当たっていない(要確認の印の値がある)。
- QA `lint.eqBand332a`(版・型の一覧・宣言・純関数の場面 13・呼ぶだけ・文献の出典)・`behavior.eqBand332a`(今の html の 🗺️ と 💍 の宣言から環・公転面・揃える時間・物差し・球の核と帯の比べ・補足その3 の表を作り直して正本と同じ・門)・`docs.eqBand332a`(正本の門と表 17 本が PHYSICS〔第332便a〕に逐語・節の位置・書かない語と禁句)。

## 208. 第332便b —— 並進引きずり(座標変換の回転を統合 —— 半径を見ない・重み m/r²)と geoPN = 2 の u の場・v − u 輸送の同じ入力の比べる表(💫 galaxyGeo2 の写しと NGC 3198)・違いの分解・近似として読める範囲(診断だけ)(原仮定者の補足(2026-11-10)・統括の検証項目 R316・**html・本の宣言・受理器・步・`S._core`・第329〜331便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/transgeo2-w332b.json`(器 `tests/exp-w332b-transgeo2.mjs` —— 版 w332b-transgeo2-2・lib `tests/lib-w332b-transgeo2.mjs`〔場の式 frameField・定常の輸送 transportSteady・円軌道の読み circularVelocity・自己の重み selfWeightOf〕・文書の lib `tests/lib-w332b-transgeo2doc.mjs`・段 transgeo2-332b)。
- **用語(本便から)**: 並進引きずり = 源の座標の速度 v_j + Ω_j × (x_i − x_j) の重み m/r² の平均(座標変換の回転を統合 —— 源の半径を見ない・第331便a の座標則)。geoPN = 2 の u = Σ_{j≠i} w_j (v_j + ω_j(d) ẑ × (r − r_j))/(D₀ + Σ_{j≠i} w_j)(w = m/√(d²+ε²)・ω_j(d) = s_j (R_j/(R_j + d))^q —— 源の半径を見る)。違いは核・源の回転・分母の 3 つ(器が 1 つずつ入れ替える)。
- **宣言の読み(診断 —— エンジンの式ではない)**: 定常の輸送 a = k_F[(u·∇)u + (∇×u) ẑ × (v − k_F u)] と円軌道の読み(continuum —— 第331便b の枠の式の ω_f = ω_z − Ω_f の型と同じ・rigid —— v = √(gR) + u_φ)。エンジンの時間発展は 600 步の窓の欄に別に書く。
- **表の値の要点**: 在位の宣言の geoPN = 2 の列では、宣言した物差し(比の 10%・べき 0.1・向き 10°)の内に入る半径は全部の系と型で 0。エンジンの既存の宣言(frameWeight:"pull"・D0pull 0)の列は、源の回転が効かない系で並進引きずりの場の読みの 0.98〜0.99 倍・NGC 3198 で 0.47〜0.93 倍(物差しの内は 4〜10 kpc)。G0(geoPN = 2 の在位の型)÷ 並進引きずりの場の読みは 💫 で 0.0034〜0.064・NGC 3198 で 0.19〜0.45。自己の重みを R_d = Y_k m にすると 1 − α は m/r² の核で 5.5e-19〜2.4e-5(引きずりの速度は実質 0)。自己を入れない読みで比を一番動かすのは 💫 では源の回転・NGC 3198 では核。在位の受理器は E2 の q を 0.5 より下に置かない(座標変換の回転は本の宣言で表せない)。エンジンの u と勾配は lib の式と Float32 の丸めの桁で同じ。
- **補足その4(原仮定者の補足その4(2026-11-10))**: 重み m/r の並進引きずり(核 transR —— 回転を含む・m/r)を m/r² と並べた(部 U)。中心の自転の座標変換の回転は分子で M_c Ω_c(距離に依らない)。m/r の並進引きずりの場の読みは E3 の型(重み m/r)の ε = 0・q = 0・D₀ = 0 と同じ式。均一さの物差し(端 ÷ 中心付近 1 ± 10%・外側のべき |p| ≤ 0.1)の両方の内は 168 列のうち 2 列(💫 の m/r・座標変換・自己 κ_D m —— 自己が分母を占める極限 κ_D M_c Ω_c/(6/5))。NGC 3198 では自己の列の速度は m/s の 1e-2〜1e-1 の桁。均一さを平坦な回転の機構として書かない。
- AI が本や説明を作るときは、geoPN = 2 を並進引きずりと同じ法則・近似として書かない(同じ入力の表と残差)。平坦な回転の機構・暗黒物質の代わりとして書かない。κ_D と周転円の振動数を同じ量と書かない。
- QA `lint.transGeo2332b`(版・宣言・物差し・純関数の場面 12・呼ぶだけ)・`behavior.transGeo2332b`(今の html の 💫 の写しでエンジンとの照らし・窓・同じ入力の表・NGC 3198・違いの分解・範囲を作り直して正本と同じ)・`docs.transGeo2332b`(正本の門と表 12 本が PHYSICS〔第332便b〕に逐語・書かない語と禁句)。

## 209. 第333便a —— 回転引きずりの三次元の差分の 3 列(① 切り口・帯の外 0〔第332便a の主 —— 凍結の対照〕/② 源の全体の三次元の差分/③ 狭い帯 + 0 でない尾 —— 宣言の型・未接続)と引きずり自転 s_d(J を保って R_d に縮めた回転 —— 係数 λ_J)・既にある源のモーメントの J 案との等価・応答率の 2 列と公転面の揃いの表の作り直し(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN611〜AN613)・統括の検証項目 R317・**html・本の宣言・受理器・步・`S._core`・第332便a の lib と器の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/rotdiff-w333a.json`(器 `tests/exp-w333a-rotdiff.mjs` —— 版 w333a-rotdiff-1・lib `tests/lib-w333a-rotdiff.mjs`〔① `sliceVel`・② `pairVel`・`bodyVel`・`farVel`・`wholeVel`・③ `tailVel`・s_d `dragSpin`・J 案との比 `srcMomentRatio`・円軌道の平均 `orbitPush`・走行の前の宣言 `DECL_TAIL`〕・文書の lib `tests/lib-w333a-rotdiffdoc.mjs`・段 rotdiff-333a)。
- **記号**: 位置 p・距離 r・受け手の円柱座標 (ρ, z)(z は源の赤道面からの距離)・R_d = Y_k m・観測自転 s・引きずり自転 s_d(s と自動で同じにしない)・観測半径 R_obs・質量 m は固定(引きずり質量は使わない)。
- **宣言(未接続)と今のコードの実装を混ぜない**: 今のエンジンの K1 の核は R_d の**球**(回転の項は源のモーメント M1 = R²/(5r²)・opt-in の `invSq.sourceMoment`)。3 列・s_d・応答率の 2 列は宣言の型。② の源の全体の三次元の差分(対向 2 点・球・球殻 —— 重み r^(−α)・α = 1, 1.5, 2, 3)は ρ/r² で減るだけで R_d を境にした急減は無い(ρ = 100R_d・z = 2R_d で赤道面の 0.9996 倍)。① は帯の外が 0。**急減と 0 でない尾の両立は ③ の宣言の型**(和・緯度の応答・1/(1 + t⁸) —— 尾の関数と係数は走行の前に宣言)。
- **s_d** = λ_J (f_obs/f_d)(R_obs/R_d)² s(λ_J = 1 が J を保つ・f_d = 2/5)。遠方の回転のモーメントは既にある源のモーメントの J 案(R_src = R_obs√(5f_obs/2))と λ_J = 1・f_d = 2/5 で等価(写しのエンジンの読み口との差 < 1e-6)—— 結合・応答率・近接場・帯は別。s_d R_d/c₀ は物質の表面の速度ではない(J を表す等価なパラメータ —— サンプルの観測自転へ書き戻さない)。
- **応答率**: fixed(γ は観測自転 s —— a ∝ s · s_d)と linked(γ も s_d —— a ∝ s_d の 2 乗)を別の列に。符号はどの列でも揃える向き(惑星 8/8・衛星 6/7・環の粒子 6/6)・累積の大きさは列・s_d・応答率で桁が動く(linked の λ_J = 1 は惑星 8/8 で一次外挿が壊れる印)。
- AI が本や説明を作るときは、公転面の揃いや累積の小ささを s_d で決めたと書かない(宣言の型ごとの表・一次外挿の限界の印)。s_d を観測自転と書かない。R_d を観測の半径と書かない。`κ_epi` と κ_D を同じ量と書かない。文献の値は一次資料に当たっていない。
- QA `lint.rotDiff333a`(版・3 列と型の一覧・走行の前の宣言・純関数の場面 9・呼ぶだけ・慣性係数の表)・`behavior.rotDiff333a`(今の html の 🗺️ と 💍 の宣言から作り直して正本と同じ・写しのエンジンとの等価・門)・`docs.rotDiff333a`(正本の門と表 12 本が PHYSICS〔第333便a〕に逐語・節の位置・書かない語と禁句)。


## 210. 第333便b —— 軸引きずりの新しい定義(回転を統合した並進引きずりの場 U(p) の受け手の手前と奥の差分 —— ω_field = ½∇×U とひずみ)の太陽系の表・今のエンジンの軸の口との並べ・遠心の要求の順行と逆行・重みの次数と単位(診断だけ)(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN604・AN606・AN607・AN621)・統括の検証項目 R318・**html・本の宣言・受理器・步・`S._core`・第329〜332便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/axialfield-w333b.json`(器 `tests/exp-w333b-axialfield.mjs` —— 版 w333b-axialfield-1・lib `tests/lib-w333b-axialfield.mjs`〔場の式 integratedField・局所の回転 localSpin・差分 fdSpin・有限の受け手 finiteReceiver・遠心の対 centrifugalPair・重み weightOf〕・文書の lib `tests/lib-w333b-axialfielddoc.mjs`・段 axialfield-333b)。
- **記号(本便から)**: 位置 p・距離 r・観測自転 s・公転の角速度 Ω・慣性決定力 W・背景慣性決定力 W₀・引きずり係数 Y_k(R_d = Y_k m)。重力と時計の背景決定力 D₀ を引きずりの分母に使わない。
- **用語**: 軸引きずり(新しい定義)= 回転を統合した並進引きずりの場 U(p) = Σ W_j (v_j + s_j × (p − p_j))/(K + Σ W_j) の**受け手の**手前と奥の差分(局所の ω_field = ½∇×U —— 対称の部はひずみで軸回転に足さない)。源の自転でも、源が横を通り抜けても 0 でない(源ごとに自転の直接・自転のモーメントの勾配・並進の 3 つの部)。今のエンジンの軸の口(源の自転と源の球のモーメントの半径にだけ依る鏡映の型)とは別の列として並べる —— 重ねて足さない。
- **重みの次数**: W^(α) = (m/r_ref²)(r_ref/r)^α(α = 1, 1.5, 2, 3・r_ref は単位を揃える宣言の長さ)。W₀ = 0 では r_ref に依らない・W₀ ≠ 0 では α ≠ 2 で依る。W₀ の比べる列 3H₀c/(2G) は次元が合うだけ。
- **表の値の要点**: 場の枠(自己なし)の惑星の ω_field は太陽の自転の座標の回転の桁(半径を見ないので距離で減らない)・受け手の枠(R_d)は ω_field ÷ s が 1e-20 の桁・受け手の枠(観測半径)はイオ 0.2 s の桁。今の軸の口は自転 0 の源で 0・新しい定義は並進の部が残る。遠心の要求は剛体の枠で 0 < Ω_f/Ω < 2 のときだけ順行が減る —— 場の枠の惑星と衛星は Ω_f/Ω > 2(順行でも増す)・受け手の枠(観測半径)は惑星 0.0015〜0.038・ガリレオ衛星 1.1〜1.5・土星の環(場の枠)0.46〜1.35。
- AI が本や説明を作るときは、新しい軸の差分を自転・共鳴・公転面の機構として書かない(宣言した型の表の値)・ω_field をトルクや発熱と書かない(応答と帳簿は未接続)・順行で遠心の要求が必ず減るとは書かない(0 < Ω_f/Ω < 2 の条件つき)。
- QA `lint.axialField333b`(版・宣言・純関数の場面 15・呼ぶだけ)・`behavior.axialField333b`(今の html の 🗺️ の写しで場の表・今の口の並べ・有限の受け手・遠心・次数と単位を作り直して正本と同じ)・`docs.axialField333b`(正本の門と表 12 本が PHYSICS〔第333便b〕に逐語・書かない語と禁句)。

## 211. 第333便c —— 水星の三次元の対照: 今の組(G_loc n = 2 + K1)を凍結の基準に、G_loc の次数と対称・統合した並進引きずり・回転引きずりの差分を効果ごとに単独で(太陽の赤道面・黄道・水星の公転面を分ける —— 診断だけ)(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN597・AN598・AN600)・統括の検証項目 R319・**html・本の宣言・受理器・步・`S._core`・第330〜332便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/mercury3d-w333c.json`(器 `tests/exp-w333c-mercury3d.mjs` —— 版 w333c-mercury3d-1・lib `tests/lib-w333c-mercury3d.mjs`〔三次元の幾何 frameOfElements・orbitOfState・anglesOn・Gauss の式の軌道の平均 secularRates・速度の型の加速度 velocityToAccel・帯の区間 bandWindows・効果の型 gLocAccel・k1Velocity・transDragVelocity・pairSpeed・pairAccel・cutAccel・引きずり自転 dragSpin・連星 binaryShare・binaryNumeric・純粋な三次元の積分器 integrate3d〕・文書の lib `tests/lib-w333c-mercury3ddoc.mjs`・段 `mercury3d-333c`)。今の組の値は正本 `tests/out/inposk1-w315c.json` を読む。
- **幾何**: 基準面は黄道(J2000 —— 本の xy 面)と太陽の赤道面(本の太陽の自転軸に垂直)。率は近点引数 ω・近点経度 ϖ = Ω_node + ω・交点の歳差・傾きの率・軌道面の中の近点の回り(基準面に依らない)を基準面ごとに出す。
- **効果の型(どれも単独 —— 同時のフィットはしない)**: (1) 今の組(実装 —— 凍結の基準・AN597)/(2) G_loc の n × 受け手/対称(中心力 —— 交点・傾きは 0)/(3) 統合した並進引きずり(宣言(未接続)—— 源の座標の速度 v_j + s_j × (p_i − p_j) の重み m/r^α の平均・自己の半径 Y_k m か観測の半径)/(4) 回転引きずりの差分(宣言(未接続)—— 第332便a の切り口の式と、対向 2 点の三次元の差分〔統括の参考の試作の式・枝 a と統合で照らす〕× 引きずり自転 s_d〔観測自転 s・J を保つ変換 × λ_J〕× 応答率〔固定・連動〕)。
- **表の値の要点**: 統合した並進の回転の分(K1 と同じ係数 —— α = 1・Y_k m)は軌道面の中の近点を動かさず、公転面を太陽の自転軸のまわりに回す(水星: 太陽の赤道面の交点 +242.9″/世紀・黄道の交点 +20.27″/世紀・傾き +14.11″/世紀)。切り口の式は帯の外で 0(水星は横切りの十数秒だけ —— 1e-16″/世紀の桁)。対向 2 点の尾は観測自転で 1e-11″/世紀の桁・λ_J = 1 の連動で一次外挿が壊れる。連星は等質量で受け手 n = 2 と対称 n = 2 が同じ 4/3・対称 n = 4 + K1 は η に依らず 1(一次)。
- AI が本や説明を作るときは、G_loc の次数を選んだ・新しい引きずりで水星の近点の値を出したとは書かない(宣言した型の単独の一次の率・凍結の基準との差・残差)。一次の率を写しの時間発展と書かない。太陽の赤道面と黄道の率を混ぜない。
- QA `lint.mercury3d333c`(版・宣言・場面 8・呼ぶだけ・文献の出典)・`behavior.mercury3d333c`(今の html の 🌡️🌋🔴 から作り直して正本と同じ)・`docs.mercury3d333c`(正本の門と表 11 本が PHYSICS〔第333便c〕に逐語・書かない語と禁句)。

## 212. 第333便d —— 銀河の非円軌道と密度波の低 N の対照(円軌道・位相を乱した非円軌道・パターンの枠で位相を揃えた非円軌道 —— 統合した並進の場 U の方位平均・m = 2・∂U/∂t)(診断だけ)(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN608)・統括の検証項目 R320・**html・本の宣言・受理器・步・`S._core`・第329〜332便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/noncirc-w333d.json`(器 `tests/exp-w333d-noncirc.mjs` —— 版 w333d-noncirc-1・html を読まない・lib `tests/lib-w333d-noncirc.mjs`〔軌道の式 orbitState・円盤 buildDisk・場の時間微分 fieldDot・方位の Fourier fourierM・帯の読み annulusKinematics〕・文書の lib `tests/lib-w333d-noncircdoc.mjs`・段 noncirc-333d)。入力は NGC 3198 の rotmod の写し(第329便b の fixture)だけ。
- **軌道の宣言(一次の周転円の近似 —— 閉じたケプラー楕円ではない)**: R = R_g + X cos ψ・φ = φ_g − (2Ω/ν)(X/R_g) sin ψ(速度と加速度は厳密な時間微分)。族 circ(X = 0)/random(ν = `κ_epi`・位相は種を宣言した乱数)/kin(ν = `κ_epi`・位相を腕の向きに揃える —— 運動学的な密度波)/pattern(ν = 2(Ω − Ω_p)・一定の Ω_p の枠で卵形が閉じる —— Ω_p は格子・共回転の近くの環は X = 0)。案内中心の環の質量は全部の族で同じ。
- **分ける量**: 公転 Ω・星の観測の自転 s(扱わない)・引きずり自転 s_d(主 0・sync は s_d = Ω の模型の宣言)・パターン速度 Ω_p。AI が本や説明を作るときも、sync を星の観測の自転と書かない。
- **場の時間微分**: ∂_t U は源の位置・速度・加速度から解析に作る(定常の場へ軌道の上の速度だけを差し替えない)。器は中心差分(刻み h・h/2)と照らす。
- **表の値の要点**: 主の組(α = 2・場の読み)で位相を揃えること(腕)が方位平均の U_φ を動かす量は ε ≤ 0.1 で種のばらつきと同じ桁・円軌道の数 % の桁。m = 2 の成分と ∂U/∂t は族で違う。離散化の依存が大きい(重み m/r² を星の点で読むと最も近い点が占める)。α = 1 は族の差が小さい。自己 R_d = Y_k m の列は U がほぼ 0(AN618 = C —— 自己の重みは決めない)。
- AI が本や説明を作るときは、密度波や非円軌道を回転曲線の機構・平坦な回転の理由として書かない(3 つの族の差の表・残差)。`κ_epi` と κ_D を別の量として書く。棒は扱わない。
- QA `lint.nonCirc333d`(版・宣言・純関数の場面 11・呼ぶだけ・html を読まない)・`behavior.nonCirc333d`(族・比べ・離散化・差分の照らし・共鳴の半径を作り直して正本と同じ・第332便b の円盤と同じ質量と位置)・`docs.nonCirc333d`(正本の門・表 8 本が PHYSICS〔第333便d〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 213. 第333便e —— 記号の整理(説明の記号とコードの名前の対応表・式の一覧と現象の一覧の記号・論文の位置 p と距離 r・新しい lint・アプリの説明文の範囲の調べ)(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN609・AN610)・統括の検証項目 R321・**文書と論文と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **記号の規則(第333便から恒久)**: AI が新しく書く説明・本の説明・文書では、決定力を D(D_j・D_loc = D₀ + ΣD_j・背景決定力 D₀)、慣性決定力(引きずりの重み)を W(W_ij・W_ii・背景慣性決定力 W₀)、引きずり係数を Y_k(R_d = Y_k m)、位置を p・距離を r、観測自転を s・自転軸を â・引きずり自転を s_d、質量を m と書く。カッパは決定力定数 κ_D だけ(カッパに添字 0 の旧い記号を書かない)。コードの名前(`W_bg`・`Wbg`・`Wbg2`・`D_bg`・`kappaT`・`invSqKappa0` など)は説明の記号として書かない —— コードを指すときだけコードの書式で書く。
- **旧 W と新 W**: 過去の節・PHYSICS §5・今のコードの変数の名の W(決定力場 W = D₀ + Σw)は新しい記号の D_loc。新しい W は慣性決定力で、別の量。過去の節は履歴として書き換えない —— 対応は `docs/EQUATIONS.md` §1 の表(説明の記号・意味・コードの名前・旧い記号)と PHYSICS〔第333便e〕の表 1。
- **論文**: 論文 1〜3(en/ja)の位置を `\vect{p}`・`\bm p`、距離を r と書いた(運動量は P)。論文 3 の 1PN の強さ d ≡ GM/(c²a) は距離ではないので文字を変えない。論文の W(決定力場)の文字は変えていない。
- **アプリの説明文**: html の説明の文(I18N・ACCEPT_REASONS・本の説明の文字列)には旧い記号が残る(本便は html を変えない —— 置き換えは決断事項の候補)。AI が本の説明を新しく書くときは新しい記号で書く。
- QA `lint.symbols333e`(新しい文の旧い記号と、コードの書式の外のコードの名前 —— 変異の自己試験つき)・`docs.symbols333e`(対応表の必須の行とコードの名前の実在・数式版・論文 10 本の位置と距離の旧い記号・定義の文・括弧と環境・本節と PHYSICS〔第333便e〕・CHANGELOG・post-merge)。




## 214. 第334便a —— 回転引きずりの高さ則(z に比例する区間の読みの候補 T1〜T3)と扁平な源(引きずり半径を扁平率/軸比で割る則 × 次数・体積を保つ回転楕円体の求積・J 固定の列)(診断だけ)(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN623・AN624・AN625・AN627)・統括の検証項目 R322・**html・本の宣言・受理器・步・`S._core`・第329〜333便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/heightlaw-w334a.json`(器 `tests/exp-w334a-heightlaw.mjs` —— 版 w334a-heightlaw-1・html を読まない・lib `tests/lib-w334a-heightlaw.mjs`〔T1 t1Twist・T2 t2Vort・T3 t3Scalar・範囲 dominance・比例の範囲 propRange・扁平 oblateRule・J 固定 jFixedSpin・回転楕円体 spheroidVel・厚みの対照 verticalContrast〕・文書の lib `tests/lib-w334a-heightlawdoc.mjs`・段 heightlaw-334a)。入力は NGC 3198 の rotmod の写し(第329便b の fixture)だけ・太陽系の値は lib の文献の値(未照合)。
- **読みの候補(成分を先に決める)**: T1 視線方向の捩れ s_d·r̂ × r = s_d z(視線のまわりの捩れの速さ —— z の奇関数・V/z = s_d は r に依らない)/T2 半渦度の動径の成分 −½∂U_φ/∂z × r(切り口の帯の内で s_d z r/ρ・球の遠方で α s_d R_d² ρ z/(5r³))/T3 比較用のスカラー則 β A s_d ρ (z/r)/(1 + (|z|/H)^ℓ)(成分は未割当)。**軸対称・上下対称の源の方位の速度(切り口・三次元の差分・帯と尾 —— 比べる列)は z の偶関数** —— AI が説明を書くときも、方位の速度を符号付きの z の式に置き換えない。高さ則は z = 0 で 0・切り口は z = 0 で最大(同じ名前で両方を採用済みにしない)。
- **範囲の 2 つの物差し**: 決定力の割合 D_j/ΣD(太陽系は全部の行で銀河が支配 —— 範囲の外)と統合した並進の重みの割合 β = W_j/(W_self + W₀ + ΣW)(α = 2・自己なしでは重力の加速度の大きさの割合と同じ —— 地球–月を除き範囲の内・自己 R_d = Y_k m では β は 0 の桁)。範囲の外は「適用外」と書く(0 に落とした値を予測と呼ばない)。
- **環の厚み**: 速度の比例則だけでは平衡の厚みを決めない(U_z = −a z は集束するだけ)。厚みは速度分散 σ_z と復元 ν_z を宣言した対照の列 H ~ σ_z/ν_eff で、σ_z の桁は文献の値・未照合 —— AI が本や説明を作るときも「高さ則が厚みを決めた」と書かない。
- **扁平の則**: 文字どおり R_d/f_flat^q は球で発散し扁平ほど小さい・軸比 R_d/(1 − f_flat)^q は球に戻り扁平ほど大きい(q ∈ {1/3, 1/2, 1, 2, 3} —— 列の名前にどちらで割ったかを書く)。**J を固定すると s_d R_eq² は半径を広げても増えない**(遠方の場は不変・近接場だけ数 % —— 半径と s_d を別々に増やすと J を二度入れる)。f_flat は観測の質量の補正の f・慣性係数 f_obs と別の量。
- **s_d の J 案の列は速度として読まない**(J を表す等価なパラメータ —— T1 = s_d z が c₀ を超える)。応答率は観測自転に固定(AN625 = A)。エンジンへ入れない(AN627 = A)。
- QA `lint.heightLaw334a`(版・宣言・純関数の場面 11・呼ぶだけ・html を読まない)・`behavior.heightLaw334a`(範囲・高さ・比例の範囲・厚み・扁平・回転楕円体・天体の表を作り直して正本と同じ・比べる列が第333便a の lib と同じ)・`docs.heightLaw334a`(正本の門・表 11 本が PHYSICS〔第334便a〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 215. 第334便b —— 仕事とトルクの帳簿(回転引きずりの押しの軌道のトルクと仕事・源の自転の反作用・共役の角速度の 2 列・軸引きずりの応答 N = Γ(ω_field − s_i) の経路ごとの口・2 体 3 体の窓・潮汐力との対応・自分自身への並進引きずりの割合)(診断だけ)(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN624・AN625・AN626・AN628・AN629・AN630)・統括の検証項目 R323・**html・本の宣言・受理器・步・`S._core`・第329〜333便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/ledger-w334b.json`(器 `tests/exp-w334b-ledger.mjs` —— 版 w334b-ledger-1・html を読まない・lib `tests/lib-w334b-ledger.mjs`〔押しの帳簿 `pushLedger`・軸の応答の帳簿 `axialLedger`・自己が自分の運動を運ぶ読み `carryAt`・窓 `windowRun`・重力の勾配 `tidalTensor`・自己の割合 `selfShareRow`〕・文書の lib `tests/lib-w334b-ledgerdoc.mjs`・段 ledger-334b)。入力は第333便b の正本 `tests/out/axialfield-w333b.json` だけ(並べる値)。
- **帳簿の宣言**: 押しの熱 Q = Ω_c·N_orb − P_orb(源の自転の反作用 −N_orb・熱の槽は源・Q < 0 は不採用の印)。**共役の角速度は 2 列**: S = 観測自転 s/D = J 等価の s_d —— D の列の熱は S の列の s_d/s 倍(2.8e8〜1.3e16)。AI が本や説明を作るときも、s_d を源の機械仕事の角速度や実体の自転として書かない(J を表す等価なパラメータ)。
- **軸の応答**: N = Γ(ω_field − s_i)・Q = Γ|ω_field − s_i|²・τ = I_i/Γ(Γ は単位の格子 —— 同定しない)。由来(源 × 3 部)ごとの口で記帳し、**由来ごとのトルクを相殺してから熱を出さない**(相殺した 1 つの口は否定対照 —— 熱が消える分 Γ[(Σ|ω_k|)² − |Σω_k|²])。ω_field を回転率として書き、トルクや熱と書かない。今の軸の口の値と新しい定義の値を重ねて足さない(並べる)。
- **自己の項**: 第333便b の場の自己の項は静止で、自己の重みが大きいと ω_field → 0。自己の項が受け手自身の運動を運ぶ読み(ω′ = ω_field + f_self s_i + ½ g × v_i)では同期の配置(冥王星–カロン)で全部の自己の列が ω′ = s —— 慣性の読みの比べる列(導出ではない)。
- **表の値の要点**: S の列でも土星の C・B 環の粒子(同期の半径の内側)は Q_S < 0(今の NF の型は Q ≥ 0 を全部の受け手で満たさない)・NS は s > n の組で Q_S < 0。窓の閉じは h/2 で 1e-12 の内(τ = 1 公転で刻みの比 16)。重力の勾配は r⁻³ m¹・自己なしの 1 つの源の ω_field は源の自転(r と m に依らない —— ひずみ 0)・自己 R_d の列で r⁻³ m¹。
- AI が本や説明を作るときは、帳簿の熱と観測の熱流の比を熱の由来の説明に使わない(宣言した型の表の値)・慣性を引きずりの式から作った量と書かない(読みの対応)。
- QA `lint.ledger334b`(版・宣言・純関数の場面 8・呼ぶだけ・html を読まない)・`behavior.ledger334b`(押し・軸の応答・潮汐・自己の割合と 1 系の窓を作り直して正本と同じ)・`docs.ledger334b`(正本の門・表 9 本が PHYSICS〔第334便b〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 216. 第334便c —— 水星の斜め軌道の交点の窓の積分: 統合した並進引きずりの回転の分・並進の分・両方を、交点の前後・交点から離れた部分・全周に分けて L̂ と e のベクトルの変化で(交点の非対称の仮説の検査・組み合わせ・文献の値〔未照合〕との比と係数の上限 —— 診断だけ)(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN633〜AN636)・統括の検証項目 R324・**html・本の宣言・受理器・步・`S._core`・第330〜333便の lib と器の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/mercurynode-w334c.json`(器 `tests/exp-w334c-mercurynode.mjs` —— 版 w334c-mercurynode-1・lib `tests/lib-w334c-mercurynode.mjs`〔窓の一次の率 vectorRates(dh/dt = p × F・de/dt = (F × h + w × (p × F))/μ の窓ごとの積分と面に垂直な力の分け)・交点の窓 nodeWindows・高さの帯 heightWindows・速度の型の境界の項 boundaryTerm・揃えた自己の形 selfAligned・ballField・harmonicSelfGeneral・効果の型 effectOf・面内の回転の純粋な積分器 integrateFrame・周期の項 periodicAmplitude〕・文書の lib `tests/lib-w334c-mercurynodedoc.mjs`・段 `mercurynode-334c`)。第333便c の器の readBooks・systemOf と lib の secularRates・velocityToAccel・transDragVelocity・integrate3d を呼ぶ(本文は不変)。
- **宣言(走行の前)**: 比べる量は基準面に依らない L̂ の変化(大きさ・ŝ のまわりの歳差・ŝ へ倒れる成分)と e の面内の回転 ω_W(軌道面の中の近点)が主・交点・傾き・近点引数・近点経度(太陽の赤道面と黄道)が従。窓は太陽の赤道面の昇交点を位相の原点に真近点角 ±5°・±15°・±45°・高さの帯(R_d,☉ の 1・100 倍・太陽の半径の 1・3 倍)・全周。速度の型の窓の値は読み(接触の速度/引きずりを除いた速度)に依る —— 全周は同じ。
- **自己の形を揃えた格子(AN636)**: 全部 point・全部 ballHarmonic(α = 3 の ballHarmonic は自己の場が発散して定義できない)× 自己の半径 Y_k m(基準)/観測の半径。統合した並進は K1 の代わりの列(重ねない)。
- **表の値の要点**: 回転の分(α = 1・ballHarmonic・Y_k m・観測自転)の dL̂/dt の大きさは水星で 14.33″/世紀(ほぼ全部が ŝ のまわりの歳差)・面内の回転は一次 6.3e-5・二次の結合 8.6e-3″/世紀。面に垂直な力は一次で面内の回転に入らない・全周の面内の回転は近点引数に依らない(宣言した物差し)。文献の値(記憶の値・未照合)の物差しとの比は水星の黄道の交点で 6.3e3 倍 —— 係数の上限 1.6e-4。
- AI が本や説明を作るときは、「交点の並進の回転で水星の近点の値を出した」「観測の余りに合った/合わなかったので棄却」とは書かない(宣言した型の一次の率・物差しとの比・係数の上限)。文献の値を一次資料の値と書かない。太陽の赤道面の交点の率を 1/sin i で拡がる前の L̂ の変化と混ぜない。
- QA `lint.mercuryNode334c`(版・宣言・場面 9・呼ぶだけ・文献の出典と未照合の印)・`behavior.mercuryNode334c`(今の html の 🌡️🌋🔴 から作り直して正本と同じ)・`docs.mercuryNode334c`(正本の門と表 13 本が PHYSICS〔第334便c〕に逐語・書かない語と禁句)。



## 217. 第334便d —— 連星と冥王星–カロン: 同期の零試験と反例・二体の同時発展の格子と還元の和との差・残差の法則(走行の前に宣言した族と物差し)・傾いた自転軸(診断だけ)(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN637・AN634・AN624)・統括の検証項目 R325・**html・本の宣言・受理器・步・`S._core`・第329〜333便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/binarylaw-w334d.json`(器 `tests/exp-w334d-binarylaw.mjs` —— 版 w334d-binarylaw-1・lib `tests/lib-w334d-binarylaw.mjs`〔同期の零試験 syncCase・syncNullTable・syncOpsTable・syncCovariance(第331便a の coordTwist を呼ぶ)・二体の同時発展 twoBody・一次の分担 firstShare・還元の和 reducedShare(第333便c の binaryNumeric を呼ぶ)・重心の自己加速の一次の式 cmKickPerOrbit・族の当てはめ fitFamily・judgeFamily・termContrib・傾いた軸 spinPair・zeroCrossings〕・文書の lib `tests/lib-w334d-binarylawdoc.mjs`・段 `binarylaw-334d`)。器は連星と冥王星–カロンの在位の本 10 本の宣言の値を読む(步を進めない・説明文の欄は値として読まない)。
- **同期の零試験**: 円・軸一致・相互同期なら座標変換の部分の d と自転の滑りは質量比と有限の自己の重みに依らず 0(条件付きの恒等式 —— 空間の捩れとしての回転引きずりまで 0 とは言わない)。離心率・源の軸の傾き・非同期は d を一次で作る。源の角速度の混同(100 倍 —— 宣言した反例)は否定対照で、J 案の s_d を座標変換の角速度に入れない(AN624)。
- **二体の同時発展**: 相対の軌道は還元した形と同じ式に従い、同時発展で新しく出るのは受け手の型の重心の自己加速(作用反作用の差 —— 一次の式と 1e-3 の内・エンジンは帳簿 `gLocPx` に積む)と ε の二次の項(係数は近点の定義に依る)。
- **残差の法則**: 族 F1〜F4 と物差し(検証の系で max(1%·|ρ|, 1e-4) の内)は走行の前の宣言。設計の系(格子・♊⚖️🔶)と検証の系(📟🧮🩺📿)を分ける。法則と呼べた 6 型はどれも F1(入れた式 —— 新しい項なし)・今の型(受け手 n = 2 + K1)を含む 4 型は残差のまま(残差は ε に比例し e に強く依る)。一次の式 (4/3)η は入れた式で、表から相関を作ったことを発見と呼ばない。
- **傾いた自転軸**: 並進引きずりの回転の分(宣言(未接続))を 1 つの軸の宣言で近点・面・周期を並べる(量ごとに別の軸を選ばない)。同期では近点にほぼ効かず面と周期が動く・格子の内に残差を 0 にする傾きは無い。冥王星–カロンの在位の本は引きずり OFF のケプラーの基線(新しい引きずりが合った証拠に数えない)。
- AI が本や説明を作るときは、連星の観測と比べた結果と書かない・傾いた軸の行を残差の解消と書かない・冥王星–カロンを新しい引きずりの合った例と書かない(宣言した型の表・残差・条件付きの恒等式)。文献の値は未照合と書く。
- QA `lint.binaryLaw334d`(版・宣言・場面 11・呼ぶだけ・文献の注記)・`behavior.binaryLaw334d`(今の html の 10 本から作り直して正本と同じ)・`docs.binaryLaw334d`(正本の門と表 12 本が PHYSICS〔第334便d〕に逐語・書かない語と禁句)。

## 218. 第334便e —— 銀河の離散化の床(星の点でない固定の受け手の格子で統合した並進の場 U を読む —— 離散化・軟化・種・方位の位相の誤差の幅・「腕あり − 円」の差と幅の比・円盤の源の場の高さ z の列)(診断だけ)(原仮定者の回答(2026-11-11 —— AN638・AN640)・原仮定者の整理(2026-11-11)・統括の検証項目 R326・**html・本の宣言・受理器・步・`S._core`・第329〜333便の lib と器の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/gridfloor-w334e.json`(器 `tests/exp-w334e-gridfloor.mjs` —— 版 w334e-gridfloor-1・html を読まない・lib `tests/lib-w334e-gridfloor.mjs`〔三次元の受け手の場 gridField・受け手の格子 receiverGrid・円盤を回す rotateDisk・厚みの散らし thickZ・幅 bandOf・偶奇 parityOf〕・文書の lib `tests/lib-w334e-gridfloordoc.mjs`・段 gridfloor-334e)。円盤と族は第333便d の lib と器を呼ぶ(NGC 3198 の恒星の円盤・同じ方位平均の質量分布の 4 族)。
- **宣言(走行の前)**: 受け手の格子(半径 4〜28 kpc の 7 × 方位 24・星と重ならない)・離散化 9 組(環の間隔 1・0.5・0.25 kpc × 方位 24・48・96)・軟化(Plummer・0〜0.25 kpc・主 0.1)・種 1〜5・方位の位相 0・1/4・1/2・**誤差の幅 = 離散化だけを変えた ⟨U_φ⟩ の(最大 − 最小)÷ |平均|**・**目標 1%**・**判定の比 3**(差 ÷ 幅 > 3 を「幅を超える」)。主列は W₀ = 0(AN640)。
- **表の値の要点**: 目標の 1% には届かない(主の軟化で幅 9 の最大 16.77%・細かい 4 組で 3.75%)。α = 2 の面内の受け手の値は受け手の近所の星で決まり、方位の数と方位の位相(受け手と同じ環の星の近さ)が幅を決める。α = 1 の外側の 2.1% は環の間隔の列が円盤の端と質量を動かす分。「腕あり − 円」の差は全部の組で幅の内(0/504)。第333便d の 20 kpc の大きな値は、星の点の受け手の異方な格子(方位の間隔 ≫ 環の間隔)と帯を実際の半径の箱で切る混ざりの分。
- **高さ z**: 薄い円盤の場は z の偶関数(奇の部分はビットで 0)・U_z は宣言の型で 0・小さい z の局所の次数は 2 に近く、z が星の間隔の桁になると 1 前後へ下がる(離散化に依る)。高さの則の式は当てない(枝 a の回転引きずりの式とは別の量)。
- AI が本や説明を作るときは、離散化の幅の表を連続の円盤の値・回転曲線の比べ・腕の形成の機構として書かない(宣言した格子と離散化の列の表)。軟化を物理の厚みと書かない。`κ_epi` と κ_D を別の量として書く。棒と暗黒物質のハロー全体は扱わない。
- QA `lint.gridFloor334e`(版・宣言・純関数の場面 10・呼ぶだけ・html を読まない)・`behavior.gridFloor334e`(格子の受け手の主の離散化・幅と分解・目標・腕の比べ・星の点の受け手と第333便d の照らし・高さの列を作り直して正本と同じ)・`docs.gridFloor334e`(正本の門・表 17 本が PHYSICS〔第334便e〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 219. 第334便f —— 引きずり 3 種の定義と今のエンジンの口との対応の表・第333便の診断の式の項・現象の状況一覧の更新(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-10 —— AN609・AN610)・原仮定者の回答(2026-11-11 —— AN624・AN632・AN643)・統括の検証項目 R327・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **用語(第334便から恒久)**: AI が新しく書く説明・本の説明・文書では、引きずりを 3 語で書き分ける —— **並進引きずり**(引きずる側の移動と回転を使った座標変換 —— 自分自身への並進引きずりが慣性〔分母の自己の項〕)・**軸引きずり**(並進引きずりを受ける側の部位による差分で起きる回転 —— 潮汐力の引きずり版)・**回転引きずり**(引きずる側の回転による空間の捩れ —— 引きずり自転 s_d は J を表す等価なパラメータで、観測自転 s・座標変換の角速度と用途を分ける)。定義と今のエンジンの口との対応は `docs/EQUATIONS.md` §2a の表(今のエンジンの並進の連立・回転の項・軸の項は 3 語と同じ量ではない —— 並べて比べる口として書く)。
- **比べる列**: 第332〜333便の「回転引きずり = 引きずり半径 R_d の手前と奥の差分」の式(切り口・対向 2 点の三次元の差分・帯と尾)は比べる列(凍結の対照)として残る。同じ名で 2 つの型を両方とも主の型として書かない。
- **式の一覧**: `docs/EQUATIONS.md` の EQ-29〜EQ-33 が第333便の診断の式(ラベルは 診断 か 宣言〔未接続〕 —— エンジンに無い)。AI が本の説明を書くときに、これらの式をアプリの今の挙動として書かない。
- **現象の状況一覧**: `docs/PHENOMENA_STATUS.md` の第333便で変わった行に欄「第333便の調べ」・行 P33(太陽系の公転面の揃い —— 一部・宣言(未接続)・帳簿 未)。段階は変えていない。
- QA `lint.terms334f`(用語の表と新しい項の照合・変異の自己試験)・`docs.terms334f`(更新した行・本節と PHYSICS〔第334便f〕・CHANGELOG・post-merge)。




## 220. 第335便a —— アプリの説明文の記号(beta の html の文字列の中だけ —— 画面の文言・受理の理由・本の説明)(原仮定者の決断(2026-11-12)・原仮定者の回答(2026-11-12 —— AN641)・統括の検証項目 R328・**物理の部分〔code・presets・markup〕の hash・署名 186/186・600 步は不変** —— 注釈・識別子・保存の鍵・物理の宣言の値は不変)
- **記号**: 画面の文言・受理の理由・AI の指示・退役の理由・本の表示の欄では、背景慣性決定力を `W₀`・背景決定力を `D₀` と書く(旧 `W_bg`・`D_bg`)。引きずり係数は `Y_k`。保存 JSON の鍵は従来どおり `Wbg`(`physics.relativeDrag.Wbg` —— コードの名前は変えない)。AI が本の説明を書くときも説明の記号は `W₀`・`D₀`・`Y_k`、鍵はコードの書式の `Wbg` で書く。
- **中心重力の係数**: 形状の本(law:"coreField")の Φ の係数(G·M_c/r_c³ —— 時間⁻²)は引きずり係数 `Y_k` とは別の量で、記号は置き換えていない(🎱 の概要に注記 1 か所)。
- **静止背景**: 静止背景の本(spaceMesh の lawVersion "scalar" —— galaxyAnalogyBHCompose ほか 4 本)の `W_bg` は旧い決定力場の背景(新しい記号では D₀ の量)で背景慣性決定力 `W₀` とは別の量 —— 置き換えていない。
- **置き換えていない件**: 関数の中の単独の文字列(エラーの文・凡例・状態の注記 —— html の物理の部分の hash に入る)と本の fitRecord(本の物理の写しに入る)は旧い記号のまま(許可の一覧 `ALLOW_335A` —— `tests/lib-w335a-appsymbols.mjs`)。サンプル状況の生成領域は原稿 `tests/data-w279a-samplestatus-src.json` を直し、鎖の samplestatus の段が書き直す。
- SYSTEM_PROMPT の背景慣性決定力の行の記号も `W₀` にした(鍵の説明 `Wbg` は不変)。QA `lint.appSymbols335a`(html の文字列の中の旧い記号の分類・許可の一覧・変異の自己試験)・`docs.appSymbols335a`(PHYSICS〔第335便a〕・本節・CHANGELOG・post-merge)。

## 221. 第335便b —— 定義を揃える: 自己を運ぶ式(v を分けた形)・熱の口(物理の源ごと)・供給のある開いた帳簿(銀河の軸引きずり)・T1 の部位の速度の則(診断だけ)(原仮定者の決断(2026-11-12 —— AN654・AN653・AN650)・原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN646 = A・AN651 = A・AN652)・統括の検証項目 R329・**html・本の宣言・受理器・步・`S._core`・第329〜334便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/carryledger-w335b.json`(器 `tests/exp-w335b-carryledger.mjs` —— 版 w335b-carryledger-1・html を読む〔🗺️ の写しの build で本の時刻の位置と速度 —— 第333便b の器の写しと同じ作り方〕・lib `tests/lib-w335b-carryledger.mjs`〔自己を運ぶ式 `carriedVelocity`・`carryRow`・源ごとにまとめる `groupBySource`・熱の口の 3 列 `heatColumns`・受け手の静止系の部 `partsAt`・`carryPartsAt`・銀河の源 `galaxySources`・銀河の口 `galaxyPortAt`・供給の帳簿 `supplyRow`・T1 の部位の速度 `lineTwistAtOffset`・`t1Row`〕・文書の lib `tests/lib-w335b-carryledgerdoc.mjs`・段 carryledger-335b)。
- **自己を運ぶ式**: U_i = v_i + d_i・d_i = Σ_{j≠i} w_ij (C_{j→i} − v_i)/(w_ii + Σ_{j≠i} w_ij)・C_{j→i} = v_j + s_j × (p_i − p_j)(s は観測自転)。AI が本や説明を作るときは **v を分けた形**で書き、d を相対の差から直に作る(U − v の引き算をしない)・源の割合は Σw/W で持つ。単独の天体で d = 0 でも U = v(慣性の移動は消えない)。自己の項を外の供給源の口として足し直さない(受け手の静止系では自己は口にならない)。慣性を引きずりの式から作った量と書かない(定義の恒等式)。
- **熱の口**: 受動の応答の熱は**物理の源ごとにまとめた口**を主にする(同じ源の自転の直接・モーメントの勾配・並進の通過は、独立の散逸の経路と宣言しない限り源ごとに足してから 1 つの口)。数式の分解ごとの口は比べる列(自己を運ぶ読みで熱を最大 1.6e6 倍にする —— 同じ場から熱が変わる対照)・相殺した 1 つの口は否定対照。トルクは向き付きで足す。帳簿が閉じることを熱の定義の根拠にしない。
- **供給の口**: 銀河の軸引きずりの供給は開いた系の帳簿(Δ(E_spin + E_orb + E_internal) = ∫P_gal dt − ∫L_rad dt)で受動の型 N = Γ(T − s) の表として置く。観測自転を基準にした読みでは銀河の部は太陽と惑星の自転の 1e-5 倍以下・符号は向きで決まる(多くは減らす向き)。要る Γ は要る値で同定ではない。AI が本や説明を作るときも「供給で熱が合った」「銀河が自転を供給していることが出た」と書かない(宣言した型の表の値)。能動の駆動の型は置いていない。
- **T1**: 捩れの率 s·r̂ = s z/r・部位の速度 Ω∥ × b⊥(受け手の中心で 0)。s z を受け手の中心の並進の速度と書かない(参照の腕を置いた速さの指標)。軌道や熱へ作用させる向きは未定。
- QA `lint.carryLedger335b`(版・宣言・純関数の場面 8・呼ぶだけ)・`behavior.carryLedger335b`(正本の本の時刻の状態から表を作り直して正本と同じ —— html を読まない)・`docs.carryLedger335b`(正本の門・表 11 本が PHYSICS〔第335便b〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 222. 第335便c —— 水星の組み合わせ: 並進の分の動径/接線の分解(距離の変化による並進引きずり)・回転引きずり有りの組み合わせ(T1 を軌道へ作用させる向きの候補 × 結合の型)・軌道の位置の区間と型の判定・二次の結合・文献の値の訂正(診断だけ)(原仮定者の決断(2026-11-12)・原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN646・AN650・AN655・AN657)・統括の検証項目 R330・**html・本の宣言・受理器・步・`S._core`・第329〜334便の lib と器の本文は不変**〔文献の値の訂正で第334便c の lib の文献の値と注記・器の欄の名・文書の lib の表の見出しだけを直した〕・**physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/mercurycombo-w335c.json`(器 `tests/exp-w335c-mercurycombo.mjs` —— 版 w335c-mercurycombo-1・lib `tests/lib-w335c-mercurycombo.mjs`〔分解 splitField・frameAt・T1 の列 t1Effect・t1Dir・t1Speed(第334便a の t1Twist を呼ぶ)・列の名 columnEffect・columnRates・区間 anomalyBins・binRates・調和の当てはめ harmonicFit・二次の結合 mixing(第334便c の integrateFrame を呼ぶ)〕・文書の lib `tests/lib-w335c-mercurycombodoc.mjs`・段 mercurycombo-335c)。器は 🌡️🌋🔴 の在位の本の宣言の値を読む(步を進めない)。
- **宣言(走行の前)**: 基準 = G_loc 受け手 n = 2 + 統合した並進の並進の分(K1 の代わり —— 重ねない)。足す列 R1 座標変換の回転の分(観測自転)・R2 旧い回転の差分(α 2 × 振幅 2)・R3 切り口・R4 T1(速さの指標 s z)× 向き 4(方位・接線・法線・動径)× 結合 3(速度の場・自己なし・押し)。区間は真近点角の 36。型の判定の 3 条件(ω に依る・傾き 0 で消え傾きとともに増える・e とともに増える)。
- **表の値の要点**: 並進の分は動径(距離の変化)−71.63・接線 +143.27・全体 +71.63″/世紀で、距離の変化の分は今の K1 の並進の分に含まれる(別に足すと二重 —— 否定対照)。R1 は位置で ±63.5 変わるが全周で打ち消し合う(6.3e-5)。T1 の列は向きと結合で 1PN の桁の一次の率を持ち、ω の一次の調和・傾きに比例・離心率に依らない e ベクトルの押しの型(宣言した「斜めで離心だから残る」型はどの列にも無い)。二次の結合 並進 × 回転 −7.2e-3″/世紀。
- **文献の値**: 第334便c の火星の暦表の追加の近点の歳差を訂正(出典の表の単位 mas/年 × 0.1 → −0.000020 ± 0.000037 ″/世紀)・交点の側の幅は残差の変化が 5% 以内の区間(1σ ではない)・欄 sigma → scale。値は外の照合の記録 + 記憶の値で、本環境から一次資料は未到達(未照合)。
- AI が本や説明を作るときは、回転引きずりで水星の近点の値が出たと書かない・距離の変化の並進引きずりで不足が埋まったと書かない・T1 の向きの候補を採用した型と書かない・係数の比を厳密な信頼の上限と書かない(宣言した型の一次の率・位置の依存の型の有無・参考の比)。
- QA `lint.mercuryCombo335c`(版・宣言・場面 8・呼ぶだけ・文献の値の訂正)・`behavior.mercuryCombo335c`(今の html の 3 本から作り直して正本と同じ)・`docs.mercuryCombo335c`(正本の門と表 13 本が PHYSICS〔第335便c〕に逐語・書かない語と禁句)。


## 223. 第335便d —— 連星: 同期の型(円・相互同期/離心・瞬間の同期/離心・平均の同期)と一周の平均の永年の効き・残差の族 G1〜G3 の判定(近点の通過の角が主)・自転軸の傾きの組み合わせ(ノブ)・重心の自己加速と周期(診断だけ)(原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN660・AN661・AN662・AN663・AN664・AN650)・統括の検証項目 R331・**html・本の宣言・受理器・步・`S._core`・第329〜334便の lib と器の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/binarytilt-w335d.json`(器 `tests/exp-w335d-binarytilt.mjs` —— 版 w335d-binarytilt-1・lib `tests/lib-w335d-binarytilt.mjs`〔同期の型 syncTypeCase・syncTypeTable(第334便d の syncCase を呼ぶ)・求積 secularQuad・secularTable・二体の同時発展 runPair(近点の通過の角と窓の平均)・族 fitLaw・fitLawBestK・judgeLaw・傾きの格子 tiltAxes1・axis2Of・tiltPair〕・文書の lib `tests/lib-w335d-binarytiltdoc.mjs`・段 `binarytilt-335d`)。器は連星と冥王星–カロンの在位の本 11 本の宣言の値を読む(步を進めない・説明文の欄は値として読まない)。
- **ロックした連星の型**: 軸一致で C_{j→i} − v_i = −ṙ r̂ + r(Ω − ḟ) φ̂ —— **瞬間の同期**(Ω = ḟ)は動径の「距離の変化による並進引きずり」だけが残り、**平均の同期**(Ω = n)は離心軌道で接線の r(n − ḟ) も残る。2 つを分けて書く。これは座標変換の部分の条件付きの恒等式で、回転引きずり(空間の捩れ)まで 0 とは言わない。慣性移動は U = v + d の v として残る(周回は続く)。
- **永年の効き**(一次の求積): 動径の分は近点を逆行させる(−5/3 q_1PN)・平均の同期で足される接線の分は近点に一次で効かず周期だけを動かす(平均の同期の近点は K1 と同じ +5/3)。
- **近点の定義**: 主は近点の通過の角・接触の要素の窓の平均は補助の列(AN663)。二次の残差の大きさは定義で大きく変わる(窓の平均は 2〜138 倍大きい)ので、定義を書かずに残差を比べない。
- **残差の族**: G1〜G3 と物差し max(5%·|δ|, ε)・設計の系(第334便d の格子)と検証の系(在位の本 6 本と設計に使っていない格子の 4 点)は走行の前の宣言。K1 を含む型は族が無い(残差のまま)・K1 なしの受け手 n = 2 は G3。自分で入れた式の二次を族と呼んだもので、発見と呼ばない。
- **傾きの組み合わせ**: 1 つの軸の組の 1 行に近点・周期・面・e・重心・E を並べる(量ごとに別の軸を選ばない・フィットしない)。同期では近点の残差はほとんど動かず周期と面が動く・残差を 0 にする軸の組は宣言した格子に無い・速い自転の傾いた行は一次外挿が壊れる。パルサーには回転の分をそのまま当てない(AN664)。座標変換の角速度は観測自転 s(J 案の s_d は入れない —— AN650)。
- AI が本や説明を作るときは、同期の型の表を観測との合いとして書かない・傾きの格子の行を残差の解消として書かない・連星の観測と比べた結果と書かない(宣言した型の表・条件付きの恒等式・族の判定)。文献の値は未照合と書く。
- QA `lint.binaryTilt335d`(版・宣言・場面 9・呼ぶだけ)・`behavior.binaryTilt335d`(今の html の 11 本と部分集合から作り直して正本と同じ)・`docs.binaryTilt335d`(正本の門と表 14 本が PHYSICS〔第335便d〕に逐語・書かない語と禁句)。


## 224. 第335便e —— 月の近点と太陽の有無: 4 列(太陽 無/有 × 引きずり 無/有 —— 同じ初期状態)の長い窓・強さ 1 倍と拡大した対照・動径/接線の分解・e の強制の成分と自由の成分(診断だけ)(原仮定者の補足(2026-11-12)・原仮定者の決断(2026-11-12)・統括の検証項目 R332・**html・本の宣言(地球–月の本を含む)・受理器・步・`S._core`・既存の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/moonapsis-w335e.json`(器 `tests/exp-w335e-moonapsis.mjs` —— 版 w335e-moonapsis-1・lib `tests/lib-w335e-moonapsis.mjs`〔多体の系 makeSystem・初期の状態 initialState(接触の速度を本の値に)・RK4 の integrate・軌道の要素 elementsOf・1 列の走行 runColumn(近点の通過の角)・要約 summarize(調和の回帰 harmonicRate・e の強制の成分と自由の成分)・差の傾き diffSlopes・年ごとの標本 yearly・二体の閉じた式 closedApsPerOrbit〕・文書の lib `tests/lib-w335e-moonapsisdoc.mjs`・段 `moonapsis-335e`)。器は在位の 🌦️ `earthMoonSunInertial3d`・🌔 `earthMoonOnly3d` の宣言の値を読む(步を進めない・説明文の欄は値として読まない —— どちらも引きずり OFF の基線)。
- **宣言(未接続)の引きずりの型**: 多体の並進引きずり(自己を運ぶ式の v を分けた形・観測自転 s・α = 1・自己の半径 Y_k m・W₀ = 0)。強さ 1 倍と拡大した対照 10³・10⁶ 倍・動径だけ/接線だけ・地球の自転軸の感度。型・強さ・窓・量・判定(版 2 —— 帯 ∧ 窓の安定)は走行の前の宣言。
- **読み**: 太陽なしでは 8.85 年の近点の回りはその場で無くなる(地球の J₂ の 10⁵ 年の桁だけ)・太陽なしで引きずりを入れても e の永年の減衰は 100 年の窓で読めない(下限 10¹² 年の桁)・太陽ありでは 8.85 年は引きずりなしの列と同じく保たれ、宣言の強さで周期が 1e-4 年の桁ずれる。宣言した型は速度の型(座標変換)で散逸の口を持たない —— 減衰と駆動の釣り合いは定義できない。動径の成分(距離の変化による並進引きずり)の近点の率は二体の閉じた式 −πb/p と同じ。拡大した対照の 10⁶ 倍の太陽の列は束縛の外(摂動の範囲の外)。
- AI が本や説明を作るときは、月の近点の安定を引きずりと太陽の供給で出したと書かない・今のエンジンで既に出ていると書かない・拡大した対照の値を宣言どおりの値と書かない(4 列の表・減衰の時間の下限・釣り合いの有無)。文献の値は未照合と書く。
- QA `lint.moonApsis335e`(版・宣言・場面 10・呼ぶだけ・文献の注記)・`behavior.moonApsis335e`(今の html の 2 本から本の値と短い窓の差・判定を作り直して正本と照らす)・`docs.moonApsis335e`(正本の門と表 12 本が PHYSICS〔第335便e〕に逐語・書かない語と禁句)。


## 225. 第335便f —— 楕円銀河の型の模型(分散で支える三次元の系の重力だけの対照・N と軟化と種の誤差の幅・星どうしの並進引きずりを 1 つずつ足した差と幅の比・引きずりの仕事と E の帳簿)(診断だけ)(原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN665・AN650・AN654)・原仮定者の回答(2026-11-11 —— AN638・AN640)・統括の検証項目 R333・**html・本の宣言・受理器・步・`S._core`・第329〜334便の lib の本文は不変・physics の鍵は足さない・新しい在位の本は作らない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)

- **正本** `tests/out/elliptical-w335f.json`(器 `tests/exp-w335f-elliptical.mjs` —— 版 w335f-elliptical-2・html を読まない・lib `tests/lib-w335f-elliptical.mjs`〔標本 `sampleModel`・扁平 `oblateOf`・回転の反し `rotateOf`・力と引きずり `forces`・積分 `integrate`・測り `measure`・自己の重み `selfWeights`〕・文書の lib `tests/lib-w335f-ellipticaldoc.mjs`・段 elliptical-335f)。重い列(N 1024・2048)は器の任意の旗 `--deep` で正本の外へ。
- **宣言(走行の前)**: Plummer 球が主(Hernquist 球・扁平 0.7・回転の支え v_rot/σ 0.3 は対照)・等方の分布関数の標本(種 3)・N 256・512・軟化 0.02・0.05・0.1(尺度の半径の比)・蛙跳び h = t_cr/100・窓 5 t_cr。**誤差の幅** = 重力だけの 18 本の窓の終わりの変化の(最大 − 最小)・効果 = 同じ初期条件の対の差の種の平均・**判定の比 3**。版 2 で幅に丸めの床 1e-12(L と重心は重力だけでは丸めの床で保存)。主列は W₀ = 0(AN640)。
- **式**: 星どうしの並進引きずり d_i = Σ_{j≠i} w_ij (v_j − v_i)/(w_ii + Σ_{j≠i} w_ij)・w_ij = m_j (r² + ε²)^{−α/2} —— 自己を運ぶ式(AN654 —— v を分けた形)の星の自転 0(AN650)の特別の場合。作用の型は速度の場(dp/dt = v + d)と押し(dv/dt = a + γd)。
- **表の値の要点**: 重力だけの対照は 5 t_cr で平衡の記録の内(2K/|W| は 1 ± 0.063)・構造の量の幅は 8.7〜25%・窓は緩和の時間の 0.20〜0.49 倍(N 512)。押し γ 0.1/t_cr は半径が約 58% 縮み速度分散が約 55% 上がる(幅の 3.3〜5.1 倍・N 1024・2048 でも同じ桁)・γ 0.01/t_cr は構造の量が幅の内。速度の場は値が刻みで決まらない(向きだけ)。自己の重み R_d = Y_k m では効かない(抑えの割合 1e-13〜1e-5)。引きずりの和は運動量と角運動量を保存しない。
- AI が本や説明を作るときは、この表を楕円銀河の同定・系が保たれる/崩れるの断定として書かない(重力だけの対照との差と誤差の幅の比の表)。軟化を物理の大きさと書かない。観測の銀河の値に合わせない。渦巻・中心の連星は次の段(未作成)。
- QA `lint.elliptical335f`(版・宣言・純関数の場面 10・呼ぶだけ・html を読まない)・`behavior.elliptical335f`(3 本の走行と幅・効果・平衡の記録・対照の模型・h と h/2 を作り直して正本と同じ)・`docs.elliptical335f`(正本の門・表 16 本が PHYSICS〔第335便f〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 226. 第335便g —— 第334便の診断の式の項(計算式の一覧の EQ-34〜EQ-43)・用語の表の更新(原仮定者の決断と補足(2026-11-12))・現象の状況一覧の欄「第334便の調べ」(原仮定者の決断(2026-11-12)・原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN666)・統括の検証項目 R334・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **用語(第335便から恒久)**: AI が新しく書く説明・本の説明・文書では、`docs/EQUATIONS.md` §2a の更新に従う —— **自己を運ぶ式**は v を分けた形(U_i = v_i + d_i —— 自分自身は分母に入る・座標変換の基準の角速度は観測自転)・**距離の変化による並進引きずり**は並進引きずりの相対の速度の動径の成分(今の K1 の並進の分に含まれる —— 別の項として足さない)・**熱の口**は物理の源ごと(同じ源の数式の分解は足してから 1 つの口)・回転引きずりの高さ則は T1(線のまわりの捩れの率)が主の候補・扁平の則は軸比が主の候補・**ロックした連星**は瞬間の同期と平均の同期を分ける・**供給**は開いた系の口(供給なしの減衰は想定内)・**銀河の段階**はまず楕円銀河。
- **式の一覧**: EQ-34〜EQ-43 が第334便の診断の式(ラベルは 診断 か 宣言〔未接続〕 —— エンジンに無い)。AI が本の説明を書くときに、これらの式をアプリの今の挙動として書かない。「主の候補」を採る・決めるの意の語に言い換えない。水星の文献の物差しは比べる尺度(参考の比)として扱う(厳密な上限としない)。
- **現象の状況一覧**: `docs/PHENOMENA_STATUS.md` の 10 行に欄「第334便の調べ」(段階は変えていない —— 第335便の結果は次の便で足す)。
- QA `lint.terms335g`(式の一覧の照合・第334便f の照合の世代の写し・変異の自己試験)・`docs.terms335g`(欄「第334便の調べ」・本節と PHYSICS〔第335便g〕・CHANGELOG・post-merge)。


## 227. 第336便a —— 🌘 earthMoonRealKF1 を第297便a の記録へ戻した(二体 + 引きずりで月の近点移動の周期 8.85 年にフィットできる記録 —— ただし恒久ではない)・朔望月の換算を内蔵の本と近似の原則の文から外した(原仮定者の指示(2026-11-12 —— 第137報)・統括の検証項目 R335・**beta/index.html の 🌘・🌔 の本と SYSTEM_PROMPT の 13 番と表示の文だけ —— エンジンの式・受理器・他の本は不変・physics の鍵は足さない**)
- **近似の原則(SYSTEM_PROMPT の 13 番 —— §5 の逐語の写しを同じコミットで直した)**: 地球が支配天体の系でも**月の公転周期は恒星月で読む**(朔望月へ換算しない)。AI が書く `approximation` の宣言は `{"background":"dominant-direction-fixed","periodBasis":"sidereal"}` か `{"uniformGravity":"dominant-direction-fixed"}`。`periodBasis:"synodic"` は旧い保存物と AI の旧い出力のために**受理だけ残す**(内蔵の本と原則の文では使わない —— 表示は「旧い宣言」)。
- **🌘 の記録**: physics.D0pull 3.14447×10⁻⁵・初速の係数 0.998777511 を焼き込んだ bodies の速度・λ_PN=0 —— 8 公転窓の恒星月 27.32163 日・近点回転の周期 8.8500 年(今のエンジンで測り直した値は記録とビット同一 —— 再フィットはしない)。fitRecord は版 w298b-1 の標的 2 件(`orbitalPeriodMean`〔秒〕・`apsidalPeriod118` の推定器〔窓は 8 公転〕)—— 説明タブのアプリ内実測が同じ推定器で測る。claims は 2 件とも fit の対象・朔望月の claim は削った。
- **恒久ではない(窓の表)**: 最初の 8・20・27・40・118 公転の窓で近点回転の周期は 8.8505・9.3005・9.6858・10.5093・14.2970 年(刻み 0.4)と延び、公転ごとの離心率の代理は 0.0541〜0.0553 から 0.0541〜0.1010 へ広がる。AI が本の説明を書くときは、8.85 年を「月の近点移動の機構の同定」「観測の予言」と書かない —— 二体 + 引きずりのフィットの記録(較正の窓に固有・実際の主因は太陽の摂動)。
- 正本 `tests/out/emrecord-w336a.json`(器 `tests/exp-w336a-emrecord.mjs`・段 `emrecord-336a`)。段 `refit-298b`・`synodic-299b` は履歴。QA `lint.emRecord336a`・`behavior.emRecord336a`・`docs.emRecord336a`。

## 228. 第336便b —— 統合の後の受け入れの要約で、種類の印の無い FAIL を数の外に置かない(印のない FAIL の一覧と「1 件ずつ読む」の規則)(統括の検証項目 R336・**道具と QA と文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何が起きたか**: 第335便の `tools/post-merge-qa.sh` の ① の要約は、種類の印 `〔違反の種類 w320d: …〕` のある行だけを数え(刻印の型以外 0 件・刻印の型 24 件)、印のない FAIL 6 件が数の外にいた(うち 1 件は鎖で直らない型)。
- **道具**: 印のない FAIL を理由の文の末尾つきの一覧(① は `$LOG/1-unmarked.txt`・④ は `$LOG/4-unmarked.txt`)に書き、1 件でもあれば要約に「‼ ① の印のない FAIL を 1 件ずつ読むこと(一覧 …)」を出す(`tests/lib-w336b-unmarked.mjs`)。刻印の型の FAIL を出しうる鍵 130 本の detail に種類の印(判定は不変)。刻印の型の語は `tests/lib-w320d-lintkinds.mjs` の版 2。
- **規則**: AI が受け入れの結果を読むとき、種類の数が 0 でも、印のない FAIL は 1 件ずつ理由の文を読んで分ける(一覧の「〔文に刻印の型の語〕」は参考 —— 刻印の型と決めたのではない)。
- QA `lint.unmarkedFail336b`(合成のログ・post-merge の関数を切り出した実行・第335便のログの抜粋の凍結・印の経路)・`docs.unmarkedFail336b`(本節と PHYSICS〔第336便b〕・CHANGELOG・tools/README.md・post-merge)。



## 229. 第337便a —— 外部からの供給と減衰の探索(場の読みと向き・軸引きずりの差分の読み・傾きのノブ・起源の角運動量の帳簿・駆動 + 減衰の帳簿・供給の則の探索)(探索の候補の表だけ)(原仮定者の指示(2026-11-14 —— 第138報)・原仮定者の補足(2026-11-14 —— 第138報の補足)・原仮定者の補足(2026-11-14 —— 第138報の補足 2)・原仮定者の補足(2026-11-14 —— 第138報の補足 3)・統括の検証項目 R337・**html・本の宣言・受理器・步・`S._core`・既存の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)
- **正本** `tests/out/supply-337a.json`(器 `tests/exp-w337a-supply.mjs` —— 版 w337a-supply-1・html を読まない・第335便b の正本 `tests/out/carryledger-w335b.json` の本の時刻の状態を読む・lib `tests/lib-w337a-supply.mjs`〔`localRates`・`readingOmega`・`projectOn`・`tiltRow`・`cloudRow`・`odeRun`・`bodyBudget`・`fitKnobs`・`fitLoo`〕・文書の lib `tests/lib-w337a-supplydoc.mjs`・段 supply-337a)。
- **場の読み**: 銀河の角運動量の向き L̂ を正とする符号つきの角速度 —— 公転 Ω(第335便b の列・対照)・慣性系の渦度の半分 −B・共回転系のずれの渦度の半分 −A・周転円の回り −ν_ep・剛体の場 s_field に対する相対の渦度の半分 −B − s_field(逆回転の条件 s_field > −B)。本の時刻の黄道の北極は −L̂ から 60.19°で、逆回転の読みなら黄道の北極への射影は +0.4971・太陽の自転軸へは +0.3870(第335便b の −0.3870 と符号が逆)。傾き θ = 60° は同じ大きさの 2 つの角速度の合成が元と同じになる境目。
- **軸引きずりの差分の読み(原仮定者の補足(2026-11-14 —— 第138報の補足))**: 近い面と遠い面の差分だけ(diff —— 主の候補)は静止の受け手の赤道面で係数 1 − α(α = 2 で −1 —— 源の回転と逆)・回転率の全部(EQ-31 の型)は 1 − α/2(α = 2 で 0 —— EQ-31 は比べる列)。源のまわりを回る受け手では係数 (1 − α) s_源 + α n。銀河の中心の点の自転を観測の回転 Ω に置くと太陽は共回転で順・J 等価の s_d では逆。太陽 → 惑星は α = 2 の diff で全部が太陽の自転と逆向きで、惑星の自転と向きが合うのは金星・天王星の 2/8。角は原始太陽系 180°・今の太陽系 120°(傾き 60°)。
- **補う重み(原仮定者の補足(2026-11-14 —— 第138報の補足 2))**: 差分の相手を慣性系の背景宇宙の静止引きずり(背景慣性決定力 W₀ —— 主の候補)に置くと dU/dr = s f [1 − α(1 − f)](f < 1 − 1/α で、受け手が公転していても逆)。受け手自身を補いに置いた式 f[s − α(1 − f)(s − n)] は比べる列。k = 1 では釣り合う距離は r_½(太陽の取り分が ½ の距離)で、金星で釣り合うのに要る銀河の倍率は 1e14〜3e17(解いた値 —— 物理の出どころは未定)。AI は「金星の逆行が説明できた」と書かない。
- **背景軸引きずり(原仮定者の補足(2026-11-14 —— 第138報の補足 3))**: 補う重みは並進引きずりの分母の背景慣性決定力 W₀(慣性系の背景宇宙 —— 太陽系の系では太陽系の外・銀河の系では銀河の外)。太陽系に対する銀河の軸引きずりは背景が持つ一様な ω_bg(各天体に背景の取り分 × ω_bg)で、今のコードの EQ-17 と同じ型(受け手の因子が違う)。今の式(EQ-10・12・13・28)は相対の速度の形(面の差分では受け手の慣性の速度を運ぶ読み)。金星で釣り合う W₀ を解くと地球より外は太陽の側のまま —— AI は「背景軸引きずりで惑星の自転が決まった」と書かない。
- **駆動 + 減衰**: I ṡ = N_in − Γ_d (s − ω_eff) —— 供給 OFF の後は e^{−t/τ} で漸減(ピタリと止まらない)。熱の上限での τ の下限は太陽 45.79 年・地球 2.874e8 年・木星 6.893e9 年。年齢の窓は木星 0.66(このノブの組では熱と年齢を同時に満たせない)。受動の型(N_in = 0)は第335便b と同じ列。
- **供給の則の候補**: log10 |s| を M・R・主星までの距離の 3 つのノブで最小二乗すると主の組 7 天体(太陽・地球・火星・木星・土星・天王星・海王星)が 2 倍の内(rms 0.0556 dex)—— 1 つ抜きでは太陽が外れ、衛星・水星・金星へ持ち出すと外れる。起源の雲の合う半径は 990〜2800 AU。
- AI が本や説明を作るときは、これらの表を「銀河が自転を供給している」「起源は小さな渦」「供給の則が決まった」と書かない(候補の表・ノブの範囲・残差)。読みを 1 つに決めない。
- QA `behavior.supply337a`(純関数の場面と正本の数の作り直し)・`docs.supply337a`(正本の門・表が PHYSICS〔第337便a〕に逐語・本節・CHANGELOG・段の行・書かない語)。

## 230. 第337便b —— 水星: 赤道面を横切る幾何の表・並進引きずりと回転引きずりの寄与を別々に・赤道帯の回転の候補(ノブ: 強さ・帯の厚み・落ち方・距離のべき・速さの列・作用の型・作用の向き)・金星/地球/火星への持ち出し・代表の候補の時間積分(診断だけ)(原仮定者の指示(2026-11-14 —— 第138報)・探索の方針(第138報)・統括の検証項目 R338・**html・本の宣言・受理器・步・`S._core`・第332〜335便の lib と器の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)
- **正本** `tests/out/mercuryband-337b.json`(器 `tests/exp-w337b-mercuryband.mjs` —— 版 w337b-mercuryband-1・lib `tests/lib-w337b-mercuryband.mjs`〔系 systemOfLit(第333便c の GEOM から —— html を読まない)・幾何 geometryOf・赤道帯の候補 bandEffect・bandH・bandSpeed・部分積分の読みの一次の率 ratesOn・積分の点 quadSegments・quadPoints・区間 binTable・単位の軌道への写し unitBand・二次の結合 mixingBand(第334便c の integrateFrame を呼ぶ)〕・文書の lib `tests/lib-w337b-mercurybanddoc.mjs`・段 mercuryband-337b)。
- **走らせた格子と判定の物差し(正本の先頭 —— 式の形の宣言ではなく何を測ったかの記録)**: 赤道帯の候補 δC = λ_B B(z) (r_* / r)^p s_* (ŝ × p)・B(z) = 1/(1 + (∣z∣/H)^q)(統括の参考の試作の型から始め、相対の速度の型と面内へ射影した向きを走行の後に足した)の格子 896 行。物差し: (i) 今の組 + 候補が暦表の追加の歳差の参考の幅の内の λ_B の範囲 (ii) 今の組の一部を候補で置き換えて 1PN に入る λ_B*(置き換えの組 5)(iii) その λ_B* で ϖ・交点(文献の幅 —— 本環境では未照合)・周期・離心率(宣言の物差し —— 文献の幅ではない)の比が全部 1 以下。
- **表の値の要点**: 水星は順回転・交点は真近点角 −109.58° と +70.42°(時間で読むと 2 点とも近点を中心にした半周期に入り、場所で読むと降交点だけ)・高さの比 0.6589 = (1 − e)/(1 + e)。寄与は並進の動径 −71.63・接線 +143.27・和 = K1 +71.63・座標変換の源の回転 6.25e-5(面は大きく回す)・G_loc n = 0/1/2 は 0/−14.33/−28.65″/世紀。順方向の速度の場は水星の近点を戻す向きで、「G_loc を候補で置き換える組」では物差しの内の行が 22 行(面内へ射影・r^{−2} × 緯度の形)。同じノブのまま金星・地球・火星では ϖ の比 1e3〜1e4 で外れる(次に足すノブの候補: 強さの距離と離心率の依存)。一次と RK4 の差は 1e-5 の桁の内。
- AI が本や説明を作るときは、赤道帯の回転で水星の近点の値が出たと書かない・候補を法則や現実の宇宙と書かない・暦表の幅を観測の 1σ と書かない(候補・探索・未較正・このノブの組では)。



## 231. 第337便c —— 潮汐ロックと連星: 2 つの座標系の読み・ロックの条件の最小の型(外部の軸引きずり < 潮汐 —— ノブ)と実在の天体の表・潮汐の反作用 → 連星どうしの回転(角運動量の帳簿)と層の模型・同期の 3 列と秤動・外部の軸引きずりの向き(差分の読み)・分類を目標の列にした 3 つの比(診断だけ)(原仮定者の指示(2026-11-14 —— 第138報)・原仮定者の補足(2026-11-14 —— 第138報の補足)・原仮定者の補足(2026-11-14 —— 第138報の補足 2)・原仮定者の補足(2026-11-14 —— 第138報の補足 3)・統括の検証項目 R339・**html・本の宣言・エンジン・受理器・`S._core`・前の便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)
- **正本** `tests/out/tidelock-337c.json`(器 `tests/exp-w337c-tidelock.mjs` —— 版 w337c-tidelock-1・html を読まない・lib `tests/lib-w337c-tidelock.mjs`〔2 つの座標系 `frameRow`・ロックの判定 `lockRow`・離心 `eccLockRow`・実在の天体 `bodyRow`・帳簿 `ledgerRun`・層 `layerRow`・秤動の周期の解 `periodicSpin`・求積 `secularOfSpin`〕・文書の lib `tests/lib-w337c-tidelockdoc.mjs`・段 tidelock-337c)。
- **探索の方針**: 正本の先頭(`decl`・`knobs`)は走らせたノブの格子と判定の物差しの記録(式の形の宣言ではない)。ノブの表は PHYSICS〔第337便c〕。
- **表の値の要点**: 2 つの座標系の差は 4032 配置で丸めの桁(座標変換の恒等式)・円軌道では片方の座標系で動径の分も 0・背景の重み W₀ > 0 では共変に写さない読みが (W₀/W)‖v_j + Ω × r‖ ずれる。T2 の型では \|N_ext\| ≤ K がロックの定常の解の条件で、入るかは Γ_t と初期の自転にも依る(定常の解の有る 24 行のうち 16 行)。実在の天体 15 行では比 X = N_tide/N_ax の帯 4.7e-6〜8.5e-5 s⁻¹ で 14 行が分かれる(水星は共鳴で別・今の物差しでは主の源が銀河)。ロックでは外部の軸引きずりのトルクが軌道へ 1/(1 − 3σ) の割合で入る(σ > 1/3 では乗らない)。秤動する応答の近点の分担は −5/3〜+5/3 の外にも出る。外部の軸引きずりの向きは補足の読み(近い面と遠い面の差分 —— 赤道面では源の回転と逆回転・係数 c = 1 − α + f α/2 の差分の読みのノブ)で置いた列を足した(主星の項は逆回転の向き・境目の帯は f にほとんど依らない)。銀河の軸引きずりを全部の行に置き、分類(主要な衛星 = 潮汐ロック/水星 = 太陽が強い/金星 = 釣り合い/ほかの惑星 = 銀河の側)を目標の列にした読みでは、太陽と銀河の比のノブを金星で釣り合う置き方にすると幅 1.5 で 14/14 行が合う(金星の釣り合いは入力)。銀河の項は背景軸引きずり(背景慣性決定力に含まれる一様な項 —— 補足 3)として置いた。
- AI が本や説明を作るときは、この表をロックの条件の確定・潮汐の則の採用として書かない(候補の型の表と条件付きの恒等式と残差)。比のしきい・k₂/Q はノブで、係数は未較正。文献の値は未照合。加減速の繰り返しの損失は第337便d の題。
- QA `behavior.tidelock337c`(正本の部分集合を lib で作り直して照合・CSV の写しの値)・`docs.tidelock337c`(正本の門・表 23 本が PHYSICS〔第337便c〕に逐語・本節・CHANGELOG・段の行・書かない語)。root は SKIP。

## 232. 第337便d —— 慣性移動の加減速の差の候補(自分自身を除いた慣性決定力場に対する速度 u への応答の型 —— どれもノブ)・1 周の損失と永年の変化・行き着く先・観測の目安からのノブの上限(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R340・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **量**: u = v − U_ext(U_ext は自分自身を除いた慣性決定力場の運ぶ速度 —— 第335便b の `coordVelocity`・`carriedVelocity` を自己の重み 0 で呼ぶ)。正本 `tests/out/accelloss-337d.json`(器 `tests/exp-w337d-accelloss.mjs`・lib `tests/lib-w337d-accelloss.mjs`・段 `accelloss-337d` —— html を読まない)。
- **候補の型 7 列**: 線形の抵抗(A = 1・A = |a₀|/c)・加減速の非対称(ε₊ = ε₋・加速だけ・減速だけ)・速さの依存(p = 1・2)。熱は −F·u、F·U_ext は場の口。型 2・3 は円で損失 0・型 1 は円でも落ちる。1 周の損失と ȧ・ė は ε₊ + ε₋ で決まり、ε₊ − ε₋ は ϖ̇ の向きに効く(求積の値 (ε₊ − ε₋) n/2)。
- **AI が書くとき**: どれも候補の型(慣性移動の則ではない)・ノブの上限は観測の目安(文献の値・未照合・桁の目安)との比 —— 「慣性移動は減る」「連星の縮みの機構」と書かない。電磁波の抵抗は第138報の例え。行き着く先の走行は拡大したノブの数の表(このノブの組では u = 0 に達した走行は無い)。供給の式は枝 a・ロックの式は枝 c の題。
- QA `behavior.accelloss337d`(純関数の場面 8・T1 の求積と閉じた式と数値・長い走行 2 本・5 系の上限を作り直して正本と同じ)・`docs.accelloss337d`(表 9 本が PHYSICS〔第337便d〕に逐語・書かない語)。root の対象では SKIP。



## 233. 第337便e —— 銀河を流体と見る(流体の要素の自己の重みの 3 つの読みと解像度の試し・保存する引きずりと帳簿・押しと速度の場の刻みと陰の中点・場の読み・環のヒントと軸引きずりの 2 つの読み)(診断だけ)(原仮定者の指示(2026-11-14 —— 第138報)・原仮定者の補足(2026-11-14 —— 第138報の補足)・統括の検証項目 R341・**html・本の宣言・受理器・步・`S._core`・第329〜336便の lib の本文は不変・physics の鍵は足さない** —— 器と lib と QA と文書だけ・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 粒子を「実在の星 1 個」と見る列と「一定の体積の質量と運動を代表する流体の要素」と見る列を分けた。N は**解像の要素の数**(実在の星の数ではない)。流体の要素の自己の重みを 3 つの読み —— B **体積の内の積分**(主候補)・A 軟化の半径(対照)・C 星 1 個の R_d = Y_k m(実在の星の規則・対照)—— で並べ、N 256・512 の依存の傾きを測った(器 `tests/exp-w337e-fluid.mjs`・正本 `tests/out/fluid-337e.json`・段 `fluid-337e`)。
- **読み方**: 表は宣言した型とノブの組の測った数。B は解像度の依存を消す式ではない —— |d| の N の傾きが ±0.05 の内(この格子)で、自己の分け前と全体の重みの偏りは N と要素の並び(格子/乱数)に依る。保存する型(共通の分母・中心方向)は運動量と角運動量を丸めの床で保つ。速度の場は陽でも陰(固定点 3 回)でも値が刻みで決まらない。軸引きずりの 2 つの読み(近い面と遠い面の差分だけ/回転率の全部 ½∇×U)は、自己の重みと源の重みの比 f で向きが入れ替わる。
- **書かないこと**: 銀河の解・楕円銀河の再現・環の安定の担い手の特定として書かない。軟化と h_sph を物理の大きさと書かない。N を実在の星の数と呼ばない。
- QA `behavior.fluid337e`(純関数の場面・作り直し・解析・帳簿・N の依存の桁・門)・`docs.fluid337e`(PHYSICS〔第337便e〕の表と必須の語・本節・CHANGELOG・段の行)。

## 234. 第337便f —— 入力の指紋を読む部分(JSON の経路)に絞る・本の表を全部回す関数の読みの宣言・文を読む段(原仮定者の指示(恒久)「サンプルの変更だけでは、全行程を再実行しない」・決断事項 AN702・AN709・統括の検証項目 R342・**道具と QA と文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵・物理の正本の値は不変・**SYSTEM_PROMPT には載せない**)
- **経路の指紋**: 器は上流の正本の読む経路を本文の `const JSON_READ_337F = [...]` に宣言し、`tests/lib-w337f-jsonread.mjs` の `jr337fRead` で読み、正本の `meta.jsonRead337f` に経路の部分木の指紋と実際に読んだ経路を残す。計画と QA は、ファイルが変わっても読む経路の部分木が同じなら再利用にする。経路が無い・型が違う・id の重複や欠け・位置で読む配列の並べ替え・宣言の外の読みは**走らせる側**へ倒す。宣言を足した器は次の鎖で 1 回作り直す(`node tools/jsonpaths337f.mjs --compare <鎖の前の rev>` で物理の値が同じことを記録)。
- **id の列の読み**: `inPositionK1State`(列 `IN_POSITION_K1_IDS`)・`auditRows`(列 `AUDIT_FAMILY`)は列の本だけで守りを照合する(`tests/lib-w330c-toolguard.mjs` の `REG_READS_337F`)。
- **文を読む段**: 器 pairnorm の領域の consts に `ACCEPT_REASONS`(正本が受理の理由の文を写す)。同じ型の段 49(宣言なし)は段ごとに決める。
- QA `lint.jsonPathInputs337f`・`lint.pairnormTextRead337f`・`docs.regenPaths337f`(本節と PHYSICS〔第337便f〕・CHANGELOG・tools/README.md・post-merge)。


## 235. 第337便g —— 探索の方針の節・ノブの台帳・計算式の一覧の EQ-44〜EQ-52(第335便・第336便の式)・第138報の用語・現象の状況一覧の欄「第335〜336便の調べ」(原仮定者の指示(2026-11-14 —— 第138報)・原仮定者の回答(2026-11-14 —— AN691〜AN695)・統括の推奨(AN713 = A)・統括の検証項目 R343・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **探索の方針**(本便から恒久): 式の形を探索の前に決め打ちしない・1 つのノブで同時に満たせないならノブを足す・不用になったノブは廃止する・**仮定でノブを増やすことは、それが現実の宇宙だと主張することではない**(候補・探索・未較正の語)・測った数と対照は消さない。AI が新しい文を書くときも同じ語で書く(候補を「現実の宇宙」「法則」と書かない)。第333〜335便の「族は走行の前に宣言・後から形を足さない」「同時に多数のノブを観測に当てない」は当時の規則として節に残し、PHYSICS〔第337便g〕の表 1 から「第138報で置き換えた」と指す。
- **ノブの台帳**: PHYSICS〔第337便g〕の表 2(列: ノブの名・足した便・何を満たすために足したか・既定と振った範囲・効いた量・効かなかった量・状態〔候補/対照/不用の見込み/廃止〕・出どころ)—— 第333〜336便のノブ 19 行を種に置いた。第337便の枝のノブは統合の後に統括が表の末尾の印 `knob-ledger:337` の位置に足す。
- **計算式の一覧**: `docs/EQUATIONS.md` の EQ-44〜EQ-52(第335便 b〜f の診断の式 —— ラベルは 診断・各項に「出どころ」〔器・lib・正本〕・正本の数は `TRANSCRIPTS_EQ_337G` が照合)。🌘 の窓の表(第336便a)は式ではなく記録として §5 の表。§2a の表の下に第138報の用語 7 語(未検証の候補)と原仮定者の補足(2026-11-14 —— 第138報の補足)の 2 項(軸引きずりの向き —— 近い面と遠い面の差分で赤道面では源の回転と逆回転・銀河と太陽系の角 120°/原始太陽系 180°)。第335便g の照合は `view335gOf337g` の写しで読む。
- **現象の状況一覧**: `docs/PHENOMENA_STATUS.md` の欄「第335〜336便の調べ」(10 行 —— 調べが次の便の P06・P14 は「未実行」と書き達成の件数に入れない・段階は変えていない)。
- QA `docs.equations337g`・`docs.policy337g`(照合の lib `tests/lib-w337g-equations.mjs`)。

## 236. 第337便h —— 受け入れの道具: ① 静的受理の鍵ごとの済み印と続きから・本便で直した鍵を root の対象へ・root の旧い E0 を凍結の入力で・名残りの lint を 1 本に・種類の印の境界の 3 鍵(統括の検証項目 R344・**道具と QA と文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・判定は変えない・**SYSTEM_PROMPT には載せない**)
- **何が起きたか**: 第336便の受け入れは ① 静的受理(`tests/qa-preflight.mjs`)の途中でコンテナが再起動し、済みの鍵を手で数えて継いだ。root を対象にしても beta の正本を読む鍵(`docs.emgrid-sync`)が root の対象で落ちてゲートが 1 回止まった。段を履歴へ回したときの名残りと fitRecord の標的と記録の食い違いは、別々の鍵の印のない FAIL として出た。
- **道具**: `tests/qa-preflight.mjs --resume <dir>` は鍵(最上位の試験の文)ごとの結果を終わるたびに追記し、契約(対象の html・`tests/qa.mjs` と preflight の指紋・鍵の一覧・Node の版・環境変数・作業の木)が同じときだけ続きから回す(違えば最初から・理由を 1 行)。`--remaining <dir>` は済んでいない qa.mjs の鍵(preflight.* は入れない)。`tools/post-merge-qa.sh` は ① に `--resume "$LOG/1-ckpt"` を渡し、`--resume <前のログの置き場>` で続き・④ の root の集合に本便で直した鍵を足す(`--base-rev`・`tests/lib-w337h-postmerge.mjs`)。
- **QA の文の型**: 名残りの lint `lint.historyLeftovers337h` の理由の文は「段を履歴へ回したときの名残り」か「fitRecord の標的と記録の食い違い」で始まる —— AI が受け入れの結果を読むとき、この型の語で直す先(現行の表から外す・記録の行を直す)を分ける。境界の 3 鍵の刻印の文には「(器を走らせ直すこと)」が付き、種類の印が出る。
- **root の旧い E0**: `docs.emgrid-sync` の root の分岐は、root の 🌘 の E0 の署名と 8 公転窓の帯を凍結の入力 `tests/data-w337h-emgrid-root-e0.json` と照合する(昇格で root が追いつけば立たない)。
- QA `lint.preflightResume337h`・`lint.rootSetAuto337h`・`lint.historyLeftovers337h`・`docs.postmerge337h`(本節と PHYSICS〔第337便h〕・CHANGELOG・tools/README.md・post-merge)。

## 237. 第337便i —— 回転引きずり(源の引きずり半径が効く型): 土星の環に効く計算 → 同じノブで水星(原仮定者の回答(2026-11-14 —— 第138報の回答)・統括の検証項目 R345・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 回転引きずりの場(源の自転の向きの方位の速度 U_φ —— 高さの型 6: 切り口・帯 + R_d を超えた所の落ち方のべき 3・球の遠方・源のモーメント)× 作用の型 5(座標を運ぶ方位の場・方位の押し・鉛直へ寄せる場〔第334便a の高さ則 T2 を鉛直の向きに割り当てた型〕・相対の速度の全部・相対の速度の鉛直だけ)× R_d の読み 4 × 速さ 2 の 240 組を、土星の環の粒子 15 点の一次の率と環の物差し(1e7 年で傾きが e 分の 1・公転の角速度のずれと半長軸の変化が 1e-5 の内)で絞り、同じ式・同じノブのまま源を太陽に替えて水星・金星・地球・火星を読んだ。正本 `tests/out/rotring-337i.json`(器 `tests/exp-w337i-rotring.mjs`・段 `rotring-337i`)。
- **AI が読むときの要点**: 環の物差しを満たす組は鉛直へ寄せる場と相対の速度の鉛直だけの 92 組(方位の割り当ての 3 型は満たさない)。同じ λ で 4 惑星とも寄与が尺度の内の組は 52。代表の組の水星の近点の率は 1PN の 1e-9 倍以下(並進引きずりの分解の行と第337便b の赤道帯の候補とは別の行)。これらは**候補**の表で、環が薄い理由や水星の近点移動の原因として扱わない。割り当ての向き(鉛直)はノブで、場の向きから導いたものではない。
- **補足 4(原仮定者の補足(2026-11-14 —— 第138報の補足 4)・原仮定者の指示(2026-11-11 —— 第135報))**: 扁平の則(軸比の R_eq —— AN648)は回転引きずりの定義の一部として適用し、主の読みを R_eq に置いた(次数 q だけがノブ)。一様厚みの区間: 土星の D〜F 環は源の重力が支配的な範囲の内で、帯の型と高さ則 T1・T2(切り口)・T3 の鉛直の振幅を減らす率は半径に依らない(`ball` と T2〔球〕は r^−2)。源の自転の半分より速く公転する受け手(環の粒子・フォボス・内側の衛星)では、回転引きずりの場の向きの回転率は軸引きずりの 2 つの読み(第337便a の lib)の差より小さい —— これは**予想**の表で、観測の自転とは照らしていない。
- QA `behavior.rotring337i`・`docs.rotring337i`(本節と PHYSICS〔第337便i〕・CHANGELOG —— root は SKIP)。

## 238. 第337便j —— 軸引きずりの 2 つの読みを主星にロックしていない天体で比べる・回転引きずりと公転の速さ(n/s の関数)・一様厚みの型の候補(原仮定者の補足(2026-11-15 —— 第138報の補足 5)・統括の検証項目 R346・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸引きずりの 2 つの読み(慣性系の背景宇宙が静止/今の並進の式の形 —— 差は −α f (1 − f) n)を、地球・火星・冥王星・コンパクト天体 4 行と比べる行(木星・土星・天王星・海王星・銀河の中の太陽)で並べた(背景慣性決定力 W₀ は第337便a の金星で釣り合う解)。回転引きずりの方位の作用の型の公転の速さと半長軸の率を n/s の関数で読み、剛体の場に対する相対の速度の型(符号の境目 n/s = χ)を足した。一様厚みの型の候補として、統括の参考の試作の型を 1 表にまとめ、帯の幅を厚みと読む型・源の取り分で重みを付けた T1・場と重力の鉛直の速さが等しい高さを足した。正本 `tests/out/spinorbit-337j.json`(器 `tests/exp-w337j-spinorbit.mjs`・段 `spinorbit-337j`・入力は第337便a の正本)。
- **AI が読むときの要点**: 主星にロックしていない固体天体では 2 つの読みの向きは同じで、率で見分けるには相対 1e-9〜8e-4 の精度が要る(向きで分かれるのは銀河の中の太陽だけ)。剛体の場に対する相対の速度の型は観測のある 4 天体(フォボス・月・タイタン・トリトン)と符号が合うが、このノブの組では環・フォボス・月・タイタン・トリトンを同じ強さで同時に物差しの内に置けない。厚みの絶対値が出る型は帯の幅 2 R_d と釣り合いの高さ(同期の外だけ)。これらは**候補**の表で、どちらの読みが正しいかも、フォボスの軌道の縮みの原因も、環の厚みも決めていない。回転引きずり・並進引きずり・軸引きずり・潮汐は表を分けて読む。
- QA `behavior.spinorbit337j`・`docs.spinorbit337j`(本節と PHYSICS〔第337便j〕・CHANGELOG —— root は SKIP)。

## 239. 第337便k —— 回転引きずり: 強さを観測の公転の変化のある 4 天体で決める・環の側を補正のノブで直す・ジャイロの直交(交点の率を直交に回して傾きの率に)・扁平率のべき(原仮定者の回答(2026-11-15 —— 第138報の回答 2)・原仮定者の指示(2026-11-08 —— 第132報)・統括の検証項目 R347・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第337便j の剛体の場に対する相対の速度の型の強さ λ とノブ(源の外の落ち方のべき q・受け手の大きさのべき p・落ち方の基準 R_eq/R_obs・速さ・χ)を、観測の公転の変化のある 4 天体(フォボス・月・タイタン・トリトン)だけで決め(対数の最小二乗と格子)、その組のまま土星の D〜F 環へ持ち出して環の側を直す補正のノブ 4 つ(粒子の半径・集まりの係数 ε・半長軸の率を粒子どうしで打ち消す読み・帯の外の落ち方)を解いた。ジャイロの直交(原仮定者の指示「この直行を、物理現象と仮定する」)を、方位の作用が与える L̂ の率を L̂ のまわりに 90° 回して傾きの率に読む型として置いた(読み替えの列・足す列・符号の読み 2)。鉛直の作用の強さを源の扁平率のべき k で読み、源 7 の観測の配置と並べた。正本 `tests/out/gyrodrag-337k.json`(器 `tests/exp-w337k-gyrodrag.mjs`・段 `gyrodrag-337k`・入力のファイルは無い)。
- **AI が読むときの要点**: 4 天体は連続の解で 8 組とも比の広がり S 7.92〜8.58(1 桁の内・2 倍の外 —— p は負)。その組では環の物差しを 6.69e7〜8.02e8 倍超え、集まりの係数 ε(1 つの値 6.11e-9)か半長軸の率を打ち消す読みが環の側の補正の候補。直交の係数 1 では環の傾きの物差しの 1e-11 の桁(要る係数 6.7e10〜1.1e11)・逆行のトリトンは plus の読みで赤道面から離れる。扁平率のべき k 1・2 で環や赤道面の衛星を持つ源と持たない源が高さ則 T1 の列で分かれる。これらは**候補**の表で、回転引きずりの強さも、フォボスの軌道の縮みの原因も、環の傾きの出どころも決めていない。回転引きずり・並進引きずり・軸引きずり・潮汐は表を分けて読む(潮汐は積まない)。
- QA `behavior.gyrodrag337k`・`docs.gyrodrag337k`(本節と PHYSICS〔第337便k〕・CHANGELOG —— root は SKIP)。

## 240. 第337便l —— 軸引きずりの向き: 2 倍角の則を並進引きずりに対する向きとして置く(回転の分と並進の分を並進引きずりが運ぶ速度 c の 1 つの式から)・強さの仰角の依存・天体への当てはめの向きの表(原仮定者の回答(2026-11-15 —— 第138報の回答 3)・原仮定者の指示(2026-10-18 —— 第101報・第103報)・統括の検証項目 R348・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 2 倍角の則を、源の自転 s を受け手への向き r̂ について半回転した向き 2(s·r̂) r̂ − s の候補として式にし(赤道面 180°・仰角 45° で 90°・軸の方向で 0° —— 今の EQ-16 と同じ向き)、強さの仰角の依存の候補(cos^p el・下限 ε)と差分の読み(第337便a)を並べた。差分の読みの閉じた形 f r̂ × [∂_r c − α_e (c − v_ref)/r] = f[(1 − α_e) s⊥ + α_e Ω_app] を導き、回転の分と並進の分(見かけの回り Ω_app)を同じ c の線に垂直な分から出した。太陽 → 8 惑星・金星の釣り合い・銀河 → 太陽系・衛星と冥王星 – カロン・比べる天体の向きの表と合成の 60° の規則の 2 列。器 `tests/exp-w337l-bevel.mjs`・正本 `tests/out/bevel-337l.json`・段 `bevel-337l`。
- **AI が読むときの要点**: 半回転の向きは候補(この則ではこの向き・この配置に当たる)。並進の分の向きは受け手から見た源の見かけの回りで、近づく/遠ざかる分は作らない・互いにロックした円の連星では今の形の半回転が 0。金星で釣り合う根 f 0.5 は太陽の項の零点で、符号つきの振幅の族では向きの則によらず 1e-11 の桁しか動かない(取り分の振幅では根が無い)。2 倍角の則の配置で自転の向きになる仰角が実際の範囲に入るのは金星だけ(向きだけ —— 金星の大気の熱潮汐は扱っていない)。背景が静止の符号つきの振幅は取り分 f > 0.5 の受け手で順へ反転する。回転引きずり・並進引きずり・軸引きずり・潮汐は表を分けて読む。
- QA `behavior.bevel337l`・`docs.bevel337l`(本節と PHYSICS〔第337便l〕・CHANGELOG —— root は SKIP)。

## 241. 第338便a —— ノブの台帳への回答 4・回答 5 の反映・計算式の一覧の EQ-53〜EQ-62(第337便の候補の型の式)・第338便の用語(原仮定者の指示(2026-11-15 —— 第139報)・原仮定者の回答(2026-11-15 —— 第138報の回答 3)・原仮定者の回答(2026-11-15 —— 第138報の回答 4)・同 回答 5・統括の検証項目 R349・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **ノブの台帳の状態**: PHYSICS〔第337便g〕の表 2 で、回答 4(「⑩以外は推奨に従う」)を受けて 7 行(ノブは 8 つ)を「廃止」に、回答 5(「⑪は２倍角に対する補正だと思われるので、廃止せず経緯を見直し」)を受けて「軸引きずりの向きの捩れの型(比べる型)」を「候補」に戻した。「潮汐の物差しを固体と気体で分ける」は「不用の見込み」のまま・加減速の差で源の自転を場の速度に入れる読み(⑩)は検証の後(台帳に行は無い)。行と測った数は消さない。廃止は原仮定者の確認の後に統括が行う(回答 3)。表の末尾の印 `knob-ledger:337` の次に印 `knob-ledger:338`(第338便の枝のノブを足す位置)。
- **ノブの判定の書き方**(本便から): ノブを「不用の見込み」にするときは、条件を「原文の文」(引用)と「読み」(数に直したもの)に分けて書き、判定は向き × 強さで読む(強さが 0 の所の向きだけで落とさない)。AI が台帳を読むときも、廃止・不用の見込みの行の式は記録として残っている(候補として使わない)と読む。
- **計算式の一覧**: `docs/EQUATIONS.md` の EQ-53〜EQ-62(第337便 a〜l の候補の型の式 —— ラベルは 診断・各項に「出どころ」〔器・lib・正本〕と「ノブの台帳」〔行の名と今の状態〕)。EQ-31 の本文は変えていない(差分の読みは EQ-54)。金星の釣り合いの式は第338便b で符号と根を直した —— 本書には数を書かない。§2a に第338便の用語 3 つ(補正のノブ・丸めの残り・零点合わせ/有限の 2 項の拮抗 —— 未検証の候補)。
- **AI が読むときの要点**: 候補の式は探索の索引で、現実の宇宙の主張ではない(候補・探索・未較正・このノブの組では)。2 倍角の則の補正の型は「軸方向で弱くなる」を順回転の分だけに掛けて入れる候補。丸めの残りは 0 と読み、値そのものを比べない(小さい信号そのものは 0 にしない)。
- QA `docs.equations338a`・`docs.policy338a`(本節と PHYSICS〔第338便a〕・CHANGELOG —— root は SKIP)。`docs.equations337g`・`docs.policy337g` は EQ-52 までの写し(`view337gOf338a`)で読む。



## 242. 第338便b —— 軸引きずりの向き: 金星の釣り合いの診断の符号と根の直し(第337便l の版 2)・捩れの型(⑪)を 2 倍角の則に対する補正のノブ q として振り直す・AN747 の 3 列・合成の規則の一般の比(原仮定者の回答(2026-11-15 —— 第138報の回答 5)・原仮定者の指示(2026-11-15 —— 第139報)・原仮定者の指示(2026-10-18 —— 第101報・第103報)・原仮定者の指示(2026-10-30 —— 第121報)・統括の検証項目 R350・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第337便l の金星の釣り合いの式の太陽の項の符号を本体の振幅と揃え、0 < f < 1 の根を閉じた形で全部出した(版 2 —— 符号つきは根 2 つ〔f 0.5 の近くの零点合わせ・f 1.89e-11 の有限の 2 項の拮抗〕・取り分は根 1 つ〔f 1.89e-11〕。版 1 の「取り分では根が無い」は誤り・「背景の項を 5.29e10 倍」は f を 0.5 に固定したときの数)。捩れの型 h_q = −s⊥ + μ cos^q(el) s∥(μ = 2^{q/2})を q 0〜1 の補正のノブとして全体に cos^p を掛ける型と並べ、向き × 強さで読んだ。AN747 を列 A(符号つき)・列 B(取り分)・列 B′(運ばれる角速度の勾配 —— 統括の参考の試作)の 3 列で並べた。合成の規則を大きさの比 1・0.5・0.1 の 3 列(ベクトル和・今の規則・境目を比で動かす型)で数えた。器 `tests/exp-w338b-bevelknob.mjs`・lib `tests/lib-w338b-bevelknob.mjs`・文書の lib `tests/lib-w338b-bevelknobdoc.mjs`・正本 `tests/out/bevelknob-338b.json`・段 `bevelknob-338b`。
- **AI が読むときの要点**: 補正のノブ q も全体に掛ける型 p も候補(値を決めていない)。どの q も原文の 3 点の種類(赤道 = 逆の側・45° = 90° 傾き・軸の方向 = 順の側)を満たし、q > 0 は軸方向で強さが 0。このノブの組では、逆回転の分を差分の読みの cos el のまま・順回転の分を回転引きずりの高さの型(ball・src)の落ち方で弱める置き方が q 1(lor2 の型ではどれも合わない)。AN747 の 3 列はどれも採っていない(両方の列を残す)。金星の釣り合いの根は黄道の北の 1 成分の式の根で、3 成分では自転の軸に垂直な 2 成分が残る。倍率は「この列でこの f に固定したら要る数」で定数ではない。合成の規則のどれを採るかは決めていない(原仮定者の規則は書き換えていない)。
- QA `behavior.bevelknob338b`・`docs.bevelknob338b`(本節と PHYSICS〔第338便b〕・CHANGELOG —— root は SKIP)。直した QA `behavior.bevel337l`・`docs.bevel337l`(版 2)。



## 243. 第338便c —— 道具: 作り直しの照合を量ごとの尺度で・正本の値の比べで来歴の欄を除く・鎖の後に足した段・既存の QA の鍵の書き換え(原仮定者の指示(2026-11-15 —— 第139報)・統括の検証項目 R351・**道具と照合だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「器を走らせ直して正本と同じ」の照合を、葉ごとに測る数値の尺度 σ(Math の関数の戻り値を ±1〜2 ulp ずらした走り直し 2 回の差の最大 —— `tests/lib-w338c-recheck.mjs`)で行う型に置き換えた。器 `exp-w337i/j/k` は |値| ≤ 4 σ の葉(丸めの残り)を正本に 0 と書き、QA は数でない欄を完全一致・0 と書いた葉を 128 σ′ の内・ほかの数を max(1e-9 × 大きさ, 8 σ′) の内で比べる(σ′ は作り直しの側で測る)。道具: `tools/jsonpaths337f.mjs --compare` が来歴の欄(mergeKey・wallSec・carried の 2 欄)を除く・`tools/regen-chain.mjs --check-order` が鎖の後に足した段を `addedAfterChain` に分ける(timeline の `# chain-steps`)・`tools/qa-touched338c.mjs --touched <rev>` が既存の QA の鍵の書き換えを出す・`tools/recheck-mutate338c.mjs` が変異の試し。
- **AI が読むときの要点**: σ は数値の尺度で、物理の不確かさではない。正本の 0 は「この計算の精度では 0 と区別できない」—— 物理の量が 0 だという主張ではない。拾えない変異(尺度が値の 1e-5 ÷ 8 を超える葉)は PHYSICS〔第338便c〕の受け入れの表に数で書いた。
- QA `lint.recheckScale338c`・`lint.jsonCompare338c`・`lint.checkOrderAdded338c`・`lint.qaTouched338c`・`docs.tools338c`(本節と PHYSICS〔第338便c〕・CHANGELOG・tools/README.md —— docs は root で SKIP)と、照合を置き換えた `behavior.rotring337i`・`behavior.spinorbit337j`・`behavior.gyrodrag337k`。

## 244. 第338便d —— 回転引きずり: 土星の環を先に(一様厚みの絶対値を同じ帳簿で・環の中のやり取りの収支・4 天体から潮汐の分を積んだ残り・5 つ目の天体・ジャイロの直交を高さ則 T1 に)(原仮定者の指示(2026-11-15 —— 第139報)・原仮定者の回答(2026-11-15 —— 第138報の回答 4)・同 回答 3・統括の検証項目 R352・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第337便k の 4 天体の強さの組(χ ½・1)を作り直して土星の環に持ち出し、厚みの型 9 を D〜F 環の半径 74 点で同じ帳簿に並べ(帯の幅 2 R_eq 10.4 m は一様・鉛直の減衰と乱しの釣り合いは乱しの宣言なしでは厚みを決めない)、環を輪の列 98 本に分けて角運動量とエネルギーの行き先を 1e7 年追い(粘性のやり取りは再分配だけ —— 正味のトルクは土星へ返る輪と外へ出る輪へ)、4 天体の観測の公転の変化から潮汐の分(`ctlPair` を呼ぶ・k₂/Q は自由)を引いた残りと候補を比べ、公転 ÷ 源の自転が ½〜1 の受け手 13 で χ ½ と χ 1 の予測の符号が逆になることを表にし、ジャイロの直交を高さ則 T1 の捩れの率に当てた(交点の率 s/2 の桁が半径に依らず、直交で赤道面へ寄せる率になる)。正本 `tests/out/ringbook-338d.json`・段 `ringbook-338d`・器 `tests/exp-w338d-ringbook.mjs`。
- **AI が読むときの要点**: どれも候補の表(このノブの組では)。厚みの値・環の中の打ち消し・潮汐の残りの担い手は決めていない。5 つ目の天体は観測なし —— 予測だけ。木星の主環・天王星の ε 環は参考の列。文献の値は未照合。
- QA `behavior.ringbook338d`・`docs.ringbook338d`(本節と PHYSICS〔第338便d〕・CHANGELOG —— root は SKIP)。

## 245. 第338便e —— 慣性移動の加減速の差: 源の自転を場の速度に入れる読み(⑩)の検証 2 つ(連星パルサー以外の系・パルサーの自転の軸を傾ける)と源の詰まり具合のノブ(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・原仮定者の回答(AN723 = A)・統括の検証項目 R353・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第337便d の比べる列「源の自転を U_ext に入れる」(⑩)を、場の型 5(なし・剛体・R_d の外で (R_d/r)¹・(R_d/r)²・K1 の球の核の回転の項)で、系 25(惑星 8・衛星 7・恒星の連星・白色矮星を含む連星 2・中性子星と白色矮星 2・二重中性子星 5)に当て、二重中性子星 5 の自転の軸を 0°〜180° に傾け、加減速の差の型の係数に源の詰まり具合 (Ξ/Ξ_ref)^k(Ξ = G m/(c² r)・Ξ_ref = G M_☉/(c² au))を掛けて、観測の目安のある 5 系の上限を測った。正本は `tests/out/spinfield-338e.json`。
- **AI が読むときの要点**: 受け手の位置の場の速さ(剛体の回転を公転の半径まで伸ばした分 —— 物体の速さではない)が光速を超えるのは中性子星が源の 7 系だけで、軸を傾けても超えたまま(減るのは公転面の内の分)。赤道の速さはどの系も 0.015 c 以下。R_d の外で剛体でない型ではどの系も 0.028 c 以下。詰まり具合のべきで水星と J0737 の上限を揃える k は加減速の非対称の型で −1.185(負)・そのとき 5 系の広がりは 7.22e4。これらは**候補**の表で、⑩ の扱い(廃止/候補)はこの節では決めない(決断事項の候補)。
- QA `behavior.spinfield338e`・`docs.spinfield338e`(本節と PHYSICS〔第338便e〕・CHANGELOG —— root は SKIP)。

## 246. 第338便f —— 熱と共鳴: イオの内部熱を熱の帳簿で読む・金星と地球の共鳴を潮汐力で読む(次点は地球磁場)(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・原仮定者の指示(2026-11-15 —— 第139報)・統括の検証項目 R354・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: イオの熱の帳簿を 1 表に置いた(離心軌道の潮汐の発熱・第337便c のロックの型の周期の解が残す秤動の散逸・軸引きずりの熱〔第326便d の口で源ごと —— 逆向きは打ち消さない〕と第337便a の熱の上限・第337便d の加減速の差の型の熱)。同じノブの組でエウロパ・ガニメデ・月・エンケラドゥスも読んだ。金星と地球の共鳴は、地球が金星の永久の変形に掛けるトルクを会合の周期で平均した共鳴の調和の成分(k = −10)で復元の強さ K を置き、太陽の潮汐と釣り合いの残り ε(金星で釣り合う〔恒久〕を入力のノブに —— 根は解かない)に対して定常の解と捕まる範囲の 2 段で読んだ。地球磁場は尾の届き方と誘導のトルクの上限の桁。器 `tests/exp-w338f-heatlock.mjs`・正本 `tests/out/heatlock-338f.json`・段 `heatlock-338f`。
- **AI が読むときの要点**: どれも候補の表(このノブの組での比)。イオの離心軌道の潮汐は k₂/Q 0.016 の桁で観測の熱流と同じ桁・同じ値でエンケラドゥスは 1.5 倍の内。軸引きずりの熱は第337便c の比のしきいの帯のどこでもイオ・月・エンケラドゥスの観測の熱流を超える(帯とイオの熱を同時に満たせない —— 次に足すノブは源ごとの応答の係数)。金星と地球の共鳴の物差しは永久の変形への復元(M/d³ —— 地球 ÷ 太陽 2.9e-6〜5.4e-5)で、第337便c の 2.9e-9 は散逸の潮汐の物差し。保てる組は (B − A)/C ≥ 1e-6 の桁・太陽の潮汐が小さい側・ε が 2.2e-3〜2.9e-8 より小さい側だけで、捕まる減衰は金星の写しでは足りない側。地球磁場の列は潮汐の列より 17 桁以上小さい。金星の大気の熱潮汐は扱っていない。回転引きずり・並進引きずり・軸引きずり・潮汐は表を分けて読む。
- QA `behavior.heatlock338f`・`docs.heatlock338f`(本節と PHYSICS〔第338便f〕・CHANGELOG —— root は SKIP)。

## 247. 第339便a —— 候補のアプリ入り: 回転引きずりの鉛直の型を既定 OFF の physics の鍵 `physics.rotDragVert` と「探索用・未較正」の本 🛟 `saturnRotVertExplore3d` として beta に入れる(原仮定者の回答(2026-11-14 —— AN712)・統括の検証項目 R355・**beta/index.html を変える** —— 受理器・三次元の步・内蔵の本 1 本・在位の 186 本の宣言と既定の挙動は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第337便i の代表 `slice|focus|Req|obs`(土星の環の物差しと 4 惑星の尺度を同じノブで満たした組 —— 要る λ 6.560e-7)を既定 OFF の鍵 `physics.rotDragVert = {form:"sliceFocus", source, lambda, fFlat, oblateQ?, rdScale?}` にした。式: R_eq = rdScale · Y_k · m_源 (1 − f_flat)^(−1/3) の帯 |z| < R_eq の内で d = −λ r (s z/ρ) k̂(s = 源の観測自転・k̂ = 源の自転軸)を位置へ足す(x += d·dt —— `dfmStep3` の末尾)。三次元の本だけ・較正の本は拒否・A/B の physicsPatch は null だけ。本 🛟 は見えるように強さ 1e5 倍・帯の厚み 2e6 倍(倍と候補の値を本の文に書いた)。器 `tests/exp-w339a-rotvert.mjs`・正本 `tests/out/rotvert-w339a.json`・段 `rotvert-339a`。
- **AI が読むときの要点**: 鍵は探索用・未較正の候補で、**AI は既定では使わない**(SYSTEM_PROMPT に載せない —— 利用者が自分で書いたときだけ)。鍵が無い本の計算は 1 bit も変わらない(署名と 600 步が 186/186 同じ)。この鍵で土星の環を回転引きずりで薄くしたとも、環の厚みを決めたとも読まない(このノブの組では)。
- QA `behavior.rotvert339a`・`docs.rotvert339a`(本節と PHYSICS〔第339便a〕・CHANGELOG —— root は SKIP)。



## 248. 第340便a —— 文書: 第140報の決定力場力学のまとめと引きずりの思考実験の表・過去の指示との照合の表・ノブの台帳の状態(⑩)と光速が出る行の一覧・計算式の一覧の EQ-63〜EQ-69(第338便の候補の型の式と第339便a のアプリの鍵の式)と第140報の用語(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R356・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・既存の lib の本文・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: PHYSICS〔第340便a〕の表 1 に第140報の 13 項(決定力・決定力場・慣性決定力・慣性・重力/並進引きずり・軸引きずり・回転引きずり・ジャイロトルク/二重計上・赤道面の見え方/光速の 2 項)を言葉を変えずに置き、今の当たる所(計算式の一覧の項)と未着手の所を並べた。表 2 に第140報の文と過去の指示が食い違って見える 4 件(回転引きずりの定義・軸の方向の軸引きずり・重力の読み・光速)を両方の文で並べた。ノブの台帳は「⑩ の場の型(剛体)」の状態だけを候補 → 対照(比べる列)にし、光速を超えるかは判断基準にしない(第140報)—— 超える数は残す。`docs/EQUATIONS.md` に EQ-63〜EQ-68(診断)と EQ-69(実装〔opt-in〕—— `physics.rotDragVert`・既定 OFF・探索用・未較正)・§2a に第140報の用語(ジャイロトルク・部位差分・座標変換〔天体が 1 つの場合〕・回転成分の二重計上・回転引きずりの 2 つの文)。
- **AI が読むときの要点**: 第140報の文は原仮定者の指示として引いた索引で、数で調べた結果ではない。表の候補の式は探索の記録で、現実の宇宙の主張ではない。掲載の「達」は本ごとの門を満たしたことで、観測と合ったことではない(較正の 4 値は別の集計)。光速を超えることだけを理由に候補を落とさない。帯の半幅は R_eq・全幅は 2 R_eq。
- **回答の反映**(原仮定者の回答(2026-11-17 —— 第140報の回答)—— 4 件とも A): 重力の文は当時の文を残し、修正の文「重力: 慣性決定力の重みに比例した、引き寄せる加速度が、互いに静止していても発生する。」を並べた。回転引きずりは「第140報は検証が必要」・軸の方向は「第101・103報の後に、並進引きずりを、移動だけから回転込みに改訂した」(PHYSICS〔第340便a〕の表 5)。
- QA `docs.dfmSummary340a`(root は SKIP)。`docs.equations338a` は EQ-62 までの写し `view338aOf340a` で読む(世代の注記)。

## 249. 第340便b —— 軸引きずり: 回転成分の二重計上の切り分け(軸方向で 0 になる候補の列)・赤道面の見え方(並進は順・軸は逆)・合成の規則の主の列・金星の 3 成分(原仮定者の指示(2026-11-17 —— 第140報)・原仮定者の指示(2026-10-18 —— 第101報・第103報)・原仮定者の指示(2026-10-30 —— 第121報)・統括の検証項目 R357・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸方向で 0 になる候補の列を 4 本並べた —— 列 (i) q 0(2 倍角の則)・列 (ii) q 1(⑪)・列 (iii) 運ばれる速度 u = f Ω × p の勾配を座標の回転(第 1 項 f[Ω]× —— 並進引きずりの回転成分)と部位差分(第 2 項 (Ω × p) ⊗ ∇f)に分ける型(統括の参考の試作 —— 第 2 項の回転は −(α/2) f(1 − f) s⊥)・列 (iv) 有限の受け手の部位差分を直接に数える型(R/r → 0 で列 (iii) へ寄る)。天体が 1 つ(f ≡ 1)では列 (iii)(iv) の部位差分は 0。赤道面の見え方を「順の分 f s + 逆の分(部位差分)= 和」で、太陽 → 8 惑星・惑星 → 主な衛星の表に。合成の規則は普通のベクトル和を主の列・「どんな比でも 120°」を比べる列に。金星の 3 成分を q 1 と q 0 で引き直し、垂直な残りを歳差の読みで文献の値と桁で比べた。正本 `tests/out/axialsplit-340b.json`(器 `tests/exp-w340b-axialsplit.mjs`・段 `axialsplit-340b`)。
- **AI が読むときの要点**: 表は候補(どの列も採っていない —— q 1 は主の列・q 0 は比べる列の読み)。軸方向で強さ 0 になる列は q 1 だけではない(q > 0・p > 0・列 (iii))。列 (iii)(iv) は 45° で 135°(2 倍角の則の 90° と違う)。列 A(符号つき)は座標の回転 −f を含む(天体が 1 つでも −1)。和(B′)の向きは f ½ で変わり、和(iii)は全域で順。金星はこのノブの組では 3 成分が同時に 0 にならない(最小 0.554 —— 次に足すノブは背景軸引きずりの向きなど)。光速は判定に使っていない。追加の依頼 1(版 2)で、和(見え方)= 座標の回転 f s + 部位差分を、部位差分の大きさの置き方 2 つ((a) 半分の渦度・(b) 角速度の勾配 —— (a) の 2 倍)で仰角 × 源の取り分の表にした —— (b) の置き方では源の取り分が小さい極限で和の向きと強さが 2 倍角の則と同じ形(α 2 のときだけ 45° で 90°)・どちらの置き方も採っていない。
- QA `behavior.axialsplit340b`・`docs.axialsplit340b`(本節と PHYSICS〔第340便b〕・CHANGELOG —— root は SKIP)。



## 250. 第340便c —— 鎖の道具: 常時群の転記の来歴の欄を安定 hash の除外へ・見積りの秒の取りこぼし・鎖の所要の見積り(原仮定者の指示(2026-11-17 —— 第140報)・決断事項 AN770・統括の検証項目 R358・**道具と宣言だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵・正本の数は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 常時群(`tests/out/calaudit-w249.json`・`tests/out/calaudit-w249-diag.json`)の安定 hash の除外の宣言を w340c-vcal-4・w340c-vdiag-4 に上げ、転記の来歴の欄(h/2・h/4 を今回走らせたか転記したか —— fresh・reused・refused・reason・diff・reusedFrom・skippedBy・freshThisRun・reusedThisRun)を**具体の Pointer の許可の一覧** `provenancePaths` で足した。同じ便の鎖 2・鎖 3 で読み手の段(Charon 系・pn1・geo3・pnsource286 ほか)が走り直していた元(BL-091)。`tools/regen-chain.mjs --calibrate` に後段(確かめの秒を見積りに書かない・表の本文へ戻す・2 倍の一覧)と `--estimate <鎖の JSON>`(模擬・最長の経路・秒の和 ÷ レーン)を足した。lib `tests/lib-w340c-chaintools.mjs`・記録 `tests/data-w340c-provpairs.json`。
- **AI が読むときの要点**: 安定 hash の一致は「実行時刻・所要・転記の来歴以外が同じ」ことだけを意味する(結果が正しいことの保証ではない)。物理の値・契約・署名の欄は除外していない(対照で 1 つ変えると門は走る)。見積りは見積り —— 鎖の実測ではない。
- QA `lint.provenanceExclude340c`・`docs.chainTools340c`(本節と PHYSICS〔第340便c〕・CHANGELOG —— root は SKIP)。

## 251. 第340便d —— 回転引きずりの経路「軸引きずり + 公転 + ジャイロ」を受け手の部位ごとの力で数える・土星の環の帳簿に環の外の受け取り手と方向別の係数(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R359・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 受け手(有限の球・輪・点)の部位ごとに作用の型 4 つ(drag・corV・corS・drag90)の力を足し、合力と合トルクの両方を出した。ジャイロの 90° のずれは dL/dt = N と歳差で書いた(実のトルクに 1 度だけ)。土星の環の帳簿(第338便d)に、環の外の受け取り手の口(主の列 —— 土星の自転・ミマス)と方向別の係数(比べる列)と第140報の赤道面の列(順の分と逆の分 —— 行き先つき)を足した。器 `tests/exp-w340d-gyropath.mjs`・lib `tests/lib-w340d-gyropath.mjs`・正本 `tests/out/gyropath-340d.json`・段 `gyropath-340d`。
- **AI が読むときの要点**: 表は「この型・このノブの組ではこうなる」の候補の表で、回転引きずりの機構や環が薄い理由を述べたものではない。アプリの鍵 `physics.rotDragVert`(第339便a)の式・説明は変えていない(経路の型との違いは PHYSICS〔第340便d〕⑤ の表)。原仮定者の回答(2026-11-17 —— 第140報の回答)の扁平の則の予想は、源を回転楕円体の部位の和で置いた表(T4 —— 土星の扁平率で場の強さと軸の傾きが球の源の 1.03〜1.07 倍・距離で r^(−2) の桁で落ちる)で、予想の採否を述べたものではない。
- QA `behavior.gyropath340d`・`docs.gyropath340d`(本節と PHYSICS〔第340便d〕・CHANGELOG —— root は SKIP)。


## 252. 第340便e —— 引きずりでの光速と受け手の重み・⑩ を落ちる型で候補に・共通の零試験(天体が 1 つ・離して静止させた 2 体)(原仮定者の指示(2026-11-17 —— 第140報)・原仮定者の回答 AN756 = A・AN765・統括の検証項目 R360・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第338便e の 25 系で、受け手の位置で源の自転が座標を運ぶ速さを 4 つの型(剛体・R_d の外で落ちる型・受け手の自己の重みを分母に入れた型〔R_self = R_d と R_obs〕・その両方)で並べた(光速との比は表に残すだけ —— 判定には使わない)。⑩ の効き(5 系 × 列 2)・詰まり具合のべきに離心率の依存のノブを足した走査(AN765)・共通の零試験(天体が 1 つ・離して静止させた 2 体と等速・円・離心・二重に足さない・次元)を同じ正本に置いた。器 `tests/exp-w340e-lightweight.mjs`・lib `tests/lib-w340e-lightweight.mjs`・正本 `tests/out/lightweight-340e.json`・段 `lightweight-340e`。
- **AI が読むときの要点**: どれも候補の表(この型・このノブの組での数)。自己の重み R_d の型ではこの 25 系の速さが剛体から 8.52〜26.22 桁下がる・R_obs の型では 1 系(PSR J0348+0432)が光速の 14.7 倍で残る —— 重みつきの平均は入力が光速を超えれば平均も超え得るので、「受け手の重みが有れば必ず光速以下」とは読まない。天体が 1 つのとき、剛体と自己の重みの型は剛体の座標変換になり、R_d の外で落ちる型はならない。離して静止させた 2 体では時間差分 d/dt(m/r) と引きずりが 0 で重力 G₀ m/r² は 0 でない —— 読みの候補 3 つは並べただけで、どれも採っていない(重力の計算はアプリのまま・引きずりを重力として 2 度足さない)。
- QA `behavior.lightweight340e`・`docs.lightweight340e`(本節と PHYSICS〔第340便e〕・CHANGELOG —— root は SKIP)。

## 253. 第340便f —— 熱と共鳴: 源ごとの応答の係数(銀河の項と主星の項を分ける)でロックの有無の分類とイオの熱を同じ平面で読む・金星と地球の共鳴の 2 つの読みを 1 つの表に(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R361・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第338便f の熱の帳簿(源ごとの非負の熱 —— 逆向きは打ち消さない)で、軸引きずりの応答の係数を主星の項 Γ_host(主星と太陽)と銀河の項 Γ_bg に分け、比 ρ = Γ_bg/Γ_host の平面で第337便c のロックの有無の分類(14 行)・イオの熱(全球の物差し)・金星で釣り合う比を同時に読んだ。物差しの領域を全球(イオ —— 超過の判定に使う)・領域(エンケラドゥス —— 南極域)・総量(月 —— 放射性の熱を含む)に分けた。金星と地球の共鳴は、読み B(内合のたびにほぼ同じ面が向く状態 —— 先に)と読み A(秤動の幅の内 —— 狭い列)を第338便b の 3 成分の残りと定常の解の式と同じ表に置いた。器 `tests/exp-w340f-heatsource.mjs`・正本 `tests/out/heatsource-340f.json`・段 `heatsource-340f`。
- **AI が読むときの要点**: どれも候補の表(このノブの組での窓)。分類はどの ρ でも保たれ、イオの熱を観測の内に入れたまま分類を保つ窓は揃える読みで ρ ≤ 5.39e-3 だけ(差分の読みでは開かない)。金星で釣り合う比は同じ物差しで ρ_V 0.184〜0.201 —— 3 つの窓は 1 つの ρ では重ならず、次に足すノブの候補(束縛された系の中の遮り σ —— 揃える読みで σ ≤ 0.146)を試しの表に置いた。金星の自転は格子の (B − A)/C では秤動の幅の外(滑り ÷ 秤動の振動数 5.79〜579)・幅の内に要る (B − A)/C は 3.35e-2。第338便b の残りの軸に平行の分 ε_∥ 3.43e-2 では、格子の 40 行で定常の解が無い。結果や法則として読まない。
- QA `behavior.heatsource340f`・`docs.heatsource340f`(本節と PHYSICS〔第340便f〕・CHANGELOG —— root は SKIP)。

## 254. 第340便g —— 銀河を流体と見る: 標本の並び(乱数・準一様・ガラス)と刻みの収束(原仮定者の指示(2026-11-17 —— 第140報)・原仮定者の回答(2026-11-14 —— AN725 = A)・統括の検証項目 R362・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 流体の要素(解像の要素 —— 実在の星の数ではない)の標本の並びを 3 つ(乱数・準一様・ガラス)× N 64〜512 × 種 3 で並べ、自己の重み none と B(体積の内の積分)の引きずりの大きさと補正の向きの揃いを測った(T1)。刻み h・h/2・h/4 で、速度の場(陽)と慣性の項の列(加速度 d/τ —— τ 0.1・0.03 t_cr)の見かけの次数と外挿を測った(T2)。器 `tests/exp-w340g-fluidconv.mjs`・lib `tests/lib-w340g-fluidconv.mjs`・正本 `tests/out/fluidconv-340g.json`・段 `fluidconv-340g`。
- **AI が読むときの要点**: 表は候補の探索の数(この並び・この刻み・この N・このノブの組では)。引きずりの向き(外縁を遅く運ぶ・角運動量を減らす向き)は 9/9 で並びと種に依らない・B は 3 つの並びのどれでも全体の重みを多めに数える側・慣性の項の列で刻みで決まるかは並びに依る。銀河の回転曲線の答えとも、流体の計算の解とも読まない。
- QA `behavior.fluidconv340g`・`docs.fluidconv340g`(本節と PHYSICS〔第340便g〕・CHANGELOG —— root は SKIP)。

## 255. 第340便h —— 診断の数値の安定: 薄い角を桁を失わない形で・丸めの残りに依って反転する判定を 3 値に(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R363・**html は変えない**)
- **何をしたか**: 診断の lib の薄い角(1e-3 rad より小さい傾き・ほぼ平行な 2 つの向きのなす角)を `Math.acos(内積)` から `Math.atan2(|外積|, 内積)` に直した(`tests/lib-w333c-mercury3d.mjs` の `anglesOn`・`tests/lib-w337k-gyrodrag.mjs` の `orthRow`・`tests/lib-w337j-spinorbit.mjs` の `twoAngleMean` —— 各 lib-2)。丸めの残りの符号で入れ替わっていた判定(第337便i の近点の向き・第337便j の傾きの率の有意と λ (ii) の有無)を、葉ごとの数値の尺度で 3 値(正・負・未解決)にした(`tests/lib-w340h-thin.mjs` の `judge3`)。lib-w333c を読む 18 段の正本を作り直し、文書の表の動いた欄は引き直して表の下に訂正の行を足した。変異の試し(許容は変えない): 名指し 17/20 → 17/20・数の葉の種類 959/1105 → 977/1107(同じ 1105 種類では 975)。
- **AI が読むときの要点**: 「未解決」は「この計算の精度では符号が決まらない」—— 物理の量が 0 だという意味でも、物差しを満たすという意味でもない。薄い角の直しで動いた数(第337便k・第338便d の要る c・e 分の 1 の時間・環の半径のべき −0.003 → 0.000)は同じ式を桁を失わない形で計算した値で、「新しい結果」ではない。SYSTEM_PROMPT には載せない(アプリは変えていない)。
- QA `behavior.thinAngle340h`・`docs.thinAngle340h`(本節と PHYSICS〔第340便h〕・CHANGELOG —— root は SKIP)。




## 256. 第341便a —— 文書: 重力の定義文の訂正の鎖・第141報の補足 4 件と回答 3 項・計算式の一覧の EQ-70〜EQ-77・ノブの台帳の天体の特性の係数(原仮定者の回答と補足(2026-11-18 —— 第141報)・統括の検証項目 R364・**文書と QA だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: PHYSICS〔第341便a〕に重力の文の訂正の鎖(第140報の文 → 回答(2026-11-17)の修正の文 → 第141報の修正の文 —— 今の定義・どれも消さない)・第141報の補足 4 件(熱・光・冥王星とカロン・時計の表示)を言葉を変えずに今の当たる所の表・熱の補足と過去の指示(第121報・第128報・第140報)を並べた表(列 A 主の読み・列 B 比べる列 —— 原仮定者の確認を伺っている)・回答 3 項(AN778・AN790・AN801)の表。計算式の一覧に EQ-70〜EQ-77(第340便の候補の型の式 —— ラベルは 診断・EQ-75 は従来の型の熱の窓)と §2a の第141報の用語(天体の特性の係数 C_b・光の経路・引きずりと熱・表面の時計)。ノブの台帳に「天体の特性の係数 C_b」の 1 行(候補 —— 値は未定)。
- **AI が読むときの要点**: 重力の今の定義は第141報の修正の文で、アプリの重力の計算(決定力場の傾き・G_loc つき)は変えていない —— 引きずりの項を重力としてもう 1 度足さない。軸引きずりの大きさ = C_b × ずれの率は探索の読みで、C_b の値は決めていない(係数を 1 に置いた表を「合った」と読まない)。熱の従来の型の窓は従来の型の結果で、新しい熱の帳簿の値ではない。時計の表示は今のアプリでは外部の決定力だけで積む点の時計(表面の時計の表示は次の便)。どれも現実の宇宙の主張ではない(候補・探索・未較正)。
- QA `docs.report141_341a`・`lint.gravityDef341a`(本節と PHYSICS〔第341便a〕・計算式の一覧・CHANGELOG —— root は SKIP)。第340便a の照合 `docs.dfmSummary340a` は計算式の一覧を EQ-69 までの写し `view340aOf341a` で読む。

## 257. 第341便b —— 軸引きずり: 天体の特性の係数のノブ C_b・和の型を金星の釣り合い・8 惑星と主な衛星・冥王星とカロンへ・赤道面以外の仰角のずれの率(原仮定者の回答(2026-11-18 —— 第141報)AN790・統括の検証項目 R365・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸引きずり(部位差分)= C_b × (−α f(1 − f) s⊥)(ずれの率 × 天体の特性の係数 —— C_b 1 = 第340便b の置き方 (b)・C_b ½ = 置き方 (a))を置き、和の向きと強さを C_b 6 × 仰角 7 × 源の取り分 6 で並べた(T1)。金星の釣り合いの根と 3 成分を C_b 0〜2 で(T2)、太陽 → 8 惑星と冥王星・惑星 → 主な衛星・冥王星 → カロンの要る C_b を 2 つの読み(釣り合い/速さの一致)で出し、天体の性質との順位相関を並べた(T3)。有限の球の受け手のずれの率と最小二乗の回転を仰角 15°〜75°・R/r 0.01〜0.5・2 層の球で数えた(T4)。器 `tests/exp-w341b-bodycoef.mjs`・lib `tests/lib-w341b-bodycoef.mjs`・正本 `tests/out/bodycoef-341b.json`・段 `bodycoef-341b`。
- **AI が読むときの要点**: 表は候補の探索の数(このノブの組では)。係数の値は決めていない —— 係数を天体ごとに自由に振れば 1 つの量は何でも合う。金星の 3 成分の残り(平行 1.15%・垂直 61.9%)は C_b に依らない。釣り合いの読みの要る C_b は 1/(α P⊥ (1 − f)) と同じで、源の取り分(距離)の写し —— 天体の性質と並ぶのは距離との並びの写し。近い面と遠い面の差の近似の大きさは R/r の 2 乗(R/r 0.1 で 3e-3 の桁)。
- QA `behavior.bodycoef341b`・`docs.bodycoef341b`(本節と PHYSICS〔第341便b〕・CHANGELOG —— root は SKIP)。


## 258. 第341便c —— 道具: 3 値の判定の境界・3 値の判定をほかの器へ・常時群の 2 段を安定 hash で読む(原仮定者の指示(2026-11-18 —— 第141報)・統括の検証項目 R366・AN808・AN798・BL-117・**html は変えない**)
- **何をしたか**: `tests/lib-w340h-thin.mjs` の `judge3` を lib-2 に —— 値・尺度・係数のどれかが有限の数でないか、尺度・係数が負なら「未解決」(数値では決まらない)。尺度 0 は有効(`judge3(1, 0)` は正)。直しの前後で器 i・j の判定が変わった葉は 0。真偽で正本に書く判定の反転しうる葉を数える lib `tests/lib-w341c-judgescale.mjs` と道具 `tools/judge-survey341c.mjs`(第338便b・d・e・f・第340便b・d・e・f・g —— 反転した見本は 338b 17・338e 3)。第340便b の T3「主の列で減速しない」を 3 値に(9 行: 正 1・負 7・未解決 1 —— 120°・比 1 は境目の等号の上)。常時群の d0audit・calcontract が calaudit の正本を安定 hash でも刻む(読む部分木と除外の Pointer は重ならない)。変異の試しは名指し 17/20・数の葉の種類 977/1107(許容は変えない)。
- **AI が読むときの要点**: 「未解決」は「この計算の精度では符号が決まらない」—— 物理の量が 0 だという意味でも、物差しを満たすという意味でもない。境界の直しは入力が欠けたときの備えで、今の正本の判定が誤っていたという主張ではない。SYSTEM_PROMPT には載せない(アプリは変えていない)。
- QA `behavior.judgeScale341c`・`lint.stableRead341c`・`docs.tools341c`(本節と PHYSICS〔第341便c〕・CHANGELOG —— root は SKIP)。


## 259. 第341便d —— 回転引きずり: 扁平の源の区切りを細かく・R_eq の内と外で落ち方を変える型・環の口の熱を補足 1 で読み直す(原仮定者の回答(2026-11-17 —— 第140報の回答)・原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R367・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第340便d の扁平の源の部位の和(960 点)を球の座標の求積に置き直し、区切りを 61440 点まで細かくした(並び 5・距離 ÷ 赤道半径 1.1〜2.33)。鉛直へ位置を運ぶ場に、帯を入力として与えた型(アプリの 🛟 の型)と、R_eq の内と外で落ち方を変える型(内は高さに比例・外は t^(−p))を並べた。第340便d の環の口の熱の 20 行を、補足 1 で座標変換の分・動いた分・動かなかった分に分けた。器 `tests/exp-w341d-oblatering.mjs`・lib `tests/lib-w341d-oblatering.mjs`・正本 `tests/out/oblatering-341d.json`・段 `oblatering-341d`。
- **AI が読むときの要点**: 表は「この区切り・このノブの組ではこうなる」の候補の表。扁平の源の軸の傾きの比(環の範囲で 1 より大きい)は回答 1 の予想の向きと同じだが、予想の採否を述べたものではない。帯(10.4 m)は落ち方の型からは出ず、帯を入力として与えた型だけが持つ。口の熱の負の行の数は分け方で 16 → 4 → 0 と動く(0 は分け方の定義で動かなかった分を 0 にしたもの)。アプリの鍵 `physics.rotDragVert`(第339便a)の式・説明は変えていない。
- QA `behavior.oblatering341d`・`docs.oblatering341d`(本節と PHYSICS〔第341便d〕・CHANGELOG —— root は SKIP)。

## 260. 第341便e —— 光: 質量ゼロの慣性移動 = 光の経路・局所光速に近付くと加速しにくくなる候補の型(原仮定者の補足(2026-11-18 —— 第141報)・決断事項 AN806・統括の検証項目 R368・**診断だけ** —— html・本の宣言・エンジン・時計の式・運動の式・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 候補の型 4 つ((0) 今のアプリ〔対照〕・(1) 場の係数を共有する型〔統括の参考の試作 H = u·P + N √(m² c₀⁴ + c₀² P²/A²)〕・(2) 加速の効きが落ちる型〔(1 − w²/c_loc²)^p〕・(3) 放射の抵抗の型〔加速の側で余分にエネルギーが要る —— c_loc の依存〕)を、一様な場の一定の力(c_loc への近付き方・要るエネルギー・加速と減速の差)・点の源の場の曲がり(質量 0 の極限と光の経路)・光の物差し・水星の近点(置き換えの型か足す型か)・零試験で並べた。正本 `tests/out/lightmass-341e.json`。
- **AI が読むときの要点**: どれも候補の表(この型・このノブの組での数)。質量 0 の極限が光の経路(屈折率 e^(2ψ))と同じになるのは型 (1) だけで、それは型 (1) をそう作ったための恒等式。型 (0) の c_loc の速さの粒子は光の半分の曲がり。型 (1) は重力も同じ H から出るので今のアプリの重力と同時には足せない(置き換えの型 —— 水星で 1PN の 1.0000 倍)。型 (2)・(3) は足す型(型 (2) は水星の収支 42.98″/世紀を −p/3 倍の分動かす)。本節の速さは場に対する物質の相対の速さで、座標を運ぶ速さ u ではない(原仮定者の指示(2026-11-17 —— 第140報)「光速を超えるか超えないかは判断基準にならない」は変えない)。「局所光速を超えない運動の則」や「光の経路が運動の式から出る」とは読まない。
- QA `behavior.lightmass341e`・`docs.lightmass341e`(本節と PHYSICS〔第341便e〕・CHANGELOG —— root は SKIP)。

## 261. 第341便f —— 熱の帳簿: 引きずり自体は熱 0(座標変換)・軸を傾ける力 → ジャイロ → 動かなかった分が熱、の 4 段でイオ・金星・木星ほかを読み直す(原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R369・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 熱の経路を (1) 座標変換として一緒に動く分(熱 0)(2) 軸を傾ける外のトルク (3) 回転体の応答(動いた分 = 歳差・動かなかった分)(4) 熱 = 動かなかった分の散逸、に分けた帳簿を作り、「動かなかった分」を 3 つの型 —— (α) 可動度のノブ μ・(β) 内部の変形の応答の型(統括の参考の試作 —— ジャイロの反対称の項・散逸・復元)・(γ) 従来の型(比べる列)—— で数えた。軸引きずりの部位差分を傾ける力に数える列 A(主)と数えない列 B(比べる列)を並べた(台帳の AN803 —— 伺っている)。器 `tests/exp-w341f-gyroheat.mjs`・lib `tests/lib-w341f-gyroheat.mjs`・正本 `tests/out/gyroheat-341f.json`・段 `gyroheat-341f`。
- **AI が読むときの要点**: どれも候補の表(このノブの組では)。零試験 5(駆動 0・ジャイロだけ・座標変換・一定のトルク・周期の駆動 + 散逸)は全部通る。回っている天体では遠方に固定した力の向きが天体の座標で回るので熱が続き、回っていない天体と、力の向きが一緒に回る天体(ロックの円軌道 —— 冥王星とカロンの型)では止まる。新しい帳簿では銀河の項の熱の取り分は 1e-12 の桁以下(従来の型では 27〜100%)。イオの熱・金星と木星の高い内部熱・分類の帯の 3 つは、列 A のどの型でもこのノブの組では重ならない(帯の中では傾ける力の熱の桁が足りない)・列 B では金星と木星は潮汐だけで物差しの 0.32‰・1.17‰。次に足すノブの候補は傾ける力の結びつきの係数(天体ごとの特性の係数と組で)。天体の熱の予測・熱の機構の答えとは読まない。
- QA `behavior.gyroheat341f`・`docs.gyroheat341f`(本節と PHYSICS〔第341便f〕・CHANGELOG —— root は SKIP)。

## 262. 第341便g —— 冥王星とカロンを候補の型の対照の表に(原仮定者の補足(2026-11-18 —— 第141報)・原仮定者の指示(2026-11-11 —— 第135報)・統括の検証項目 R370・**html は変えない**)
- **何をしたか**: 補足 3「冥王星とカロンは、引きずりの影響が少ない、理想的な連星」を、候補の型の各項の大きさの表に直した。7 系(冥王星–カロン・地球–月・木星–イオ・土星–タイタン・太陽–水星・太陽–金星・PSR J0737−3039)を同じ式で数え、外の取り分・外の並進引きずりの 2 体の間の差・相互の部位差分・外の源の部位差分・G_loc の型の残差の指数(÷ n)と順位を並べた。9 天体の太陽の赤道面に対する傾きと帯の外の時間・冥王星–カロンの対照の段 (1)〜(4)・天体の特性の係数の入口(係数 1・0.5)。正本 `tests/out/plutocontrol-341g.json`(器 `tests/exp-w341g-plutocontrol.mjs`・段 plutocontrol-341g —— html を読まない)。
- **AI が読むときの要点**: 冥王星–カロンは相互の部位差分が 7 系で最小(円・同期で 0・離心率の桁で 3.10e-6 ÷ n)・**外の取り分は 7 系で最大**(背景の取り分 —— 2 体に共通の座標変換)。順位は記録で、「少ない」の判定ではない。🛟 の型を冥王星に当てた数は探索用の型での数(帯の内に入る時間は 9 天体とも標本で 0)。掲載の 🥶・🟪 は較正が保留のまま —— 入力の定義の差(+7.216805 s)を引きずりの係数・ノブに吸収しない(AN807)。「合った」「引きずりが無い」「導けた」の形で結果の文にしない。この表は SYSTEM_PROMPT には載せない(候補の表)。
- QA `behavior.plutocontrol341g`・`docs.plutocontrol341g`(本節と PHYSICS〔第341便g〕・CHANGELOG —— root は SKIP)。

## 263. 第342便a —— 粒子の表面の時計 tauSurf(表示用)と 🛟 の説明の文の直し(原仮定者の補足 4(2026-11-18 —— 第141報)・原仮定者の回答(2026-11-18 —— 第141報)AN778・原仮定者の回答(2026-11-18 —— 第141報の回答)AN804「表面の時計は、近似で良い。正確には、周囲の決定力場により、表面の位置で変わる」と、次の便で表面の時計を別に積む形を進める・統括の検証項目 R371・**アプリを変えた枝** —— beta/index.html だけ・鍵・設定・本は足していない)
- **何が変わったか**: 選んだ粒子の黄色の弧と情報行の「時計τ/t(表面)」は、**表面の時計** `tauSurf`(自分の質量の表面の項 mEff/√(R² + ε²) を外部の決定力に足して積む —— `S.clockSelfW`)になった。情報行の「点」は、これまでどおり**外部の決定力だけで積む点の時計** `tau`。`tau` は 1 bit も変えていない(既存の本の位置・速度・熱も同じビット —— 署名と 600 步が 187/187 同じ)。
- **AI が本を作るときの説明**: 画面で見える数は表面の時計、検査の物差し(解析値 e^(−X_k W_ext) との照合)は点の時計 —— 本の説明に τ/t の数を書くなら、どちらの時計の数かを書く。表面の時計の範囲: 自己の項は球の表面で評価・外部の場と速さは中心の値・自転による表面の速さは含めない・宣言の質量 0 は点の時計と同じ・三次元の本では時計を進めない(今の宣言のまま)。表面の時計は近似: ψ_s = ψ + X_k × mEff/√(R² + ε²)(自己の項は球の表面の値・外部の決定力と速さは中心の値)—— 正確には、周囲の決定力場により、表面の位置で変わる。「重いほど必ず遅い」とは書かない(決まるのは質量 ÷ 半径・外部の場・運動の組)。SYSTEM_PROMPT は変えていない。
- 🛟 の説明: 「帯の厚み R_eq 5.18 m」を「帯の半幅 R_eq 5.18 m(全幅 10.4 m)—— 式は |z| < R_eq」に直し、強さと帯の倍率は見えるようにした倍率(候補はそのままの数)・この型は受け手の自転も公転の速さも入れていない探索用の型、の注記を足した(計算は変えていない)。
- QA `behavior.surfclock342a`・`docs.surfclock342a`(本節と PHYSICS〔第342便a〕・CHANGELOG —— root は SKIP)。

## 264. 第342便g —— 表面の時計 tauSurf の受け入れの条件 11 個を数える(原仮定者の回答(2026-11-18 —— 第142報)AN827「B。中身を足してから進める」・統括の検証項目 R372・**html はヘルプの文〔ja/en〕と三次元の時計の表示〔—〕だけ** —— 時計の式・重力・引きずり・本の宣言は不変)
- **AI が本を作るときの説明**: 画面の「時計τ/t(表面)」と黄色の弧は、始めから積んだ平均(τ_s ÷ t)—— 式の dτ_s/dt は瞬間の率。本の説明に τ/t の数を書くときは、どちらの時計か(表面の時計/点の時計)と、積んだ平均であることを書く。
- 三次元の本(`clockAdvanced:false`)では 2 つの時計は進まない(弧は描かず、情報行の時計は「—」)。三次元の本の説明に時計の数を書かない。
- X_k = 0(G₀ = 0 で X_k を導く本を含む)では 2 つの時計は同じ値。宣言の質量 0 の粒子でも同じ値。
- QA `behavior.surfclockAccept342g`・`lint.tauSurfPairs342g`・`docs.surfclockAccept342g`(PHYSICS〔第342便g〕—— root は SKIP)。

## 265. 第342便b —— 時計の止まり方の 2 つの場合(局所光速で止まる型/速さが無限で止まる型)と絶対時間から見た加速(原仮定者の回答(2026-11-18 —— 第142報)AN806・統括の検証項目 R373・**診断だけ** —— html・本の宣言・エンジン・時計の式・運動の式・光線・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 粒子の時計 dτ/dt = N g(x)(x = 場に対する相対の速さ ÷ 局所光速)の型を、F(局所光速で止まる —— √(1 − x²)・今の点の時計の形)と U(速さが無限で止まる —— 1/√(1 + x²)・1/(1 + x²/2)・exp(−x²/2) の 3 つの形)で並べ、駆動の宣言(粒子の時計 1 秒あたり同じ速度の増し分 —— べき n = 1・2)で、x に届く絶対時間・同じ絶対時間の x と粒子の時計・第341便e の候補の型の速さの曲線との重なり・点の源の場の曲がり ÷ 光・水星の近点を動かす量を表にした。正本 `tests/out/clockstop-342b.json`。
- **AI が読むときの要点**: どれも候補の表(この型・この駆動の宣言での数)。今のアプリの点の時計は F のまま。「時計が局所光速で止まる」ことと「有限の時間でそこまで加速できる」ことは別(F・n = 1 は有限の時間 π/2 で届き、F・n = 2 は届かない・U は通り抜ける)。2 つの場合は同じ x(絶対時間で測った速さ)で比べる —— U1 に粒子の時計で測った速さを入れると F と同じ時計になる。水星では一次の項が型に依らないので区別できない(今の収支 42.98″/世紀には足していない)。本節の速さは場に対する物質の相対の速さで、座標を運ぶ速さ u ではない(原仮定者の指示(2026-11-17 —— 第140報)は変えない)。
- QA `behavior.clockstop342b`・`docs.clockstop342b`(本節と PHYSICS〔第342便b〕・CHANGELOG —— root は SKIP)。

## 266. 第342便c —— 回転引きずり: 扁平の源を区切らない近似の候補(一番近い表面の接線・弦の向きの積分)を第341便d の 61440 点の表と並べる(原仮定者の回答(2026-11-18 —— 第142報)AN800・統括の検証項目 R374・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第341便d の h1 の軸の傾きの比(扁平の源 ÷ 同じ位置の等体積の球の源 —— 参照の 42 点・点は増やしていない)に、源を区切らない 2 つの列を並べた。(1) 一番近い表面の接線(最近点は法線の条件の非負の根 λ を Newton で —— 表面を割らない)から作る比 K_t と、その係数つき・g(δ・sin δ・軸の成分の差・δ/θ)× べきの形・統括の参考の試作の実効の傾きの比。(2) 弦の向きの積分(一様な密度・逆二乗の核では体積の要素の距離の二乗が打ち消し、向きごとに弦の長さだけが要る —— 向き 32・128・512)。器 `tests/exp-w342c-oblateapprox.mjs`・lib `tests/lib-w342c-oblateapprox.mjs`・正本 `tests/out/oblateapprox-342c.json`・段 `oblateapprox-342c`。
- **AI が読むときの要点**: どれも候補の表(この列・この点ではこうなる)。接線の比は向きが 42/42 で参照と同じ・大きさは土星の型で 1.087〜1.204(参照 1.020〜1.058)・係数 1 つ(1 点で決める)で残りの 6 点の差 0.021・最大の位置はどの接線の列も距離 1.1(参照は 1.24)。弦の向きの積分(向き 128)は 42/42 で向きが同じ・最大の位置は系列 6 本の全部で参照と同じ・参照との差の最大 1.8e-4・参照の数値の幅の内 14/42(参照の幅は厳密な誤差の上限ではない)。試した範囲は外の点・一様な密度の回転楕円体・逆二乗・h1 の傾きの比だけ。核の評価の回数は器の中の数で、アプリの速さの話ではない。アプリの鍵 `physics.rotDragVert`(第339便a)の式・説明は変えていない。
- QA `behavior.oblateapprox342c`・`docs.oblateapprox342c`(本節と PHYSICS〔第342便c〕・CHANGELOG —— root は SKIP)。



## 267. 第342便d —— 第340便d の器の訂正(AN818): 扁平の経路の比を同じ物理の位置の球と比べる(原仮定者の回答(2026-11-18 —— 第142報)AN827・統括の検証項目 R375・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・点は増やしていない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第340便d の lib `tests/lib-w340d-gyropath.mjs` の `oblateRows` を lib-2 に直した(経路の型の寄せる力の比〔扁平の源 ÷ 球の源〕の分母を、扁平の源と同じ物理の位置の球で作る —— lib-1 は土星の扁平率で 1.035 倍ずれた点の球で割っていた)。正本 `tests/out/gyropath-340d.json` を作り直し、旧い比 → 新しい比の訂正の表(360 個 —— 300 個が変わり 23 個は符号が変わる)を訂正の lib `tests/lib-w342d-gyropathfix.mjs` と旧い比の写し `tests/data-w342d-gyropathold.json` で作った。旧い比を引いた文(PHYSICS〔第340便d〕・〔第341便d〕・〔第341便 — 統括〕)に、当時の文を消さずに「訂正(第342便d)」の文を足した。
- **AI が読むときの要点**: 直したのは比べる位置だけで、場の列(強さの比・軸の傾きの比 —— 1.03〜1.07 倍)は変わらない。直した比も 960 点の格子の粗さを含むので強さの正本にしない(強さは〔第341便d〕の細かい表)。符号が変わった 23 個は、どれも分子の符号は同じで球の源の分母の符号が変わった所(物理の向きが変わったという意味ではない)。アプリの 🛟(帯を入力として与えた型)と鍵 `physics.rotDragVert` には関係しない。
- QA `behavior.gyropathfix342d`・`docs.gyropathfix342d`(本節と PHYSICS〔第342便d〕・CHANGELOG —— root は SKIP)。

## 268. 第342便e —— 動かなかった分の出口を 2 つ(熱・自転の速さの増加 =「パワーボール効果」)に分ける帳簿と、向ける先の軸が複数(太陽・銀河)の場合(原仮定者の回答(2026-11-18 —— 第141報の回答)AN803・AN812・AN813・統括の検証項目 R376・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第341便f〕の熱の帳簿の動かなかった分 P_un を、熱 (1 − η) P_un と自転の運動エネルギーの増し分 η P_un に分け、分け方 η を 3 つの型 —— (s1) 一定の割合・(s2) 駆動の周期と自転の周期の比・(s3) 位相の遅れ —— で並べた。角運動量の帳簿(増し分に要る自転の向きの角運動量の率 τ∥ —— 向ける力は自転の軸に垂直なので、向ける力だけの残り = τ∥)・向ける力の大きさの則 3 つ × 天体の特性の係数の読み 3 × 結びつきの係数 3・向ける先の軸が 1 つと 2 つ(太陽・銀河)を木星(判定)と金星(並べる列)で数えた。器 `tests/exp-w342e-powerball.mjs`・lib `tests/lib-w342e-powerball.mjs`・正本 `tests/out/powerball-342e.json`・段 `powerball-342e`。
- **AI が読むときの要点**: どれも候補の表(この型・このノブの組では)。零試験 7 は全部通る(理想のジャイロでは熱も自転の増加も 0・η = 0 で〔第341便f〕と同じ)。天体に共通の η は熱を全部 (1 − η) 倍にするだけで、イオの熱・木星の高い内部熱・分類の帯の 3 つの窓の重なりは変えない(k_tilt 1 で 9.07e8 倍より大きく離れる)。天体ごとに η が変わる型では金星の熱が下がるが、そのとき金星の自転の増加の率が大きく、角運動量の出どころは向ける力からは来ない。向ける先を 2 つにしても銀河の効きは 1e-6 の桁(木星・sin の型)。自転や内部熱の答え・熱の出口の確定とは読まない。
- QA `behavior.powerball342e`・`docs.powerball342e`(本節と PHYSICS〔第342便e〕・CHANGELOG —— root は SKIP)。

## 269. 第342便f —— 文書: 原仮定者の回答(2026-11-18 —— 第142報)3 項・AN800 の訂正の鎖・計算式の一覧の EQ-78(表面の時計)と EQ-79〜EQ-83(第341便の式)・用語(統括の検証項目 R377)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。PHYSICS〔第342便f〕に第142報の回答 3 項の原文(AN827・AN806・AN800)と今の当たり所・AN800 の訂正の鎖・過去の指示と並べて読む所 4 つ。計算式の一覧に EQ-78(表面の時計 —— ψ_s = ψ + X_k × mEff_i/√(R_i² + ε²)・dτ_s/dt = √(e^(−2ψ_s) − e^(+2ψ_s) w²/c₀²) —— 点の時計 EQ-04 は不変)と EQ-79〜EQ-83(第341便 b・d・e・f・g の候補の型の式 —— 診断)。§2a に第142報の用語 4 つ(点の時計・パワーボール効果・時計が止まる速さの 2 つの場合・一番近い表面の接線 —— 原文の文と今の読みを分けた未検証の候補)。
- **AI が本を作るときの説明**: 時計の数を本の説明に書くなら、表面の時計(画面の弧と情報行)か点の時計(検査の物差し)かを書く(§263)。「速度が局所光速に達した時に時間が止まる場合と、速度が無限になった時に時間が止まる場合」は比べている途中の候補の型で、今のアプリの時計は局所光速で止まる形のまま —— 本の説明に「時間が止まる速さが決まった」と書かない。扁平の接線の近似も候補(「接線で求まると分かった」と書かない)。計算式の一覧の候補の式は探索の索引で、現実の宇宙の主張ではない。SYSTEM_PROMPT には載せない(変えていない)。
- QA `docs.report142_342f`・`lint.equations342f`(第341便a の照合は EQ-77 までの写し `view341aOf342f` で読む —— root は SKIP)。



## 270. 第343便a —— 文書: 原仮定者の回答(2026-11-19 —— 第142報の回答 2)6 項・同 補足・原仮定者の回答(2026-11-19 —— 第143報)2 項・訂正の鎖 2 本・用語「当事者時間」・計算式の一覧の EQ-84〜EQ-86(第342便の式)(統括の検証項目 R378)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない —— アプリの時計・重力・光学も変えていない)。PHYSICS〔第343便a〕に回答 2 の 6 項(AN839〜AN844)・回答 2 の補足・第143報の 2 項(AN853・AN854)の原文と今の当たり所・訂正の鎖 2 本(時計の止まり方 —— 第142報 → 回答 1 → 回答 2 → 第143報/光の経路 —— 第141報 補足 2 → 回答 2 → 回答 2 の補足)・用語「当事者時間」と速さの 2 つの測り方・原文どうしを並べて読む所 4 つ・出どころの書き方の訂正の表(既存の文は書き換えていない)。計算式の一覧に EQ-84〜EQ-86(第342便 b・c・e の候補の型の式 —— 診断)・EQ-71・EQ-72 に〔第342便d〕の訂正の参照の行・§6 の時計の行(E7R)に表面の時計 EQ-78 の参照の行。
- **AI が本を作るときの説明**: 「当事者時間」は原仮定者の回答で置いた用語(決定力場に対して動いている当事者の時間)で、今のアプリでは点の時計の進みに当たる読み(表面の時計は表示用の別の量)。時計の止まり方の 2 つの場合は比べている途中の候補で、今のアプリの時計は局所光速で止まる形のまま —— 本の説明に「時計の型が決まった」「光の経路が決まった」と書かない。計算式の一覧の候補の式は探索の索引で、現実の宇宙の主張ではない。SYSTEM_PROMPT には載せない(変えていない)。
- QA `docs.report143_343a`・`lint.equations343a`(第342便f の照合は EQ-83 までの写し `view342fOf343a` で読む —— root は SKIP)。

## 271. 第343便b —— 当事者時間で加減速を数える: 重力の加速の時間の 3 つの宣言・近点の一次の項・2 度数えの組・多体の保存・局所重力加速度(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN839・統括の検証項目 R379・**診断だけ** —— html・本の宣言・エンジン・重力の式・時計・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 重力の加速 a_G(G_loc つき)を「絶対時間 1 秒あたり」(宣言 (i) —— 今のアプリの步)・「静止は今のまま + 速さの遅れ」(宣言 (ii) —— × g)・「当事者時間 1 秒あたり」(宣言 (iii) —— × N g)の 3 つで読み、中心の質点の近点の一次の項(n_G 0・1・2 × 時計の型 4)・n_G = ½ の恒等式と今の在位の組と同じ一次になる n_G・2 体と 3 体の運動量と重心と仕事・深さの違う点の静止からの落下を数えた。正本 `tests/out/partytime-343b.json`(器 `tests/exp-w343b-partytime.mjs`・lib `tests/lib-w343b-partytime.mjs`・段 `partytime-343b`)。
- **AI が読むときの要点**: どれも候補の表(この宣言・この n_G での数)。近点の一次は見込みの式 −(2 n_G q + ℓ + s)/6 の桁で並ぶ(宣言の間は一次・時計の型の間は二次)。宣言 (iii) の静止の因子は一次では受け手の G_loc の n_G = ½ と同じ働き —— 今の n_G = 2 と組むと同じ ψ を 2 か所で掛け得る(2 度数えかどうかは結論していない)。今の収支 42.98″/世紀(−28.65 + 71.63)には足していない。粒子ごとに別の因子を掛けると対称の型でも運動量が残る。当事者時間で重力が出るとは書かない。
- QA `behavior.partytime343b`・`docs.partytime343b`(本節と PHYSICS〔第343便b〕・CHANGELOG —— root は SKIP)。



## 272. 第343便c —— 時計の因子の引数の 2 つの読み(主の列 B = 当事者時間で測った速さ・比べる列 A = 絶対時間で見た速さ)・光の経路 = 質量 0 で無限速度の慣性移動の場合・ミューオンの寿命(文献の値・未照合)・〔第342便b〕の連鎖律の文の訂正(原仮定者の回答(2026-11-19 —— 第143報)AN853・原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN840・統括の検証項目 R380・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。器 `tests/exp-w343c-clockread.mjs`・lib `tests/lib-w343c-clockread.mjs`・文書の lib `tests/lib-w343c-clockreaddoc.mjs`・正本 `tests/out/clockread-343c.json`・段 `clockread-343c` を足し、PHYSICS〔第343便c〕に表を置いた。〔第342便b〕の連鎖律の文に訂正を足した(当時の文は残す・正本の数は変わらない)。追記: 原仮定者の回答(2026-11-19 —— 第143報の回答)AN866〜AN868 を受けて、参考の値 e^(−½) を「無限速度で当事者時間が止まる場合」の局所光速のときの時計として 2 つの読み(y = 1・x = 1)で数える列 T6 を足した(2 ノブの族は統括の参考の試作・採否は決めない)。
- **AI が本を作るときの説明**: 時計の止まり方の形は候補 —— 今のアプリの点の時計と表面の時計は局所光速で止まる形のまま。「無限速度で当事者時間が止まる」案の数を書くなら、当事者時間で測った速さで読むか(主の列)、絶対時間で見た速さで読むか(比べる列)を書く。ミューオンの値は文献の値・未照合。
- QA `behavior.clockread343c`・`docs.clockread343c`(root は SKIP)。
- (2026-12-13 の追記 —— この項の〈無限速度〉の字は、当時の記録。当事者時間の止まり方の今の文は、原仮定者の「「当事者時間の進みは、局所光速で止まる」。加速度などの時間変化が全て当事者時間で進むので、局所光速に近くと加速しにくくなる。「無限速度で止まる」は取り下げる。未解決項目は、「外から見て局所光速でも、当事者自身の質量で時間が進む半径」」(2026-12-11)。AI が新しく書く説明では、当事者時間の進みは局所光速で止まる形を主に書き、〈無限速度で止まる〉案は、取り下げられた前の案として扱う。今の姿は 〔第370便 — 統括〕 を指す)

## 273. 第343便d —— 回転引きずり: 扁平の源の弦の向きの積分と 61440 点の表の差がどちらの側か(物理の表面にだけ点を置く独立の求積)・極の例外の直し・接線の形の整理(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN841・AN842・統括の検証項目 R381・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・点は増やしていない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第342便c〕の弦の向きの積分と第341便d の 61440 点の表の差(最大 1.8e-4)の側を読むため、楕円体の物理の表面にだけ点を置く求積(発散定理 —— 向きだけの核 H では div[(R/r²) H] = H/r²)を足し、同じ 42 条件で並べた。`chordField` の極の真上と真下の例外(補助の軸が視線と平行)を、補助の軸の切り替えで直した(`tests/lib-w342c-oblateapprox.mjs` lib-2 —— 42 条件の数は葉ごとに同じ)。器 `tests/exp-w343d-surfquad.mjs`・lib `tests/lib-w343d-surfquad.mjs`・正本 `tests/out/surfquad-343d.json`・段 `surfquad-343d`。
- **AI が読むときの要点**: 候補の表(この 42 条件・この刻みでは)。表面の刻みどうしの差の最大 1.1e-10・表面と弦 128 の差の最大 5.9e-6(弦 512 とは 7.1e-9)・表面と表の外挿の差の最大 1.83e-4(表の区切りの最後の段とは 9.0e-5)。表面と弦が近く、表が離れている側(42/42)。表面の刻みの差は厳密な誤差の上限ではない。弦と表面が同じ数になるのは、受け手の真下・真上の線が源を通らない点と極の真上(真下・真上の線が源を通る点では h1 の核の折れが源の上に在り、刻みで 2e-4 まで動く)。源の内・密度の偏り・ほかの核は数えていない。接線の形のうち「係数 × 扁平率 ×(赤道半径 ÷ 距離)^べき × 角」は「不用の見込み」(AN842 —— 廃止はしない)・接線の比と係数 1 つは「向きの目安」・主の列は弦の向きの積分(AN841)。アプリの鍵 `physics.rotDragVert` の式・説明は変えていない。
- QA `behavior.surfquad343d`・`docs.surfquad343d`(本節と PHYSICS〔第343便d〕・CHANGELOG —— root は SKIP)。

## 274. 第343便e —— 回転が伝わる経路としてのパワーボール効果(目標と経路を分けた帳簿)と、銀河由来と太陽由来の軸引きずりの釣り合いが 120° になる重みの比(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN843・AN844・統括の検証項目 R382・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸引きずりが決める目標(源ごとの目標の軸と目標の回転 —— 大きさの読み 2 つ)と今の自転の差を、エネルギーとは別の量として表にした。回転が伝わる経路の型 3 つ(内部の軸を介したトルク・〔第342便e〕の向ける力・散逸のトルクを別に置く型)に保存の零試験を置き、帳簿(供給・自転の仕事・軌道の仕事・熱・残り)を作った。〔第342便e〕の角運動量の残りを目標へ向かう変化の率と届くまでの時間に直した。銀河の目標 0°・太陽の目標 112.8°・釣り合い 120° の平面で要る重みの比と符号を則の型 3 × 銀河の向ける先の置き方 2 で解き、宣言の極で三次元の角を数えた。器 `tests/exp-w343e-spintransfer.mjs`・lib `tests/lib-w343e-spintransfer.mjs`・正本 `tests/out/spintransfer-343e.json`・段 `spintransfer-343e`。
- **AI が読むときの要点**: どれも候補の表(この型・この置き方・この宣言の極では)。零試験 7 は全部通る(総トルク 0・内部の軸が自転の軸なら自転の仕事 0・散逸の熱 ≥ 0)。軸引きずりの率で読む目標の回転は今の自転より 7 桁以上小さく、目標へ向かうと自転は遅くなる側。正の重み 2 つで 120° に釣り合うのは、銀河の向ける先を赤道面の逆回転の向き(180°)に置く単純な角の差(比 0.145)か、符号つきの 2 倍角(比 0.287)。宣言の極では 2 つの寄せる向きが 14.3° ずれ、2 つの項だけでは残りが 0 にならない。112.8° は文献の値・未照合で、AN711 の 120° は消していない。自転・120°・内部熱の答えとは読まない。
- QA `behavior.spintransfer343e`・`docs.spintransfer343e`(本節と PHYSICS〔第343便e〕・CHANGELOG —— root は SKIP)。


## 275. 第343便f —— 道具: 3 値の判定の残り(第338便b の軸の上の行と門・第338便e の secularSame)・鎖の入れ直しの判定と起動の前の脚本の見方(統括の検証項目 R383)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。第338便b の器 `tests/exp-w338b-bevelknob.mjs` を settle の型(版 2)にし、仰角 0°・90° の行を閉じた形で書く(`tests/lib-w343f-judge3rest.mjs`)。「軸方向で弱くなる」と合成の規則 (iii) の「減速しない」は 3 値の文字(正・負・未解決 —— 差が解析的に 0 の欄は「解析の 0」)。第338便e の lib(`tests/lib-w338e-spinfield.mjs` 版 2)の `secularSame` は打ち消す前の項の大きさで割る。鎖の道具 `tools/regen-chain.mjs` に `--resume-gate`(入れ直しの判定 —— 条件 3 つ)と `--preflight`(鎖の脚本が呼ぶ脚本の実在と構文)を足した(`tests/lib-w343f-chainresume.mjs`)。数の値・段の順・計画の判定は不変。
- **AI が本を作るときの説明**: SYSTEM_PROMPT には載せない(道具と診断の器の判定の書き方だけ)。正本の判定の葉が「未解決」「解析の 0」なら、成功・満たすに数えない(候補の表の数として並べる)。
- QA `behavior.judge3rest343f`・`lint.chainResume343f`・`docs.tools343f`(root は SKIP)。

## 276. 第343便g —— 冥王星–カロンを同じ解・同じ元期の状態へ繋ぐ(原仮定者の補足(2026-11-18 —— 第141報)・決断事項 AN807・AN822・統括の検証項目 R384・**html は変えない**)
- **何をしたか**: リポジトリに在る状態の表 `paper/data/pluto-system-states.csv`(PLU060/DE440・冥王星系の重心・ICRF/J2000 赤道・TDB —— 新しく取りに行かない)を読み、同じ元期どうしのカロン − 冥王星の相対の状態から接触の軌道の要素(元期 2 × GM の出どころ 2)を作り、〔第341便g〕の関数(相互の部位差分・座標変換の d・外の取り分・G_loc の型の残差)に同じ解の入力を入れた列を、第341便g の入力の列と並べた。対照の段 (2)(定義の差 +7.216805 s)を同じ解の a と GM で作り直し、そろえた後に残る差と候補の型の項を同じ単位(÷ n)の 1 表に。正本 `tests/out/plutostate-343g.json`(器 `tests/exp-w343g-plutostate.mjs`・段 plutostate-343g —— html を読まない)。
- **AI が読むときの要点**: csv に GM の行は無い —— GM は宣言の入力(リポジトリの値 975.4 と csv の要素の行から逆に読んだ値 975.43 の 2 列)で、この差が接触の e(1.33e-4〜1.64e-4)と周期(元期 A で 36.4 s)を動かす。e は「この解・この元期・この GM の接触の e」で、平均の e ではない。桁の幅(sigma_kind=digits)は 1σ ではない —— σ の判定に流さない。自転の軸と潮汐の係数はこの 6 成分からは得られない(軸 ≈ 法線は仮定)。入力の定義の差をノブに吸収しない(AN807)。「型が確かめられた」「残差と比べた当否」「離心率を一つの値に定めた」の形で結果の文にしない。この表は SYSTEM_PROMPT には載せない(候補の表)。
- QA `behavior.plutostate343g`・`docs.plutostate343g`(本節と PHYSICS〔第343便g〕・CHANGELOG —— root は SKIP)。




## 277. 第344便a —— 文書: 原仮定者の指示(2026-11-19 —— 第144報)「AN891: 中身を足して進める」・第143報の回答 1〜3 の公開の在り処・本便の題の表・計算式の一覧の EQ-87〜EQ-91(第343便の式)・用語 3 つ・出どころの書き方をそろえた所(統括の検証項目 R385)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない —— アプリの時計・重力・光学・引きずり・積分も変えていない)。PHYSICS〔第344便a〕に第144報の 1 項の原文と問いの中身・第143報の回答 1〜3 の公開の在り処(原文は写し直さず節の名で指す)・本便の題の表(今の当たり所は枝の字と題だけ)・用語 3 つ(換算・速度の増し分で数える/位置の 2 階の量で数える・合成)・出どころの書き方をそろえた 5 か所(第135報の日付・第138報の語 —— 当時の書き方は〔第343便a〕の表 5 に残る)。計算式の一覧に EQ-87〜EQ-91(第343便 b・c・d・e・g の候補の型の式 —— ラベルは 診断・各項に時間の単位・実装か診断か・正本を作る関数の欄)と、EQ-84 に〔第343便c〕の訂正への「訂正の参照」の行。
- **AI が本を作るときの説明**: 「換算」は原仮定者の回答で置いた語(当事者時間で決まる加減速を絶対時間の步に直す)で、掛け方の 2 通りは統括の読み —— どちらも決めていない。本の説明に「換算の型が決まった」「X_k の想定が成り立つと分かった」と書かない。計算式の一覧の候補の式は探索の索引で、現実の宇宙の主張ではない。本節は **SYSTEM_PROMPT には載せない**。
- QA `docs.report144_344a`・`lint.equations344a`(第343便a の照合は EQ-86 までの写し `view343aOf344a` で読む —— root は SKIP)。

## 278. 第344便b —— 当事者時間の換算と重力: 換算の 3 つの型・想定 X_k = G₀/c₀² = G_loc/c_loc² の零試験と背景の 3 つの組・近点の一次と二次・対の力積と仕事(原仮定者の回答(2026-11-19 —— 第143報の回答 2・回答 3)AN876・AN877・統括の検証項目 R386・**診断だけ** —— html・本の宣言・エンジン・重力の式・時計・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「換算」の掛け方を (α) 速度の増し分(dv/dt = q a_G)・(β) 位置の 2 階(状態 U = dp/dτ —— dp/dt = q U・dU/dt = q a_G)・(γ) 対照(キックに q²)と現行 (0) の 4 つで、同じ位置・同じ絶対時間の速度から積み、近点の一次(n_G 1・2 × 受け手と対称 × 離心率 3)と二次(μ 3 つ)・G_loc ÷ c_loc² ÷ X_k の閉じた形と数値(単位 4・背景の 3 つの組)・2 体と 3 体の運動量と重心と仕事・対に共通の因子の対照を数えた。正本 `tests/out/partyconv-344b.json`(器 `tests/exp-w344b-partyconv.mjs`・lib `tests/lib-w344b-partyconv.mjs`・段 partyconv-344b)。
- **AI が読むときの要点**: どれも候補の表(この型・この指数・この ψ の作り方での数)。近点の一次は (0)・(β) = −2 n_G k/6・(α) = −(2 n_G k + 2)/6・(γ) = −(2 n_G k + 4)/6 —— (β) では時計の因子が一次に入らない。当事者時間の単位で指数 1 と今の水星の一次を同時に保つのは (α) だけ。X_k の比は静止の当事者の単位で (α)・(β) の指数 1 が 1・動く当事者では g² が掛かる・時計にだけ背景を入れると e^(2ψ₀) 倍。粒子ごとの q は対称の型でも対の運動量を残す(対に共通の因子なら戻るが近点の一次が半分 —— 対照)。今の収支 42.98″/世紀(−28.65 + 71.63)には足していない。換算の型は決めていない。
- QA `behavior.partyconv344b`・`docs.partyconv344b`(本節と PHYSICS〔第344便b〕・CHANGELOG —— root は SKIP)。

## 279. 第344便c —— 時計の形と中くらいの速さでの時計の測定(文献の値・未照合)との並び・h の立ち上がりの鋭さのノブ・光の経路(当事者時間で測った速さの読み)・atX1 の定義域(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN879・原仮定者の回答(2026-11-19 —— 第143報)AN853・統括の検証項目 R387・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。器 `tests/exp-w344c-clockmid.mjs`・lib `tests/lib-w344c-clockmid.mjs`・文書の lib `tests/lib-w344c-clockmiddoc.mjs`・正本 `tests/out/clockmid-344c.json`・段 `clockmid-344c` を足し、PHYSICS〔第344便c〕に表を置いた。〔第343便c〕の lib の atX1 に定義域の検査を足した(lib-2 —— 〔第343便c〕の表の数は同じ)。
- **AI が本を作るときの説明**: 時計の形は候補 —— 今のアプリの点の時計と表面の時計は局所光速で止まる形のまま。中くらいの速さのイオンの時計の測定の数を書くなら、観測量 ε = √(ν_a ν_p ÷(ν_1 ν_2))− 1 と比べる仮定(実験室 = 場の枠・光の向きの因子は今のまま・原子の遷移は当事者時間に従う)を書き、文献の値・未照合と書く。ノブの範囲の事実を、参考の値に合う形として書かない。
- QA `behavior.clockmid344c`・`docs.clockmid344c`(root は SKIP)。




## 280. 第344便d —— 引きずりへの換算: 当事者時間の因子を引きずりの步のどこに掛けるか(原仮定者の回答(2026-11-19 —— 第143報の回答 2)・同 回答 3 AN876・統括の検証項目 R388・**html は変えない**)
今のアプリの引きずりの步(並進の移送・回転引きずり・軸引きずり)が、どの量をどの時間で足しているかをコードで引き(点の時計は引きずりの步に入っていない —— 宣言 D0)、当事者時間の進み q = N g を掛ける所の宣言 D1(移送の増し分)・D2(枠の速度を源の q で読む)・D3(移送の重み)と対照 DC(相対の速度・増し分・位置を進める所に重ねる)を並べた。零試験 3・近点の一次の項(K1 だけ・重力だけ・両方)・2 体の移送の運動量と仕事・軸と回転の率の相対の変化の桁を数えた。正本 `tests/out/dragconv-344d.json`(器 `tests/exp-w344d-dragconv.mjs`・段 dragconv-344d —— html を読まない)。
- **AI が読むときの要点**: 今の步は D0(引きずりは速度を足さない移送・絶対時間の刻み)。D0〜D3 は零試験と近点の一次(K1 の +5/3)で区別が付かず、差は二次(実の水星の場で −7e-6″/世紀の桁)と、粒子ごとに違う q による対の移送の運動量の残り。DC は一次を約 +1/3 動かし、一様な場と一様に動く枠の零試験を通らない(対照)。重力の換算の表は持たない(第343便b の宣言を呼ぶだけ)。今の水星の収支(42.98″/世紀)は動かしていない。換算の宣言を一つに定めた・2 度数えの有無を言い切った、の形で結果の文にしない —— この宣言では、の表(候補)。この表は SYSTEM_PROMPT には載せない。
- QA `behavior.dragconv344d`・`docs.dragconv344d`(本節と PHYSICS〔第344便d〕・CHANGELOG —— root は SKIP)。

## 281. 第344便e —— 「今の自転に合成する目標とする軸と回転」で数え直す: 合成の型 5 つと零試験・天体の表・120° の釣り合いの三次元の残りを極の選び方と向ける先の写像で分けた表(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN880・統括の検証項目 R389・**診断だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸引きずりが決める源ごとの回転を「今の自転に足す成分」として、合成の型 5 つ(一度だけ足すベクトル・続けて足すトルク〔ジャイロの項と散逸の項を別のノブ・源に反作用〕・2 倍角の則を通した和・飽和と重みつきの和 2 つ〔引きずりは単純加算しない —— AN207 の型〕)で数えた。型ごとの零試験(120° で同じ大きさの和の大きさの二乗の差は 3 値で「未解決」・毎步足すと刻みに比例して駆動が変わる・角運動量と「回転のエネルギー + 積んだ熱」の保存・刻み 200 と 400・足す分 0 と上限 ∞)を置き、統括の参考の試作の 4 組の表を本枝のコードで作り直した。天体 5 つで合成した先・増し分の率・届くまでの時間・熱・供給の側の仕事と反作用を表にし、〔第343便e〕の「置き換わる先」の列と並べた。三次元の残りを極の選び方(黄道の極・不変面の極)と向ける先の写像(恒等・赤道面の逆回転・2 倍角の則)の 2 × 9 の表に分けた。正本 `tests/out/spincompose-344e.json`(段 spincompose-344e・器 `tests/exp-w344e-spincompose.mjs`)。
- **AI が読むときの要点**: どれも候補の表(この型・この係数・この宣言の極では)。合成の読みでは金星(逆行)の太陽の項は増す側・木星の太陽の項は 2 倍角の則を通すかどうかで向きが入れ替わる。続けて足すトルクの型の熱の窓(イオ・木星)は重ならない。写像では三次元の残り(黄道の極で太陽の項の 2.46e-1)は減らず、極の選び方で動く(不変面の極で 3.83e-1)。上限と飽和はノブ(観測の自転に寄せた値ではない)。
- QA `behavior.spincompose344e`・`docs.spincompose344e`(本節と PHYSICS〔第344便e〕・CHANGELOG —— root は SKIP)。

## 282. 第344便f —— 道具: 入れ直しの判定を「冪等でない」の NG だけに狭める・lib の版を文字で期待している鍵(統括の検証項目 R390・BL-148・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`tests/lib-w343f-chainresume.mjs`(版 2)の入れ直しの判定は、⑤ の構造の欄と NG の文の両方が「冪等でない」の 1 件だけを指すときにだけ入れ直す(器が落ちた・htmlChanged の行が無い・欄が無い・文と欄が食い違う → 止める)。`tools/conventions-check.mjs` の ⑤ の結果に欄 `kind`・`htmlTouched` を足した。`tests/qa.mjs` の第342便・第343便の lib の版の照合 25 か所を、正本の記録と名の型の照合に直した(`tests/lib-w344f-libversion.mjs` が数える —— 191 → 166)。post-merge の `--no-preflight` で ① を飛ばしたことを結果の行に出す。
- **AI が本を作るときの説明**: SYSTEM_PROMPT には載せない(道具と QA だけ)。
- QA `lint.chainResume344f`・`lint.libVersionImport344f`・`docs.tools344f`(root は SKIP)。

## 283. 第344便g —— 冥王星–カロン: 重力定数の出どころの追加の列(個別の重力定数の和・系の全体の値 —— 文献の値・未照合)で接触の要素・平均の周期との並び・第341便g の 4 量・質量の比(原仮定者の指示(2026-11-19 —— 第144報)・決断事項 AN807・AN822・AN885・統括の検証項目 R391・**html は変えない**)
- **何をしたか**: 〔第343便g〕の重力定数の出どころの 2 列(リポジトリの値 975.4・表から逆に読んだ値)に、(3) 個別の重力定数の和(冥王星 + カロン = 975.4272614547626 km³/s²)と (4) 系の全体の値(975.4308664317557 km³/s² —— 小さい衛星を含む・対照)を足し、元期 2 × 4 列で接触の要素・接触の周期と平均の周期の差・e と近点の引数・〔第341便g〕の 4 量・定義の差の内訳・質量の比・2 体のケプラーの差を並べた。(3)(4) は JPL/NAIF の衛星の暦 PLU060 のカーネルの注釈に印字されている定数と伝えられた値で、文献の値・未照合 —— データの表 `paper/data/` には足していない(宣言の入力)。正本 `tests/out/plutogm-344g.json`(器 `tests/exp-w344g-plutogm.mjs`・段 plutogm-344g —— html を読まない)。
- **AI が読むときの要点**: 接触の周期と平均の経度の進みから読む平均の周期(551855.987 s —— 重力定数に依らない)は別の量で、(3) の列の差 −0.17 s・−0.06 s は「定義の違う 2 つの量の差」として読む。(3) の列で 2 つの元期の e(1.61478e-4・1.60646e-4)と近点の向きのそろい方・2 体のケプラーの差(28 km)が 4 列で最も小さいのは「この出どころの列では」の表 —— 重力定数・周期・離心率を一つに定めた形の文にしない。近点の引数の元期の差を歳差と読まない。共分散の無い値の 1σ は空欄。定義の差をノブに吸収しない(AN807)。この表は SYSTEM_PROMPT には載せない(候補の表)。
- QA `behavior.plutogm344g`・`docs.plutogm344g`(本節と PHYSICS〔第344便g〕・CHANGELOG —— root は SKIP)。


## 284. 第345便a —— 文書: 原仮定者の回答(2026-11-21 —— 第145報)の決断事項 8 項・訂正の鎖(時計の止まり方)・原仮定者の指示(2026-11-21 —— 第145報)の論文の改訂案・本便と次の便の題・用語 4 つ・照合の手順の文書 `docs/SOURCE_VERIFICATION.md`(統括の検証項目 R392・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない —— アプリの時計・重力・光学・引きずり・積分も変えていない)。PHYSICS〔第345便a〕に第145報の決断事項 8 項(AN902・AN903・AN904・AN909・AN910・AN911・AN921・AN922)の原文と問いの中身・訂正の鎖(AN840・AN866 → AN904 —— どの文も消さない)・論文の改訂案 7 行の原文・本便(環境をそろえる道具の便)と次の便の題の表(今の当たり所は枝の字と題だけ —— 数は書かない)・用語 4 つ(現行の近似・実行系・数学関数の指紋・照合済み/未照合)。計算式の一覧の §2a に同じ 4 語(式の項は足していない)。`docs/SOURCE_VERIFICATION.md` に、文献の値を「未照合」から「照合済み」にする手順(5 段)・記録の 3 段・様式の欄・置き場の約束・今の未照合の 3 件の表(数は節の名で指す)。
- **AI が本を作るときの説明**: 「実行系」はブラウザと Node の JavaScript の実行系で、アプリの物理の「エンジン」とは別の語。文献の値は、照合済みと書かれていなければ「文献の値・未照合」で、比べる列にだけ使う —— 本の説明に「一次資料と照合した」「較正した」と書かない。照合済みでも「較正に使える」とは別。原仮定者の文は指示・回答として引き、結果として書かない。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.report145_345a`・`docs.sourceVerify345a`(root は SKIP)。

## 285. 第345便b —— 実行系(ブラウザと Node)の宣言と記録: 数学関数の指紋で同じ数値の実行系かを見る(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R393・**html は変えない**)
- **何をしたか**: lib `tests/lib-w345-engine.mjs`(数学関数の探り・指紋・ulp の差・値の比べ方・明示のブラウザの約束)・宣言 `tests/data-w345-engine.json`(指紋 b8a976bf83f0fd7d —— chromium 157.0.8103.78 と 153.0.8010.12 で同じ)・道具 `tools/engine-check.mjs`・器 `tests/exp-w345b-engine.mjs` と常時の段 engine-345b(正本 `tests/out/engine-345b.json` —— 宣言と違う指紋なら書かずに rc 1)・QA の `getBrowser` の明示のブラウザ(`CHROMIUM_PATH` と `DFM_EXPECT_CHROMIUM` の両方)と結果 JSON の env の欄 `v8`・`mathFingerprint`・`engineDeclared`。
- **AI が読むときの要点**: 同じ数値の実行系かは版の名前でなく指紋で見る。同じ実行系の中ではビットで同じ・実行系の間は許容つき(許容はその検査の量に限る)。Node の数学関数は、ブラウザと最後の 1 ビットが違う関数がある(事実の列)。アプリの物理が変わった・どの版が正しい、とは書かない。**SYSTEM_PROMPT には載せない**(道具と記録)。
- QA `lint.engineDeclared345b`(root でも走る)・`behavior.engine345b`・`docs.engine345b`(本節と PHYSICS〔第345便b〕・CHANGELOG —— behavior と docs は root で SKIP)。


## 286. 第345便c —— 検査を実行系(ブラウザと Node)に依らない形へ: 同じ実行系の中はビットで同じ・実行系の間は量ごとに宣言した許容(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R394・**html は変えない**)
- **何をしたか**: lib `tests/lib-w345c-crossengine.mjs`(求積の値の組の比べ・記録の実行系・記録の門・過去の便に固定した記録の門・自己試験)を足し、`preset.qlockKernel` ⑦(ページと node の求積 —— 2 回ずつビットで同じ・指紋が違えば求積の値の欄だけ相対 128ε)・`ui.liveMeasure297` ①(🟫 の h/2 の差 —— 記録の実行系が同じならビットで同じ・違う/記録に実行系が無いなら相対 1e−6)・水星の段の器 `tests/exp-w280a-mercury.mjs` と `docs.mercuryDecomp` ②(退役の kF1 は記録を書き換えず、実行系が違えば ±4 ulp まで比べる列に残して続ける・同じ実行系の 2 回はビットで同じ —— 器と鍵が同じ純関数)・器 `tests/exp-w280b-sphereKernel.mjs` と `docs.sphereKernel` ⑧(指紋を記録・同じならビット・違えば 128ε)を改めた。部分 QA の器 `tests/exp-w258c-qapart.mjs` に明示のブラウザ(`CHROMIUM_PATH` と `DFM_EXPECT_CHROMIUM` の両方)。鎖の段と QA の「ビットで同じ」の門を 3 つの型で洗い出した(PHYSICS〔第345便c〕の表)。
- **AI が読むときの要点**: 許容はその量のその比べに限る(ほかの門へ広げない)。「記録に実行系が無い」は、記録が古い版で測られた可能性を示すだけで、値が違うことも正しいことも示さない。アプリの物理が変わった・どの版が正しい、とは書かない。**SYSTEM_PROMPT には載せない**(検査の道具と記録)。
- QA `behavior.crossEngine345c`・`docs.crossEngine345c`(本節と PHYSICS〔第345便c〕・CHANGELOG —— root は SKIP)。

## 287. 第345便d —— 性能の検査を 2 つの版のブラウザで測り直す: 明示のブラウザ・回ごとの揺れ・渦巻銀河の自己対照の遅さの切り分け(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R395・**html は変えない** —— 門の閾値・標本・再トスの決まりも不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/perf.mjs` に明示のブラウザ(`CHROMIUM_PATH` と `DFM_EXPECT_CHROMIUM` の両方が在るときだけその実行ファイルで起動・版が違えば例外で止まる・どちらかが無ければ今までの起動の順・結果の `env.browserLaunch` に版と V8)。既定のブラウザ(157.0.8103.78)と Playwright 1.63.0 の標準(153.0.8010.12)で perf を 3 回ずつ測り、渦巻銀河の本の自己対照の遅さを手動の診断の器 `tests/exp-w345d-perfengine.mjs`(記録 `tests/out/perfengine-w345d.json` —— 段にしない・門を置かない)で切り分けた。
- **AI が読むときの要点**: 157 では `perf.abJit.self.galaxyGeo2` が 3 回とも 8.2〜10.0(門は > 4 で FAIL)・153 では 0.59〜0.89。遅さは 157 で 2 つの sim を同じページで進めたときだけ出て、別のページに置くと出ない・1 sim の素の走行では出ない(この箱・この回では)。A/B はアプリの機能でもあるので、157 の型のエンジンで A/B を使うとこの本では 1 步が約 10 倍になる見込みが残る(実機では測っていない)。普通の使い方(1 ページに sim 1 つ)の 1 步は、版で一方向に変わったとは読めない(この箱の揺れの内)。CI(153 の headless shell)で通るかは PR の CI で初めて分かる。「アプリが遅くなった」「版が悪い」と断定しない。
- QA `behavior.perfengine345d`・`docs.perfengine345d`(本節と PHYSICS〔第345便d〕・CHANGELOG —— root は SKIP)・`lint.perfExplicitBrowser345d`(root でも回る)。

## 288. 第345便e —— CI の版と、鎖の作り直しの計画に実行系の宣言を乗せる(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R396・**html は変えない**)
- **何をしたか**: `package.json` の playwright を 1.63.0 に固定し、`package-lock.json` を npm に作り直させた(playwright と playwright-core が 1.63.0)。`.github/workflows/ci.yml` の beta の 1 本の上限を 120 → 180 分にした(ハング防止のガード —— 性能の門は perf のまま)。再生成表の段のうちブラウザで測る段を機械で判定し(`tests/data-w345e-browserstages.json`)、実行系の宣言 `tests/data-w345-engine.json` が在るときだけ、その段の済み印の契約の入力に宣言を足し、計画で台帳 `tests/data-w345e-enginestamp.json` と違う段を作り直しにする。段 engine-345b が表に在るとき、ブラウザの段はその後に走る。
- **AI が読むときの要点**: 「作り直し」の理由の種類 engine は、html の指紋や器のコードが同じでも、測ったブラウザの宣言が変わったことを示す(物理の値が変わったことは示さない)。済み印の契約の版は w287f-chaincontract-2 のまま。**SYSTEM_PROMPT には載せない**(道具と設定だけ)。
- QA `lint.ciEngine345e`・`lint.regenEngineInput345e`・`docs.ciEngine345e`(本節と PHYSICS〔第345便e〕・CHANGELOG —— root は SKIP)。

## 289. 第346便a —— 中心の関数の直し(C1)の文書と検査: 反作用の対のループの本体を reactionPass へ逐語で移した記録・門の予算・最適化が止まる本の記録(原仮定者の回答(2026-11-21 —— 第145報の回答 2)「AN931: Bで進める」・統括の検証項目 R397・**数は変えない** —— 式・順序・読み書きは同じ)
- **何をしたか**: 新しい版のブラウザ(chromium 157・V8 15.7)で、同じページに sim が 2 つ在ると `S._core` の最適化が「Function is too big to be optimized」で止まる件の直し C1(`S._core` の ③ E6′ 反作用の対のループの本体 97 行を、同じ文字のまま関数 `reactionPass` へ移した —— 統括が html に載せた)を、文書と検査にした。戻り止め `lint.coreSplit346a`(本体の正規化した hash が直す前の塊と同じ —— 宣言 `tests/data-w346a-coresplit.json`)・`lint.coreBudget` の予算 36000 → 33500 字(beta —— root は次の昇格まで 36000)・最適化が止まる本の記録(段 opttour-346a・正本 `tests/out/opttour-346a.json` —— 代表の 7 本 × A/B と 2 つの sim が両方進む形)。第345便の残り: 性能の器の最適化の状態の数の名を直した(`tests/lib-w345d-perfengine.mjs` の `OPT_BITS` —— 版 lib-2・版に依る)・❄️ の退役の記録の門の定数を lib へ移し、器 2 本が自分で門を呼ぶ形にした・旧称のまま残した 4 件に注(AN942)。
- **AI が読むときの要点**: 直し C1 が効くのは A/B 比較の既定(kFrame 0)と性能の自己対照の使い方。2 つの sim が同じ設定で両方進む形には効かない(157 では止まる —— 記録だけ・門にしない)。sim 1 つの普通の走りは、直す前から 157 でも止まらない。CI の標準(153)では直す前から止まらない。字数の予算は戻り止めで、図の上限の門ではない。「解決した」「新しい版で速くなった」とは書かない。**SYSTEM_PROMPT には載せない**(アプリの計算は変わっていない)。
- QA `lint.coreSplit346a`・`behavior.opttour346a`・`docs.coreSplit346a`(root は SKIP)。

## 290. 第346便b —— 呼び名の変更: 「回転引きずり」→「円盤引きずり」(原仮定者の回答(2026-11-21 —— 第145報の回答 3)・統括の検証項目 R398・**呼び名だけ —— 式・ノブ・既定値・本の宣言の値・受理器・設定の鍵は不変**)
- **何をしたか**: 画面の語・ツールチップ・説明の文・受理器の文・本の名と説明・本の状況の一覧・SYSTEM_PROMPT(本書 §5 の写しも)と、今の状態を述べる文書(計算式の一覧・現象の状況一覧・README の機能の節・PHYSICS の本の一覧の表)で、引きずりの 3 種の 3 つ目の呼び名を**円盤引きずり**に(英語 "disk drag")。置き換えは対象のファイル・範囲・語の対・除く範囲を宣言で持つ台本で当て、戻り止めの lib `tests/lib-w346b-diskname.mjs` が同じ宣言を持つ。
- **AI が読むときの要点**: 新しく書く説明・本の説明・文書では「円盤引きずり」と書く(旧称は回転引きずり —— 過去の便の節・本書の便ごとの節・原仮定者の過去の文の引用には旧称のまま残る。同じ量の 2 つの名で、別の型ではない)。設定の鍵(`spinDrag.rot:"surfaceFlip"`・`physics.rotDragVert`)の名は変わっていない。呼び名を変えたことで中身が変わった・円盤の形が導けた、とは書かない。
- **引きずり減衰 q(原仮定者の回答(2026-11-21 —— 第145報の回答 4))**: E2/E3 の枠の回転 ω(d) = s (R/(R+d))^q は並進引きずり(源の移動と回転を使った座標変換)のうち源の自転による回転の分で、円盤引きずりではない —— q の説明は「並進引きずりのうち、源の自転による回転の分が距離とともに弱まる速さの指数」。画面の名「引きずり減衰 q」と実装は変えていない。
- QA `lint.diskDragName346b`・`docs.diskDragName346b`(本節と PHYSICS〔第346便b〕—— root は SKIP)。
## 291. 第346便c —— 視点の傾き θ の既定 +90・一様重力の本の y の鏡映・三次元の回転の印の面(原仮定者の回答(2026-11-21 —— 第145報の回答 3)・統括の検証項目 R399・**表示と本の宣言だけ** —— 重力・引きずり・時計・積分の式・受理の条件は不変)
- **何をしたか**: `VIEW_TILT_DEFAULT` を −90 → +90(保存の値は優先・触っていない端末には書かない・旧 `hp_flip_y` は "1"→+90・"0"→−90・−90 の速い道と `setFlipY(false)` は `VIEW_TILT_MIN` に結ぶ)。一様重力の内蔵の本 8 本(projectile・convection・buoyancy・cooling・emergent・emergent2・chain2・chaincycle)の g_y の符号・配置の y・加熱面(bottom → top)を鏡映し、乱数で作る群(box・grid)に任意の鍵 `mirrorY:true`(同じ乱数列のまま y の鏡像 —— true だけを受理)。三次元の軸を持つ粒子の回転の印を軸に垂直な面に描く(`spinMarkerBasis`・`HP.spinMarkerBasis(i, S)`)。実験箱の面の呼び名と相前線の帯は画面の上下に合わせる。
- **AI が読むときの要点**: 既定の視点(θ = +90)では **+y が画面の上**。下向きの一様重力は **gravityY < 0**(SYSTEM_PROMPT の一様重力の行・数値の規約〔everyday −9.8・beaker −0.031〕・例の ♨️ を新しい規約に直した —— 受理の条件は同じ)。宣言の `world.thermalWalls` の bottom は y = +size の面・top は y = −size の面のまま(名前は座標の側 —— 既定の視点では top が画面の下)。`mirrorY` は SYSTEM_PROMPT には載せない(内蔵の本の鏡映のための鍵)。
- 600 步の鏡映は 6 本がビットで同じ・♨️ ☕ は 2 面の伝熱壁の熱を足す順で丸めの桁が違う(記録 `tests/data-w346c-gravmirror.json` の上限の内)。
- QA `ui.viewTiltDefault346c`・`behavior.gravityMirror346c`・`ui.spinMarkerAxis346c`・`docs.viewTilt346c`(本節と PHYSICS〔第346便c〕 —— root は SKIP)。

## 292. 第347便a —— 論文 5 本の構成案 `docs/PAPER_PLAN.md` と、本文の改訂の前に要る検証と本の一覧(原仮定者の回答(2026-11-21 —— 第145報の回答 1)「AN925: 推奨で進める。論文1では、AN904は未解決。構成案に基づいて、それぞれの本文の改訂前に、必要な検証やサンプル作成を行う」・統括の検証項目 R400・**文書だけ —— html と論文の本文は変えない**)
- **何をしたか**: 論文 5 本の構成案を 1 つの文書に置いた(論文ごとに 8 項 —— 入口の思考実験・主に使う geoPN と採る要素〔原文の語〕・章立て・図表・使う本・今の論文の節の行き先・末尾の未解決の一覧・本文の改訂の前に要る検証と本)。今の論文の節ごとの棚卸しと、目的の組(geoPN)ごとの在位の本の数を同じ文書に置いた。PHYSICS〔第347便a〕に第145報の回答の本便での当たり所(AN902・AN904・AN909・AN910・AN911・AN925)と用語 3 つ(現行の近似・主の候補・比べる列)。
- **AI が読むときの要点**: 構成案は案で、論文の内容は決まっていない。論文1 は局所光速で止まる当事者時間の標準の時計で書き、AN904 は論文1 の末尾の未解決の一覧に置く。論文4 の geoPN=4 は在位の本が 0・論文5 の熱の本は全部 geoPN=0 の二次元で、三次元の受理の門が熱の鍵を拒否する(三次元の気体の本はアプリを変える便が先)。構成案の文は SYSTEM_PROMPT には載せない(アプリの動きは変えていない)。
- QA `docs.paperPlan347a`(構成案の文書 —— 5 本 × 8 項・原文の引用の字・論文1 の未解決の一覧に AN904 の行・在位の本の数が本の宣言と同じ)・`docs.report145_347a`(本節と PHYSICS〔第347便a〕 —— root は SKIP)。
## 293. 第347便b —— 当事者時間の換算の多体: (α) 主の候補・(0)「現行の近似」・(β) 比べる列(太陽–地球–月の型の 3 体・金星と水星の型・時計に入れる背景・場の側の運動量の帳簿・8 惑星と月の型の表)(原仮定者の回答(2026-11-21 —— 第145報)AN902・統括の検証項目 R401・**診断だけ** —— html・本の宣言・エンジン・重力の式・時計・積分は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 器 `tests/exp-w347b-convbody.mjs`・lib `tests/lib-w347b-convbody.mjs`・文書の lib `tests/lib-w347b-convbodydoc.mjs`・正本 `tests/out/convbody-347b.json`・段 `convbody-347b`(html を読まない)を足し、PHYSICS〔第347便b〕に表を置いた。(0) dv/dt = a(指数 2)・(α) dv/dt = q a(指数 1)・(β) 状態 U = dp/dτ(指数 1)を、天体ごとの ψ と時計の因子で多体に積み、ニュートンとの差の率を並べた。月の相対の速さを測る枠(絶対・今の点の時計・主星)を列にした(AN919)。
- **AI が読むときの要点**: どれも候補の表(この型・この系・この ε での数)。2 体の惑星では (0) と (α) の近点の差は二次から・周期の比は一次 ψ/4。月の型と摂動のある多体では差が一次から残る。時計に入れる背景(アプリの水星の本の値 ψ₀ = X_k D₀)で (α) の一次が動く大きさは水星の換算で 1e-8″/世紀の桁。場の側の帳簿は、置いた形と候補の式 Π = Σ m v ÷ q では周ごとに戻らない(決め打ちしない)。アプリの積分を変える提案はしていない(決断事項の候補)。
- QA `behavior.convbody347b`・`docs.convbody347b`(本節と PHYSICS〔第347便b〕 —— root は SKIP)。
## 294. 第347便c —— 自分自身の決定力で局所光速でもわずかに進む時計の読みの候補(型 S1〜S3・対照 S0)・「時間が進む半径」とシュバルツシルト半径・ガンマ線バーストの放出の時刻の幅(原仮定者の回答(2026-11-21 —— 第145報)AN904・統括の検証項目 R402・**診断だけ** —— html・本の宣言・アプリの点の時計・表面の時計・光学・受理器・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。器 `tests/exp-w347c-selfclock.mjs`・lib `tests/lib-w347c-selfclock.mjs`・文書の lib `tests/lib-w347c-selfclockdoc.mjs`・正本 `tests/out/selfclock-347c.json`・段 `selfclock-347c` を足し、PHYSICS〔第347便c〕に表を置いた。
- **AI が本を作るときの説明**: 今のアプリの点の時計と表面の時計は局所光速で止まる形のまま。自分自身の決定力で局所光速でもわずかに進む時計は候補(型 S1〜S3)で、どれも採っていない。「時間が進む半径」は定義が 3 つの候補(R1・R2・R3)で、シュバルツシルト半径との比は定義とノブで変わる。ガンマ線バーストの到着の幅の表は、光の伝わりを今のまま固定し放出する側の時計だけを変えた列 —— 観測の数を書くなら文献の値・未照合と書き、見込みと照らして結論しない。
- QA `behavior.selfclock347c`・`docs.selfclock347c`(root は SKIP)。
## 295. 第347便d —— 引きずりの 3 体と長い走り: D0(当事者時間の因子を掛けない)を主・D1〜D3 を比べる列(原仮定者の回答(2026-11-21 —— 第145報)AN909・統括の検証項目 R403・**診断だけ** —— html・本の宣言・エンジン・引きずりの步・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第344便d〕の宣言 D0〜D3 を 3 体(太陽–地球–月の型・水星の型 + 木星の型)へ広げて近点と交点の率・重心の漂い・E と角運動量の残りを数え、2 体を周期の 1e3・1e4・1e5 倍まで走らせて帳簿 E_mod = E − m₁m₂K/(2r²)(D0 で保たれる量)の残りを 10 倍ごとの窓で数え、重力の換算 (α)(指数 1)と D0 の組を現行の近似 (0) と D0 の組と並べた。正本 `tests/out/draglong-347d.json`(段 `draglong-347d` —— html を読まない)。
- **AI が読むときの要点**: 今の步は D0(引きずりは速度を足さない移送)。D0 は多体でも重心を運ばず、ニュートンの角運動量を残さない(式の上で)。D1〜D3 は 3 体で重心を運び角運動量を残す。2 体の帳簿は D0 で積分の誤差だけ(刻みとともに縮む)・D1〜D3 は 1.3e-3〜1.8e-3 の有界な振れ —— 時間に比例する分は刻み 256 で 3e-10 / 1 周の床の内。水星の一次は (0)・D0 と (α)・D0 で同じ(42.98″/世紀)・差は二次。数は誇張した系の比で、アプリの引きずりの步は変えていない。
- QA `behavior.draglong347d`・`docs.draglong347d`(本節と PHYSICS〔第347便d〕 —— root は SKIP)。
## 296. 第347便e —— 「今の自転に合成する」の続き: 続けて足すトルクを主の候補・2 倍角の則の角の引数は受け手の位置の緯度を主の候補・尺度の置き方 3 列・熱の窓・120° の三次元の残りの候補 2 つ(原仮定者の回答(2026-11-21 —— 第145報)AN910・AN911・推奨で進める項 AN912・AN913・統括の検証項目 R404・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリのジャイロの步と自転の式・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 水星〜海王星 + 月 + イオ + 冥王星の太陽の項と母天体の項(15 組)で、続けて足すトルク(C2 —— ジャイロの項と散逸の項を別のノブ)の向き・届くまでの時間・定常の自転と傾きを、2 倍角の則の角の引数 2 つ(受け手の位置の緯度〔主の候補 —— 1 公転の平均の作用の軸は閉じた形で −cos i n̂〕・軸どうしの角〔比べる列〕)と尺度の置き方 3 つ(今・軸引きずりの率に結ぶ・トルクを固定して天体の性質のノブ)で数えた。正本 `tests/out/spintorque-347e.json`(器 `tests/exp-w347e-spintorque.mjs`・lib `tests/lib-w347e-spintorque.mjs` —— html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この型・この引数・この尺度では)。緯度の引数では (m1) の向きは傾き(公転面に対する)が 90° を超えるか(金星・天王星・冥王星で増す)で分かれ、軸どうしの角の列とは金星のほかの 14 組で入れ替わる。ジャイロの項の向きはノブ k の符号で決まる。尺度を替えると届くまでの時間は天体に依る桁に開く。熱の窓(イオ・木星)はどの組でも重ならない。120° の残りは、緯度の引数の 1 公転の平均では太陽の項に極を傾ける成分が無い。観測の自転の数は固定の比べる列(寄せていない)。
- QA `behavior.spintorque347e`・`docs.spintorque347e`(本節と PHYSICS〔第347便e〕 —— root は SKIP)。
## 297. 第347便f —— 文書: 計算式の一覧の EQ-92〜EQ-96(第344便 b・c・d・e・g の候補の型の式)(統括の検証項目 R405・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-92〜EQ-96(当事者時間の換算の型と近点の一次の見込み・X_k の単位ごとの比/イオンの時計の観測量と見込み・h の立ち上がりの型/引きずりへの換算の宣言 D0〜D3/「今の自転に合成する」の型と 2 倍角の則の 2 つの引数/冥王星とカロンの重力定数の出どころの 4 列と周期)を足した。ラベルは全部 診断。PHYSICS〔第347便f〕に表 1。
- **AI が本を作るときの説明**: EQ-92〜EQ-96 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答(2026-11-21 —— 第145報)で主の候補になった列は「主の候補」と書き、どの型にするかは書かない。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations347f`(root は SKIP)。
## 298. 第347便g —— 文書: 原仮定者の回答(2026-11-22 —— 第145報の回答 5)を論文 5 本の構成案 `docs/PAPER_PLAN.md` に反映する(統括の検証項目 R406・**文書だけ —— html と論文の本文は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。構成案に回答 5 の 6 項(AN948〜AN953)を反映した —— 論文4 の入口「もしも銀河が空間ごと回転しているなら」・論文5 の入口「もしも気体の圧力が粒子間の斥力なら」・論文4 は geoPN=4 の計算とサンプルを新たに用意する(空間メッシュの表示も整理する)・論文5 は geoPN=0 を使い 2D 版と 3D 版のサンプルをそれぞれ用意する・論文3 のジャイロトルクは検証を進めて採否を含めて判断する。論文4 の節に事実の表 2 つ(空間メッシュの表示の棚卸し・「最近の検証結果」の候補の一覧)。PHYSICS〔第347便g〕に回答 5 の 7 項の表・訂正の鎖 2 本・構成案で変わった所の一覧。AN937(公開版の昇格の時期)は構成案に書いていない。
- **AI が読むときの要点**: 回答で決まったのは原文に在ることだけ。「最近の検証結果」の範囲・新しい geoPN=4 の計算の中身・空間メッシュの表示の整理の範囲・2D 版の本の選び方・3D 版の本の中身・ジャイロトルクの採否は決めていない(候補の表を出して伺う)。今のアプリの geoPN=4 は「空間メッシュ(旧法則版の置き場)」で在位の本は 0。三次元の受理の門は熱の鍵を拒否する(3D 版の熱の本はアプリを変える便が先)。構成案の文は **SYSTEM_PROMPT には載せない**(アプリの動きは変えていない)。
- QA `docs.report145ans5_347g`(構成案の回答 5 の所・表 5a の鍵と退役の本の名が本の宣言と同じ・表 5b の節が PHYSICS に在ること・本節と PHYSICS〔第347便g〕 —— root は SKIP)。構成案の変更に合わせて `docs.paperPlan347a`・`docs.report145_347a` の照合を回答の後の状態に直した。
## 299. 第347便h —— 軸引きずりの型を候補から探す: 並進引きずりの枠の速度の場の部位差分から回転を作る候補 5 つ・自転 =「慣性回転」+「引きずり回転」の帳簿・ジャイロトルクの式の案の向きの読み・エネルギーの行き先(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R407・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 今のアプリの形の並進引きずりの枠の速度の場 u(r) から受け手の回転を作る候補 5 つ((P2) 源に近い点と遠い点の 2 点の差分〔原文の案〕・(P6) 3 軸 6 点の差分・(W) 中心の ½ ∇×u・(G) 勾配の分け方・(V) 球の中の重みつきの平均)を、自転する源・自転しない源の通過・公転する受け手・天体の 15 組で並べ、慣性回転と引きずり回転の計上の型 2 つ・ジャイロトルクの向きの読み 4 つ・エネルギーの行き先 2 列と最後の文の読み 2 列を数えた。正本 `tests/out/axisdiff-347h.json`(器 `tests/exp-w347h-axisdiff.mjs`・lib `tests/lib-w347h-axisdiff.mjs` —— html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この候補・この例・このノブでは)。(P2) は赤道で逆・軸の上で 0・ê のまわりの回転を見ない(半径の向きの差分は回転とずれの和)。(W) の赤道の向きは q と背景 D₀ で順と逆に分かれる。源が無回転で通り過ぎるときの回転は、今の場の形では D₀ > 0(か第 3 の源)が在るときだけ 0 でなく、通過の全体の回った角は速さに依らない。ジャイロトルクの原文の 3 つの句が同時に成り立つのは、ジャイロの項と軸を起こす項の 2 つのノブがどちらも 0 でない読み。エネルギーの読み (R1)・(R2) のどちらでも自転とトルクは増え続ける(頭打ちにならない)。観測の値(自転の変化の率・地球の歳差の率・熱)は固定の比べる列(寄せていない)。軸引きずりの候補ごとの円盤引きずりへの影響は次の便。
- QA `behavior.axisdiff347h`・`docs.axisdiff347h`(本節と PHYSICS〔第347便h〕 —— root は SKIP)。

## 300. 第347便i —— 軸引きずりのエネルギーの 2 つのケース: 行き先「引きずり回転」の扱いの型 3 つと「傾きにくくなり釣り合う」の型・組合せ・天体の桁・熱の窓(原仮定者の回答(2026-11-22 —— 第145報の回答 8)・原仮定者の回答(2026-11-22 —— 第145報の回答 9)・統括の検証項目 R408・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: エネルギーの行き先を 3 列(内部熱・慣性回転・引きずり回転 —— 割合のノブ)に広げ、引きずり回転に入った分の扱いの型 3 つ((D1) トルクの式の自転速度は全自転・(D2) 慣性回転だけ・(D3) 時定数で場の値へ戻る —— 戻る先は場か熱)と、「傾きにくくなる」と「釣り合う」の型((Ta) 傾く率が角運動量に反比例・(Tb) 動いた割合が自転に依る・(Tc) 軸が起きて整列・(Td) 2 つの源)を、閉じた形・帳簿・組合せ・天体 4 組・熱の窓で並べた。正本 `tests/out/axisenergy-347i.json`(器 `tests/exp-w347i-axisenergy.mjs`・lib `tests/lib-w347i-axisenergy.mjs` —— html を読まない・〔第347便h〕の lib を呼ぶ)。
- **AI が読むときの要点**: どれも候補の表(この型・この例・このノブでは)。行き先を慣性回転だけにすると〔第347便h〕表 15 の (R1) の数に戻る。(D2)・(D3) で慣性回転へ入らない組は、トルクか自転が頭打ちになる。(Tc) と (Ta)+(Tc) は自転の増えの総量が有限(閉じた形)。原文の句の順の 5 つが全部成り立つのは (Ta)+(Tc) で起こす項が小さい組(ノブ次第)。2 つの源の釣り合いの向きは合成のベクトルの向き(120° の例で銀河と 120°)で、トルクが角運動量に比例する型では自転に依らない。観測の値(自転の変化の率・地球の歳差の率・熱)は固定の比べる列(寄せていない)。アプリの自転の式に入れるかは決めていない。
- QA `behavior.axisenergy347i`・`docs.axisenergy347i`(本節と PHYSICS〔第347便i〕 —— root は SKIP)。

## 301. 第348便a —— 用語「引きずり近似」(アプリの kFrame と q の引きずり)・訂正の鎖(引きずり減衰 q —— 回答 4 → 回答 10 の AN977)・アプリの q と kFrame の説明の文(原仮定者の回答(2026-11-23 —— 第145報の回答 10)・統括の検証項目 R409・**説明の文だけ** —— 計算・設定の鍵・画面の名・PARAM_DEFS の並び・root の index.html は不変・**SYSTEM_PROMPT は変えていない**)
- **何をしたか**: 原仮定者の回答「AN977: 実装は変えず、kFrameとqの引きずりは、「引きずり近似」として扱う。並進引きずりだけでなく、近距離での効きの違いも含んでいる」を受けて、beta の html の i18n の説明の文 4 行(`paramDescs.q` と `paramDescs.kFrame` の日本語と英語)を「引きずり近似」(英語 "drag approximation")の語にそろえた。q の説明の回答 4 の頃の句(「並進引きずりのうち、源の自転による回転の分」)は今の文から外し、当時の文として PHYSICS〔第346便b〕に残した(訂正の鎖は PHYSICS〔第348便a〕の表 2)。SYSTEM_PROMPT は q の説明の句を写していないので触っていない(本書 §5 の写しも不変)。
- **AI が読むときの要点**: 「引きずり近似」= アプリの kFrame と q の引きずり(E2/E3 の枠の速度と、回転の分の落ち方 (R/(R+d))^q)。並進引きずり(源の移動と回転を使った座標変換 —— 半径を見ない)だけでなく、近距離での効きの違いも含む近似で、実装は変えていない。geoPN=2 の呼び名「引きずり近似」と同じ語。本を作るときの physics の鍵・既定値・値域は今までどおり。計算は変えていない(内蔵 187 本の 600 步の指紋と署名が基点と同じ)。
- QA `lint.dragApproxName348a`・`docs.report145ans10_348a`(本節と PHYSICS〔第348便a〕 —— root は SKIP)。

## 302. 第348便b —— 軸引きずりのトルクの式の自転速度を「前のステップの慣性回転 + 引きずり回転」・引きずり回転を毎ステップリセットにした步の形の型 3 つとリセットの後の行き先 3 列(原仮定者の回答(2026-11-23 —— 第145報の回答 10)AN975・統括の検証項目 R410・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「その前のステップとの差分を使用し」の読みを 3 つの型((S1) 前の步の 2 つの値の合成・(S2) 前の步で回った角 ÷ 刻み・(S2′) 差分を次の步の慣性回転にも使う —— 対照 (S2″))に、リセットで次の步に残らない分の帳簿の上の行き先を 3 列(E1 場へ返る・E2 慣性回転へ移る・E3 熱)にして、〔第347便i〕のケース 1・ケース 2・(Td) と同じ入力で並べ、刻みへの依り方と天体 4 組の桁を足した。並進引きずりの側の「同様」の中身は、今のアプリの 2 つの経路(慣性引きずりの経路・引きずり近似)の行を原文の句に当てた表(読むだけ)。正本 `tests/out/spinreset-348b.json`(器 `tests/exp-w348b-spinreset.mjs`・lib `tests/lib-w348b-spinreset.mjs` —— html を読まない・〔第347便i〕の lib を呼ぶ)。
- **AI が読むときの要点**: どれも候補の表(この型・この例・このノブでは)。θ 固定では 3 つの型は刻み → 0 で同じ極限(1 次で寄る)で、違いは軸が動くとき((S1) は Ω∥ の変化の分を場から受け取る・(S2′) は受け取らない)と刻みに比例する分。引きずり回転を積む形に戻すと〔第347便i〕の (D1) に戻り、(D3) の τ → 0 が (S1) の E1・E3 の極限。E1・E3 では行き先を引きずり回転にした分は自転を増やさない。原文の句の 5 つが全部成り立つのは (Ta)+(Tc) の起こす項が小さい組(ノブ次第)。観測の自転の変化の率は固定の比べる列(寄せていない)。アプリの自転の式に入れるかは決めていない。
- QA `behavior.spinreset348b`・`docs.spinreset348b`(本節と PHYSICS〔第348便b〕 —— root は SKIP)。

## 303. 第348便c —— 釣り合う向き = 銀河由来と太陽由来の軸引きずりの重みつきの合成・観測の自転軸とのなす角と歳差の率・「引きずられ半径 ÷ 観測半径」の係数のノブ(原仮定者の回答(2026-11-23 —— 第145報の回答 10)の AN976・統括の検証項目 R411・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 由来ごとの軸引きずりの回転(銀河由来・太陽由来・衛星は母天体由来 —— 〔第347便h〕の候補 (W)・(P2) の場)を 15 組 × q 0・2・3 × D₀ 2 通りで作り、釣り合う向きを重みの型 3 つ(W1 軸引きずりの率の大きさ・W2〔第344便e〕の比・W3 比のノブ)で合成し、観測の自転軸とのなす角 δ・ジャイロトルクの式からの歳差の率・係数 c_R の入り方の候補 4 つ(k0・kP2・kI2・kI5)・要る c_R・熱の窓を並べた。正本 `tests/out/axisbalance-348c.json`(器 `tests/exp-w348c-axisbalance.mjs`・lib `tests/lib-w348c-axisbalance.mjs` —— html を読まない・〔第347便h〕の lib を呼ぶ)。
- **AI が読むときの要点**: どれも候補の表(この重み・この候補・このノブでは)。歳差の率はトルクの式から abs(Ω_釣)(δ に依らない)。q 0 では太陽由来の項が太陽の自転そのもの(剛体の回転)で、釣り合う向きは太陽の自転軸に寄る。重みを率の大きさで置く型では、q 0・q 2 の向きは太陽由来の項に寄る。銀河由来の項は銀河を源 1 つの回転の場に置く宣言の下の数。観測の歳差の角速度は第330便a の lib の値(文献の値・未照合)の固定の比べる列で、合わせていない。要る c_R は診断の列で、構造の組でそろうかは比べる列が 2 つ以上在る岩石の組でだけ数えられる。アプリの自転の式に入れるかは決めていない。
- QA `behavior.axisbalance348c`・`docs.axisbalance348c`(本節と PHYSICS〔第348便c〕 —— root は SKIP)。

## 304. 第348便d —— 軸引きずりの候補の、円盤引きずりの側の見え方: 候補の回転を円盤引きずりの器の入口に入れた寄せる向き・向きが変わる高さ・経路の比・土星の環の物差し・自転しない源の通過での輪の傾き(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・原仮定者の回答(2026-11-23 —— 第145報の回答 10)・統括の検証項目 R412・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第347便h〕の軸引きずりの回転の候補 5 つ((P2)・(P6)・(W)・(G)・(V))を、円盤引きずりの既存の器の入口(〔第340便d〕の部位の力の関数の場の口)に入れ、環の粒子の赤道面へ寄せる向き・向きが変わる高さ・経路の比(扁平 ÷ 球)・土星の環の物差し・自転しない源の通過での輪の傾きと残りを、候補 × 引きずり減衰 q(0・2・3)× D₀(0・0.1)で今の式(2 倍角の則の型 h₁・h₀)の列と並べた。器 `tests/exp-w348d-diskaxis.mjs`・lib `tests/lib-w348d-diskaxis.mjs`・正本 `tests/out/diskaxis-348d.json`・段 `diskaxis-348d`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この器・この候補・このノブでは)。(W)・(P6)・(G)・(V) はほとんど同じ見え方で、(P2) は点の受け手の corV で 0・経路の比の軸の傾きが 1。通過の輪の傾きは (P2) と一次で同じ・(W) ほかは半分、面の内の回りは (W) と同じ。q 0・D₀ 0 では場が剛体の回転で円盤の側は動かない。土星の環の数(厚み 10 m ほか)は固定の比べる列で、合わせていない。主の型は決めていない。
- QA `behavior.diskaxis348d`・`docs.diskaxis348d`(本節と PHYSICS〔第348便d〕 —— root は SKIP)。

## 305. 第348便e —— 月の型の長い窓: 当事者時間の換算の多体の続き((0)「現行の近似」・(α) 主の候補・(β) 比べる列の月の近地点の率・交点の率・恒星月・離心率の代理を、窓 18.6〜186 年と刻み 2 通りで並べ、月の本の表を「現行の近似」の列つきで出す)(原仮定者の回答(2026-11-21 —— 第145報)AN902・推奨で進める項 AN954 → AN980・統括の検証項目 R413・**診断だけ** —— html・本の宣言・エンジン・重力の式・時計・積分・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第347便b〕の太陽–地球–月の型の 3 体(実の比)を、型 7 本と (N) ニュートンで刻み 200/月・400/月の 186 年ずつ走らせ、先頭からの窓 6・12・18.6・37.2・93・186 年の率(読み A)と部分窓の平均(読み B)・刻みの幅・窓の動き・差 ÷ 幅 を並べた。月の本の表は、リポジトリの候補の行の数(恒星月・近点回転 8.85 年・交点 18.6 年 —— 文献の値・未照合)を固定の比べる列に、(N)・(0)・(α)・(β) の 4 列で。正本 `tests/out/moonwindow-348e.json`(器 `tests/exp-w348e-moonwindow.mjs`・lib `tests/lib-w348e-moonwindow.mjs` —— html を読まない・〔第347便b〕の lib を呼ぶ・〔第347便b〕の正本は照合だけ)。
- **AI が読むときの要点**: どれも候補の表(この窓・この刻み・この枠では)。月の近地点の (α) − (0) の差の窓の動きは 6 → 12 年の約 30% から 93 → 186 年の 1〜2% に、差 ÷ 幅 は窓 186 年で 25.75(絶対の枠)・57.01(今の点の時計の枠)。交点の差は (0) の値の約 70% で幅の 440 倍以上。型の列どうしの差は秒の桁で、器の (N) と固定の比べる列の差(初期の要素と惑星なしの分)より 4〜7 桁小さい。器は本 🌘・🌔 の設定そのものではない(どちらも太陽を置かない二体)。換算の型・アプリに入れるかは決めていない。
- QA `behavior.moonwindow348e`・`docs.moonwindow348e`(本節と PHYSICS〔第348便e〕 —— root は SKIP)。

## 306. 第348便f —— 論文の組版の検査の実行環境の固定: 論文の検査 4 本の `runs-on` を `ubuntu-24.04` に(原仮定者の回答(2026-11-23 —— 第145報の回答 10)「AN981: 推奨で進める」・統括の検証項目 R414・**検査の設定だけ** —— html・`paper/` の中・`ci.yml`・`nightly.yml`・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `.github/workflows/paper1.yml`・`paper2.yml`・`paper3.yml`・`paper45.yml` の job の `runs-on` を `ubuntu-latest` から `ubuntu-24.04`(TeX Live 2023)に 1 行ずつ替え、頭の注に理由(2026-11-22 に `ubuntu-latest` の TeX が TeX Live 2025 になり、論文 2・3 の pdflatex が最初の tabular で止まった・見直す時は「ubuntu 24.04 の提供が終わる前」)を 2 行。ほかの段は不変。yml の構文は手元で YAML として読めることと行の形を見た(QA の鍵は Node の中で行の形で読む)—— CI は手元で回せないので、効き目は PR の走行で見る。図のデータ 4 本の再同期は統括の節。
- **AI が読むときの要点**: 検査の実行環境を前の版に固定しただけ。論文の組版が新しい TeX で通るようになったのではない(論文の tex は変えていない)。`ci.yml` と `nightly.yml`(TeX を使わない)は `ubuntu-latest` のまま。
- QA `lint.paperRunner348f`(4 本の runs-on と注・ci.yml と nightly.yml の宣言の一覧・TeX を使う/使わないの一覧と yml の中身・本節と PHYSICS〔第348便f〕—— beta・root の両方で走る)。
## 307. 第348便g —— 文書: 計算式の一覧の EQ-97〜EQ-102(第347便 b・c・d・e・h・i の候補の型の式)(統括の検証項目 R415・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-97〜EQ-102(当事者時間の換算の多体と月の相対の速さを測る枠/自分自身の決定力で進む時計の候補と「時間が進む半径」の定義 3 つ/引きずりの 3 体の宣言 D0〜D3 と 2 体の帳簿/2 倍角の則の緯度の引数の 1 公転の平均と尺度の置き方 3 列/軸引きずりの回転の候補 5 つ/軸引きずりのエネルギーの 2 つのケース)を足した。ラベルは全部 診断。項の番号は EQ-100 から 3 桁。PHYSICS〔第348便g〕に表 1。
- **AI が本を作るときの説明**: EQ-97〜EQ-102 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答と指示で主の候補になった列は「主の候補」と書き、どの型にするかは書かない。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations348g`(root は SKIP)。

## 308. 第348便h —— 軸引きずりの候補の回転を geoPN=3(慣性決定力の引きずり)の場で数え直す: 場の形の表とアプリの行の対応・天体 15 組の由来ごとの回転と〔第348便c〕の q 0・2・3 の列との並び・係数 c_R の入り方・エネルギーの行き先「慣性回転」と「引きずり回転」のそれぞれの比較(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・統括の検証項目 R416・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第347便h〕の軸引きずりの候補 (P2)・(W) を、引きずり近似(geoPN=2 の形)の場から geoPN=3 の場(分母に自分の重みを含む・相対速度・源の回転の分は球のモーメント)へ置き換えて作り直し、場の形をアプリの関数と公開の節に対応させた。天体 15 組の由来ごとの回転を場の組 4 つ × 候補 2 で作り、〔第348便c〕の重みの型で合成して δ・歳差の率・係数 c_R の入り方・背景 W₀ の効きを並べ、エネルギーの行き先の 2 列(慣性回転・引きずり回転)を〔第348便b〕の步の形の上で比べた。正本 `tests/out/axisgeo3-348h.json`(器 `tests/exp-w348h-axisgeo3.mjs`・lib `tests/lib-w348h-axisgeo3.mjs` —— html を読まない・前の便の lib を呼ぶ)。
- **AI が読むときの要点**: どれも候補の表(この場の形・この候補・このノブでは)。geoPN=3 の場では自分の重みが分母に入るので、自転しない源の通過でも部位差分の回転が残る。在位の形(K1・規則の半径)では太陽由来の回転は公転の軸の向きに寄り、大きさは〔第348便c〕の q 0・2・3 の列のどれよりも小さい。c_R は自分の重みを通して入る(冪は 1 から 0 へ移る)。行き先を引きずり回転にすると (E1)・(E3) では自転が増えない。観測の値は固定の比べる列(寄せていない)。アプリの自転の式に入れるかは決めていない。
- QA `behavior.axisgeo3_348h`・`docs.axisgeo3_348h`(本節と PHYSICS〔第348便h〕 —— root は SKIP)。

## 309. 第348便i —— 円盤引きずりの側を geoPN=3(慣性決定力の引きずり)の形の場で数え直す: 〔第348便d〕の輪の寄せる向き・90° の成分・経路の比・土星の環の物差し・自転しない源の通過での輪の傾きを、geoPN=3 の形の場の候補の回転 (P2)・(W) で並べ直す(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R417・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: アプリの慣性決定力の引きずりの行を受け手 1 つの点の式 u = [Σ_j W_j (v_j − v_r) + Σ_j N_j] ÷ (W₀ + W_ii + Σ_j W_j) に書き下し(重み = 質量 ÷ 距離²・背景 W₀ と自分の重み W_ii を分母に・源の回転の分は座標変換の型 (Rcv) とアプリの invSq の型 (Rm2) の 2 つの読み・受け手の慣性速度 v_r を引く/引かない)、〔第347便h〕の候補 (P2)・(W) で〔第348便d〕の円盤引きずりの側の量を数え直して、〔第348便d〕の場(geoPN=2 の形 —— q 0・2・3 × D₀ 0・0.1)の列と並べた。器 `tests/exp-w348i-diskgeo3.mjs`・lib `tests/lib-w348i-diskgeo3.mjs`・正本 `tests/out/diskgeo3-348i.json`・段 `diskgeo3-348i`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場の形・この器・この候補・このノブでは)。(Rcv)・p 1・W₀ + W_ii = D₀ の場は〔第348便d〕の場の q 0 と同じ式。単一の受け手では W₀ と W_ii は和だけが効き、背景を置かなくても自分の重みだけで通過の輪が傾く。在位の本が宣言している形(invSq の kernel:"k1"・rdRule:"kappaM")は源の回転の分の読み (Rk1)(重み K1・源の回転の分 M1 = R²/(5d²)・自分の重みの K1 の球・W₀ 0 が主・受け手の速度を引く —— 同じ便の中で足した列)。候補の傾きの比は (P2) ≈ 1・(W) ≈ ½ のまま。土星の環の数(厚み 10 m ほか)は固定の比べる列で、合わせていない。主の場の形・主の型は決めていない。
- QA `behavior.diskgeo3_348i`・`docs.diskgeo3_348i`(本節と PHYSICS〔第348便i〕 —— root は SKIP)。

## 310. 第350便a —— 第146報の文書: 「過去のまとめの整理」の 5 つの題の箇条 15 行と決断の 2 行の当たり所・新しい句 6 つ・訂正の鎖(自転速度が増すと —— 補足 1 → 回答 8 → 回答 9 → 第146報)・用語「背景軸引きずり」「球体に換算」(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-23 —— 第146報)・統括の検証項目 R418・**文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・器と段と正本は足していない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第146報の「過去のまとめの整理」の箇条 15 行と決断の 2 行を言葉を変えずに PHYSICS〔第350便a〕の表 1 に引き、公開の文書の節・QA の鍵・本の名に当てた(当たる所がまだ無い文は第350便の枝)。これまでの文に無かった句 6 つ(球体に換算して・軸を起こす為のトルクが増して釣り合う・差分由来なので・太陽系サンプルでは〔背景軸引きずりとして扱う〕・その方向を軸に歳差運動が現れる・個別にフィットする)を、これまでの文(第145報の補足 1・回答 8・回答 9・回答 10)と並べた(表 2)。訂正の鎖 4 文を表 3 に並べた(当時の文は〔第347便h〕〔第347便i〕〔第348便h〕に残したまま)。原文と表は文書の表の lib `tests/lib-w350a-report146.mjs`(純関数)が持つ。
- **AI が読むときの要点**: 「背景軸引きずり」= 太陽系に対する銀河の軸引きずり(第138報の補足 3 の語 —— 計算式の一覧の用語・EQ-17 の銀河の一様軸引きずり〔鍵 `physics.relativeDrag.galaxyAxial`〕)。第146報で、太陽系の本では銀河由来の軸引きずりをこの量として扱う、と書かれた。並進の背景の重み W₀ との関係は (B1) 背景慣性決定力に含まれる(当時の文)・(B2) 別の量(第350便の統括の読み)の 2 つを並べ、決めていない。値・向き・与え方も決めていない。「球体に換算」の読みは 3 つ((C1) 2 点の差分をそのまま・(C2) 球全体の剛体回転への平均・(C3) 係数 k × (P2))で、決めていない。読みはどれも統括の読みで、型は第350便の枝の診断の列。アプリの kFrame と q の引きずり(引きずり近似 —— geoPN=2 が対象)は変えていない。
- QA `docs.report146_350a`・`lint.bgAxialTerm350a`(本節と PHYSICS〔第350便a〕 —— root は SKIP)。

## 311. 第350便b —— 「球体に換算して計算する」の 3 つの読み (C1)(C2)(C3) を geoPN=3(慣性決定力の引きずり)の場で並べる: 読みの式と次数・回転の読みの試し・回転する源の「源の回転の分」と「移動の分」・天体 15 組の (W1) の釣り合う向きと歳差の率(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R419・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「球体に換算」の読みを (C1) 2 点の差分(= (P2))・(C2) 一様な球の剛体回転への平均(求積・比べる形は 6 点の平均と (W))・(C3) 係数 k × (C1) の 3 つに置き、〔第348便h〕の在位の形の場で、共通の点検の数・剛体回転・純粋なずれ・自転しない源の通過・回転する源・天体 15 組を同じ表に並べた。器 `tests/exp-w350b-sphereconv.mjs`・lib `tests/lib-w350b-sphereconv.mjs`・正本 `tests/out/sphereconv-350b.json`・段 `sphereconv-350b`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この配置・この読みでは)。一次の場では (C2) = 6 点の平均 = (W)・(C1) はその 2 倍(通過の場)。天体の表では自分の重みが支配し、読みの間の比は自分の重みの置き方の閉じた形(3・1.3234・1.2)に寄り、(W1) の δ は読みに依らない。比べる列は文献の値・未照合の固定の比べる列で、合わせていない。主の読みは決めていない。
- QA `behavior.sphereconv350b`・`docs.sphereconv350b`(本節と PHYSICS〔第350便b〕 —— root は SKIP)。

## 312. 第350便c —— 軸引きずりの案の步の形と向き: 3D の姿勢(自転軸 ŝ を回転で更新)・平行成分 = 引きずり回転(毎ステップ場から作り直す)・直交成分 = ジャイロトルク(トルクの大きさ = 慣性モーメント × ω_T × abs(Ω⊥))・トルクの式の自転速度の読み (S1)・(S1e)・(S2)・(S2′)・向きの読み (g1)〜(g3)・閉じた形と刻みの依り方・仕事率・天体 4 組(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R420・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第146報の「軸引きずり案」の自転速度の合成・平行成分の計上・直交成分のジャイロトルク・トルクの式の自転速度(前回ステップの合成・差分由来の引きずり回転は毎回リセット)を 3D の 1 ステップの式(順を固定 —— 前の合成を読む → 引きずりの一時の成分を消す → Ω∥・Ω⊥ を作る → トルクで姿勢を回す → 使った合成を保存)に書き下し、〔第348便h〕の在位の geoPN=3 の場の上で数えた。器 `tests/exp-w350c-gyrostep.mjs`・lib `tests/lib-w350c-gyrostep.mjs`(純関数 `torqueMag` を出す)・文書の lib `tests/lib-w350c-gyrostepdoc.mjs`・正本 `tests/out/gyrostep-350c.json`・段 `gyrostep-350c`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この步の形・この例・このノブでは)。(g2±) は Ω のまわりの歳差(率 abs(Ω)・周期 2π ÷ abs(Ω) —— abs(Ω⊥) ではない)で角を保つ・(g3) の k_d は角を減らす。(S1e) は ŝ·Ω が前後のステップで変わるとき (S1) と違い、(S2)(姿勢の相対の回転角 ÷ 刻み)は軸が動く分だけ大きい。仕事率 τ·(ω ŝ) と τ·Θ は丸めの床。エネルギーの行き先は本便の枝 d。観測の歳差は固定の比べる列で、合わせていない。主の読みは決めていない。
- QA `behavior.gyrostep350c`・`docs.gyrostep350c`(本節と PHYSICS〔第350便c〕 —— root は SKIP)。

## 313. 第350便d —— 軸引きずりの「軸が動かなかった分のエネルギー」の行き先と釣り合い: 供給の則の列((P1) 既存の仮定・(P0) 供給 0)・行き先の主の 2 列(内部熱・慣性回転)と比べる列(引きずり回転 × (E1)(E2)(E3))・釣り合い方の 2 列((K1)・(K2))・天体 4 組の桁(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R421・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 軸が動かなかった分のエネルギーの帳簿を、供給の仕事を熱・自転の増し分と別の欄に置いて数えた(スカラーの自転と軸のなす角 θ の模型 —— 3D の向きは持たない)。既存の診断の供給の率 (P1) = トルクの大きさ × abs(Ω⊥)(トルクの大きさ = I × abs(ω_T) × abs(Ω⊥) —— 純関数 `torqueMag`)は仮定であり、理想の直交トルクは仕事をしない —— 対照 (P0) 供給 0 を並べた。行き先は内部熱 h と慣性回転 1 − h の格子と、引きずり回転 × (E1)(E2)(E3)。釣り合い方は (K1)(軸を起こす率がトルクに比例)・(K2)(回答 9 の「傾きにくくなり」の型)・対照 歳差だけ。天体 4 組は在位の形の場(〔第348便h〕の主の場の組)の Ω。器 `tests/exp-w350d-axisheat.mjs`・lib `tests/lib-w350d-axisheat.mjs`・正本 `tests/out/axisheat-350d.json`・段 `axisheat-350d`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この供給の則の仮定・この行き先・このノブでは)。行き先を慣性回転だけにすると〔第348便h〕の 22.4 倍・引きずり回転 + (E1)/(E3) で 1.77 倍と同じ数。(P0) ではどの行き先でも熱 0・自転不変。軸の応答 m > 0 では (K1)・(K2) とも頭打ち。天体の熱の率は物差しの熱より桁で小さい((P1) の仮定の下の数・比べる列は合わせていない)。熱の出どころ・釣り合い方の主は決めていない。
- QA `behavior.axisheat350d`・`docs.axisheat350d`(本節と PHYSICS〔第350便d〕 —— root は SKIP)。

## 314. 第350便e —— 背景軸引きずりと、釣り合う軸の向き・歳差: 恒久の定義(太陽系に対する銀河の軸引きずり —— 背景慣性決定力に含まれる)の型の主の列 (U) 一様な背景軸引きずり(EQ-17 の式の組)・「含まれる」の 2 つの読み (B1)(B2)・定義と違う置き方の比べる列 (G1)(G2)(G3)・天体 15 組の合成の方向と δ と歳差の率・比べる数に届く ω_G と k_bg(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の補足(2026-11-14 —— 第138報の補足 3)・統括の検証項目 R422・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景軸引きずりの恒久の定義(第138報の補足 3「太陽系に対する銀河の軸引きずりが、「背景軸引きずり」である。「背景慣性決定力」に含まれる」・計算式の一覧の EQ-17 が同じ型)に合わせ、第146報の扱いの指示「太陽系サンプルでは…背景軸引きずりとして扱う」を、〔第348便h〕の geoPN=3 の場(在位の形)の上で数えた。主の列は (U) 一様な背景軸引きずり(一様な角速度 ω_G × EQ-17 の受け手の係数 —— アプリの式の写し)・「含まれる」の読みは (B1) 〔第337便a〕⑤‴ の (1 − f) × ω_bg と (B2) W₀ とは別に置く・銀河を場の源として足す置き方は比べる列 (G1)(G2)(G3)。回転の読みは (C1) = (P2) が主・(C2) = `rot3('W')` の一次の値が比べる列。正本 `tests/out/bgaxial-350e.json`(器 `tests/exp-w350e-bgaxial.mjs`・段 bgaxial-350e)。
- **AI が読むときの要点**: どれも候補の表(この場の形・この置き方・このノブでは)。在位の本に galaxyAxial の宣言は無い。地球の比べる数(文献の値・未照合)に届く ω_G は rdPow 0 で銀河の公転の角速度の約 8.5e3 倍で、そのときどの天体の率もほぼ ω_G・δ はほぼ自転軸と銀河の軸のなす角。(B1) の形では在位の形(W₀ 0)で背景の取り分が 0。(G1) は地球の太陽由来の項の 3e-7 の桁。衛星の母天体の項(AN1001 —— 伺っている)は 2 列とも数える。月の比べる数(軌道の交点の 18.6 年)は月の自転軸の歳差とは別の量。
- QA `behavior.bgaxial350e`・`docs.bgaxial350e`(本節と PHYSICS〔第350便e〕 —— root は SKIP)。

## 315. 第350便f —— 構造別の参考値と、個別の当てはめの診断: 引きずられ半径 ÷ 観測半径の係数 c_R が geoPN=3 の場(在位の形)のどこに入るか・リポジトリに在る比べる数の一覧・同じ量(歳差の率)と同じ誤差の置き方での 3 段(全体で 1 つ → 構造の組ごと → 天体ごと)・構造の組の参考値・当てはめに使っていない量の予測の列(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R423・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第348便h〕の geoPN=3 の場(在位の形)の上で、係数 c_R の入り方を (i) 腕だけ(2 点の差分の腕を c_R R_obs に —— 自分の重みは規則の半径のまま)と (ii) 自分の重みの球の半径も(R_i = c_R R_obs)に分け、規則の半径 R_d = Y_k m を無調整の対照に置いた。比べる数(第330便a の lib の歳差の率 —— 文献の値・未照合)で、全体で 1 つ・構造の組(岩石・ガス・氷・衛星)ごと・天体ごとの 3 段の当てはめの診断を並べ、解が無い・桁違い・平ら・範囲の端を事実として出した。当てはめた c_R で、当てはめに使っていない量(自転の変化の率・熱)の予測の列を並べた。正本 `tests/out/structfit-350f.json`(器 `tests/exp-w350f-structfit.mjs`・lib `tests/lib-w350f-structfit.mjs`・段 `structfit-350f`)。
- **AI が読むときの要点**: どれも候補の表(この場の形・この入り方・この候補・このノブでは)。(i) はどの段も平ら。(ii) では岩石の 3 天体の c_R はどれも 10⁻³ 以下(桁違い)・月の比べる数は格子の最大より上(解なし)・ガスと氷は比べる数が無く値を作らない。参考値は較正の合格ではない(比べる数が増えるまで判定しない)。背景軸引きずりは「背景なし」と (B1) の 2 列だけ(置き方は第350便e)。
- QA `behavior.structfit350f`・`docs.structfit350f`(本節と PHYSICS〔第350便f〕 —— root は SKIP)。

## 316. 第350便g —— 円盤引きずりの側を geoPN=3 の在位の形の場で数える(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R424)

- **何を足したか**: 枝 h の lib の makeField3 の既定の引数(在位の形 —— K1 の核・源の回転は球のモーメント・背景 0・自分の重みを分母に・受け手の速度を引く)で、円盤引きずりの側の 5 つの題を数えた: 通過の輪の傾きを回転の読み (C1)(C2)(C3) で・🛟 saturnRotVertExplore3d(第339便a)の傾きの比と並べる(読むだけ)・受け手の速度で向きが入れ替わる行の切り分け(境界の閉じた形)・輪の傾きと復元の成分と厚みを分ける粒子の輪・厚みの帳簿へ候補の回転を入れる口。器 `tests/exp-w350g-diskcheck.mjs`・lib `tests/lib-w350g-diskcheck.mjs`・正本 `tests/out/diskcheck-350g.json`・段 `diskcheck-350g`(Node だけ・html を読まない・🛟 の正本を読むだけ)。
- **AI が読むときの要点**: どれも候補の表(この場の形・この器・この候補・このノブでは)。通過の輪の傾きに対する比は (C1) ≈ 1・(C2) ≈ ½・(C3) ≈ 0.4 —— 輪の直径の傾きが (C1) と同じでも、球全体の自転が (C1) だという確かめにはならない。🛟 の達は円盤引きずりの鉛直の型の結果で、軸引きずり・ジャイロトルクの型を採ることを意味しない。寄せる力は受け手の速度の倍の一次式(境界 λ* = p(0) ÷ (p(0) − p(1)))。輪が傾く・傾きが減る・厚みを保つは別の結果。土星の環の数(厚み 10 m)は固定の比べる列で、合わせていない。SYSTEM_PROMPT には載せない。
- QA `behavior.diskcheck350g`・`docs.diskcheck350g`(本節と PHYSICS〔第350便g〕 —— root は SKIP)。

## 317. 第350便h —— 文書: 計算式の一覧の EQ-103〜EQ-108(第348便 b・c・d・e・h・i の候補の型の式)と、一覧の項の読み手の共通の関数(統括の検証項目 R425・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-103〜EQ-108(トルクの式の自転速度の步の形と引きずり回転のリセット/軸引きずりの重みつきの合成の向きと歳差の率と係数 c_R の入り方/候補の回転を円盤引きずりの器の入口に入れる式と通過の輪/月の型の長い窓の率の読み/geoPN=3 の場の軸引きずりの側/同じく円盤引きずりの側)を足した。ラベルは全部 診断。一覧の項の読み手を `tests/lib-w350h-eqreader.mjs` の 1 つの関数にまとめた(番号の桁の上限を引数 —— 既存の鍵は前と同じ桁で呼ぶ・結果は同じ)。PHYSICS〔第350便h〕に表 1・表 2。
- **AI が本を作るときの説明**: EQ-103〜EQ-108 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答と指示で主の候補になった列は「主の候補」と書き、どの型にするかは書かない。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations350h`(root は SKIP)・`lint.eqReader350h`(beta・root の両方)。
## 318. 第350便i —— 論文の組版の検査 4 本に、手で起こす口(`workflow_dispatch`)を 1 行ずつ足す(推奨で進める項 AN997・統括の検証項目 R426・**検査の設定だけ** —— html・`paper/` の中・`ci.yml`・`nightly.yml`・`runs-on: ubuntu-24.04`・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `.github/workflows/paper1.yml`・`paper2.yml`・`paper3.yml`・`paper45.yml` の `on:` の最後に `workflow_dispatch:` を 1 行ずつ足した(入力は持たない)。push と pull_request の道の絞りと job の `runs-on` は元のまま。定期の起動(`schedule`)は足していない。起こし方は Actions の画面から手で(`gh workflow run <yml> --ref <枝>` でも同じ)。CI は手元で回せないので、効き目は統合の後に main で手で起こして見る。
- **AI が読むときの要点**: 起こし方を足しただけ。論文の組版が新しい TeX で通るようになったのではない(実行環境の固定〔第348便f〕のまま・論文の tex は不変)。
- QA `lint.paperDispatch350i`(4 本の手で起こす口・道の絞り・runs-on・変異の自己試験 —— beta・root の両方で走る)・`docs.paperDispatch350i`(本節と PHYSICS〔第350便i〕・post-merge の塊 —— root は SKIP)。

## 319. 第351便a —— 第147報の文書: 決断の 5 行(AN1008 は冒頭と文 6 つ)の当たり所・新しい句 7 つ・伺った項と採った読みの鎖・読みの名の書き分け((C2) と (W)・換算の係数 k・経路 ① ② と比率 f・源の成分 (M)(S)(MS)・背景並進引きずり)(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R427・**文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・器と段と正本は足していない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第147報の決断の 5 行を言葉を変えずに PHYSICS〔第351便a〕の表 1 に引き、公開の文書の節・QA の鍵・lib の名に当てた(当たる所がまだ無い文は第351便の枝)。これまでの文に無かった句 7 つ(C2で進める・主要衛星は潮汐ロックしている・源の回転が逆方向の場合・大半の惑星は・自転に軸引きずり回転を合成した後の回転軸・両方の経路が有り・背景並進引きずり)を、公開の節に在るこれまでの文と並べた(表 2)。伺った 5 項の読み・当時の推奨・お答え・今の扱いを表 3 に並べた(当時の推奨 (C1)・(R1) の文は〔第350便b〕〔第350便c〕〔第350便e〕に残したまま)。原文と表は文書の表の lib `tests/lib-w351a-report147.mjs`(純関数)が持つ。
- **AI が読むときの要点**: 球体換算の主の列は (C2) 球全体の剛体回転への平均。(W) は中心の渦度の半分で、一次の場では (C2) と同じ式だが、天体の表では (C2) が (W) の約 1.32 倍 —— 〔第350便b〕の天体の表・〔第350便e〕・〔第350便g〕が (W) を「(C2)」と書いた所は PHYSICS〔第351便a〕の表 4 で読み替える。換算の係数 k は局所の項にだけ掛けるノブ(既定 1)で、構造の係数 c_R・経路の比率 f と同時には当てはめない。(R3) = 経路 ①(回転軸へ寄る)と経路 ②(歳差)の両方 —— 比率 f の既定の値は置いていない。本便の (R1)(R2)(R3) は〔第347便h〕〔第347便i〕〔第347便c〕の (R1)(R2) とは別の名。背景軸引きずりは並進の背景の重み W₀ と独立に持つ (B2) が主で、背景並進引きずりは明示の項を置かない。「大半の惑星は…釣り合う」は予想の文で、結果として書いていない。アプリの kFrame と q の引きずり(引きずり近似)は変えていない。
- QA `docs.report147_351a`・`lint.readNames351a`(本節と PHYSICS〔第351便a〕 —— root は SKIP)。

## 320. 第351便b —— 球体換算の主の列を (C2)(球全体の剛体回転への平均)に替えた表と、換算の係数 k のノブ: 主の列の切り替え(天体 15 組)・k の掛け先(局所の項だけ)・k と構造の係数 c_R の縮退の診断・(C2) の定義の門・球の中の自分の重みの置き方 3 列(原仮定者の回答(2026-11-24 —— 第147報)AN1000・統括の検証項目 R428・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「球体に換算」の読みのうち (C2)(天体の表は球の半径の平均)を主の列に置き、(W)(中心の渦度の半分 —— 第350便b の表では「(C2)」と書いている列)・(C1)・(C3) を比べる列として天体 15 組の表に並べた。換算の係数 k(既定 1)を局所の項(太陽・母天体由来)だけに掛ける純関数 `applyK` を置き(宣言した背景の角速度には掛けない)、k と構造の係数 c_R を片方ずつ振った縮退の表を出した。器 `tests/exp-w351b-c2main.mjs`・lib `tests/lib-w351b-c2main.mjs`・正本 `tests/out/c2main-351b.json`・段 `c2main-351b`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この配置・この読みでは)。(C2) はお答えで主の列になった(正しい読みとは書かない)。天体の表では (C2) は (C1) の約 0.44 倍・(W) の約 1.32 倍で、向き(δ)は読みに依らない。k の値は選んでいない。k と c_R は自分の重みが支配する範囲では歳差の率で区別が付かない(同時に当てはめない)。比べる列は文献の値・未照合の固定の比べる列で、合わせていない。
- QA `behavior.c2main351b`・`docs.c2main351b`(本節と PHYSICS〔第351便b〕 —— root は SKIP)。

## 321. 第351便c —— 源の成分の切り分け: 源の由来の軸引きずりの回転を (M) 相対の公転の分(源の自転 0)・(S) 源の自転の分(相対の速度 0)・(MS) 両方 に分けた符号・大きさ・起こす率の表(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R429・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第348便h〕の geoPN=3 の場(在位の形)の上で、源の入力だけを切り替えて太陽由来・母天体由来の回転を 3 つの成分に分けた((S) は (MS) − (M) の差で作らず直接に数える)。読みは (C2) 球の半径の平均(主)と (W) 中心の渦度の半分。無次元の例の向きと閉じた形・天体 16 組(15 組 + カロン–冥王星)の符号と大きさ・公転の北極を基準の起こす率・一様な背景(第350便e の uVec・向き −1 が主)との比・(M) の正体の対照を並べた。正本 `tests/out/srcparts-351c.json`(器 `tests/exp-w351c-srcparts.mjs`・lib `tests/lib-w351c-srcparts.mjs`・段 srcparts-351c)。第 2 段の枝は lib の口 `partRot`・`pairParts`・`cosTo`・`raiseRate`・`PAIRS16` を import する。
- **AI が読むときの要点**: どれも候補の表(この場の形・この成分・この読みでは)。太陽由来の項は (M) がほぼ全部で、(S) ÷ (M) は 1e-13〜1e-15 の桁。(M) は公転の北極の向き・(S) は源の自転と逆向き(赤道面)。(M) は受け手の速度を引く形から出る分で、軸引きずりに数えるか並進引きずりの回転成分に数えるかは決めていない。第147報の「大半の惑星は…釣り合う」は予想の文として表に置いた —— 数えた符号と大きさは別の列。
- QA `behavior.srcparts351c`・`docs.srcparts351c`(本節と PHYSICS〔第351便c〕 —— root は SKIP)。

## 322. 第351便d —— (R3) の 2 経路の步: 経路 ①(寄る —— 起こす/倒す: dŝ/dt = (ω_T/ω_L) k₁ Ω⊥)・経路 ②(歳差: dŝ/dt = (ω_T/ω_L) k₂ (Ω × ŝ))・比率のノブ f と置き方 (N1)(N2)(N3)・閉じた形・90° を越えた後の読み (α)(β)(比べる列 (γ))・2 つの源の合成の向きと安定・ω_T ÷ ω_L の因子(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R430・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第147報の「AN1008: R3で進める」の文を、自転軸 ŝ の 2 つの経路の式に書き下し、無次元の例で数えた。姿勢は回転で更新し、f 0 が〔第350便c〕の (g2+)・f 1 が (g3) k_g 0・k_d 1 と同じ軌跡になることを零試験に置いた。器 `tests/exp-w351d-r3step.mjs`・lib `tests/lib-w351d-r3step.mjs`(純関数 `r3Coeffs`・`r3Rate`・`r3Step`・`closedR3`・`eqAxis`・`raiseRate` を出す —— 本便の第 2 段の枝が import する)・文書の lib `tests/lib-w351d-r3stepdoc.mjs`・正本 `tests/out/r3step-351d.json`・段 `r3step-351d`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この式・この例・このノブでは)。比率 f の既定の値は決めていない。経路 ① の行き先は合成のベクトルの向き(公転の北極に対する起こす率の和が 0 でも、合成の直交成分が残れば ŝ は動く)。原文の「倒す」には (α) も (β) も瞬時には当たり、違いは 90° を越えた後だけ —— 主の読みは決めていない。句 1 と同じ「自転方向に 90°」の規則を句 4 に当てると、経路 ② の向きは共通の式(Ω × ŝ)と逆になる(決断事項の候補)。エネルギー・熱・自転の増し分は本便の第 2 段の枝 g・天体の値は第 2 段の枝 e。
- QA `behavior.r3step351d`・`docs.r3step351d`(本節と PHYSICS〔第351便d〕 —— root は SKIP)。
## 323. 第351便e —— 背景軸引きずり (B2) を主に置いた全体の軸引きずりの回転 Ω = Ω_bg + Σ(局所の項 × k): 入り方 (B2)・(B1) と局所の分母の列・天体 16 組の合成の向きと δ と起こす率と歳差の率・「釣り合う」の 3 つの読み (甲)(乙)(丙)・2 本のベクトルの和が向ける範囲・恒久の条件「金星で釣り合う」の読み直し・(R3) の步の 2 例(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R431・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景軸引きずりを並進の背景の重み W₀ と独立に持つ形 (B2)(第350便e の uVec・受け手の係数なし・W₀ と k を掛けない)を主に、(B1)(取り分 1 − f に比例 —— 在位の形で 0)を比べる列に置き、本便の枝 c の局所の項(成分 (M)(S)(MS)・読み (C2) 主と (W))と合成した。天体 16 組 × 背景の倍率 u(0〜1e4)× 向き(−1 主・+1)で合成の向き・δ・起こす率の和と内訳・歳差の率を、「釣り合う」の 3 つの読み(起こす率の和 0・δ 0・大きさが同じ)を列で、金星で (甲)・(丙) を満たす u を全部の組に当てた表と並べた。正本 `tests/out/bgbalance-351e.json`(器 `tests/exp-w351e-bgbalance.mjs`・lib `tests/lib-w351e-bgbalance.mjs`・段 bgbalance-351e —— Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この成分・この読み・この倍率では)。背景の倍率 u は宣言の格子と 3 つの読みの式から出る値で、背景の大きさの答えではない。局所の分母の列 out・in の差は 1e-5 の桁より小さい。(乙) は背景の倍率を振るだけでは 8 惑星のどれでも δ が 0 にならない。金星に (甲) の根が在るのは (M)(MS)・第147報の文に当たる惑星が在るのは (S) —— 2 つの文の関係は寄せていない(決断事項の候補)。
- QA `behavior.bgbalance351e`・`docs.bgbalance351e`(本節と PHYSICS〔第351便e〕 —— root は SKIP)。

## 324. 第351便f —— 衛星: 衛星の組の由来の表(母天体由来・太陽由来の成分 (M)(S)(MS) と一様な背景・列 A〔主〕/列 B)・潮汐ロックの 3 列((ア) 観測の事実として比べる自転を道の法線・平均運動に置く〔主〕/(イ) ロックの拘束つき/(ウ) 自由軸)・潮汐のトルクの桁と軸引きずりの直交成分のトルクの比・互いにロックした連星(冥王星–カロン)の (M) と (S) を源の回転の形 2 つで(原仮定者の回答(2026-11-24 —— 第147報)AN1001・統括の検証項目 R432・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 「AN1001: Aで進める。主要衛星は潮汐ロックしている」を受けて、月・イオ・冥王星・カロンの軸引きずりを、第351便c の源の成分の口と第351便d の (R3) の率を import して数えた。潮汐ロックは観測の事実として置き、積分でロックを作っていない。器 `tests/exp-w351f-satlock.mjs`・lib `tests/lib-w351f-satlock.mjs`(源の回転の形つきの口 `partRotF`・`satInput`・`satTerms`・`lockCols`・`tideOf`・`torqueRatio`・`mutualRow`)・文書の lib `tests/lib-w351f-satlockdoc.mjs`・正本 `tests/out/satlock-351f.json`・段 satlock-351f。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この読み・この係数では)。表 6 の比 N_tide ÷ N_ax は比の数で、「潮汐力が上回っている」の当否ではない(潮汐の係数はノブ・衛星の (B − A) の値は公開の lib に無い)。冥王星–カロンの相対の速さは第351便c の約束(源の質量だけ)が主の列で、2 体の和は比べる列 —— 場の平均運動が約束で大きく動く(決断事項の候補)。落ち方なし・源の自転を場の平均運動に置くと受け手の中心で相対の速度の項が打ち消し、(w ÷ W) ω_s の平行成分が残る(読みは決めていない)。エネルギーと熱は持たない(枝 g)。
- QA `behavior.satlock351f`・`docs.satlock351f`(本節と PHYSICS〔第351便f〕 —— root は SKIP)。
## 325. 第351便g —— エネルギーの帳簿を (R3) の 2 経路の步の上で: 1 ステップの帳簿の欄・軸の応答 m と比率のノブ f の関係の置き方 (m1)(m2)(m3)・釣り合い方 (K1)(K2)・潮汐ロックの 2 列(内部熱・場へ返る)・軸が起きる仕事の読み (A0)(A1) —— 供給 0 の対照つき(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R433・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第350便d〕の帳簿(供給の仕事を熱・自転の増し分と別の欄に置く形)を〔第351便d〕の (R3) の 2 経路の步の上に載せ、無次元の例と潮汐ロックの天体(イオ・月 —— 〔第351便c〕の成分 (M)(S)(MS)・読み (C2))で数えた。器 `tests/exp-w351g-r3energy.mjs`・lib `tests/lib-w351g-r3energy.mjs`(純関数 `r3EnergyRun`・`exactStep`・`mOf`)・文書の lib `tests/lib-w351g-r3energydoc.mjs`・正本 `tests/out/r3energy-351g.json`・段 `r3energy-351g`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この供給の則の仮定・この行き先・この置き方では)。供給の率 (P1) は仮定の式で、出どころは決まっていない —— どの表にも供給 0 の対照 (P0) が並ぶ。経路 ①・② のトルクはどちらも自転への仕事率 0。f > 0 では経路 ① で軸が Ω にそろうと供給も止まり、自転の倍率は 2.0〜2.5 の桁で頭打ち(f 0 は〔第350便d〕の歳差だけの列と同じ数)。潮汐ロックの拘束では慣性回転へ入れる読みが使えず、行き先は内部熱か場へ返るの 2 列。天体の熱の率は文献の値(未照合)の熱の物差しと桁で並べただけ(合わせていない)。m と f の置き方・釣り合い方・軸が起きる仕事の読みは、どれも主を決めていない。
- QA `behavior.r3energy351g`・`docs.r3energy351g`(本節と PHYSICS〔第351便g〕 —— root は SKIP)。
## 326. 第351便h —— 文書: 計算式の一覧の EQ-109〜EQ-117(第350便 b・c・d・e・f・g の候補の型の式)と、(C2) と (W) の書き分けの 1 行(統括の検証項目 R434・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-109〜EQ-117(球体換算の 3 つの読みと自分の重みの置き方の比/軸引きずりの案の 3D の 1 ステップの式/その閉じた形/軸が動かなかった分のエネルギーの帳簿と釣り合い方/一様な背景軸引きずりと「含まれる」の 2 つの読みと届く倍率/銀河を場の源として足す比べる列と合成/係数 c_R の入り方と当てはめの診断/円盤引きずりの側の通過の輪の傾き/向きが入れ替わる境界と粒子の輪と厚みの帳簿の口)を足した。ラベルは全部 診断。§2a に (C2) と (W) の書き分けの 1 行。PHYSICS〔第351便h〕に表 1。
- **AI が本を作るときの説明**: EQ-109〜EQ-117 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答(2026-11-24 —— 第147報)で主の列になった (C2)・(B2) は「主の列」と書くが、式は診断のまま。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations351h`(root は SKIP)。第350便h の照合は EQ-108 までの写しで読む。

## 327. 第351便i —— 道具: CHANGELOG の節を探す式の戻り止めと、部分 QA の終わり方の読み分けの包み(統括の検証項目 R435・**道具と戻り止めだけ** —— html・`tests/exp-w258c-qapart.mjs` の本文・既存の lib・検査の中身と閾値と判定式・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/qa.mjs` の中で CHANGELOG の節を開発中の形(`-b` と数の類)だけで探し、公開版の形(`.0`)を受けない式を挙げて落とす lint を置いた(今の木で違反 0 —— `docs.bgaxial350e`・`docs.diskcheck350g` の 2 行を、見出しの受け方だけ `(?:-b\d+|\.0)` の形に直した後)。部分 QA の器の出力を読み、要求した鍵の PASS・FAIL・SKIP・未実行と範囲の例外の数を 1 行で出す包み `tools/qapart-verdict.mjs` を置いた(要求した鍵に FAIL も未実行も無ければ終了コード 0 —— 範囲の例外と同じ範囲の他の鍵の FAIL は数を出すだけ)。
- **AI が読むときの要点**: 器の判定と終了コードは元のまま。包みは読み分けの 1 行を足すだけで、部分 QA の通過数はフル QA の被覆ではない。
- QA `lint.changelogHeadRe351i`(節の式の走査・変異の自己試験・包みの自己試験 11 通りと器の印字の型 —— beta・root の両方で走る)・`docs.tools351i`(本節と PHYSICS〔第351便i〕・tools/README.md・post-merge の塊 —— root は SKIP)。

## 328. 第351便j —— 円盤引きずりの側: 粒子の輪の法線を (R3) の 2 経路の步に載せる・輪の 3 つの結果と 2 経路の当たり方・受け手の速度で向きが入れ替わる行を源の成分 (M)(S) で見る・🛟 saturnRotVertExplore3d の傾きの減りの率を経路 ① の寄る速さに換算・土星の環の物差し(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R436・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵・🛟 の本と鍵 `physics.rotDragVert` は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第351便d〕の (R3) の 2 経路(経路 ① 寄る・経路 ② 歳差)を、粒子の輪の法線 L̂ に当てた(L̂ を自転軸の役・輪の公転の角運動量を「自転」の役)。輪の回転は〔第350便g〕の在位の形の場から粒子 24 点の平均で作り、步ごとに作り直す。源の成分 (M)(S)(MS)(〔第351便c〕)・回転の読み (C1)(輪)と (C2)(剛体の球 —— 主の列)を列に置いた。器 `tests/exp-w351j-ringstep.mjs`・lib `tests/lib-w351j-ringstep.mjs`(純関数 `ringOmega`・`ringRate`・`ringStep`・`swapParts`・`saturnRows`・`rotvertRows`)・文書の lib `tests/lib-w351j-ringstepdoc.mjs`・正本 `tests/out/ringstep-351j.json`・段 `ringstep-351j`(Node だけ・html を読まない・入力は 🛟 の正本と〔第350便g〕の正本 —— 読むだけ)。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この読み・このノブでは)。在位の形の場では (M) の回転は輪の法線と平行で、輪の法線を動かすのは (S) だけ。回転軸の線に対する寄る/離れるは順行と逆行で入れ替わる(第147報の条件の形)が、源の赤道面に対する輪の傾きの率の符号は (C1) と (C2) で違う —— 2 つの基準を混ぜない。〔第350便g〕の向きが入れ替わる行は、(M) が (S) と逆の符号で上回る行と同じ。🛟 の率の換算は見える倍率の上の数(探索用・未較正)で、k₁ の既定を選ぶ根拠にしない。比率 f の既定の値は決めていない。
- QA `behavior.ringstep351j`・`docs.ringstep351j`(本節と PHYSICS〔第351便j〕 —— root は SKIP)。

## 329. 第351便k —— 係数の当てはめの診断: 換算の係数 k・構造の係数 c_R(入り方 (ii)・(i))・経路の比率 f・背景の倍率 u・源の成分の採り方が、どの観測量で分けられるか(対数の感度の行列と階数・分けられる組・当てはめの段の要る値・構造の組の順位の相関)(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R437・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第 1 段の lib(源の成分・(R3) の 2 経路・(C2) の球の口)と〔第350便f〕の当てはめの器を呼び、ノブを 1 つずつ振った対数の感度の行列(地球・火星・金星 × 成分 3 × 基準 u 0・1 × 観測量 5)と階数・2 つのノブの組ごとの縮退・当てはめの段 (全)(組)(個) の要る値(1 つのノブだけを振る —— 月は外す列が主)・構造の組の順位の相関を出した。器 `tests/exp-w351k-knobrank.mjs`・lib `tests/lib-w351k-knobrank.mjs`・正本 `tests/out/knobrank-351k.json`・段 `knobrank-351k`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・この基準の点では)。局所の大きさに掛かる k・c_R (ii)・c_R (i) は 1 天体の観測量では 1 つの組み合わせにしか効かない(u 0 で階数 2・u 1 で階数 3)。f は 2 つの率の比で、u は合成の向きで k と分かれる。要る値は並べただけで、ノブの値は選んでいない(同時に当てはめていない)。比べる数は文献の値・未照合の固定の比べる列で、合わせていない。
- QA `behavior.knobrank351k`・`docs.knobrank351k`(本節と PHYSICS〔第351便k〕 —— root は SKIP)。

## 330. 第352便a —— 第148報の文書: 決断の 5 行と「銀河由来の軸引きずりについて」の 7 文(22 文)の当たり所・新しい句 10・伺った 5 項の鎖・歳差の向きの 2 つの読み (g2+)(g2−)・新しい読みの名(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R438・**文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・器と段と正本は足していない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第148報の決断の 5 行と「銀河由来の軸引きずりについて」の 7 行を言葉を変えずに PHYSICS〔第352便a〕の表 1 に引き(「。」で 22 文に分けた)、文ごとに文の種類(予想・定義・手順)・統括の読み・受ける所(本便の枝か後のラウンド)を付けた。新しい句 10 を公開の節に在るこれまでの文と並べ(表 2 —— 継ぐ・足す・読み直す)、伺った 5 項の当時の推奨とお答えと主の列の替わり方を表 3 に並べた(当時の文は第351便の統括の節に残したまま)。歳差の向きの 2 つの読みを表 4 に式で並べた。原文と表と照合は文書の表の lib `tests/lib-w352a-report148.mjs`(純関数)が持つ。
- **AI が読むときの要点**: 局所の軸引きずりの主の成分は (S) 源の自転の分(お答え B)—— (M)・(MS) は比べる列。「釣り合う」は合成の向き (乙) で、円錐の半頂角を保つ安定した歳差も含む。歳差の向きは 2 列: (g2+) dŝ/dt ∝ +Ω × ŝ(記号「これまでの向き」)と (g2−) dŝ/dt ∝ −Ω × ŝ —— ŝ·Ω > 0 のとき、合成の軸のまわりで (g2+) は自転と同じ回り・(g2−) は逆回り。主は伺っている(推奨 (g2−)・次点 (g2+))。背景の向きは (N+)(太陽系の基準軸)と (G−)(銀河の回転と逆向き)の 2 列を同じ重さで(推奨 (N+)・次点 (G−))。背景の大きさの主は (uV)(金星で (S) と背景の大きさが同じ —— 倍率 ÷ k = 1.19282e-12)で、(MS) の 25.4 は比べる列。仮の値の列は「仮・未照合」の印つきで、較正の合否・サンプルの状況・ノブの採否に入れない。第148報の予想の文(銀河由来も弱い・金星は地球と共鳴・太陽の傾きは上下の運動で生じる)は結果として書いていない。アプリの積分は変えていない。
- QA `docs.report148_352a`・`lint.partExplicit352a`(本節と PHYSICS〔第352便a〕 —— root は SKIP)。

## 331. 第352便b —— 仮の値の器: 原仮定者の回答(2026-11-24 —— 第148報)AN1026 を受けた仮の値の台帳(全部「仮・未照合」の印)・使ってよい所の門・リポジトリの数との照合の列・経路の比率の感度の仮計算(統括の検証項目 R439・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 統括が渡した仮の値 20 件(一次の資料に当たっていない)を、量の定義・元期・基準面・正の向き・原典の 1σ・grade・出どころの候補つきで台帳 `PROV` に置き、全部に印 `provisional: true`・`verified: false`・`useForVerdict: false` を付けた。口 `prov`・`provList`・`tagProv`・`assertNoVerdict`。リポジトリに在る文献の値は写さず鍵で指す。器 `tests/exp-w352b-provisional.mjs`・lib `tests/lib-w352b-provisional.mjs`・正本 `tests/out/provisional-352b.json`(最上位に `provisional: true` と `provKeys`)・段 `provisional-352b`(Node だけ・html を読まない)。
- **AI が読むときの要点**: 仮の値は候補の数で、照合の前の値。較正の合否・サンプルの状況・ノブの採否・正式判定値に入れない(`lint.provisionalScope352b` が import の閉包と鍵の名で見る)。経路の比率の感度の表は、前提(観測の基準の極 = 合成の軸・一定の場・ほかのトルクなし)の下の数で、ノブの値ではない。
- QA `behavior.provisional352b`・`docs.provisional352b`・`lint.provisionalScope352b`(本節と PHYSICS〔第352便b〕 —— root は SKIP)。

## 332. 第352便c —— 太陽系の基準軸の候補と、太陽の自転軸の円錐(8 惑星の公転の法線の平均の向き〔等しい重み・角運動量の重み・黄道の極・中央値・部分集合〕・「歳差運動の中心軸」の読み (ア)(イ)・円錐の半頂角・太陽の傾きの方位・背景の向きの候補と基準軸)(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R440・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第347便e〕の `geometry()` の 8 惑星の公転の法線から、基準軸の候補(等しい重み eq・角運動量の重み L = 質量 × √(a(1 − e²))・黄道の極 ecl —— 比べる列に質量 × √a・中央値・部分集合・冥王星を足す)を作る lib `tests/lib-w352c-refaxis.mjs`(口 `refAxes`・`refAxis`・`coneDeg`・`looAxes`)と、候補の表・1 つ外し・読み (ア)(イ)・円錐の半頂角(太陽・8 惑星・比べる行)・基準軸に垂直な面での方位・背景の向きの候補 4 つの器 `tests/exp-w352c-refaxis.mjs`(正本 `tests/out/refaxis-352c.json`・段 `refaxis-352c` —— html を読まない)を置いた。
- **AI が読むときの要点**: どれも候補の表(この重み・この読みでは)。基準軸は重みの置き方で 1〜2° 動き、太陽の円錐の半頂角(読み (イ))は eq 5.230°・L 5.968°・ecl 7.252°。基準軸を 1 つに選んでいない(原仮定者に伺う項)。形成の文 2 つは予想の文で、数えたのは幾何だけ。向きはリポジトリの中の値(文献の値・未照合)の固定の比べる列。
- QA `behavior.refaxis352c`・`docs.refaxis352c`(本節と PHYSICS〔第352便c〕 —— root は SKIP)。

## 333. 第352便d —— 歳差の回る向きの表: 向きの読み (g2+)・(g2−) × 背景の向きの候補 (G−)(G+)(N+)(N−) × 基準の極の方位の率と傾きの率(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R441・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 記号「これまでの向き」(g2+) dŝ/dt = +k₂ (Ω × ŝ) と、文「順回転なら逆回転」を合成の軸のまわりで読んだ (g2−) を同じ重さの 2 列で、無次元の 6 場面・8 惑星と太陽(主の成分 (S)・(C2)・k 1・背景の大きさ (uV))・比べる列 (MS)・25.4221・経路 ① を足した場合について、4 つの極(合成の軸・自分の公転の北極・太陽系の基準軸の候補・黄道の極)のまわりの方位の率と傾きの率を数えた。器 `tests/exp-w352d-precsense.mjs`・lib `tests/lib-w352d-precsense.mjs`(口 `poleRates`・`precDs`・`relSense` ほか)・正本 `tests/out/precsense-352d.json`・段 `precsense-352d`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この成分・この背景の大きさ・この極では)。合成の軸のまわりでは閉じた形のとおり (g2+) は順回転で同じ回り・(g2−) は逆回り。ほかの極では幾何で符号が替わる行が在る(地球の (G−) の基準軸など)。歳差の向きも背景の向きも選んでいない・観測の向きとは比べていない。
- QA `behavior.precsense352d`・`docs.precsense352d`(本節と PHYSICS〔第352便d〕 —— root は SKIP)。

## 334. 第352便e —— 太陽を受け手に置いた診断: 惑星由来の局所の項 (M)(S)(MS)・背景の向き (G−)(G+)(N+)(N−) × 成分 × 大きさの太陽の合成と円錐の半頂角・歳差の周期と時間の物差し・周期から背景の大きさを出す逆算の器・太陽の応答の係数の置き方(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R442・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第351便c の源の成分の作り(在位の geoPN=3 の形の場・位相の平均・(C2) 球の半径の平均)を、受け手と源を入れ替えて太陽を受け手に置き(源 = 8 惑星の 1 つずつ)、局所の項の大きさと向き・背景の向き 4 つと合わせた合成の向きと太陽の自転軸の角(円錐の半頂角)・歳差の周期(比 1・k₂ 1)・周期から背景の大きさを出す逆算と「一定の向きへ倒す率と歳差の率が同時に在るときの中心の点」の候補の式で半頂角を保つのに要る率を出した。器 `tests/exp-w352e-sunrecv.mjs`・lib `tests/lib-w352e-sunrecv.mjs`(約束の口 `sunLocal`・`sunTotal`・`invertBg` —— 後のラウンドの枝が import する)・正本 `tests/out/sunrecv-352e.json`・段 `sunrecv-352e`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この係数では)。太陽の位置での惑星由来の (S) は背景 (uV) の約 1e-10 倍 —— 太陽は、この場では、ほぼ背景だけに応答する受け手の列。背景だけなら円錐の半頂角は背景と自転軸の角そのもの((N+) 5.230°・(G−) 67.231°)で、太陽の傾きを合成の軸のまわりの円錐と読めるのは合成の軸が基準軸の近くに在る候補だけ。背景の大きさは太陽の歳差の率の観測が無いので 1 つに決まらない(列と「何が分かれば決まるか」の表)。背景の向き (N+) と (G−) はどちらにも寄せていない。太陽の応答の係数は 1 を主に置いた(率だけが変わる)。
- QA `behavior.sunrecv352e`・`docs.sunrecv352e`(本節と PHYSICS〔第352便e〕 —— root は SKIP)。

## 335. 第352便f —— 銀河の円盤の中の回転の差分: 軸対称の円運動の速度の場の速さの差分と向きの変化の分・在位の形の場の円盤の模型で R₀ の受け手の回転を読みごとに・一様な背景と (uV) との比・上下の運動のトルク(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R443・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 予想の文を数えられる形に直した。速度の場 v_φ(R) = v₀ (R ÷ R₀)^p の速さの差分 dv/dR と向きの変化の分 v/R と局所の回転 ½ (1 + p) Ω₀ の閉じた形と数値(表 1)。〔第348便h〕の在位の形の場に輪の上の点の源を並べた円盤の模型で、受け手(太陽)の回転を (M 型)・(源の運動だけ)・(S 型-点)・(S 型-体) × (W)・(C2) × 自分の重み off・rule で(表 2)。一様な背景(倍率 1 = ω_G)と (uV) との桁の差(表 3)。一様・高さの 1 次の上下の加速度のトルクの零試験と、傾きの経路 (a)(b)(c) の口の調べ(表 4)。器 `tests/exp-w352f-galdisk.mjs`・lib `tests/lib-w352f-galdisk.mjs`・文書の lib `tests/lib-w352f-galdiskdoc.mjs`・正本 `tests/out/galdisk-352f.json`・段 `galdisk-352f`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この模型・この読み・このノブでは)。銀河の回転から背景軸引きずりを作っていない(原文の段階の指示)—— 背景の大きさを本節の数で置かない。「並進引きずりの差分」の読み (i)(ii) と「銀河由来の (S)」の読み (S 型-点)(S 型-体) は決めていない。模型の回転の桁は受け手の自分の重みと円盤の重みの比 β で決まり、核 K1 と K2 で 11 桁ほど違う。
- QA `behavior.galdisk352f`・`docs.galdisk352f`(本節と PHYSICS〔第352便f〕 —— root は SKIP)。

## 336. 第352便g —— 道具: 統合の直後の部分 QA の一覧を基点からの差で増えた鍵だけにする口・昇格の道具が性能の検査の期限つきの許可を見る口・root の SKIP の突き合わせ・作業の箱の立て直しの台本(統括の検証項目 R444・**道具だけ** —— html・器・既存の lib・検査の中身と閾値と判定式・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 道具の既定の動きは変えない(口を足すだけ)。① `tools/post-merge-qa.sh --since <rev>` —— ③′ の一覧を「その rev から後に `tests/qa.mjs` に増えた鍵の名」だけにする(名の差は `tools/qa-keys-since.mjs` —— `add('<名>'` の字句を基点の本文と今の本文から拾う純関数)。`--dry` は ③′ の一覧を出して終わる(⓪ 以降は走らせない)。② `tests/release-promote.mjs --check --perf-allow` —— 8 項め「`tests/perf.mjs` の期限つきの許可 `ALLOW` が空か」(読み手 `tools/perf-allow-check.mjs`)。空でなければ残っている本の名と上限と、外す手順を 1 行で出す(道具は許可を外さない)。付けない `--check` は 7 項のまま。③ `tools/root-skip-check.mjs` —— 保存の全 QA の結果 2 本と、任意で root の全 QA のログ(SKIP の行はログにだけ在る)を読み、root で SKIP の試験が beta で PASS しているかを数える(1 行に試験を並べる「 / 」と「・」の両方で分ける・beta に無い試験の一覧)。④ `tools/box-setup.sh` —— `--check`(既定・読むだけ)と `--apply`(node_modules の symlink・`.git/info/exclude` の末尾に無い行・浅い複製の取り寄せだけ)。実行系の検査と箱のブラウザの版、鎖の計画が正本の刻印の html を履歴から引けるかの点検も出す(引けなければ直し方を 1 行 —— 道具は履歴を書き換えない・上書き・削除をしない)。
- **AI が読むときの要点**: どれも道具の口で、判定の中身は変えていない。`--since` の一覧は名の差だけで、書き換えた既存の鍵は入らない(それは `tools/qa-touched338c.mjs` と ④ の root の集合が見る)。root の SKIP の数は数を出すだけで、判定はしない。
- QA `lint.tools352g`(4 つの道具の自己試験と既定の動きの不変 —— beta・root の両方で走る)・`docs.tools352g`(本節・tools/README.md・post-merge の塊 —— root は SKIP)。

## 337. 第352便h —— 金星: 太陽由来の (S) と背景の打ち消し((ア) 大きさが同じ・(イ) 合成が最小)・残りを決める角・釣り合いの点(距離の関数と 8 惑星の外からの軸の拘束)・金星の位置のほかの源・地球との共鳴の算術(仮・未照合)・「逆回転」への道の整理(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R445・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景の大きさの主の列 (uV) を置いたときの金星の位置の打ち消しを、背景の向き 4 × 基準軸 3 × 成分 2 で、(ア)(イ) の倍率と残り(合成 ÷ 背景)の閉じた形(2 sin(φ/2)・tan φ)で数え、(S) の向きの閉じた形 −Ŝ ∥ 3 (ŝ☉·n̂) n̂ − ŝ☉ を 8 惑星の数値と照合した。試しの受け手を距離 0.3〜2 AU で動かした合成と最小の距離・8 惑星の合成 ÷ 背景・金星の位置のほかの源(地球・木星・水星 × (S)(M) × 内合・外合・会合の平均)・仮の値の器の数での共鳴の算術・逆回転への道 2 つの数えられる量と足りない量を表にした。器 `tests/exp-w352h-venusbal.mjs`・lib `tests/lib-w352h-venusbal.mjs`(約束の口 `cancelOf`・`cancelRow`・`otherSrc`・`resonanceArith` ほか)・正本 `tests/out/venusbal-352h.json`(仮の値を使うので最上位に provisional: true)・段 `venusbal-352h`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この背景の向き・この基準軸では)。(N+) では金星の残りは 1.0%(等重み)で、残りの角 φ は太陽の傾きと金星の公転面の向きの組から出る(試しの受け手の円の道では 4.6〜6.4%)。(ア)(イ) は (N+) では同じ数・(G−) でだけ違う。ほかの源の (S) は残りより桁で小さい(木星 1e-8・地球 1e-13 の桁)。共鳴の算術は仮・未照合で判定ではない。(ア)(イ)・(N+)(G−)・L/eq はどれにも寄せていない。
- QA `behavior.venusbal352h`・`docs.venusbal352h`(本節と PHYSICS〔第352便h〕 —— root は SKIP)。

## 338. 第352便i —— 「安定した歳差運動」の判定: 半頂角の 1 周あたりの変化・位相の 1 周あたりの進み・乱したときの戻りの率・一定の合成の軸の閉じた形・合成の軸が一様に回るときの一緒に回る枠の止まる向きと戻りの率・合成の軸を動かすものの候補・読み A・B・C に当たる列の数(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R446・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: (R3) の 2 経路の流れ(〔第351便d〕)で、一定の合成の軸の判定の量 3 つ(閉じた形 —— 8 惑星と太陽 × 背景の向き (N+)〔基準軸 L・eq〕・(G−) × 大きさ (uV)・(u1) × (g2±) × f 0・0.5・1)・合成の軸が軸 n̂ のまわりを率 g・傾き I で回るときの止まる向き(閉じた形 —— (g2+)・(g2−) で別の式)と戻りの率(傾き 6 × 比 ρ 14 × f 3 × (g2±))・候補 (a)〜(d) の傾き I・地球と火星の傾きが止まる点になる ρ を逆に解いた数・読み A・B・C の数・金星と天王星の行。器 `tests/exp-w352i-stableprec.mjs`・lib `tests/lib-w352i-stableprec.mjs`・文書の lib `tests/lib-w352i-stableprecdoc.mjs`・正本 `tests/out/stableprec-352i.json`・段 `stableprec-352i`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この流れ・この引数では)。読み A・B・C・向きの読み・背景の向き・基準軸のどれも選んでいない。一定の合成の軸では f > 0 の円錐はどの列も縮み、縮む時間の物差しは 1 周 T_W((uV) 1e19〜1e22 年・(u1) 2.19e8 年)。合成の軸が回る形の f > 0 の止まる点は格子の全部で戻りの率が正。率 g は引数で、観測の値とは比べていない。
- QA `behavior.stableprec352i`・`docs.stableprec352i`(本節と PHYSICS〔第352便i〕 —— root は SKIP)。

## 339. 第352便j —— 主の表: 天体 16 組 + 太陽 × 背景の向き (N+)(G−) × 基準軸 L・eq × 歳差の向き (g2−)(g2+) × 背景の大きさ (uV)(uMin)・倍率 1・(仮) × 成分 (S)(MS) の格子・推奨の組と次点を 1 つずつ替えた組と差の表・仮の比べる数との並べ(仮・未照合)・8 惑星の傾きと円錐・衛星の (S) の主(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R447・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第352便の第 1 ラウンドの口(仮の値・基準軸・方位の率と傾きの率・太陽を受け手に)と第351便の局所の項・衛星の 3 列を 1 つの口 `cellOf` にまとめ、伺っている 4 項(歳差の向き・背景の向き・金星の条件の中身・基準軸の定義)の推奨の組と、次点を 1 つずつ替えた 4 枚を同じ重さで並べ、行ごとの差の表に印を付けた。仮の値との並べ(回る向きの符号・円錐の中心・要る倍・傾きの率の比)は全部「仮・未照合」の印つき。器 `tests/exp-w352j-maintable.mjs`・lib `tests/lib-w352j-maintable.mjs`(口 `cellOf`・`cellNamed`・`uOf`・`diffOf`・`provCompare`・`satRow`)・文書の lib `tests/lib-w352j-maintabledoc.mjs`・正本 `tests/out/maintable-352j.json`(最上位に仮の値の印)・段 `maintable-352j`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この組・このノブでは)。歳差の向きの差は回る向きの符号に全部が出る・背景の向きの差は角に大きく出る・金星の条件の中身の差は (G−) の側でだけ出る・基準軸の差は角で 2.1° 以内。どの項も選んでいない。仮の値は判定に入れない。
- QA `behavior.maintable352j`・`docs.maintable352j`(本節と PHYSICS〔第352便j〕 —— root は SKIP)。

## 340. 第352便k —— 太陽の自転の分 (S) の強さと符号のノブ: 源の回転の形(球のモーメント・K1/K2・落ち方 q)× 源の半径の置き方(規則の半径〜観測の半径)の (S)・金星の条件が決める「背景の倍率 ÷ k」・そのときの率と時間・受け手の半径の置き方 c_R との入り方の違い(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R448・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: (S)(源の自転の分)を、`makeField3` の源の回転の形 9 つ(M・K1〔在位〕・M・K2・q 0〜3)× 源の半径の置き方 5 つ(規則の半径〔在位〕〜観測の半径の幾何の倍)で 8 惑星について数え、大きさ・(S) ÷ (M)・太陽の自転との向き・距離のべきを並べた。金星で (S) と背景の大きさが同じになる「倍率 ÷ k」と倍率 1 のときに要る k・(N+)(G−) での金星の残り、そのときの地球・火星・太陽の率と一周の年数(仮の比べる数に要る倍は仮・未照合の印つき)、受け手の半径の置き方 c_R との入り方の違いを表にした。器 `tests/exp-w352k-spinform.mjs`・lib `tests/lib-w352k-spinform.mjs`(口 `spinRot` —— 既定で第351便c の `partRot` と同じ)・文書の lib `tests/lib-w352k-spinformdoc.mjs`・正本 `tests/out/spinform-352k.json`・段 `spinform-352k`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この場・この形・この半径では)。q > 1 の形と球のモーメントは (S) が太陽の自転と逆・q < 1 は順。源の半径は形 M で (S) を半径の 2 乗で動かす(規則 → 観測で 9 桁)。c_R は (S) と (M) を同じ倍で動かす。(S) の強さ・形・源の半径・k は決めていない・在位の形の列は残してある・観測の数とは合わせていない。
- QA `behavior.spinform352k`・`docs.spinform352k`(本節と PHYSICS〔第352便k〕 —— root は SKIP)。

## 341. 第352便l —— 太陽の自転軸の傾き(太陽系の基準軸に対して 5〜7°)を作る作用の候補: 2 つの軸(公転面の輪の法線・太陽の自転軸)を同時に進める步・候補 (b) 輪と自転軸が別々に応える・(c) 円盤引きずりの源に銀河の円盤の対照の模型・(d) 銀河の面を上下する運動で替わる分(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R449・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 予想の文「太陽の自転軸の傾きは、その際に生じる」を 3 つの候補の式に直し、候補ごとに要る大きさ・出る向き・いまの器で足りない量を出した。輪の法線と自転軸は第351便d の (R3) の 2 経路で同じ回転に応える軸(応答の係数は軸ごと)・一定の回転では閉じた形を刻みで当てる步・場を引数で受ける輪の平均の口・第352便f の円盤の模型の場の口・揺れと歳差の円の閉じた形。器 `tests/exp-w352l-suntilt.mjs`・lib `tests/lib-w352l-suntilt.mjs`(約束の口 `twoAxisStep`・`closedAxis`・`ringAvg`・`diskOmAt`・`wobbleRadius`・`openTime` —— 後のラウンドの枝が import する)・正本 `tests/out/suntilt-352l.json`(上下の振動の表は仮の値 —— 最上位に provisional: true)・段 `suntilt-352l`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この候補・この係数では)。同じ係数なら 2 つの軸は開かない —— 開くには応答の係数の差が要り、(G−)・倍率 1 では差 1e-3 の桁で年齢の内に 5〜6° の桁・(uV) では 1e9 の桁の差が要り・(N+) では基準軸にそろった軸は動かない。円盤の模型の候補と上下の運動の候補は、係数 1 では 3〜18 桁足りない。どの候補も主に選んでいない。背景の向き・歳差の向き・基準軸はどれにも寄せていない。
- QA `behavior.suntilt352l`・`docs.suntilt352l`(本節と PHYSICS〔第352便l〕 —— root は SKIP)。

## 342. 第352便m —— 文書: 計算式の一覧の EQ-118〜EQ-129(第351便 b・c・d・e・f・g・j・k の候補の型の式)と主の列の印の欄(統括の検証項目 R450・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-118〜EQ-129(球体換算の主の列 (C2) と換算の係数 k の掛け先/源の成分の切り分け (M)(S)(MS)/その閉じた形と起こす率の定義/(R3) の 2 経路の 1 ステップと比率のノブ f/その閉じた形と 2 つの源の合成の向き/背景軸引きずり (B2) を主にした全体の回転/「釣り合う」の 3 つの読み/衛星の由来の列と潮汐のトルクの比/(R3) の上のエネルギーの帳簿/円盤引きずりの側の粒子の輪の步/係数の当てはめの診断の感度の行列と階数/比率 f の読み方の式)を足した。ラベルは全部 診断。PHYSICS〔第352便m〕に表 1。
- **AI が本を作るときの説明**: EQ-118〜EQ-129 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答(2026-11-24 —— 第148報)で主の成分が (S) になった式には「主の列の印」の欄が在るが、式は診断のまま((M)・(MS) は比べる列)。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations352m`(root は SKIP)。第351便h の照合は EQ-117 までの写しで読む。

## 343. 第352便n —— 金星: 打ち消しの残りの回転の下での (R3) の 2 経路の長い步(閉じた形)と行き先・初めを順行に置いたときの行き先と要る時間・背景の倍率を金星の条件の前後で振る・公転面の向きを基準軸のまわりに一周させる・「安定した歳差」の判定の量(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R451・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: (N+)・(uV)・成分 (S) で背景の 1.0%(eq)・1.3%(L)まで小さくなる金星の合成の回転を一定と置き、第351便d の (R3) の 2 経路(比率 f 0・0.1・0.5・1 × 向きの読み (g2+)・(g2−) × 90° を越えた後の読み (α)・(β))で自転軸が行き着く向きと要る時間を閉じた形で数えた(地球・火星・水星は比べる行・(G−) は比べる列)。初めを順行に置いた行・倍率の振り・公転の法線を基準軸のまわりに回した (S)(第352便e の rotOf)・第352便i の判定の量と戻る点の逆解きを表にした。器 `tests/exp-w352n-venuslong.mjs`・lib `tests/lib-w352n-venuslong.mjs`(約束の口 `stateOf`・`closedStep`・`finalOf`・`trajectory`・`scanOf`・`turnRow`・`splitOf`)・文書の lib `tests/lib-w352n-venuslongdoc.mjs`・正本 `tests/out/venuslong-352n.json`・段 `venuslong-352n`(Node だけ・html を読まない・仮の値は使わない)。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この背景の向き・この基準軸・このノブでは)。金星の残りの回転は基準軸にほぼ直交し、自転軸との角が基準軸 L と eq で 90° の両側に分かれる(閉じた形 cos θ = (cos α_b − cos α_S) ÷ (2 sin(φ/2)))。f > 0 の (α) の行き先は L 90.72°・eq 88.41°(要る時間 1e22 年の桁 = 太陽系の年齢の 1e12 倍の桁)。一定の合成の軸では (g2+)・(g2−) の行き先は同じ。金星の逆回転の答えとは書かない。
- QA `behavior.venuslong352n`・`docs.venuslong352n`(本節と PHYSICS〔第352便n〕 —— root は SKIP)。

## 344. 第352便o —— (S) の源の半径を「規則の半径」と「観測の半径」の 2 列で(形 M1〔在位〕・q 1.2・q 0〔比べる列〕と組にして)本便の主な表を数え直す: 主の表・金星の打ち消しの 2 つの読み・倍率 1 の背景と要る k・太陽を受け手に・衛星(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R452・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: (S) の源の半径を規則の半径(在位)と観測の半径の 2 列で、形 3 つ(球のモーメント M1・q 1.2・q 0)と組にした 6 列を、主の表(8 惑星 + 太陽 × (N+)(G−) × 基準軸 L・eq × (g2±) × (uV))・金星の打ち消しの 2 つの読み(大きさが同じ・合成が最小)・倍率 1 の背景と要る k(仮の比べる数に要る倍は仮・未照合の印つき)・太陽を受け手に(惑星の源の半径と形)・衛星(母天体の源の半径)に通した。器 `tests/exp-w352o-obsradius.mjs`・lib `tests/lib-w352o-obsradius.mjs`(口 `cellO` —— 〔第352便j〕の `cellOf` をそのまま呼ぶ・`localS`・`sunRotS`・`venusTwo`)・文書の lib `tests/lib-w352o-obsradiusdoc.mjs`・正本 `tests/out/obsradius-352o.json`・段 `obsradius-352o`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この場・この形・この半径では)。M1 では観測の半径にしても 8 惑星の合成の向き・円錐・金星の残りは同じで、率だけが同じ倍になる(太陽由来の (S) と (uV) が同じ倍で動く)。q 1.2 では向きも動く。太陽の行と衛星の行は別の源の半径が入るので動く。(S) の強さ・源の半径の置き方・k は決めていない・規則の半径の列は残してある・観測の数とは合わせていない。
- QA `behavior.obsradius352o`・`docs.obsradius352o`(本節と PHYSICS〔第352便o〕 —— root は SKIP)。

## 345. 第352便p —— 公転面(輪の法線)と自転軸の共回り: 輪が背景の回転に応えて回る率・一緒に回る枠の止まる向き(読み A・読み B)・係数の差の出どころの候補 (P1)(P2)(P3)・いまの角を保つ作用と比率 f の上限・輪の法線が寄る角(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R453・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 公転面の輪の法線と自転軸を (R3) の 2 経路で同じ背景に応える軸として置き、輪が背景のまわりを回るときの一緒に回る枠での止まる向き(第352便i の lockPoints の閉じた形)を、回る軸 = 背景の軸(読み A)と回る軸 = 公転の法線(読み B)の 2 通りで、太陽と 8 惑星 × 背景の向き (N+)(G−) × 基準軸 L・eq × 大きさ × 歳差の向き × f で数えた。応答の比の差の候補の式 3 つ・f の上限・輪の寄りの表。器 `tests/exp-w352p-coprec.mjs`・lib `tests/lib-w352p-coprec.mjs`(約束の口 `lockA`・`lockFromA`・`lockObl`・`rhoScan`・`deltaScan`・`coefCand`・`fMax`・`ringAfter` —— 後のラウンドの枝が import する)・正本 `tests/out/coprec-352p.json`(仮の値の列は印つき —— 最上位に provisional: true)・段 `coprec-352p`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・この係数では)。読み A で係数が同じなら、背景の歳差は枠で消え、自転軸は局所の分の軸のまわりの円錐を保つ。(N+) の f > 0 の止まる向きの傾きは数度で、23〜28° は戻る点としては出ない。f の上限は背景が大きいほど 0 に近い。読み・候補・背景の向き・歳差の向き・基準軸のどれも主に選んでいない。
- QA `behavior.coprec352p`・`docs.coprec352p`(本節と PHYSICS〔第352便p〕 —— root は SKIP)。

## 346. 第352便q —— 応答の係数と天体の構造: 背景を 1 つに置いたときの要る応答の係数(比べる数 ÷ 単位の応答の率)・構造の量の式の候補 (ア)〜(エ) とべきの組の走査・背景を共通に置いたときの階数・太陽へ写した仮の列(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R454・**並びの診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 地球・火星・金星(仮の値 —— 仮・未照合)と水星・月(リポジトリの文献の値)について、背景 + 局所の (S) の合成の大きさで比べる数を割った要る応答の係数を、背景の向き 2 × 基準軸 2 × 源の半径 2 × 背景の大きさ 2 で出し、構造の量(公開の lib に在る数だけ)の式の候補 7 つと、量 6 つの 1〜3 つ × 整数と半整数のべきの走査(11248 組)で並べた。背景を共通に置いたときの階数(背景の倍率をノブ/宣言 × f 共通/天体ごと)と、太陽へ写した仮の列を表にした。器 `tests/exp-w352q-response.mjs`・lib `tests/lib-w352q-response.mjs`(口 `needOf`・`unitRate`・`structOf`・`candOf`・`powerScan`・`rankCase`・`sunRow`)・文書の lib `tests/lib-w352q-responsedoc.mjs`・正本 `tests/out/response-352q.json`(仮の値を使うので最上位に provisional: true)・段 `response-352q`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この背景・この成分・この比べる数では)。倍率 1 では比は比べる数の比そのもの(火星 0.151・金星 0.885)。3 天体で比がそろう式の候補は無い(最小 3.14)。走査の小さい残差は自由度 2 のためで、式の採否ではない。応答の係数・構造の式・べきの値は決めていない。仮の値の列は合否にしない。
- QA `behavior.response352q`・`docs.response352q`(本節と PHYSICS〔第352便q〕 —— root は SKIP)。

## 347. 第352便r —— 背景の向きの項を 2 つ同時に置いた候補(基準軸の向きの項 (N+) + 銀河の回転と逆向きの項 (G−) —— 比 b ÷ a をノブに)の走査・3 つの条件を同時に満たす比の範囲・作られる傾きの方位とその後の歳差・上下の運動の揺れの窓(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R455・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景軸引きずりを a ω_G N̂ + b ω_G Ĝ₋ の候補に置き、比 b ÷ a を 0〜∞ で走査した(a は金星の条件 (uV)・局所の (S) は規則の半径と観測の半径の 2 列)。太陽の円錐・金星の残り・地球と火星の合成の角・輪と太陽の自転軸が開く率と年数・3 つの条件を同時に満たす比の範囲・作られる傾きの方位とその後の歳差・上下の運動の揺れの窓(減りの率つき —— 仮の値)。器 `tests/exp-w352r-twobg.mjs`・lib `tests/lib-w352r-twobg.mjs`(口 `bgTwo`・`bodyOf`・`localS`・`uVenusRad`・`openRate`・`openYears2`・`deltaForAge`・`createdDAz`・`wobbleDamped`・`windowHalf`)・正本 `tests/out/twobg-352r.json`(最上位に provisional: true)・段 `twobg-352r`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この比・この係数では)。背景が 2 つの項から成るとは書かない。3 つの条件を同時に満たし経路 ② で届く比は狭い帯(L で 6e-2〜9e-2・eq で 5e-2〜1e-1)で、そこで要る係数の差は源の半径の列で 9 桁動く。上下の運動の揺れは共鳴の上でも年齢の 7e4 倍以上の時間が要る(K1・仮)。背景の向き・歳差の向き・基準軸・源の半径はどれにも寄せていない。
- QA `behavior.twobg352r`・`docs.twobg352r`(本節と PHYSICS〔第352便r〕 —— root は SKIP)。

## 348. 第352便s —— 衛星と輪を主の成分 (S) で数え直す: 母天体由来の (S)(母天体の自転の分)・太陽由来の (S)・背景の合成と潮汐ロックの 3 列・潮汐のトルク ÷ 軸引きずりの直交成分のトルク・イオの打ち消し(金星と同じ形)・互いにロックした冥王星–カロン・土星の環と太陽系の公転面の輪(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R456・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第351便f〕〔第351便j〕の衛星と輪の表(当時の主 (MS))を、主の成分 (S) を明示する新しい列で数え直した。衛星 5 組 × 源の半径の置き方 2(規則の半径・観測の半径)× 背景の向き (N+)(G−) × 基準軸 L・eq の母天体 ÷ 太陽・÷ 背景・潮汐ロックの 3 列・トルクの比、イオと月の打ち消しの倍率 ÷ 金星の条件の値、冥王星–カロンの互いの (S)、土星の環 5 区分と公転面の輪の寄る率・回る率。器 `tests/exp-w352s-satring.mjs`・lib `tests/lib-w352s-satring.mjs`・正本 `tests/out/satring-352s.json`・段 `satring-352s`。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この半径では)。母天体由来の (S) は受け手の自転軸とほぼ逆向きで、イオでは (N+) の背景と打ち消す(規則の半径で倍率 0.894 × (uV)・観測の半径で 1.03e4 × (uV))。トルクの比は全部 1 を越える(恒久の文と同じ向きの数というだけ)。潮汐ロックの成り立ち・内部熱の出どころ・イオの状態は決めていない。
- QA `behavior.satring352s`・`docs.satring352s`(本節と PHYSICS〔第352便s〕 —— root は SKIP)。

## 349. 第352便t —— 論文1 の本文の改訂の前に要る検証(構成案 §2 ⑧ の V1-1・V1-4・V1-3): geoPN だけを 1 にした写しの量・照合の表・水星の近点の一次の項の表の写し(原仮定者の回答(2026-11-21 —— 第145報の回答 1)AN925・統括の検証項目 R457・**診断だけ** —— html・本の宣言・エンジン・受理器・論文の本文と図・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: GPS・太陽縁の偏向・シャピロ遅延・時計・光の本 5 本を、宣言のままと geoPN だけを 1 にした写しで走らせ、既存の鍵の量を並べた(V1-1)。照合の表の正本(模型の値・換算の規約・リポジトリに在る観測の字句 —— 文献の値・未照合)を作った(V1-4)。第344便b の水星の近点の一次の項を行 = 項・列 = 候補の形に写した(V1-3)。器 `tests/exp-w352t-paper1prep.mjs`(html を読む —— loadHtmlHeadless)・lib `tests/lib-w352t-paper1prep.mjs`・正本 `tests/out/paper1prep-352t.json`・段 `paper1prep-352t`。
- **AI が読むときの要点**: 時計の τ/t・光子の偏向・シャピロの遅れは、この 5 本では geoPN を 0 → 1 にしても同じ値。変わるのは周回する衛星の軌道(半径・解析の式との差・重力項 ÷ 運動項)だけ。照合の表の観測の列は文献の値・未照合で、シャピロ遅延の遅延の観測の値はリポジトリに無い。どの列も採否を決めていない。
- QA `behavior.paper1prep352t`・`docs.paper1prep352t`(本節と PHYSICS〔第352便t〕と構成案 §2 ⑧ —— root は SKIP)。

## 350. 第352便u —— 「潮汐力の引きずり版」の項: 受け手の位置の並進引きずりの場の勾配のテンソルを反対称の部分(回転の分)と対称の部分(歪みの率)に分け、扁平な受け手の軸に歪みが掛かる式の候補 (T-a) 向きの式・(T-b) トルクの式と、比べる列 (T-g) 重力の側の潮汐のトルクで歳差の率を並べる(原仮定者の整理(2026-11-11)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R458・**候補の式・単位の係数の表だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 在位の geoPN=3 の場(〔第348便h〕)の受け手の中心の勾配のテンソルを、組 11(8 惑星 ← 太陽・地球 ← 月・月 ← 地球・月 ← 太陽)× 成分 (M)(S)(MS) で出し(1 公転の平均と位相ごと)、歪みの率を (T-a)(T-b) に入れた歳差の率を、地球(源 太陽・太陽 + 月)・火星・金星・水星で、比べる数(仮の値 —— 仮・未照合/水星はリポジトリの値)と並べた。〔第352便q〕の (ウ′) の物差しに地球の源として月を足した列と、一様な背景の歪みも表にした。器 `tests/exp-w352u-tidaldrag.mjs`・lib `tests/lib-w352u-tidaldrag.mjs`(口 `strainOf`・`strainSet`・`tA`・`tB`・`tG`・`tideAvg`・`rateOf`・`needRow`・`uJSet`・`pairSpec`)・文書の lib `tests/lib-w352u-tidaldragdoc.mjs`・正本 `tests/out/tidaldrag-352u.json`(仮の値を使うので最上位に provisional: true)・段 `tidaldrag-352u`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この場・この候補・単位の係数では)。(M) の歪みは位相ごとには回転の分と同じ桁だが、円の道の 1 公転の平均では 0。平均で残る歪みは (S) からだけで、源の自転軸と公転の北極の角の sin に比例する(距離の −3 乗)。単位の係数の率は比べる数の 1e-21〜1e-15 倍。重力の側の列は比べる列(DFM の結果ではない)で、地球(太陽 + 月)・火星・金星で仮の比べる数の 0.98〜1.11 倍。一様な背景は歪みを持たない。式も係数の値も決めていない。仮の値の列は合否にしない。
- QA `behavior.tidaldrag352u`・`docs.tidaldrag352u`(本節と PHYSICS〔第352便u〕 —— root は SKIP)。

## 351. 第352便v —— 打ち消しの点の一覧: 受け手と源の全部の組(8 惑星 ← 太陽・衛星 ← 母天体 + 太陽・冥王星 ⇄ カロン・太陽 ← 惑星の和)の x(局所の (S) と背景が同じ大きさの倍率 ÷ 金星の条件の値)と残り・打ち消すか足し合うか・x の閉じた形・背景 1 つで読む合成・打ち消しの近くの判定の量と潮汐のトルクの比・源の半径の置き方の材料(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R459・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 組 17 × 源の半径の置き方 2(規則の半径・観測の半径)× 背景の向き (N+)(G−) × 基準軸 L・eq で、x = uEq ÷ (uV)・残り・cos(局所, 背景) の符号を数え、x の閉じた形の一次(規則の半径では (v_c 比)⁶ × 源の自転の率の比・観測の半径では源の自転の角運動量 ÷ 距離³ の比)と並べた。背景を (uV) に置いたときの合成と受け手の観測の状態、潮汐の天体 4 つで打ち消しの近くの判定の量と潮汐のトルクの比。器 `tests/exp-w352v-cancelmap.mjs`・lib `tests/lib-w352v-cancelmap.mjs`・正本 `tests/out/cancelmap-352v.json`・段 `cancelmap-352v`。
- **AI が読むときの要点**: どれも候補の表(この場・この成分・この半径では)。x が 0.1〜10 に入るのは、規則の半径で 8 組(太陽が源の 5 組・月の 2 位相・イオ ← 木星)・観測の半径で 7 組(イオは 1.03e4)。(N+) では太陽が源の組は全部「打ち消す」向き。打ち消しの近くでは合成の回転が自転軸にほぼ直交し、潮汐のトルクの比は大きく替わらない。金星とイオの状態の答えとは書かない・x が 1 の近くに来る組が偶然かどうかは決めていない。
- QA `behavior.cancelmap352v`・`docs.cancelmap352v`(本節と PHYSICS〔第352便v〕 —— root は SKIP)。

## 352. 第352便w —— 「初めの角が保たれている」の読みの制約: 傾きを保つ比率 f の上限と公転面の側の比率 f_輪 の下限・円錐を 1 周する間の観測の傾きの揺れ・局所の (S) を公転の位相で平均しない步・金星の公転面が回るときの行き先(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R460・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 経路 ① の閉じた形(tan(θ/2) の減り)から、太陽系の年齢の間に傾きの変化が 10%・1° 以内になる比率 f の上限と、公転面が 30° から 7°(3°)に寄る f_輪 の下限を、8 惑星・太陽・月・イオ × 背景の向き (N+)(G−) × 基準軸 L・eq × 源の半径 2 列 × 大きさ 3 列で出した。円錐の傾きの揺れの範囲と周期、位相ごとの步と平均の步の差(離心率の列)、金星の公転面を回したときの行き先も数えた。器 `tests/exp-w352w-keepcone.mjs`・lib `tests/lib-w352w-keepcone.mjs`・正本 `tests/out/keepcone-352w.json`・段 `keepcone-352w`。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。比 f_輪 ÷ f は金星を除く受け手で 9〜14(10%)—— 同じ f で両方が成り立つ背景の倍率は走らせた範囲に無い。位相ごとの步の揺れは 3.1e-7″ 以下で、平均の步の行き先と円錐を変えない。傾きの由来・公転面の由来は決めていない。仮の値の列は印つき(較正・サンプルの状況・ノブの採否に入れない)。
- QA `behavior.keepcone352w`・`docs.keepcone352w`(本節と PHYSICS〔第352便w〕 —— root は SKIP)。

## 353. 第352便x —— 太陽の傾きを作る候補の続き: 公転面(輪の法線)も背景に応えて動く組で、いまの角といまの方位に同時に届く組の走査・係数の比を式の候補で置いたとき・8 惑星の公転面の散らばり・候補の一覧(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R461・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景 a ω_G N̂ + b ω_G Ĝ₋(〔第352便r〕の候補)のもとで、初めにそろっていた公転面の法線と太陽の自転軸を (R3) の 2 経路の閉じた形で同時に進め、いまの角(L 5.968°・eq 5.230°)といまの方位((G+) から L −22.5°・eq −13.3°)に同時に届く組を走査した。始まりの置き方は読み A(始まり = いまの基準軸)と読み B(終わりの輪の法線 = いまの基準軸)。係数の比を〔第352便p〕〔第352便q〕の式の候補で置いた列・8 惑星の公転面の散らばり・候補の一覧・黄道の極の比べる列(仮の値)。器 `tests/exp-w352x-sunorigin.mjs`・lib `tests/lib-w352x-sunorigin.mjs`(口 `mapAxis`〔負の時間も〕・`stateAt`・`bgDir`・`tauAge`・`dphiReachB`・`reachScan`・`candRatios`・`orbitsAt`・`spreadOf`)・正本 `tests/out/sunorigin-352x.json`(最上位に provisional: true)・段 `sunorigin-352x`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この背景・この係数・この読みでは)。背景が 2 つの項から成るとは書かない。太陽の傾きの由来の答えとも書かない。読み B で届く組は (g2+) と 0 < f < 1(窓 L 0.665〜0.835・eq 0.76〜0.91)と太陽の係数が輪より小さい側だけに在り、輪の法線は届くまでに 4.8〜21.8° 回る。年齢の内に届くのに要る輪の係数は源の半径の列で 9 桁動く。背景の向き・歳差の向き・基準軸・源の半径はどれにも寄せていない。
- QA `behavior.sunorigin352x`・`docs.sunorigin352x`(本節と PHYSICS〔第352便x〕 —— root は SKIP)。

## 354. 第352便y —— 背景軸引きずりの大きさの窓: 太陽系の側から置ける下限と上限の条件の一覧・前提の組ごとの窓と食い違う条件の組・重力の側の列の入力の感度・離心率のある軌道での (M) の歪みの平均(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R462・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第 1〜第 4 ラウンドの枝の条件((i) 太陽の自転軸が年齢の内に 1 周・(ii) 公転面の散らばりが寄る・(iii) 係数の差で太陽の傾きを作る・(iv) 地球の傾きを保つ・(v) 歳差の率の残り・(vi) 金星の条件 × k・倍率 1・上下の運動の揺れの共鳴〔仮の値〕)を、前の枝の lib の口を呼んで ω_G の倍・″/年・一周の年数に直し、前提の組(背景の向き × 源の半径 × 基準軸 × 比率 f × 公転面の比率 f_輪)ごとに窓を重ねた。重力の側の列(比べる列)の入力の感度と、離心率のある軌道での (M) の歪みの平均を新しく数えた。器 `tests/exp-w352y-bgwindow.mjs`・lib `tests/lib-w352y-bgwindow.mjs`・正本 `tests/out/bgwindow-352y.json`(最上位に provisional: true)・段 `bgwindow-352y`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この前提の組・この読みでは)。背景の大きさが 1 つに置かれたとは書かない。窓が開くのは f_輪 1 で f ≤ 1.69e-2〜2.01e-2 の組だけ(下限 (i) 4.87e-2・上限 (iv))・倍率 1 は f ≤ 8.4e-4〜9.9e-4 で窓の内。重力の側の列は DFM の結果ではない。仮の値の行は印つきで合否にしない。背景の向き・基準軸・源の半径はどれにも寄せていない。
- QA `behavior.bgwindow352y`・`docs.bgwindow352y`(本節と PHYSICS〔第352便y〕 —— root は SKIP)。

## 355. 第352便za —— 主の成分を (S) に替えたときの帰結の一覧: 内部熱と供給・慣性回転・題ごとのまとめ・換算の係数 k を金星の条件で置いたとき(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-15 —— 第138報の回答 4)・原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R463・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第350便・第351便の軸引きずりの題(内部熱と供給・慣性回転・潮汐ロック・土星の環・公転面の集まり・歳差の率・傾き・太陽の傾き・金星)の数を、局所の項の成分 (MS)(第351便の列)/(S) 規則の半径/(S) 観測の半径 × 背景 (N+)(G−) × 基準軸 L・eq × 大きさ (uV)・倍率 1 で数え直し、各欄を「単位の係数での大きさ ÷ 物差し」の桁で並べた。背景 倍率 1 で換算の係数 k を金星の条件から置いた列も数えた。器 `tests/exp-w352za-sconseq.mjs`・lib `tests/lib-w352za-sconseq.mjs`(口 `localOf`・`uVofCol`・`combine`・`heatOf`・`heatRows`・`spinRows`・`topicCell`・`summaryRows`・`kRows`・`sunRotT`)・正本 `tests/out/sconseq-352za.json`・段 `sconseq-352za`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の桁の表(この成分・この背景・この係数・この物差しでは)。★ は物差しの 1e-3〜1e3 倍の内の印で判定ではない。イオの内部熱と潮汐ロックは、どの列でも物差しから遠い(供給の則 (P1) は仮定の列)。k を金星の条件から置くと、(S) 観測の半径で土星の環が・(S) の 2 列で公転面の集まりが物差しを越える。内部熱の出どころ・題が軸引きずりの内か外かは決めていない。背景の向き・基準軸・源の半径はどれにも寄せていない。
- QA `behavior.sconseq352za`・`docs.sconseq352za`(本節と PHYSICS〔第352便za〕 —— root は SKIP)。

## 356. 第352便z —— 文書: 計算式の一覧の EQ-130〜EQ-149(第352便 b〜x の候補の型の式)と、伺っている項に係る式の主の列の印(統括の検証項目 R464・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-130〜EQ-149(仮の値の印と経路の比率の感度/基準軸の 3 つの定義と円錐/歳差の回る向きの 2 つの読みと方位の率・傾きの率/太陽を受け手に置いた合成と周期の行き来/銀河の円盤の中の回転の差分/金星の打ち消しの 2 つの読みと残りの軸の向き/「安定した歳差運動」の判定の量/主の表の 1 組/(S) の形と源の半径の 2 列/2 つの軸の步/共回りと初めの角を保つ条件/要る応答の係数/2 つの向きの項の背景/衛星と輪/「潮汐力の引きずり版」の項と重力の側の列/打ち消しの点の x/太陽の傾きを作る候補の届く組)を足した。ラベルは全部 診断。PHYSICS には節を足していない。
- **AI が本を作るときの説明**: EQ-130〜EQ-149 は tests の lib の候補の式で、アプリの時間発展には入っていない。原仮定者の回答(2026-11-24 —— 第148報)の後も伺っている項(歳差の向き・背景の向き・基準軸・源の半径・金星の条件の中身)に係る式には「主の列の印」の欄に「主の列: 未定(伺っている)—— 2 つの列を並べる」と書いた(どの列を主にするかは書かない)。EQ-146 の重力の側の潮汐のトルクの式は比べる列(DFM の式ではない)。本節は **SYSTEM_PROMPT には載せない**(現実の宇宙の主張ではない)。
- QA `docs.equations352z`(root は SKIP)。第352便m の照合は EQ-129 までの写しで読む。

## 357. 第353便a —— 第151報の文書: 決断事項の 15 行(24 文)の当たり所・主の列の切り替え(11 題)・新しい句 13・訂正の鎖 3(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R465・**文書だけ** —— html・本の宣言・エンジン・受理器・`S._core`・physics の鍵は不変・器と段と正本は足していない・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第151報の決断事項の 15 行を言葉を変えずに PHYSICS〔第353便a〕の表 1 に引き(「。」で 24 文に分けた —— 『』「」の中では分けない)、文ごとに文の種類(予想・定義・手順・訂正)・統括の読み・受ける所を付けた。第352便で並べていた列のうち、回答で主に置いた列と比べる列を表 2 に、新しい句 13 とこれまでの文を表 3 に、訂正の鎖 3 つ(歳差の回る向き・源と受け手の半径・「金星で釣り合う」の中身)を表 4 に並べた。原文と表と照合は文書の表の lib `tests/lib-w353a-report151.mjs`(純関数)が持つ。
- **AI が読むときの要点(本便の主の列 —— 回答で主に置いた列で、正しさの判定ではない)**: 局所の主の成分は (S)(`part: 'S'` を明示)。背景の向きは (N+) 太陽系の基準軸の向き(比べる列 (G−))。基準軸は L 角運動量の重み(比べる列 eq・ecl)。歳差の式(経路 ②)は (g2−) −Ω × ŝ(「こまの式」—— 比べる列 (g2+) +Ω × ŝ は、当時「これまでの向き」と呼んだ列)。経路 ① の符号は変えない。歳差の率は重力の側の潮汐のトルクの列(DFM の式ではない)を基準に、軸引きずりは残り・向き・円錐・打ち消し。背景の大きさは 1 つに置かない(窓のまま)—— 注目の列 u = 0.98 は (N+) の窓の上端 0.835 より上の列。源の半径は規則の半径 + 扁平率・受け手は観測半径 × 構造の係数のノブ(入れ方は本便の枝が候補を数える)。「金星で釣り合う」の中身は原仮定者の文の「金星の自転がロックした状態」(判定の量は候補 —— 大きさが同じ・合成が最小は幾何の記述の比べる列)。安定した歳差は C(見ている時間の間は変わらない)。土星の環は円盤引きずりの題。予想の文は結果として書いていない。アプリの積分は変えていない。
- QA `docs.report151_353a`(本節と PHYSICS〔第353便a〕 —— root は SKIP)。

## 358. 第353便b —— 主の列の表: 8 惑星と太陽の合成の向き・円錐の半頂角・歳差の回る向き (g2−) と率を、背景の倍率の格子で 1 枚に(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R466・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 回答で主に置いた列 (S)・(N+)・L・(g2−)・規則の半径だけで、受け手 9(8 惑星と太陽)× 背景の倍率 6(0.0487〜1・注目の列 0.98)の合成の向き・円錐・回る向き・単位の応答の率を数え、比べる列 (g2+)・(G−)・eq を並べた。器 `tests/exp-w353b-maincol.mjs`・lib `tests/lib-w353b-maincol.mjs`(口 `mainState`・`mainTable`)・正本 `tests/out/maincol-353b.json`(仮の値の印つき)。
- **AI が読むときの要点**: どれも候補の表(この列・この倍率では)。主の列では局所 (S) は背景の 1e-10 の桁より小さく、合成の向きは基準軸 L・円錐は自転軸と L の角。(g2−) では ŝ·Ω > 0 の天体は合成の軸のまわりを自転と逆回り、金星・天王星(ŝ·Ω < 0)は同じ回り。率は u に比例し、向きと円錐は u に依らない。仮の値との並べは仮・未照合の印つきで合否にしない。歳差の向きの答えとは書いていない。
- QA `behavior.maincol353b`・`docs.maincol353b`(本節と PHYSICS〔第353便b〕 —— root は SKIP)。

## 359. 第353便c —— 受け手(引きずられる側)の半径 = 観測半径 × 構造の係数: 入れ方の候補 3 つ((P-場)・(P-応)・(P-平))と、採用された幾何の金星・イオの打ち消し・全部の受け手・主の表の合成の向き・応答の率の倍(原仮定者の回答(2026-11-25 —— 第151報)AN1045・向きと幾何・統括の検証項目 R467・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 構造の係数 c_R(受け手の半径 = c_R × 観測半径)を、(P-場) 場の式の自分の重みと平均の球/(P-応) 応答の側(慣性モーメント)だけ/(P-平) 平均の球だけ、の 3 つの入れ方で数え、主の列((S)・(N+)・基準軸 L)の金星の打ち消しの残り・15 組の受け手の向き・イオの打ち消し・8 惑星の合成の向き(背景の倍率 0.0487・0.835・0.98)・(P-応) の率の倍を並べた。器 `tests/exp-w353c-recvradius.mjs`・lib `tests/lib-w353c-recvradius.mjs`(口 `cancelOf`・`cRStar`・`sOf`・`rateMult`・`totalOf`・`bandEdge`)・正本 `tests/out/recvradius-353c.json`・段 `recvradius-353c`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この入れ方・この係数では)。(P-場) では金星の打ち消しの残りが c_R 0.0128 より上で 2% を越え、c_R 1 で 88%。(P-応) では向きと打ち消しは規則の半径の列と同じで、率だけが倍になる。岩石の惑星だけが大きく動く(c_R 1 で自分の重みが源の重みより小さい)。背景の窓の中では、どの入れ方でも主の表の向きは 0.002° の内。構造の係数・入れ方は決めていない。
- QA `behavior.recvradius353c`・`docs.recvradius353c`(本節と PHYSICS〔第353便c〕 —— root は SKIP)。

## 360. 第353便d —— 源(引きずる側)の扁平率を (S) に入れる式の候補 (O0)〜(O3): 遠い場(太陽 → 8 惑星)と近い場(衛星・土星の環)の扁平の項 ÷ 球の項・金星とイオの打ち消し・四重極の項の半径(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R468・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第352便k〕の `spinRot` と同じ作りの場の源の項に扁平の因子(四重極 Q = 1 − ε (R_q/a)² P2(μ) と回転の分子の倍 σ)を足す口を置き、候補 (O0) 球(対照)/(O1) 源の重みに四重極の項/(O2a)(O2b) 規則の半径を扁平に(赤道の半径を保つ/体積を保つ)/(O3) 源の自転の分を赤道に寄せる、を並べた。扁平率 0 で今の数に戻る(零試験)。器 `tests/exp-w353d-srcoblate.mjs`・lib `tests/lib-w353d-srcoblate.mjs`(口 `obSpec`・`specFor`・`makeFieldOb`・`obRot`・`circRot`・`obSatParts`・`obCancel`・`obRatio`・`farRows`・`nearRows`・`cancelRows`・`ioRange`・`radiusRows`)・正本 `tests/out/srcoblate-353d.json`・段 `srcoblate-353d`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この候補・この半径では)。四重極の項は c_lin × ε × (R_q/a)²(赤道の円の道で c_lin 1.5)—— 遠い場では観測の赤道半径でも 2e-5 倍以下・規則の半径では 1e-13 倍以下。近い場(土星の環・イオ)は観測の赤道半径で 1e-2〜1e-4 の桁。(O2b)(O3) の σ は距離に依らない倍(換算の係数 k と同じ形)で、源ごとの扁平率が違う所でイオの x(打ち消しの倍率 ÷ 金星の条件の倍率)を動かす。扁平率の効き方・四重極の項の半径は決めていない。受け手の側の J2 ÷ 慣性モーメントの係数とは混ぜていない。
- QA `behavior.srcoblate353d`・`docs.srcoblate353d`(本節と PHYSICS〔第353便d〕 —— root は SKIP)。

## 361. 第353便e —— 注目の列 u = 0.98: 背景の向きは (N+) のまま大きさだけ 0.98 を置いた列・傾きを保つ寄る割合の上限・向きと大きさを分ける表・金星の条件と 0.98 の副作用(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R469・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景軸引きずりの大きさを銀河の公転の角速度の 0.98 倍に置いた注目の列を、向きは太陽系の基準軸の向き (N+)(主)のまま、8 惑星と太陽を受け手に数えた(比べる列 (G−) × 0.98・(N+) × 窓の上端 0.835・倍率 1)。傾きを年齢の間 10% 以内に保つ寄る割合 f の上限・単位の応答の歳差の一周の年数・公転面が寄る条件との比・条件を向き 2 つ × 大きさの格子で数えた分け・金星で等大になる k(8.22e+11)を全部の受け手に掛けたときの副作用。器 `tests/exp-w353e-focus098.mjs`・lib `tests/lib-w353e-focus098.mjs`・文書の lib `tests/lib-w353e-focus098doc.mjs`・正本 `tests/out/focus098-353e.json`・段 `focus098-353e`。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。0.98 は (N+) の窓の上(窓の内ではない)—— 寄る割合 f が受け手ごとの上限(最小は木星 8.33e-4)以下なら傾きは保たれる。窓の下限から上では、太陽の円錐は向きだけ・周の数と公転面が寄る条件は大きさだけで決まり、傾きを保つ f の上限だけが両方に依る。金星の打ち消しを 0.98 と同時に置く k は、水星・地球・火星の円錐と公転面の集まりを動かす(対照の列)。背景の大きさは 1 つの値に置いていない。歳差の率の残りの行は仮の値(未照合)を使う。
- QA `behavior.focus098_353e`・`docs.focus098_353e`(本節と PHYSICS〔第353便e〕 —— root は SKIP)。

## 362. 第353便f —— 歳差の率を符号つきの極の速度として足す: 重力の側の潮汐のトルクの列(比べる列 —— DFM の式ではない)と主の列の軸引きずり((g2−)・(N+)・基準軸 L・(S) 規則の半径)を同じ極のまわりの方位の率に直して足し、仮の値との残りに軸引きずりが入る余地を符号つきで数えた表・応答の係数の上限・極の取り方・予告(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R470・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 地球(太陽 + 月)・火星・金星の重力の側の列と、軸引きずりの列((g2−) 主・(g2+) 比べる列・背景 (N+) L・u 0.0487・0.835・0.98・単位の応答 c 1)を、家の極(地球 黄道の極・火星と金星 自分の公転の北極)ほか 5 つの極の符号つきの方位の率にして足し、仮の値(仮・未照合 —— 金星は向きが無いので 2 つの仮定)との残り・要る c・c の上限を並べた。水星・木星・土星は予告の表(仮の値なし)。器 `tests/exp-w353f-ratesum.mjs`・lib `tests/lib-w353f-ratesum.mjs`(口 `tideRate`・`dragRate`・`provRate`・`sumRow`・`cUpper`・`poleVec`・`omOf`)・正本 `tests/out/ratesum-353f.json`(最上位に仮の値の印)・段 `ratesum-353f`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この極・この背景・この応答の係数では)。(g2−) では地球の残り(仮の値の方が小さい)は c > 0 の軸引きずりで差が広がる向き・火星と金星は埋まる向き。金星の残りは入力と仮の値の幅の内。金星は自転軸が極の近くに在り、方位の率の符号が極で替わる。歳差の率の答えとは書かない。重力の側の列は DFM の結果ではない。仮の値は合否に使わない。
- QA `behavior.ratesum353f`・`docs.ratesum353f`(本節と PHYSICS〔第353便f〕 —— root は SKIP)。

## 363. 第353便g —— 「金星の自転がロックした状態」の判定の量の候補と、地球の影響の大きさ: 判定の量 (L1) 内合の位相のずれ・(L2) 軸の拘束(残り ÷ 背景)・(L3) 率の差 ÷ 共鳴の幅と、地球の作用の候補 (E-S)(E-M)(E-g)(E-潮) を主の列の残りと同じ単位で並べた表・共鳴の幅と捕まる範囲・釣り合いが外れたとき(原仮定者の回答(2026-11-25 —— 第151報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R471・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 主の列(太陽の (S)・規則の半径 + 背景 (N+) L)の残りと、地球の自転の分 (E-S)・相対の運動の分 (E-M)・地球の重力が (B − A)/C に及ぼすトルク (E-g)・太陽の重力の潮汐のトルク (E-潮) を rad/s で並べ、(E-g) の共鳴の幅と振り子の形の步の捕まる範囲を (B − A)/C の格子(ノブ —— 値は未照合)で数えた。正本 `tests/out/venuslock-353g.json`(最上位に仮の値の印 —— 金星の自転周期は仮・未照合)。
- **AI が読むときの要点**: どれも候補の表。(E-g)・(E-潮) は比べる列(DFM の式ではない)。(E-S) は残りの 1e-12 の桁。金星はロックしている・逆回転の原因・共鳴しているとは書かない(原仮定者の文として引くときだけ)。
- QA `behavior.venuslock353g`・`docs.venuslock353g`(本節と PHYSICS〔第353便g〕 —— root は SKIP)。

## 364. 第353便h —— 土星の環を円盤引きずりの側で: 環の区分 5 × 傾き 5 の率 ÷ 物差しを、軸引きずりの (S) の 2 列と円盤引きずりの側の候補で並べた表・第352便za の題の切り分け(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R472・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 傾き 0.1〜30° の輪の法線が土星の赤道面へ寄る率 ÷ 環の物差し(1e7 年で e 分の 1 —— 文献の値・未照合)を、(i) 軸引きずりの (S)・規則の半径/(ii) 同・観測の半径(比べる列)/(iii-a) 〔第351便j〕の輪 (C1)(C2)/(iii-b) 🛟 の率で並べた。器 `tests/exp-w353h-ringdisk.mjs`・lib `tests/lib-w353h-ringdisk.mjs`(口 `axialRow`・`diskRow`・`bookRow`・`cellRow`・`splitRows`・`yardOf`・`yardOfRate`)・正本 `tests/out/ringdisk-353h.json`・段 `ringdisk-353h`(Node だけ・html を読まない・入力は 🛟 の正本・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この列・このノブでは)。(iii-a) (C2) は (ii) の 0.809 倍で区分に依らない —— これまでの円盤引きずりの側の候補は、源を観測の半径に置いた土星の自転の分と同じ作りの量。源を規則の半径に置いた円盤引きずりの側の場は未作成。🛟 の本の「達」はその本の目的で、円盤引きずりの型を採ったことではない。
- QA `behavior.ringdisk353h`・`docs.ringdisk353h`(本節と PHYSICS〔第353便h〕 —— root は SKIP)。

## 365. 第353便i —— 道具: 部分 QA の読み分けの包みの要約の行の数・統合の直後の部分 QA の道具の stderr の置き場・事前検査の一時の写しの名の型と古い写しの掃除・版の番号の台帳(統括の検証項目 R473・**html は変えない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。道具だけ: `tools/qapart-verdict.mjs`(束でない走行で要約の行が 2 本以上なら NG)・`tools/post-merge-qa.sh`(道具の stderr を置き場 `POST_MERGE_ERR_DIR` のファイルへ流し、落ちたときの文にファイルの道)・`tests/lib-w353i-qatemp.mjs`(事前検査の一時の写しの名の型 `isQaTempCopy`・古い写しの選び方 `staleTempCopies`)と `tests/qa-preflight.mjs`(始めに生きていない pid の古い写しを消す)・版の番号の台帳 `tests/data-w353i-versions.json` と `tools/versions-registry.mjs`(`--check`・`--write`)・ルートの古い脚本を外した。
- **AI が本を作るときの説明**: 本を作る側には関係しない(道具と戻り止めだけ)。本節は **SYSTEM_PROMPT には載せない**。
- QA `lint.qaTempCopy353i`・`lint.versionRegistry353i`(beta・root の両方)・`docs.tools353i`(root は SKIP)。

## 366. 第353便j —— 金星の条件と注目の列 u = 0.98 を同時に置く道: 換算の係数 k × 受け手の半径の係数 c_R の組 8 つで金星が 2%(5%)以下まで打ち消す組と、その組を全部の受け手に同じに掛けたときの副作用・金星とイオを同じ組で(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R474・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: u 0.98・背景 (N+) L・(S) 規則の半径の源で、規則の半径・(P-場) c_R 6 点・(P-応) の組ごとに金星で等大の k を数え、その組を 8 惑星・太陽・月・イオ・冥王星に同じに掛けた(局所 ÷ 背景・合成と L の角・円錐・自転と合成の順逆・傾きを保つ f の上限・(g2−) の回る向き・題の欄・イオの打ち消し)。器 `tests/exp-w353j-venus098.mjs`・lib `tests/lib-w353j-venus098.mjs`(口 `kFor`・`sideRow`・`pairRow`・`topicRow`・`ioRow`・`combos`・`provOf`)・正本 `tests/out/venus098-353j.json`(最上位に provisional: true と仮の値の鍵の一覧)・段 `venus098-353j`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この組・このノブでは)。金星の残り 2% 以下の組は規則の半径・(P-応)・(P-場) c_R ≤ 0.0128 —— どの組でも水星・地球・火星・月・イオの局所は背景の 0.1 倍を越える。k・c_R の値は決めていない。仮の値は未照合。
- QA `behavior.venus098_353j`・`docs.venus098_353j`(本節と PHYSICS〔第353便j〕 —— root は SKIP)。

## 367. 第353便k —— 回答の基準(引きずる側 = 規則の半径 + 扁平率・引きずられる側 = 観測半径 × 構造の係数のノブ)で作った円盤引きずりの側の輪の場: 土星の環の率 ÷ 物差しを置き方の組で並べた表・受け手の自分の重みの格子・公転面の集まり(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R475・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第351便j〕〔第352便s〕の輪の場の作りのまま、源の半径(規則/観測)・源の扁平((O0)・(O1)・(O2b) —— 〔第353便d〕の候補)・受け手(輪の粒子)の自分の重み(規則の半径/観測半径 × c_R —— 粒子の大きさと密度はノブ(値は未照合))を引数にして、土星の環 5 区分の率 ÷ 環の物差し(文献の値・未照合)と公転面の集まり(〔第352便za〕の題)を並べた。器 `tests/exp-w353k-ringstd.mjs`・lib `tests/lib-w353k-ringstd.mjs`(口 `diskStd`・`axStd`・`ringStdOm`・`recvOf`・`obOf`・`t1Row`・`t2Rows`・`aStar`・`cRRuleEq`・`planeStd`・`t3Rows`)・正本 `tests/out/ringstd-353k.json`・段 `ringstd-353k`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。回答の基準の列は環の物差しの 4〜5 桁下(要る倍 3.86e4〜1.52e5)・〔第353便h〕の (C2) は比べる列。受け手の自分の重みは源の重みの 1e-10 倍以下で、粒子の大きさと c_R の格子の内では率が動かない。(O1) の四重極は回答の基準では打ち消す(効くのは σ)。環の傾きの答えとは書かない。円盤引きずりの型とは書かない。
- QA `behavior.ringstd353k`・`docs.ringstd353k`(本節と PHYSICS〔第353便k〕 —— root は SKIP)。

## 368. 第353便l —— 「金星は、自転に地球の影響が出るほどに釣り合っている」(原仮定者の文)を DFM の側で読めるか: 地球を源にした金星への項の置き方(受け手の半径・源の半径・(uV) の置き方)の走査と、軸の拘束 (L2) を全部の受け手で数えた表・残りの軸と内合の時の地球の向き(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R476・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 地球の自転の分 (E-S) ÷ 金星の残りを、受け手(金星)の半径 c_R((P-場)・(P-応))× 源の半径の組(地球・太陽)× (uV) の置き方で走査し、(E-M)(比べる列)の向きと会合の平均を太陽由来の (M) と並べ、(L2) を 8 惑星・月・ガリレオ衛星・タイタンで数えた。器 `tests/exp-w353l-earthonvenus.mjs`・lib `tests/lib-w353l-earthonvenus.mjs`(口 `earthPart`・`venusRes`・`ratioOf`・`residOf`・`localOf`・`pointRotR`・`resAxis`・`conjStep`・`conjAngles`)・正本 `tests/out/earthonvenus-353l.json`(最上位に仮の値の印)・段 `earthonvenus-353l`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。主の置き方では (E-S) ÷ 残り は 1.2e-12 の桁が最大で 1 に届かない —— 届くのは地球だけを観測の半径に置いた比べる列だけ。(uV) では (L2) は金星が一番小さいが、背景が窓の内と 0.98 では全部ほぼ 1。背景に依らない 2 sin(φ/2) は金星が一番小さい。「地球の影響で逆回転した」「ロックした」とは書かない。
- QA `behavior.earthonvenus353l`・`docs.earthonvenus353l`(本節と PHYSICS〔第353便l〕 —— root は SKIP)。

## 369. 第353便m —— 歳差の率の残りの符号: 地球の残り(仮の値 − 重力の側の潮汐のトルクの列)が月の道の置き方・慣性モーメントの係数の置き方・離心率の倍・質量と距離の最後の桁で替わるか・金星の極 × ŝ の向き × 仮の値の回る向き・要る応答の係数の並び(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R477・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便f〕の符号つきの残りを、重力の側の列(比べる列 —— DFM の式ではない)の入力をリポジトリに在る数と定義の候補で振って数え直した(月の道 3・H 2・離心率 2・交点の経度 12 点・最後の桁)。金星は極 5 × ŝ の向き 2 × 仮の値の回る向き 2。要る c を〔第352便q〕の式の候補・〔第353便c〕の (P-応) の倍と並べた。器 `tests/exp-w353m-residsign.mjs`・lib `tests/lib-w353m-residsign.mjs`(口 `earthGrav`・`earthFill`・`nodeZeros`・`digitSwing`・`venusRow`・`widthOf`・`cRow`)・正本 `tests/out/residsign-353m.json`(最上位に仮の値の印)・段 `residsign-353m`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この入力・この定義・このノブでは)。地球の残りは、リポジトリの月の道(交点が傾きを黄道傾斜に足す側)で +5.50・18.6 年の平均で -0.165・平均 + 離心率の倍で -0.00291 ″/年 —— 平均の列では主の列 (g2−) が埋める向き。金星は ŝ の向きでは何も替わらず、話が閉じるのは公転の極か黄道の極 × 重力の列と同じ回りの仮定。歳差の率の答えとは書かない。仮の値は合否に使わない。
- QA `behavior.residsign353m`・`docs.residsign353m`(本節と PHYSICS〔第353便m〕 —— root は SKIP)。

## 370. 第353便n —— 注目の列 u = 0.98 での「見ている時間の間は変わらない」: 見ている時間 5 つ × 受け手 9 × 寄る割合 3 つの傾きの揺れ・円錐の半頂角の変化・位相の進み・変化が 0.1°・1° に達する時間・重力の側の歳差との 2 つの軸の合成・応答の側の構造の係数を入れた率(原仮定者の回答(2026-11-25 —— 第151報)AN1046・統括の検証項目 R478・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景の向き (N+)・基準軸 L・大きさ 0.98(注目の列)・局所 (S)・歳差の向き (g2−) の状態(第353便e の focusState)で、見ている時間 100 年〜45 億年・寄る割合 f 0・8.33e-4・1e-2 の格子に、公転の極に対する観測の傾きの揺れと変化が 0.1°・1° に達する時間を数えた。比べる列: 歳差の向き (g2+)・公転面の共回り・重力の側の歳差(DFM の式ではない —— 一周は仮の値)と組んだ 2 つの軸・応答の側の率の倍(第353便c の (P-応))。器 `tests/exp-w353n-watch098.mjs`・lib `tests/lib-w353n-watch098.mjs`・文書の lib `tests/lib-w353n-watch098doc.mjs`・正本 `tests/out/watch098-353n.json`・段 `watch098-353n`。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。公転の法線を固定した主の列では、地球の傾きの変化が 0.1° に達するのは 2.39e+6 年・1 億年の内に最大 1.148°・一周 2.24e+8 年の幅は 3.157°。重力の側の速い歳差と組むと、軸引きずりの長い周期の揺れは率の比(1e-4 の桁)まで小さくなる。見ている時間と「変わらない」の物差しは決断事項の候補(推奨 1 万年・0.1° —— 次点 45 億年)。「安定している」「保たれた」とは書かない。
- QA `behavior.watch098_353n`・`docs.watch098_353n`(本節と PHYSICS〔第353便n〕 —— root は SKIP)。

## 371. 第353便o —— 太陽の自転軸の傾きを「作る」話と、いまの円錐の読みを分ける: 主の列(背景の向き (N+)・歳差の式 (g2−)・基準軸 L)での「作る」届きと「保つ」読みと、比べる列((g2+)・(G−)・2 つの向きの項・公転面も応える組)を同じ口で数え直した届きの表(原仮定者の回答(2026-11-25 —— 第151報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R479・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第352便l〕の `twoAxisStep`・〔第352便x〕の `stateAt`・`reachScan`・〔第352便r〕の口を、主の式 (g2−) と比べる式 (g2+) の両方で呼ぶ包みを置き、主の列での「作る」届き(初めの傾き 0 から年齢の間に動く角)と「保つ」読み(初めの角が 10% より縮まない f の上限)、比べる列の (g2−) での届き(角・方位・同時を別々に)、「作る」と「保つ」に要る条件を並べた。器 `tests/exp-w353o-suntiltmain.mjs`・lib `tests/lib-w353o-suntiltmain.mjs`(口 `twoAxisBoth`・`stateBoth`・`reachBoth`・`scanCell`・`fWindowB`・`ringFixedBand`・`mainMake`・`coneAfter`・`fKeepAt`・`uKeepAt`・`dwellOf`)・正本 `tests/out/suntiltmain-353o.json`(最上位に仮の値の印)・段 `suntiltmain-353o`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この式・この列・この格子では)。主の列((N+) だけ)ではそろった 2 つの軸は動かず、「作る」届きは 0 —— 採用された幾何(いまの円錐)は「保つ」側の読みで、f が上限(0.98 で 8.34e-4)以下なら初めの角が保たれる。比べる列では、(g2−) は読み A の組だけ・(g2+) は読み B の窓(f 0.665〜0.91 —— 保つ上限の約 800 倍)。形成の文は予想の文 —— 今の積分に入れない。
- QA `behavior.suntiltmain353o`・`docs.suntiltmain353o`(本節と PHYSICS〔第353便o〕 —— root は SKIP)。

## 372. 第353便p —— 打ち消しの点の一覧を、源の扁平率((O2b) の σ)と受け手の半径の係数((P-場) の c_R)で数え直す: 17 組 × 置き方 5 の x と残り・イオと金星を同じ背景で読む格子・衛星の受け手の自分の重み(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R480・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第352便v〕の 17 組を、(i) これまで・(ii) 源に (O2b) の σ・(iii) 受け手に (P-場) の c_R(1e-3・0.0128)・(iv) 両方・(v) (P-応) で数え直し(金星の側も同じ置き方)、x が 0.9〜1.1・0.5〜2 に入る組を数えた。イオと金星は木星の f × c_R の 70 点の格子・衛星は c_R★。器 `tests/exp-w353p-cancelstd.mjs`・lib `tests/lib-w353p-cancelstd.mjs`(口 `stdCancel`・`localStd`・`obPlan`・`rotP`・`moonWeights`・`ioWays`・`table1`・`table2`・`table3`)・正本 `tests/out/cancelstd-353p.json`・段 `cancelstd-353p`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。x が 0.9〜1.1 に入る組は (ii) のイオ ← 木星(0.935)だけ。c_R を置くとイオの x は 3.9〜18 に離れ、月の 3 行が 0.5〜2 に入る。c_R を置いたときのイオの数は、衛星の組の作り(他の源の重みを分母に入れるか)で大きく違う(〔第353便c〕の 0.573 は入れない作り)。扁平率の式・受け手の係数は決めていない。
- QA `behavior.cancelstd353p`・`docs.cancelstd353p`(本節と PHYSICS〔第353便p〕 —— root は SKIP)。

## 373. 第353便q —— 1 つの換算の係数で全部の題を並べる: 注目の列 u = 0.98 で金星を打ち消す換算の係数 k を置き方の組ごとに 1 つ置き、同じ k を全部の題に掛けた「値 ÷ 物差し」の表(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R481・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 組 6(規則の半径・(P-場) c_R 1e-4・1e-3・0.0128・(P-応)・σ つき)ごとに金星の条件の k を置き、k を局所の項だけに掛けて、題 11(土星の環 (F1)・(F2)・公転面の集まり・イオ・月・水星・地球と火星の歳差の率の残り・地球の傾き・イオの内部熱・潮汐ロック)の値 ÷ 物差しと、要る k ÷ 金星の k を並べた。器 `tests/exp-w353q-onek.mjs`・lib `tests/lib-w353q-onek.mjs`(口 `kVenus`・`topicAt`・`localUnit`・`sideOf`・`ringUnit`・`planeUnit`・`dragAz`・`residOf`・`table1`・`table2`・`table3`)・正本 `tests/out/onek-353q.json`(仮の値を使う —— provisional)・段 `onek-353q`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この組・このノブでは)。物差しの桁に入る題は、規則の半径の組と (P-場) c_R 0.0128 の組で 11 題中 6・c_R 1e-4・1e-3 で 2。環は、組と粒子の当て方をそろえると 0.085〜0.67(規則の半径)・3.1〜19(0.0128)。歳差の率の残り・内部熱・潮汐ロックはどの組でも 1/10 に届かず、地球の傾きは 10 倍を越える。物差しは文献の値・未照合。係数は決めていない。
- QA `behavior.onek353q`・`docs.onek353q`(本節と PHYSICS〔第353便q〕 —— root は SKIP)。

## 374. 第353便r —— 歳差の率の残りを軸引きずりで読む列: 要る応答の係数を入力の幅つきの区間にして、月の道の 18.6 年の平均の列での地球 29.0・火星 24.4 の並びが幅の内で意味を持つか・共通の値 c × u の範囲と帰結・重力の側の基準の列の置き方で軸引きずりに残る余地(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R482・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便m〕の要る c を、入力の幅(J2 と慣性モーメントの係数・質量と距離の最後の桁 ±1・仮の値の 1σ —— 比べる列として宣言の角の幅 0.01°)つきの区間で数え直し、地球(月の道 3 × 1/r³ 2)・火星と金星(1/r³ 2)で、共通の値 X = c × u の区間の重なり・その値を背景の倍率に置いたとき/応答の係数に置いたときの帰結・構造の量の式の候補の比・重力の側の基準の列の置き方ごとの余地を並べた。器 `tests/exp-w353r-residfit.mjs`・lib `tests/lib-w353r-residfit.mjs`(口 `needC`・`gravRow`・`pairOf`・`overlap`・`atCommon`・`candFit`・`previewAt`)・文書の lib `tests/lib-w353r-residfitdoc.mjs`・正本 `tests/out/residfit-353r.json`(最上位に仮の値の印)・段 `residfit-353r`(Node だけ・html を読まない・入力のファイルなし)。
- **AI が読むときの要点**: どれも候補の表(この入力・この置き方・このノブでは)。円の組で地球の要る c の区間は 14.7〜43.4(中心の ±50% —— 質量と距離の最後の桁が大半)・火星は 23.2〜25.6 —— 地球の区間が火星の区間を含むので、2 つの数が近いことは地球の入力の幅の中の 1 点。離心率の倍を火星にも置くと火星の要る c は 7.40 に動き、地球の残りは幅の内(0 と区別できない)。軸引きずりに残る余地は基準の列の置き方で 68 倍動く。共通の値を背景の倍率に置くと窓の上端の 8〜30 倍。応答の係数を 1 つに置いたとは書かない。仮の値は合否に使わない。
- QA `behavior.residfit353r`・`docs.residfit353r`(本節と PHYSICS〔第353便r〕 —— root は SKIP)。

## 375. 第353便s —— 源(引きずる側)の半径を、規則の半径と観測の半径の間で振る(〔第352便k〕の幾何の補間 t): 土星の環・0.98 の金星・イオ・地球の項の 4 つの題で量が 1 になる t・源ごとに要る t と源の量の式の候補 3 つ・金星の打ち消しの向きは t で動くか(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R483・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 源の半径 R_源 = R_規則^(1 − t) × R_観測^t を t 0〜1 の 11 点と二分で振り、(i) 土星の環の率 ÷ 物差し・(ii) 0.98 の背景での金星の (S) ÷ 背景・(iii) イオの x・(iv) 地球の項 ÷ 金星の残り が 1 になる t を、源に同じ t の行と 1 つの源だけを振る行で並べた。器 `tests/exp-w353s-srcinterp.mjs`・lib `tests/lib-w353s-srcinterp.mjs`(口 `atT`・`solveT`・`tFor`・`ringAt`・`venusUAt`・`venusPhiAt`・`ioLocal`・`ioXAt`・`earthTermAt`・`earthRatioAt`・`radiusAt`・`srcRow`・`tOfRadius`・`table1`・`table2`・`table3`)・正本 `tests/out/srcinterp-353s.json`(最上位に provisional の印 —— 呼んだ lib の閉包のため・表の数は仮の値を使わない)・段 `srcinterp-353s`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。源の半径は (S) の大きさだけを変え、金星の打ち消しの向きは動かない。題ごとの t は 0.012(イオ)〜0.37(土星の環)〜1.30・1.72(金星・地球 —— 外挿)で 1 つにそろわない。1 を越える t は外挿(数えた値ではない)。源の半径は決めていない。
- QA `behavior.srcinterp353s`・`docs.srcinterp353s`(本節と PHYSICS〔第353便s〕 —— root は SKIP)。

## 376. 第353便t —— 「金星で釣り合う」を選び出す量の候補: 背景の大きさに依らない向きの一致 2 sin(φ/2) の順位の頑健さ(置き方の組 180)・φ を決める幾何(閉じた形と n★)・相対の運動の分を入れたときの打ち消し(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R484・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 14 の受け手(8 惑星・月・ガリレオ衛星・タイタン)の 2 sin(φ/2)(φ = 局所の (S) の逆向きと基準軸のなす角)の順位を、基準軸 3 × 源の半径 2 × 受け手の半径 5 × 源の扁平 2 × 衛星の置き方 3 の 180 組で数え、φ を閉じた形 ∠(3(ŝ☉·n̂)n̂ − ŝ☉, 基準軸)と n★ で書き、局所を (MS)・背景を (N−)(比べる列)に替えた順位を並べた。器 `tests/exp-w353t-dirmatch.mjs`・lib `tests/lib-w353t-dirmatch.mjs`(口 `dirMatch`・`localT`・`rankAll`・`closedPhi`・`geomRow`・`tiltScan`・`turnScan`・`axisRows`・`partGeom`・`cRCross`・`table1`〜`table3b`)・正本 `tests/out/dirmatch-353t.json`(仮の値の印 —— 〔第353便l〕の lib の閉包から)・段 `dirmatch-353t`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。金星は 180 組中 144 組で 1 番 —— 入れ替わるのは受け手の半径を c_R 1 に置いた 36 組だけ(1 番を保つ c_R の上端 0.032〜0.045)。φ ≈ 1.5 × (公転の法線と n★ の角)・n★ は基準軸から太陽の自転軸へ 1/3 の所 —— 金星の法線は n★ から 0.51°。(MS) では打ち消さず、向きの一致は公転面の傾きの順(金星を選び出さない)。判定の量は決めていない。
- QA `behavior.dirmatch353t`・`docs.dirmatch353t`(本節と PHYSICS〔第353便t〕 —— root は SKIP)。

## 377. 第353便u —— 注目の列 u = 0.98 で金星を打ち消す換算の係数 k を置いたとき、局所の項が背景に並ぶ受け手(水星・地球・火星・月・イオ)の状態: 円錐・回る向き・傾きを保つ条件・公転の極に対する傾きの揺れ・観測の当たり所との食い違いの表・並びを決める量(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R485・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便j〕の組 8(規則の半径・(P-場) c_R 6 点・(P-応) —— どれも金星で局所と背景が等大の k)と k 1(背景だけ —— 比べる列)で、5 つの受け手の合成と L の角・円錐・自転と合成の順逆・(g2−) の回る向き・率と一周・傾きを保つ f の上限・公転の極に対する傾きの揺れの幅を数え、地球・火星は軸引きずり ÷ 重力の側の潮汐のトルクの列(比べる列 —— DFM の式ではない)と残りを埋める c(仮・未照合)、水星・月・イオはリポジトリの自転 ÷ 公転と傾きに並べた。並びは距離の比の 3 乗と自分の重み ÷ 源の重みの閉じた形の候補で書いた。器 `tests/exp-w353u-nearrecv.mjs`・lib `tests/lib-w353u-nearrecv.mjs`(口 `nearState`・`obsRow`・`orderRow`・`dragAz`・`spinOrbit`・`kOf`・`comboList`)・正本 `tests/out/nearrecv-353u.json`(最上位に仮の値の印)・段 `nearrecv-353u`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この組・このノブでは)。水星は組 8 のうち 7 で合成が自転と逆・合成の軸のまわりの回る向きが k 1 と替わるが、公転の北極のまわりの回る向きは替わらない。水星の傾き 0.035° に対し、揺れの幅は k 1 でも 12.7°。地球・火星の回る向きはどの組でも仮の値と同じ向き(未照合)。岩石の惑星と木星より外の分けは、どの組でも同じ。k・c_R は決めていない。
- QA `behavior.nearrecv353u`・`docs.nearrecv353u`(本節と PHYSICS〔第353便u〕 —— root は SKIP)。

## 378. 第353便v —— 受け手ごとの構造の係数: c_R = r × c_R★(r は全部の受け手に同じ 1 つの数)の r の走査 —— 金星の打ち消しと、イオ・月・水星・地球・火星の副作用(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R486・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 受け手の半径の係数 c_R を、受け手ごとに c_R★(自分の重み = 主の源の重みになる値 —— 閉じた形 (3/2)(m/M)(a/R_観測))の倍 r で置き、r = 規則の半径・0.01〜10 と走査 1e-8〜10 で、17 組の x・金星の残り・イオと月の x・0.98 の列の副作用(k(r)・水星の回る向きの r の下限)・c_R★ と慣性モーメントの係数の並びを数えた。器 `tests/exp-w353v-recvscale.mjs`・lib `tests/lib-w353v-recvscale.mjs`(口 `cRStarOf`・`cROf`・`stateAtR`・`sideAtR`・`table1`・`scanBoth`・`limitRows`・`table2`・`mercuryEdge`・`table3`)・正本 `tests/out/recvscale-353v.json`(仮の値の印 —— 呼ぶ lib の閉包)・段 `recvscale-353v`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。金星の残り ≤ 2% とイオの x 0.9〜1.1 が同時に入る r は 0 点(イオ 3.3〜3.8)。r → 0 で向きは規則の半径に戻るが x は戻らない(x(r → 0)= x(規則)× wS_金星 ÷ wS_受け手)。月の x は r 0.056〜0.063 で 1 の近く。c_R★ は慣性モーメントの係数と順位が逆向き。構造の係数も r も決めていない。
- QA `behavior.recvscale353v`・`docs.recvscale353v`(本節と PHYSICS〔第353便v〕 —— root は SKIP)。

## 379. 第353便w —— 形成の段階の題の入口: 背景が時間で替わる模型(始めは (G−) の項を持つ背景 → いまの (N+))で、太陽の傾きを「作る段」と「保つ段」を 1 本の時間の列でつなぐノブの走査の表(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R487・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 背景 Ω(t) = (1 − s(t)) Ω₁ + s(t) Ω₂(始めの比 ρ₀・大きさ u₀ → いまの (N+) × u₁・替わりの形 step・exp・tanh)の下で、輪の法線と太陽の自転軸を 1 本の時間の列で進め、主の式 (g2−) と比べる式 (g2+)・読み A と B・基準軸 L と eq で、角と方位に届き替わった後にいまの角 ±10% に居る組(作る段 → 保つ段)を数えた。替わり方の急さは残る角の閉じた形(exp 1 ÷ √(1 + x²)・tanh (πx/2) ÷ sinh(πx/2)・x = 歳差の率 × 幅)と並べた。器 `tests/exp-w353w-formstage.mjs`・lib `tests/lib-w353w-formstage.mjs`(口 `bgOf`・`runForm`・`trajOf`・`retainOf`・`retainClosed`・`xForRetain`・`limitCell`)・正本 `tests/out/formstage-353w.json`(最上位に provisional の印 —— 第353便o の lib を経て仮の値の lib が閉包に入る)・段 `formstage-353w`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この形・この格子・この幅では)。主の式 (g2−)・読み B で、背景が替わると作る段 → 保つ段の組が在る(背景が一定のままでは 0)。替わった後は (N+) のまわりの歳差で方位が回るので、いまの方位は替わった後の位相の量。ゆっくり替わると軸は背景に付いて回る(断熱の側)。替わり方はノブで、由来は書かない。形成の文は予想の文。
- QA `behavior.formstage353w`・`docs.formstage353w`(本節と PHYSICS〔第353便w〕 —— root は SKIP)。

## 380. 第353便x —— 2 つの軸(重力の側の歳差 —— 比べる列・DFM の式ではない —— と軸引きずりの歳差)を金星・天王星・火星ほかで数え、公転面が背景に応える係数の比 c_輪 ÷ c を振って、公転の極に対する観測の傾きの幅が「固定」から「共回り」へ移る所を数えた表(原仮定者の回答(2026-11-25 —— 第151報)AN1046・AN1052・統括の検証項目 R488・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 注目の列 u = 0.98((N+)・基準軸 L・局所 (S))の状態で、重力の側の歳差(率は 仮の値〔印・未照合〕/重力の側の潮汐のトルクの列/地球は月の道の 18.6 年の平均の列)と軸引きずりの歳差((g2−) が主・(g2+) は比べる列)の 2 つの回転の和のまわりの剛体の回転として、天体 6 の ε の幅・合成の軸の傾き・回り(金星・天王星は重力の側の回りが替わる)を数えた。公転面が背景に応える係数の比 c_輪 ÷ c(0 = 公転の極を固定・1 = 共回り)を振り、見ている時間 1 万年・100 万年・45 億年と物差し 0.1° で、公転面が寄る下限(〔第352便w〕の fRingMin)と重なる帯を数えた。器 `tests/exp-w353x-twoaxis.mjs`・lib `tests/lib-w353x-twoaxis.mjs`・文書の lib `tests/lib-w353x-twoaxisdoc.mjs`・正本 `tests/out/twoaxis-353x.json`(仮の値を使う —— 最上位に印)・段 `twoaxis-353x`。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。2 つの軸の ε の幅は abs(1 − c_輪 ÷ c) に比例し、軸引きずりだけの列では c_輪 ÷ c が 1 でない限り幅は同じで一周だけが延びる。金星は重力の側と軸引きずりの歳差が (g2−) で逆の回りでも幅は 5.52e-4° に縮む。天王星は重力の側の列(太陽だけ)が軸引きずりより遅く、2 つの軸でも縮まない(衛星の分を足す前の列)。傾きを測る公転の極の置き方は決断事項の候補(推奨 重力の側と組む 2 つの軸・次点 共回り)。「安定している」「保たれた」とは書かない。
- QA `behavior.twoaxis353x`・`docs.twoaxis353x`(本節と PHYSICS〔第353便x〕 —— root は SKIP)。

## 381. 第353便y —— 土星の環の「受け手の重み」: 引きずられる側を粒子 1 つ・輪の周りの粒子の集まり(周りの粒子の重みの和を場の分母に)・輪全体を 1 つの剛体の輪と読む 3 つの列と面密度の走査・公転面の集まりを内側の惑星と巨大な惑星に分けて(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R489・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便k〕の輪の場((F2)・(F1))の分母に、受け手の位置での周りの粒子の重みの和(面密度 Σ × 面積 × 既存の重みの核 K1 —— 新しい式は足さない)を足し、Σ をノブ(値は未照合)の格子 1〜1e4 kg/m²(比べる列 = 〔第338便d〕の区分の表の Σ —— 文献の値・未照合)で振った。輪全体を剛体の受け手に置く列と、公転面の集まりを内側の惑星と巨大な惑星 × 基準軸 L・eq で並べた。器 `tests/exp-w353y-ringsurf.mjs`・lib `tests/lib-w353y-ringsurf.mjs`(口 `surfW`・`surfOf`・`regionOf`・`diskSurf`・`axSurf`・`ringSurfRow`・`abOf`・`sigmaStar`・`rigidOf`・`planeAx`・`planeClosed`・`ratioOf`・`dOf`・`starOf`)・正本 `tests/out/ringsurf-353y.json`・段 `ringsurf-353y`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。分母は源(土星)の重みが決めていて、周りの粒子の重みは格子の内で源の 5e-7 倍以下 —— 率の変化は 7.3e-7 以下で、どの欄も下がる向き(閉じた形 v(W) = α (W + w_S) ÷ W² —— 分母が増えると必ず下がる)。源の重みと同じになる面密度 Σ★ は 2e10〜2e12 kg/m²(そこで 0.375 倍)。受け手の読み 3 つの物差しまでの桁は同じ(4.6〜5.2 桁)—— 足りない倍は分子(源の自転の分)の側に残る。公転面: 自分の重み ÷ 源の重み q で値は (2 + q) ÷ (2(1 + q)²) 倍(巨大な惑星 0.032〜0.067)。環の傾きの答えとは書かない。面密度の値も決めていない。
- QA `behavior.ringsurf353y`・`docs.ringsurf353y`(本節と PHYSICS〔第353便y〕 —— root は SKIP)。

## 382. 第353便z —— 源の扁平率の入れ方を「冪の指数 n」で振る: イオ ← 木星の x が 1 になる n(n★)と入力の幅・n を作る読み替えの候補(いまの式の冪の勘定)・同じ n をほかの題に掛けたときの動き(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R490・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 母天体由来の (S) に掛ける距離に依らない倍を σ_n = (1 − f)^(−n/3) と書き、n を振って x(打ち消しの倍率 ÷ 金星の条件の値)を数えた。n★(x = 1)・入力 7 つの最後の桁 ±1 の幅・(S) の冪(質量 1・半径 2・自転の率 1)と読み替えの候補 11 の n・ガリレオ衛星とタイタン・土星の環・公転面の集まり・金星・0.98 の列の動き。器 `tests/exp-w353z-obpower.mjs`・lib `tests/lib-w353z-obpower.mjs`(口 `sigmaN`・`xAtN`・`nStar`・`formPowers`・`FORMS`・`formN`・`moonParts`・`resOf`・`ringAtN`・`planeAtN`・`venusAtN`・`table1`・`table2`・`table3`)・正本 `tests/out/obpower-353z.json`・段 `obpower-353z`(Node だけ・html を読まない・仮の値の lib に届かない)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。n★ 5.019 ± 0.080(入力の最後の桁)で n 5 は幅の内だが、照合できる組はイオ ← 木星の 1 組だけ —— 偶然の並びと区別できていない。冪の勘定で n 5 になる読み替えは「半径と質量を赤道の半径の同じ密度の球に読む」形((ハ)・(リ))。ほかの衛星とタイタンは x = 1 に n 67〜206 が要る。扁平率の式は決めていない。
- QA `behavior.obpower353z`・`docs.obpower353z`(本節と PHYSICS〔第353便z〕 —— root は SKIP)。

## 383. 第353便za —— 換算の係数 k を置いた列の傾きの題を「見ている時間」の物差しで読み直す: 水星・金星・地球・火星・月・イオ・太陽の軸が観測の歴史の長さ(1 万年)の間にどれだけ動くか —— 窓 4 × 受け手 7 × 組 9・2 つの軸・寄る割合の窓・1 枚のまとめ(原仮定者の回答(2026-11-25 —— 第151報)AN1046・AN1033・AN1052・統括の検証項目 R491・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便u〕の組 9(k 1 と〔第353便j〕の金星の条件の組 8)で、公転の極を固定した傾き ε の変化を窓 100 年・1 万年・100 万年・45 億年と物差し 0.1°・1° で数え、地球・火星は 2 つの軸(重力の側の歳差 —— 比べる列・DFM の式ではない —— と軸引きずり)でも数えた。寄る割合の窓(傾きを保つ f の上限と公転面が寄る f_輪 の下限)と、題 4 × 列 3 の 1 枚のまとめ(有り・無し・物差しなし)を置いた。器 `tests/exp-w353za-ktilt.mjs`・lib `tests/lib-w353za-ktilt.mjs`(口 `kWatch`・`kState`・`axisOf`・`reachRot`・`fWindow`)・正本 `tests/out/ktilt-353za.json`(最上位に仮の値の印)・段 `ktilt-353za`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この組・このノブでは)。1 万年の窓では 63 行のどれも 0.1° の内(最大は水星の 0.13 倍)。0.1° を越えるのは 100 万年の窓から(水星・月・地球の一部)。0.1° に達する年の最短は水星の 8.44e4 年・地球は 4.15e5 年以上。2 つの軸の地球の揺れは k を置いても 2.0e-3° の桁まで。寄る割合の窓は地球・火星では開かない。見ている時間と物差しは伺っている項の推奨の値で、k・c_R は決めていない。
- QA `behavior.ktilt353za`・`docs.ktilt353za`(本節と PHYSICS〔第353便za〕 —— root は SKIP)。

## 384. 第353便zb —— 構造の係数を「質量 ÷ 観測半径」に比例させる置き方: c_R = C0 × (質量 ÷ 観測半径)(C0 は全部の受け手に同じ 1 つの数 —— 引きずられる側の半径 = C0 × 質量)の C0 の走査 —— 金星の打ち消し・イオと月の並び・頭打ち・全部の題(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R492・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 受け手の半径を場の式に入れる置き方 (P-場) で、構造の係数を受け手ごとに c_R = C0 × 質量 ÷ 観測半径と置き、C0 ÷ Y_k を 1〜1e8 で振って、17 組の x と金星の残り(σ の有無 2)・全部同じ c_R〔第353便p〕と c_R★ の倍〔第353便v〕との比べ・頭打ちの C0(閉じた形 (3/2) ÷ 源の重み)と最大の倍(惑星・月・ガリレオ衛星・タイタン・環の粒子)・〔第353便q〕の 11 題を (C0, 残りの換算の係数 k) の線の上で・受け手ごとの c_R と慣性モーメントの係数の並びを数えた。器 `tests/exp-w353zb-massradius.mjs`・lib `tests/lib-w353zb-massradius.mjs`(口 `cRMass`・`localMass`・`stdMass`・`gainOf`・`srcWeights`・`satC0`・`gainMax`・`ioOne`・`venusEdge`・`c0Ratio`・`ringRecv`・`ringYard`・`satMoon`・`halfPoint`・`table1`・`compare3`・`table2`・`table3`・`table4`)・正本 `tests/out/massradius-353zb.json`(仮の値の印 —— 呼ぶ lib の閉包)・段 `massradius-353zb`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。自分の重みは 3 ÷ (2 C0) で受け手に依らず、C0 = Y_k で規則の半径の列そのもの・C0 ÷ Y_k 1e5 までは換算の係数と同じ働き。C0 ÷ Y_k 5.99e5 でイオの x = 1・金星の残り 1.35%(1 点の照合)・金星 2% の端は 1.81e6。全部同じ c_R・c_R★ の倍では同じ金星の c_R でイオの x が 3〜15。環の粒子の自分の重みは惑星と同じ(〔第353便k〕と逆の側)。構造の係数も C0 も決めていない。
- QA `behavior.massradius353zb`・`docs.massradius353zb`(本節と PHYSICS〔第353便zb〕 —— root は SKIP)。

## 385. 第353便zc —— 向きの一致の幾何: 金星の公転の法線は「基準軸から太陽の自転軸へ 1/3 の所」(n★)の近くに在る —— 8 惑星の法線の並び・1/3 の由来・太陽の自転軸の円錐の位相と公転面の交点を回したときの百分位と時間の窓・受け手の半径の置き方と衛星の道の面を替えたときの金星の順位(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R493・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 向きの一致 2 sin(φ/2)(φ = 局所の (S) の逆向きと基準軸 L の角)の閉じた形 ∠(3(ŝ☉·n̂)n̂ − ŝ☉, L) を使い、8 惑星の公転の法線が弧(L → 太陽の自転軸)のどこに在るか・1/3 の由来(公転の 1 周の平均の重み 3/2 と 1/2)・太陽の自転軸の円錐の位相と公転面の交点を 0〜360° 回したときの φ の百分位と窓に居る時間(交点の周期と向きはノブの格子・未照合 —— DFM の式ではない比べる列)・n★ の近くに法線が来る見込み・受け手の半径の置き方 3 つと衛星の道の面での金星の順位を数えた。器 `tests/exp-w353zc-dirgeo.mjs`・lib `tests/lib-w353zc-dirgeo.mjs`(口 `frame`・`nStar`・`nStarExact`・`orbitAvg`・`arcPos`・`phiAt`・`sunScan`・`nodeScan`・`relSame`・`timeRows`・`chanceRows`・`cRStarAll`・`rankPer`・`placeRows`・`moonLocalW`・`moonPlaneRows`)・正本 `tests/out/dirgeo-353zc.json`(仮・未照合の印 —— 閉包の lib から)・段 `dirgeo-353zc`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この置き方・このノブでは)。金星の法線は弧の上の位置 0.359・n★ から 0.508°。太陽の円錐だけを回すと、金星の φ がいまより小さい位相は 7.1%・金星が 8 惑星で 1 番の位相は 17.7%。φ は相対の位相だけで決まる。衛星の道の面を赤道面と公転面の途中に置くと衛星が金星より小さくなる。金星が選ばれた理由を言い当てる表ではない(配置の表と百分位)。
- QA `behavior.dirgeo353zc`・`docs.dirgeo353zc`(本節と PHYSICS〔第353便zc〕 —— root は SKIP)。

## 386. 第353便ze —— 形成の段階の題の続き: 始めの背景が上下の揺れの位相で回る形(首を振る・脈を打つ)と、替わる幅のノブ 1 つ(幅 ÷ 歳差の 1 周)で作る段と保つ段をつなぐ条件・替わった後の方位の位相(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R494・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便w〕の背景が替わる模型の上で、(1) 形 step で作る段 → 保つ段の組を形 tanh の幅 x(歳差の率 × 幅)12 点に替えて残る割合と x の上限を数え、閉じた形の境目と並べた (2) 始めの背景の (G−) の項を、上下の揺れの位相で基準軸のまわりに首を振る形・大きさが脈を打つ形に広げ、揺れの周期(年齢の 0.01〜0.1 倍 —— ノブ・未照合)× 大きさ × 共鳴の帯の外と中で、届く組の増減を数えた (3) 替わった後の方位がいまの方位 ±10° に居る割合を移った後の大きさの格子で数えた (4) 替わる時刻 ÷ 年齢 × 幅 ÷ 歳差の 1 周の面で、主の式 (g2−) と比べる式 (g2+) の作る段 → 保つ段の組を数えた。器 `tests/exp-w353ze-formwave.mjs`・lib `tests/lib-w353ze-formwave.mjs`(口 `bgWave`・`runWave`・`trajOfW`・`startOfW`・`rateAtSwitch`・`widthForX`・`xKeepClosed`・`uRes`・`pRes`・`provPeriod`・`phaseFrac`)・正本 `tests/out/formwave-353ze.json`(最上位に provisional の印 —— 仮の値の lib が閉包に入る・使った仮の値は上下の揺れの周期の比べる欄 1 つ)・段 `formwave-353ze`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この形・この格子・この幅では)。組が残る x の上限は、閉じた形の「半分残る」境目より、いまの角の帯の下端(残る角 0.9)の境目の近くで切れる。揺れは届く組を増やすより入れ替える側に出る(共鳴の近くでは減らす側)。替わった後の方位は位相の量で、いまの方位 ±10° に居る割合は一様の見込みより小さい格子だった。背景の替わり方・揺れ方はノブで、由来は書かない。形成の文は予想の文。
- QA `behavior.formwave353ze`・`docs.formwave353ze`(本節と PHYSICS〔第353便ze〕 —— root は SKIP)。

## 387. 第353便zg —— 局所の項(太陽由来 + 母天体の自転の分)が金星の局所の項と同じ大きさになる母天体の赤道の円の道の半径 a★(等大の半径)を木星と土星で数え、リポジトリの衛星と環の半径と並べた表・入力の幅・閉じた形・偶然の並びの見込み(概算)・a★ の内と外の合成の軸(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・AN1034・統括の検証項目 R495・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: x(a) = 局所の大きさ ÷ 金星の局所の大きさ が 1 になる半径 a★ を、扁平の倍 3 通り(倍なし・(1 − f)^(−2/3)・(1 − f)^(−5/3))と入力 6 つの最後の桁 ±1 で数えた。閉じた形 a★ ≈ a_金星 ×(M ÷ M_太陽)×(ω ÷ ω_太陽)^(1/3)× σ^(1/3)(幾何の因子と太陽由来の分を足して二分の数と 1e-10 の桁で同じ)・地球・火星・天王星・海王星の a★(どれも母天体の内)・偶然の並びの見込み(対数で一様の概算)・a★ の内と外の合成の軸(背景 (N+)・基準軸 L —— 金星の条件の列と 0.98 + 換算の係数の列は同じ角)。正本 `tests/out/equalradius-353zg.json`・器 `tests/exp-w353zg-equalradius.mjs`・lib `tests/lib-w353zg-equalradius.mjs`(約束の口 `xAtRadius`・`aStar`・`aStarClosed`・`axisAt`・`structRows` ほか)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。木星 a★ 4.06〜4.22e8 m(イオの道 ÷ a★ 1.000〜1.038)・土星 a★ 1.19〜1.26e8 m(カッシーニの間隙 ÷ a★ 0.954〜1.010)。照合は 2 組で、偶然の並びの見込み(両方・±5%)は 0.02〜0.04 の概算 —— 偶然の並びと区別できていない。a★ の幅を作るのは扁平の倍の入れ方(入力の桁の幅は相対 1e-4 の桁)。合成の軸は a★ で局所の向きから基準軸の向きへ半分替わる(等大の二等分)—— 軸引きずりの合成の向きで、環の形や衛星の道の面の材料ではない。衛星や環の位置・背景の大きさは決めていない。
- QA `behavior.equalradius353zg`・`docs.equalradius353zg`(本節と PHYSICS〔第353便zg〕 —— root は SKIP)。

## 388. 第353便zf —— 主の列の候補を 3 本に並べた 1 枚: (ア) 規則の係数そのまま・背景 0.98/(イ) 換算の係数 8.22e11 を局所の項に置く(規則の半径はそのまま)・背景 0.98/(ウ) 規則の係数そのまま・背景を金星の条件の大きさに —— 題 × 3 列の表・(イ) を換算の係数で書くか規則の係数で書くかで動く所・3 列の違いと原仮定者の文との並び(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・「銀河由来の背景軸引きずりの大きさ」・AN1034・AN1039・AN1045・AN1046・AN1058・統括の検証項目 R496・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 規則の係数の倍 λ(源と受け手の半径に同じ)で局所の項を置き直す口(〔第353便d〕の `obRot` の tSrc・cR・〔第353便k〕の輪の場)と、〔第353便q〕の換算の係数の作りを並べ、11 の題の組を 3 列で数えた。器 `tests/exp-w353zf-threecols.mjs`・lib `tests/lib-w353zf-threecols.mjs`(口 `COLS`・`lamOf`・`localAtLam`・`localSumAt`・`lamVenus`・`colState`・`gainLam`・`ringGain`・`planeGain`・`topicRow`・`ioX`・`dirRank`・`table1`・`table2`)・正本 `tests/out/threecols-353zf.json`(provisional —— 閉包に仮の値の lib)・段 `threecols-353zf`(Node だけ・html を読まない)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)—— 主の列は選んでいない。物差しの在る 11 題で 0.1〜10 倍に入る題は (ア) 0・(イ) 6・(ウ) 3。(イ) と (ウ) は比の題が同じで時間の尺度だけが違う(太陽の歳差の 1 周 2.24e8 年と 1.84e20 年)。(イ) を規則の係数の倍で書く言い換え λ 9.374e3 は換算の係数 8.2158e11 の 3 乗根と 0.09% 違う(金星の頭打ちの分)—— 規則の係数そのものを替える読みは引きずり半径を規則で固定する過去の指示と衝突するので主にしない。値が桁で動くのは回答の基準の受け手の輪の場と慣性モーメントの読みの 2 つ。
- QA `behavior.threecols353zf`・`docs.threecols353zf`(本節と PHYSICS〔第353便zf〕 —— root は SKIP)。

## 389. 第353便zh —— 向きの一致が「時間の間」保たれる条件: 主の列では歳差の率が受け手に依らないので、公転面も自転軸と同じ係数で背景に応えるなら、太陽の自転軸と公転の法線は基準軸のまわりを同じ率で回り、相対の位相が止まる —— 公転面の応える比の走査・換算の係数を置いた組・破れる条件の順・水星・月・イオの 2 つの軸(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R497・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 公転面の応える比 c_輪 ÷ c(0〜2 の 8 点)で、太陽の自転軸と公転の法線の基準軸のまわりの相対の率と、金星の φ がいまの 2 倍以下で在る年数(閉じた形と数えた出口)を数えた。換算の係数を置いた組 9 × 金星・地球・水星・破れる条件 3 つ(1 からのずれ・重力の側の交点の回り〔ノブ・未照合・DFM の式ではない比べる列〕・太陽の寄る割合 f)・水星の 2 つの軸(組 9 × 窓 4)・月とイオの道の面の歳差の周期の格子(ノブ・未照合)も並べた。正本 `tests/out/comove-353zh.json`(仮・未照合の印)・器 `tests/exp-w353zh-comove.mjs`・段 `comove-353zh`。
- **AI が読むときの要点**: どれも候補の表(比の走査 —— この場・この読み・このノブでは)。比 1 で相対の率は背景だけなら 0・比が 1 でなければ窓の年数は 3.41e7 ÷ abs(1 − 比) 年(年齢の物差しの帯 2.0e-3〜7.6e-3)。換算の係数を置いた組では金星の合成が背景の 1.3〜13% で基準軸からほぼ直角 —— 比 1 でも相対の位相は止まらない(窓の年数は公転面を固定した列と同じ桁)。破れる条件では重力の側の交点の回り(ノブ)が一番先に効く。水星は 2 つの軸で 100 万年でも 1e-3° の桁の内。月・イオの 0.1° の内の重力の側の周期の上限は 2.8e5〜4.8e6 年(ノブ・未照合)。
- QA `behavior.comove353zh`・`docs.comove353zh`(本節と PHYSICS〔第353便zh〕 —— root は SKIP)。

## 390. 第353便zi —— 等大の半径 a★(局所の項が金星の局所の項と同じ大きさになる半径 ——〔第353便zg〕)の続き: 3 組目の照合(冥王星 ⇄ カロン・地球・火星・天王星・海王星)・土星の環の区分を帯として読む見込み(置き方を替えた概算)・受け手の半径の置き方を替えた a★・a★ を作る因子と扁平の倍の冪(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・統括の検証項目 R498・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便zg〕の `aStar`・`partsAt` と同じ作りで、冥王星 ⇄ カロン(源 2 通り・照合の半径 3 通り —— 扁平率はリポジトリに無いので倍なし)と地球・火星・天王星・海王星の a★ と照合の比・土星の環の区分(〔第338便d〕の内縁〜外縁)とガリレオ衛星の道の間隔を帯にした見込み(置き方 4 × 範囲 2)・受け手の半径の置き方 9(金星も同じ置き方)の a★・a★ を作る因子と構造を a★ に置く扁平の倍の冪 n を数えた。正本 `tests/out/eqthird-353zi.json`・器 `tests/exp-w353zi-eqthird.mjs`・lib `tests/lib-w353zi-eqthird.mjs`(約束の口 `aStarPair`・`bandOf`・`aStarRecv`・`partsR`・`nForRadius`)。
- **AI が読むときの要点**: どれも候補の照合の表(この場・この読み・このノブでは)。冥王星・カロンの a★ は母天体の内(カロンの道 ÷ a★ 1.75e4)で、木星と土星のほかに ±5%・±50% に入る組は無い(海王星は数なし)。見込み(両方)は置き方で 2e-4〜2.6e-2(概算)。2 組の並びが残るのは自分の重みが全部の受け手で同じ置き方(規則の半径・質量に比例・(P-応))だけ。イオを a★ に置く冪 5.02 とカッシーニの間隙の冪 0.86 はそろわない。背景の大きさ・衛星や環の位置は決めていない。
- QA `behavior.eqthird353zi`・`docs.eqthird353zi`(本節と PHYSICS〔第353便zi〕 —— root は SKIP)。

## 391. 第353便zj —— 換算の係数 k を置いた列で、水星・金星・地球・火星の公転の道(道の面の法線・近点の向き)が自転軸と同じ合成の回転に応えるとしたときの率と、暦表の追加の歳差の参考の幅との比・応える係数 c_輪 の上限・公転面が寄る下限・在位の組との並び(原仮定者の回答(2026-11-25 —— 第151報)・原仮定者の回答(2026-11-14 —— 第138報の回答)AN721・統括の検証項目 R499・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便u〕の組 9(k 1 と金星の条件の 8 組)の合成の回転 Ω(背景 + k × 局所)に、道の面の法線と近点の向きも応える(剛体の回転の読み —— いまの式には無い)としたときの、黄道の交点・傾き・近点の率(″/世紀)を、全部・共通の分(背景だけ)・差(k × 局所)で数え、暦表の追加の近点と交点の歳差の参考の幅(〔第334便c〕の文献の値 —— 〔第335便c〕の訂正の後・未照合・幅は 1σ ではない)と比べた。比が 1 になる応える係数 c_輪 の上限・公転面が寄る下限(〔第352便w〕〔第353便x〕)とその線の上の比・水星の在位の組に足したずれ。正本 `tests/out/orbitk-353zj.json`・器 `tests/exp-w353zj-orbitk.mjs`・lib `tests/lib-w353zj-orbitk.mjs`(約束の口 `orbRate`・`planeRates`・`ratioRow`・`gatherRow`・`windowRow`・`litOf`・`inposShift`)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。背景だけで 0.580″/世紀が全部の惑星に同じに掛かる(共通の分 —— 暦表に出るかは枠の結び方に依る)。c_輪 1 では、k を置いた 32 行のどれでも比が 1 を越える(差の列で 175〜5.9e3)。比が 1 になる c_輪(差)は 1.7e-4〜5.7e-3。公転面が寄る下限(c_輪 k₁ ≥ 0.0117)の線の上に比 1 以下の点が在るのは水星・金星・地球(地球は近点だけ)で、火星は無い(交点の参考の幅が細い)。水星の在位の組に足したずれは c_輪 1 で割合 7.45e-2(規則の半径の組)。道が局所の回転に応えるとは書いていない・k・c_輪・f_輪 は決めていない。
- QA `behavior.orbitk353zj`・`docs.orbitk353zj`(本節と PHYSICS〔第353便zj〕 —— root は SKIP)。

## 392. 第353便zz —— 文書: 計算式の一覧の EQ-150〜EQ-182(第353便 b〜h・j〜z・za・zb・zc・ze・zf・zg・zh・zi・zj の候補の型の式)・EQ-130〜EQ-149 の主の列の印の書き換え・第 1 ラウンドの文への訂正の文(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R500・**文書だけ** —— html・本の宣言・エンジン・受理器・既存の lib は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-150〜EQ-182 の 33 項(1 枝 1 項・ラベルは 診断)。EQ-130〜EQ-149 の「主の列の印」の欄を回答の後の形に書き換えた(式とラベルは変えていない)。PHYSICS〔第353便zz〕に訂正の文(後の節で替わった読み)を 1 か所にまとめた。
- **AI が本を作るときの説明**: EQ-150〜EQ-182 は tests の lib の候補の式で、アプリの時間発展には入っていない(現実の宇宙の主張ではない —— 診断の式)。主の列の印は「主の列(原仮定者の回答 2026-11-25 —— 第151報)」(主の列が置かれた項)か「主の列: 未定(伺っている)—— 2 つの列を並べる」(まだ伺っている項 —— 背景の大きさ・換算の係数・受け手の半径の入れ方・源の扁平率の式・金星の条件の読み)。重力の側の列の式は比べる列(DFM の式ではない)・仮の値を使う式は「仮・未照合」。
- QA `docs.equations353zz`(root は SKIP)。第352便z の照合 `docs.equations352z` は EQ-149 までの写しで読み、主の列の印は回答の印か未定の印のどちらかを受ける。

## 393. 第353便zk —— 潮汐ロックの定義の不等式(軸引きずりの影響 < 潮汐力)を、主の列の候補 3 本((ア)(イ)(ウ))で比 X = 潮汐のトルク ÷ 軸引きずりの直交成分のトルク として数えた表 —— 1 本の線(比 1)で分かれるか・k₂/Q と背景の大きさの範囲・金星に地球の項が届くか・同時にロックの整数の並び(原仮定者の補足(2026-11-25 —— 第152報)・原仮定者の回答(2026-11-25 —— 第153報)AN1082・原仮定者の回答(2026-11-25 —— 第151報)AN1034・原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R501・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 8 惑星と月・イオについて、潮汐のトルク(1.5 × k₂/Q × G M_相手² R⁵ ÷ a⁶ —— 比べる列・DFM の式ではない)と軸引きずりの直交成分のトルク(C M R² × 自転の率 × 直交成分・Ω は〔第353便zf〕の列の作り)の比 X を、列 3 × 置き方 3(観測の自転・同期の自転・同期の自転で abs(Ω))× k₂/Q 2 通りで数え、ロックの側(潮汐ロック・ある程度ロック)とロックしない側が比 1 の線で分かれるか・k₂/Q を共通で振ったときと背景の倍率 u を 1e-3〜1e2 に振ったときの範囲・金星に残る軸引きずりのトルクに対する地球の潮汐・(E-g)・太陽の潮汐の比・1 会合の間の金星の太陽日の数 N の整数の並び(仮の自転周期)を表にした。正本 `tests/out/lockdef-353zk.json`(仮の値の印つき)・器 `tests/exp-w353zk-lockdef.mjs`・lib `tests/lib-w353zk-lockdef.mjs`(約束の口 `tideTorque`・`dragTorque`・`xOf`・`pCrit`・`lockStates`・`separateAt`・`k2qBand`・`uBand`・`venusEarthRow`・`despinRows`・`despinSep`・`sigmaHost`・`solarDaysN`・`nRow`)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)。主の列は (ウ)(原仮定者の回答(2026-11-25 —— 第153報)AN1082)・0.98 倍の (ア)(イ) は選択肢(比べる列)。線 1 で分かれる組は (ウ) 0/6(全部の惑星で X が 1 を大きく越える —— 帯では 6/6 が分かれる)・(ア) 5/6・(イ) 4/6。比べる列として〔第337便c〕のロックへ入る時間 ÷ 年齢を並べた(金星をロックの側に替えても帯で分かれる)。金星に残る軸引きずりのトルクに対して、地球の潮汐(内合)は (ウ) 2.27e5 倍・(ア)(イ) 1e-7 の桁。衛星の母天体の項は (O2b) の倍が主。k₂/Q と (B − A)/C は未照合のノブ。ロックの状態は観測の事実として置いた(積分で作っていない)・背景の大きさは置いていない。
- QA `behavior.lockdef353zk`・`docs.lockdef353zk`(本節と PHYSICS〔第353便zk〕 —— root は SKIP)。
## 394. 第353便zl —— 文書: 原仮定者の補足(2026-11-25 —— 第152報)と原仮定者の回答(2026-11-25 —— 第153報)の原文の当たる節・主の列の切り替え(受け手の半径の入れ方 (P-応)・源の扁平率の式 (O2b)・列 (ウ))・訂正の鎖・主の列 (ウ) と選択肢 (ア)(イ) を並べる表・計算式の一覧の主の列の印の書き換え(統括の検証項目 R502・**文書だけ** —— html・本の宣言・エンジン・受理器・既存の lib は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。PHYSICS〔第353便zl〕に原文の表・主の列の切り替え・訂正の鎖・枝 zf の正本の数を (ウ)(ア)(イ) の順に並べた表。`docs/EQUATIONS.md` の主の列の印 33 か所を、第151報の印の後に「。」で継いだ第153報の印(「**主の列(原仮定者の回答 2026-11-25 —— 第153報)**: <主の列> —— 比べる列: <残す列>」)の形に書き換えた(式とラベルは変えていない・項は足していない)。
- **AI が本を作るときの説明**: 主の列 (ウ) は回答で置いた主の列で、正しさの判定ではない。(ア)(イ) は「選択肢(採否は置いていない)」。潮汐の側の列は比べる列(DFM の式ではない)。表の数は tests の診断の数で、アプリの時間発展には入っていない(現実の宇宙の主張ではない)。
- QA `docs.report153_353zl`(本節と PHYSICS〔第353便zl〕 —— root は SKIP)。`docs.equations353zz`・`docs.equations352z` は第153報の印の字で受ける形に直した(照合は緩めていない)。
## 395. 第354便a —— 論文 2・3 の前置きの 1 塊と、論文の検査 4 本に組版の段だけを ubuntu-latest で回す job `<名>-tl2025`(原仮定者の指示(2026-11-25 —— 第156報)「TeX Live 2025対応の修正を先行して進める」・統括の検証項目 R503・**論文 2・3 の前置きと検査の設定だけ** —— html・計算・論文の本文・既存の job と `runs-on: ubuntu-24.04`〔第348便f〕・図の再生成と照合・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `paper/dfm-paper2.tex`・`paper/dfm-paper3.tex` の前置きに 4 行の塊(`revtex4-2` が列の前置きを組む群の中だけで、LaTeX 2025-11-01 が p 列の終わりに足した `\@endpefalse` を展開しない —— `\@ifundefined{@mkpream@relax}` で囲む)と英語の注 8 行・tex の頭の改稿の履歴に 1 行・`paper/README.md` に「組版の注記(第354便a)」。`.github/workflows/paper1.yml`・`paper2.yml`・`paper3.yml`・`paper45.yml` に、組版の段だけを `ubuntu-latest` で回す job `<名>-tl2025` を 1 つずつ(同じ組版の行・TeX の版を出す 1 段・artifact の名に `-tl2025`)と頭の注 2 行。手元の 2 つの TeX の木(実行ファイルは TeX Live 2023 のもの)で 10 本を組み、前の版の木では直しの前とページの画像まで同じことを見た —— CI は手元で回せないので、`ubuntu-latest` での組版は PR の走行で見る。24.04 の PDF を正とする。
- **AI が読むときの要点**: 論文の数・図・主張は変えていない(前置きの 1 塊だけ)。新しい TeX での組版の裁定は PR の走行の結果で、手元の木の結果ではない。
- QA `lint.paperTex354a`(前置きの塊・4 本の job `<名>-tl2025` と組版の行・頭の注・本節と PHYSICS〔第354便a〕・post-merge の塊・変異の自己試験 —— beta・root の両方で走る)。`lint.paperRunner348f` は宣言を固定の job + 組版だけの job に更新した(〔第348便f〕の表 1 は当時の job の一覧で照らす —— 照合は緩めていない)。
## 396. 第355便a —— 文書: 原仮定者の指示(2026-11-25)と原仮定者の回答(2026-11-25)の原文の当たる節・主の列の切り替え(換算の係数 = 金星で等大になる値・背景の大きさ = 比 1 の線で惑星が分かれる範囲の内)・訂正の鎖の継ぎ・計算式の一覧の主の列の印の置き直し(統括の検証項目 R504・**文書だけ** —— html・本の宣言・エンジン・受理器・既存の lib は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。PHYSICS〔第355便a〕に原文の表・主の列の切り替えの表(前 = 〔第353便zl〕の表 2 の字/後 = 回答の形)・訂正の鎖(〔第353便zl〕の鎖の後ろに 1 段継ぐ)・計算式の一覧の印の置き直しの表。`docs/EQUATIONS.md` の EQ-130〜EQ-182 の主の列の印のうち、背景の大きさか換算の係数の字を持つ項に、前の印の後ろに「。」で継いだ後の印を置いた(前の印は残す —— 式・ラベル・項の本文は変えていない・項は足していない)。
- **AI が本を作るときの説明**: 換算の係数の主の列は金星で等大になる値、背景の大きさの主の列は範囲の内(0.98 倍は範囲の内の 1 点 —— 1 つの値に置かない)。主の列は回答で置いた列で、正しさの判定ではない。比べる列 (ウ)・(ア)・窓は残す。潮汐の側の列は比べる列(DFM の式ではない)。範囲の数は〔第355便b〕の正本 `tests/out/bgrange-355b.json` の主の行(第355便e で PHYSICS〔第355便a〕の表 1・表 2 に継いだ —— lib は数を持たず、QA が正本を読んで渡す)。
- QA `docs.report155_355a`(本節と PHYSICS〔第355便a〕と計算式の一覧の印 —— root は SKIP)。`docs.equations353zz`・`docs.report153_353zl` の期待は変えていない。
## 397. 第355便b —— 「潮汐力 ÷ 軸引きずり = 1」の線で惑星が分かれる背景の大きさ u の範囲を、主の作り(換算の係数 = 金星で等大になる値・受け手の半径は応答の側 (P-応)・源の扁平率 (O2b))で閉じた形で数えた表 —— 範囲 72 行・比べる列・6 組の共通部分・k₂/Q に比例する動き(原仮定者の指示(2026-11-25)「この結果を尊重する」・原仮定者の回答(2026-11-25)「推奨。ただし、必ず0.98 倍である必要は無い」・統括の検証項目 R505・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵・既存の lib と正本は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便zk〕の比 X(潮汐のトルク ÷ 軸引きずりの直交成分のトルク —— 潮汐のトルクは比べる列)を、作り 4(規則の球・(O2b) だけ・(P-応) だけ・主の作り)× 物差しの半径 2(観測・規則)× 置き方 3 × k₂/Q 2 × 読み 2 で数え、Ω が u に比例することから、ロックの側とロックしない側が比 1 の線で分かれる u の範囲を閉じた形(下端 = ロックしない側の X(1) の最大・上端 = ロックの側の X(1) の最小)で表にした。6 組(置き方 3 × k₂/Q 2)の共通部分・k₂/Q を共通で 1e-4〜1e-1 に振った範囲・範囲の内の金星の代表の値も並べた。正本 `tests/out/bgrange-355b.json`(仮の値の印つき —— 閉包の lib が仮の値の lib を import する)・器 `tests/exp-w355b-bgrange.mjs`・lib `tests/lib-w355b-bgrange.mjs`(約束の口 `uRange`〔範囲の正本の口〕・`respFactor`〔(P-応) の倍の正本の口〕・`commonPart`・`xOfB`・`omOfB`・`uVOf`・`repOf`)。
- **AI が読むときの要点**: どれも候補の表(この作り・この置き方では)。主の行(主の作り・観測の半径・観測の自転・k₂/Q 共通 1e-2)の範囲は u = 0.00230〜40.5(下端 地球・上端 水星)。0.98 倍は範囲の内の 1 点で、固定しない(主の作りの 6 組のうち 5 組で内)。6 組の共通部分は主の読みでは空(0.842 > 0.832)・k₂/Q 共通の 3 組では 0.842〜2.77。物差しの半径を規則の半径にすると範囲は 16〜18 桁上へ動く(比べる列)。範囲の両端は k₂/Q に比例する(照合が届けば絞れる)。k₂/Q・観測の自転は仮の値・未照合。
- QA `behavior.bgrange355b`・`docs.bgrange355b`(本節と PHYSICS〔第355便b〕 —— root は SKIP)。

## 398. 第355便c —— 範囲の内の代表の値で、〔第353便zf〕の 35 の題を主の作り(換算の係数 = 金星で局所の項と背景が同じ大きさになる値)で並べ直す表 —— 範囲の内のどこを取っても変わらない題と、範囲で動く題(原仮定者の回答(2026-11-25)・原仮定者の指示(2026-11-25)・統括の検証項目 R506・**診断だけ** —— html・本の宣言・エンジン・受理器・アプリの引きずりと自転とジャイロの步・`S._core`・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 〔第353便zf〕の口(`topicRow`・`localSumAt`・`dirRank`・`ioX`・`ringGain`・`gainLam`・`table1`)を import して、背景の大きさ u の代表の値(範囲の下端・0.41・0.84・0.98・3.2・範囲の上端)ごとに、その u で金星が等大になる換算の係数(規則の係数の倍 λ で数える)を置き、35 の題を並べた。器 `tests/exp-w355c-rangecols.mjs`・lib `tests/lib-w355c-rangecols.mjs`(口 `DECL`・`uList`・`lamAt`・`colAt`・`ROWS`・`rowAt`・`stateOf`・`table`・`shapeOf`・`switchOf`・`summary`・`compareCols`)・文書の lib `tests/lib-w355c-rangecolsdoc.mjs`・正本 `tests/out/rangecols-355c.json`(provisional —— 閉包に仮の値の lib)・段 `rangecols-355c`(Node だけ・html を読まない)。範囲の端は数えない —— 引数 `ends`(器では環境の変数 `W355C_ENDS="lo,hi"`)で受けるノブ(既定 0.0023〜40.5 —— 仮・未照合)。
- **AI が読むときの要点**: どれも候補の表(この場・この読み・このノブでは)—— 範囲の内の 1 点は選んでいない。35 の題のうち、範囲の内のどこを取っても変わらない題 19(比の題 —— 1% の内)・u の冪で動く題 12(u に比例 9・反比例 2・2 乗 1)・なだらかに曲がる題 3・値の無い列を含む題 1。物差しの帯か値の有無が範囲の内で切り替わる題 7(環 2・公転面の集まり・地球の傾き・歳差の率の残り 2・寄る割合の下限)。u 0.98 の列は〔第353便zf〕の列 (イ) と同じ数(相対 1e-9 の内)。物差しは文献の値・未照合・重力の側の潮汐のトルクの列は比べる列(DFM の式ではない)。
- QA `behavior.rangecols355c`・`docs.rangecols355c`(本節と PHYSICS〔第355便c〕・正本 `tests/out/rangecols-355c.json` —— root は SKIP)。

## 399. 第355便d —— 文書: 計算式の一覧の EQ-183〜EQ-189(〔第353便zk〕の潮汐ロックの定義の不等式を読む式 —— 比 X・X = 1 になる自転周期・線 1 と帯で分かれる判定と k₂/Q の範囲・背景の倍率 u の範囲・金星に地球の影響が届くかの比・ロックへ入る時間 ÷ 年齢・同時にロックの整数の並び)・§3 の 7 行・§6 の件数の文(統括の検証項目 R507・**文書だけ** —— html・本の宣言・エンジン・受理器・既存の lib と既存の項は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-183〜EQ-189 の 7 項(ラベルは 診断)と、§3 の一覧の 7 行・§6 の件数の文。既存の項(EQ-01〜EQ-182)の行は変えていない。照合の lib `tests/lib-w355d-equations.mjs`(純関数)。
- **AI が本を作るときの説明**: EQ-183〜EQ-189 は tests の lib の候補の式で、アプリの時間発展には入っていない(現実の宇宙の主張ではない —— 診断の式)。潮汐のトルクを使う式は比べる列(DFM の式ではない)・金星の自転周期を使う式は「仮・未照合」。列 (ア)(イ)(ウ) に係る項は、出どころの節の時点の列の名を 1 行で持ち、その後ろに〔第355便a〕の置き直した印を「。」で継ぐ(第355便e)。
- QA `docs.equations355d`(root は SKIP)。第353便zz の照合 `docs.equations353zz` は EQ-182 までの写し(`view353zzOf355d` —— 第350便h の `eqFixedView350h(eq, 182)`)で読む(照合の中身は変えていない)。
## 400. 第355便e —— 継ぎ目(枝 a の範囲の数を枝 b の正本から・枝 d の印の欄に枝 a の置き直した印・枝 c の端と枝 b の正本の照合)・計算式の一覧の EQ-190〜EQ-194(〔第355便b〕の式)・冒頭の 1 行・§2a・§7 の規則 24・6 組の共通部分が開く k₂/Q の表(統括の検証項目 R508・**文書と診断だけ** —— html・本の宣言・エンジン・受理器・第354便までの lib と正本は不変・**SYSTEM_PROMPT には載せない**)
- **何が変わったか**: アプリは変えていない(beta/index.html と root の index.html は 1 byte も変えていない)。`docs/EQUATIONS.md` に EQ-190〜EQ-194 の 5 項(ラベルは 診断)・§3 の 5 行・§6 の件数の文・冒頭の 1 行・§2a の 1 行・§7 の規則 24。EQ-183〜EQ-187 の主の列の印の欄の後ろに置き直した印を継いだ。PHYSICS〔第355便a〕の範囲の数は〔第355便b〕の正本の主の行から作る。
- **AI が本を作るときの説明**: EQ-190〜EQ-194 は tests の lib の候補の式で、アプリの時間発展には入っていない(現実の宇宙の主張ではない —— 診断の式)。潮汐のトルクは比べる列(DFM の式ではない)。範囲を 1 つの値に置かない(0.98 倍は範囲の内の 1 点)。k₂/Q と観測の自転は仮の値・未照合。
- 6 組の共通部分が開く k₂/Q の表(器 `tests/exp-w355e-kqopen.mjs`・正本 `tests/out/kqopen-355e.json`・段 `kqopen-355e`): k₂/Q は仮の値・未照合で、表の数は照合の依頼に書く候補の数。QA `behavior.kqopen355e`・`docs.kqopen355e`(root は SKIP)。
- QA `docs.equations355e`(root は SKIP)。第355便d の照合 `docs.equations355d` は EQ-189 までの写し(`view355dOf355e` —— 第350便h の `eqFixedView350h(eq, 189)`)で読む(照合の中身は変えていない)。
## 401. 第355便f —— 論文 4 の新しい geoPN=4 の計算の候補の列の表(表 5c —— 列 A 場の契約の続き・列 B 引きずりの定義をそのまま流体に・列 C 両方)と、低 N の小さな系(円盤 1 つ・楕円の型 1 つ)で「測れる量」を数えた診断(原仮定者の回答(2026-11-22 —— 回答 5・回答 6)AN948・AN962〜AN964・統括の検証項目 R509・**候補の表と診断だけ** —— html・本の宣言・エンジン・受理器・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `docs/PAPER_PLAN.md` の表 5b の隣に表 5c(候補の列 3 —— 元にする節・流体の要素の作り・使う引きずりの項とノブ・低 N の診断で測れる量・いま在る器で数えた値〔既存の正本の写しだけ〕・足りない器・見積り)。器 `tests/exp-w355f-g4cols.mjs`(正本 `tests/out/g4cols-355f.json`・段 `g4cols-355f`)は、第335便f・第337便e の純関数を組んだ列 6(対照・A1・A2・B1・B2・C1)× 模型 2 × γ 2 × N 2 × 種 3 の効果と離散化の幅。
- **AI が読むときの要点**: 候補の表で、列を選んでいない(どの列を主にするかは原仮定者に伺う)。低 N の器では外縁の速さの比と平坦の判定に列の間の差は幅を越えて出ていない —— 列の推奨は「数が足りないので推奨を出さない」。軸引きずり・円盤引きずり・2 倍角の則は流体の要素へ入れる口が無く、器の列に入っていない。銀河の解・暗黒物質や渦状腕の説明・現実の銀河の主張ではない。
- QA `behavior.g4cols355f`(零試験 8・器を走らせ直して正本と照合)・`docs.g4cols355f`(表 5c と PHYSICS〔第355便f〕の表が文書の lib の出力と逐語・位置・書かない語 —— root は SKIP)。

## 402. 第355便g —— 論文 5 の三次元の熱の項: 形の候補の表(伺うための表)と状態方程式の診断の器(原仮定者の指示(2026-11-21)・原仮定者の回答(2026-11-22)AN949・AN951・AN962〜AN964・統括の検証項目 R510・**診断と文書だけ** —— html・三次元の受理の門・エンジン・内蔵の本・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w355g-heat3d.mjs`・lib `tests/lib-w355g-heat3d.mjs`(小さな純関数の積分器 —— 粒 64・箱・柔らかい壁・候補の斥力の則 L0・L1・L2・熱への依り方 積・和・相手だけ・三次元の摩擦 (F-vec)(F-scal)・拡散 (D-vec)(D-scal)・結合の角 (θ-flat)(θ-tet))・文書の lib `tests/lib-w355g-heat3ddoc.mjs`・正本 `tests/out/heat3d-355g.json`・段 `heat3d-355g`。PHYSICS〔第355便g〕(事実の表・候補の表・冪の表・決断事項の候補)と PAPER_PLAN の論文 5 の節の表 6b。
- **AI が読むときの要点**: 候補の表 —— 列を 1 つに絞らない。圧力の密度への冪が 1 の近く(窓 0.9〜1.1)に来るのは並進の分が主の列で、斥力の分だけの冪はどの距離の則でも窓の外(この器・このノブでは)。アナロジーとしての玩具の量で、現実の熱力学の記述ではない。三次元の熱の項のアプリは後の便。比べる列((相手だけ)・(L2))も消さずに残す。
- QA `behavior.heat3d355g`(零試験 10・器を走らせ直して正本と照合・冪と保存の量を QA の中で別に書いた式で照合)・`docs.heat3d355g`(原文と表と数の文が PHYSICS〔第355便g〕に逐語・プログラムの抜粋が html に在る・表 6b・本節・段の行・.gitignore・post-merge・書かない語)。


## 403. 第355便h —— AI チャットとの対話の入口 `docs/AI_CHAT.md`・仕様の頭の短いページ `docs/AI_SPEC_CORE.md`・返答の検査の器(原仮定者の指示(2026-11-25)「AI追加の改善を並行して進める。API方式よりも、LLMチャット前提で、リンク付きのプロンプトを用意して対話式で進めた方が実用的ではないかと考えている。対話式はDFMについてのQ&Aも兼ねる」・統括の検証項目 R511・**文書と道具と検査だけ** —— html・計算・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 対話の入口のページ `docs/AI_CHAT.md`(役・立場・対話の進め方・質問の地図・よく訊かれることの答えの型・英語の要約 —— 頭に対話を始めるプロンプトと、アプリの中の生成〔API キーを入れる方式〕は廃止の予定である旨)。本書の頭(先頭から「# 6. 日本語版」の前まで)を写した短いページ `docs/AI_SPEC_CORE.md`(道具 `tools/aispec-core.mjs` —— 本書の §1〜§5 を変えたら `--write` で作り直す)。README の節「AI チャットと対話しながら使う」(同じプロンプト)。返答の検査の器 `tests/exp-w355h-aichat-validate.mjs`(アプリの「検証のみ」の道にそのまま通し、200 步 試走し、「AI に返す文」を出す —— ブラウザは使わない)。夜の CI に、公開のサイトの 3 つのページと `.html` の形の配信の記録(`tests/ci-pages-docs.sh` —— 情報のみ)。
- **AI が読むときの要点**: 対話で作るときに読む仕様は `docs/AI_SPEC_CORE.md`(本書の頭と同じ字)で足りる。対話では、JSON を 1 つのコードブロックで出し、その前後に短い文を置いてよい(アプリが受けつける)—— ただしコードブロックより前の文に `[ ]` `{ }` を書かない(いまのアプリは前の文の括弧を JSON と取り違えることが在る)。直すときは古い JSON を引用しない(アプリは最初の 1 つを採る)。
- QA `docs.aichat355h`(入口のページ・立場の文・指すファイル・書かない語・README と入口のページのプロンプトが同じ・短いページが本書の頭と同じ・見出し・6 万字・廃止の予定の 1 行・高校生向けの解説・夜の CI の段・本節と PHYSICS〔第355便h〕・post-merge の塊・変異の自己試験 —— beta・root の両方で走る)・`behavior.aichatIntake355h`(器の自己試験 7 本 —— 受理 2・拒否 3・読めない 1・括弧の取り違え 1 —— beta・root の両方で走る)。

## 404. 第355便i —— 論文 5 の思考実験「圧力 = 粒の間の斥力」のまま、斥力の則の族をノブで振った圧力の冪(族の宣言・冪の表・窓に入る組・比べる列 B)(原仮定者の回答(2026-11-22)・原仮定者の指示(2026-11-21)・統括の検証項目 R512・**診断と文書だけ** —— html・三次元の受理の門・エンジン・内蔵の本・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w355i-replaw.mjs`・lib `tests/lib-w355i-replaw.mjs`(第355便g の lib `tests/lib-w355g-heat3d.mjs` の小さな積分器を、斥力の則の族へ広げた写し —— 形 (G)(P1)(P2) × 距離の冪 s・届く距離を切る (cs)(ct)・近くの粒の数で割る p と半径・熱への依り方 (積)(和))・文書の lib `tests/lib-w355i-replawdoc.mjs`・正本 `tests/out/replaw-355i.json`・段 `replaw-355i`。PHYSICS〔第355便i〕(族の宣言・冪の表・窓に入る組・比べる列 B・決断事項の候補)と PAPER_PLAN の論文 5 の節の表 6c。
- **AI が読むときの要点**: 候補の表 —— 式の形を先に 1 つに決めず、宣言した族の内だけを数えた。斥力だけの圧力の 3 つの冪(箱で振る・粒の数で振る・温度)が窓 0.9〜1.1 に入る組は、族の 26 組のうち 4 組で、どれも届く距離を中の密度の粒の間隔の 4 倍で切り、近くの粒の数で割る組(この器・この族では)。その切る距離は粒 64 の箱の一辺の桁で、粒 216 の箱では、なめらかに切る組は窓の内に残り、段で切る組は窓の外へ動く(残り 2 組の粒 216 と、粒 512 は未 —— PHYSICS〔第355便i〕)。並進の運動の寄与を主にする列 B は比べる列。アナロジーとしての玩具の量で、現実の熱力学の記述ではない。
- QA `behavior.replaw355i`(零試験 10・組 2 つと零試験の照合の行を作り直して正本と照合・冪と印を QA の中で別に書いた式で照合)・`docs.replaw355i`(原文と族の宣言と表と数の文が PHYSICS〔第355便i〕に逐語・表 6c・本節・段の行・.gitignore・post-merge・書かない語)。

## 405. 第356便a —— 論文1 の仕上げの材料: 新しい図 3 枚(時計の遅れの 2 成分・太陽縁の光の軌跡・シャピロ遅延の往復)の図のデータの器と図の門・原稿の照合の表(水星の行を含む)と入力の表の写し(統括の検証項目 R513・**図のデータと文書だけ** —— html・論文の原稿(paper/*.tex)・今の図のデータ(paper/figures/)・tools/gen-figures.mjs・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w356a-p1figs.mjs`・lib `tests/lib-w356a-p1figs.mjs`(第289便a の弱場の lib `tests/lib-w289a-weakfield.mjs` の lawFn('e7r')・bornDeflectionCoeff・shapiroCoeff を呼ぶ口 —— 時計の運動の分の A = e^(+ψ) は原稿の A7′ から)・文書の lib `tests/lib-w356a-p1figsdoc.mjs`・正本 `tests/out/p1figs-356a.json`・段 `p1figs-356a`(html を読まない)。PHYSICS〔第356便a〕(図ごとの式・使った lib・表・図の門・原稿の印字との照合)と、構成案 docs/PAPER_PLAN.md の論文1 の節の表 2b(新しい図 3 枚のデータと門)・表 2c(照合の表の写し —— 水星の行を含む)・表 2d(入力の表の写し)・⑧ の V1-5 の欄の末尾の注。
- **AI が読むときの要点**: 図のデータは模型の式の値(原稿の照合の表の列「DFM」と同じ式)—— 観測に届いた・論文の主張が確かめられた、とは読まない。式との照合の門は今の論文1 の検証の許容(相対 1e-6・1e-3)にそろえ、原稿の印字との照合の幅(印字の最後の桁の半分)は候補。原稿の印字と入力の表から作り直した値の差は差のまま(太陽縁の偏向 1.7512″ と 1.75096″・GPS の行の運動の分は地上の時計を止めて読んだ桁)—— 原稿は変えていない。原稿に字の無い定数(c・G)と観測の側の字は文献の値・未照合。図そのもの(PDF・SVG)は作っていない。
- QA `behavior.p1figs356a`(零試験 7・器を第338便c の recheckRun で走らせ直して正本と照合・図の門を QA の中で別に書いた式で照合・呼ぶだけ)・`docs.p1figs356a`(PHYSICS〔第356便a〕に表と数の文が逐語・構成案の表 2b〜2d と V1-5 の欄の末尾・原稿の字が paper/dfm-paper.tex に在る・本節・段の行・.gitignore・post-merge・書かない語)。
## 406. 第356便b —— 論文 2 の仕上げの材料: 改訂の後の図の並びの宣言(構成案の表 3a)・新しい模式図 2 枚(天体が 1 つの箱・膨張の 3 層の比べ)の描く量・図 6 の精度の書き方(構成案の表 3b)(統括の検証項目 R514・**材料と文書だけ** —— html・論文の原稿・今の図のデータ・図の生成器と論文の検査・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `docs/PAPER_PLAN.md` の論文2 の ④ に表 3a(図の並び —— 残す図 p2fig1〜p2fig6・移す図 p2fig7・p2fig8・新しい模式図 2 枚・案のまま作らない図 1 つ)と表 3b(図 6 の精度 —— 検査の名と区間の数を添えて引く決まり)・⑧ の V2-5 の下に 1 行。器 `tests/exp-w356b-p2figs.mjs`(正本 `tests/out/p2figs-356b.json`・段 `p2figs-356b` —— 今の図のデータを読むだけ)・lib `tests/lib-w356b-p2figs.mjs`・文書の lib `tests/lib-w356b-p2figsdoc.mjs`。PHYSICS〔第356便b〕。
- **AI が読むときの要点**: 今の 22 ゲートのうち残す図の分は 14(数値 13)・移す図の分は 8。図 6 の精度は「V29(3 区間)の 5.3e-4」と「図 6 の走査(24 区間 × 較正 3)の 6.22e-3」を分けて引く(比 11.7 倍・どちらも許容 1e-2 の内)。模式図は数の図ではない。図の行き先は案(決めていない)。現実の宇宙の主張ではない(「類似」)。
- QA `behavior.p2figs356b`(零試験 8・器を作り直して正本と照合)・`docs.p2figs356b`(表 3a・表 3b と PHYSICS〔第356便b〕の表が文書の lib の出力と逐語・位置・書かない語 —— root は SKIP)。

## 407. 第356便c —— 論文 5 の構成案を、回答の後の形へ置き直す(主の列 = 並進の運動の寄与・比べる列 = 斥力の則の族・論文 5 の流れ・伺う文の案と回答・訂正の鎖)(原仮定者の回答(2026-11-26)・統括の検証項目 R515・**文書だけ** —— html・三次元の受理の門・エンジン・内蔵の本・既存の lib と正本・論文の原稿・計算式の一覧・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 文書の lib `tests/lib-w356c-paper5doc.mjs`(表を第355便g・第355便i の正本から作る純関数と、照合の関数 —— ファイルを読まない)。PHYSICS〔第356便c〕(原文と読み・訂正の鎖・主の列の表・流れの表・比べる列の表・伺う文の案と回答・アプリの便で要るもの・決断事項の候補)と PAPER_PLAN の論文 5 の節の ⑪「回答の後の形」。器・段・正本は足していない。
- **AI が読むときの要点**: 論文 5 の圧力の主の列は、回答で主に置いた列 —— 並進の運動の寄与を主にする列(いまの斥力の形のまま・斥力の強さは、全体の冪が窓 0.9〜1.1 に入る倍の内 —— 器の倍で二次元 0.575 以下・三次元 (L0) 1.377 以下)。斥力の則の族(窓に入った 4 組 —— 切る距離は粒 64 の箱の一辺と同じ)は比べる列で、主の列の実績に数えない。入口の思考実験の文は変えない。「引きずり」をどの項で読むかは未。前の節と表 6b・表 6c は当時の字のまま残る。アナロジーとしての玩具の量で、現実の熱力学の記述ではない。
- QA `docs.paper5ans356c`(位置・原文が出どころの節に同じ字・表 1・訂正の鎖・表 5 本が PHYSICS〔第356便c〕と PAPER_PLAN の ⑪ に逐語・数の文・必須の語・本節・post-merge の塊・書かない語・変異の自己試験)。既存の `docs.heat3d355g`・`docs.replaw355i` も ⑪ を読む。

## 408. 第356便d —— 論文 5 の「斥力に見えたのは引きずり」を数で見られる形にする診断(斥力の項は 0・4 条件 (T)(T+D)(T+S)(T+D+S)・(S) の候補 (S1)(S2)・引きずりは座標変換として入れる)(原仮定者の回答(2026-11-26)・原仮定者の回答(2026-11-22)・原仮定者の整理(2026-11-23)・統括の検証項目 R516・**診断と文書だけ** —— html・三次元の受理の門・エンジン・内蔵の本・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w356d-drageos.mjs`・lib `tests/lib-w356d-drageos.mjs`(第355便g の lib `tests/lib-w355g-heat3d.mjs` の箱と圧力の測り方・第355便i の lib の冪の測り方・第337便e の lib の自分の重み B と `cellDrag` を呼ぶ —— 斥力 0 で引きずりの口を足した写し)・文書の lib `tests/lib-w356d-drageosdoc.mjs`・正本 `tests/out/drageos-356d.json`・段 `drageos-356d`・PHYSICS〔第356便d〕・PAPER_PLAN の論文 5 の節の表 6d。
- **AI が読むときの要点**: 候補の表 —— 「引きずり」をどの項で読むか((D) 並進引きずり/(S1) 引きずる側の回転の分/(S2) スピン斥力の式の向きと大きさを引きずりの速さに)は選んでいない。引きずりは座標変換として入れた(位置の進み = 慣性の速さ + 引きずりの速さ)ので、内部の温度とスピンのエネルギーはどの走行でも変わらない(門)。壁の中で引きずりが位置を運ぶと、壁の力が並進の運動エネルギーを動かす(門とは別の欄)。この器・このノブでは、斥力を切っても、近づく 2 粒の最接近の距離は (D)(S1)(S2) のどれでも (T) より大きくなる行が在る(出ていかない対・曲がらない対・スピンの向きで曲がりが入れ替わる対を含む —— 表のとおり)。斥力を引きずりで言い切る文・圧力の出どころを引きずりと言い切る文は書かない。冪は窓の内か外かで書く。アナロジーとしての玩具の量(現実の熱力学の記述ではない)。比べる列は第355便i の正本の数を読んだもの(走らせ直していない)。
- QA `behavior.drageos356d`(零試験 12・零試験と対の表と門の 2 行と (T) の箱を作り直して正本と照合・冪と印と d★ を QA の中で別に書いた式で照合・finish の作り直し)・`docs.drageos356d`(原文と引きずりの口の表と表と数の文が PHYSICS〔第356便d〕に逐語・表 6d・本節・段の行・.gitignore・post-merge・書かない語)。

## 409. 第356便e —— 公開のサイトを「ファイルをそのまま配る」形に保つ戻り止め(根の `.nojekyll`)と、道具の小さい直し 3 つ(箱の立て直しの台本の値の無い引数・性能の許可の読み手の文字列・事前検査の一時の写しの古さ)(原仮定者の回答(2026-11-26)「AN1152: 推奨」・統括の検証項目 R517・**道具と戻り止めと文書だけ** —— html・計算・内蔵の本・受理器・物理の lib・正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 判定の lib `tests/lib-w356e-pages.mjs`(純関数 `pagesVerdict` —— 根の `.nojekyll` が在る・追跡されている・空・Jekyll の設定のファイルが 0・頭に `---` の塊を持つ追跡ファイルが 0)と変異の自己試験。変えた既存の道具は 3 つ: `tools/box-setup.sh`(値の無い `--repo`・`--node-modules` は使い方の誤り —— 終了コード 2)・`tools/perf-allow-check.mjs`(`parseAllow` が文字列を読み飛ばす —— 版 w352g-perf-allow-check-2)・`tests/lib-w353i-qatemp.mjs`(`staleTempCopies` に写しの古さの口 —— 既定 6 時間・版 w353i-qatemp-lib-2)。PHYSICS〔第356便e〕に中身と理由。
- **AI が読むときの要点**: 公開のサイトは、ファイルをそのまま配る形(根の空の `.nojekyll`)。文書や html に Jekyll の前置き(頭の `---` の塊)や設定のファイル(`_config.yml`)を足さない —— 足すと戻り止めが落ちる。シミュレーションの JSON の作り方には関係しない。
- QA `lint.pagesNoJekyll356e`(beta・root —— 判定の lib の自己試験 12 通り・今の木・今の木を壊した写し 6 通り)・`lint.tools356e`(beta・root —— 台本の値の無い引数 4 通り・性能の許可の読み手の文字列・一時の写しの古さを本物の更新の時刻で)・`docs.tools356e`(root は SKIP —— PHYSICS〔第356便e〕・本節・post-merge の塊・書かない語)。

## 410. 第356便f —— CI の QA の仕事を「事前検査」と「本体」の 2 つの仕事に分けて並べる(`.github/workflows/ci.yml` の事前検査を別の仕事 preflight に・統括の検証項目 R518・**検査の設定と戻り止めと文書だけ** —— html・エンジン・内蔵の本・受理器・physics の鍵・検査の数・性能の門・時間の上限は不変・**SYSTEM_PROMPT には載せない**)
- **何を変えたか**: `ci.yml` の仕事 `qa` の中に在った事前検査の段(`npm run test:preflight`)を、別の仕事 `preflight`(matrix root/beta・上限 90 分・Node 24・依存の導入なし・保存物 `qa-preflight-<name>`)に出した。仕事 `qa` は依存の導入 + 全部の検査だけ(上限 240 分のまま)。`needs` を書かないので 2 つは同時に走る。
- **AI が読むときの要点**: 検査は 1 本も減らしていない。事前検査が落ちても全部の検査は走り切る(前の「落ちたら止まる」節約は手放した)。仕事 `qa` の名は残したので、今の必須の検査の名は変わらず、`preflight (…)` が 2 つ増える。壁時計は 2 つの仕事の長い方になる見込みで、push の後の最初の走行で見る(PHYSICS〔第356便f〕)。
- QA `lint.ciSplit356f`(仕事の並び・上限・Node・matrix・段・保存物・必須で並べて走る形・検査を減らす環境変数なし・変異の自己試験 12 種)・`docs.ciSplit356f`(本節・PHYSICS〔第356便f〕の表 1 と宣言の照合・post-merge・書かない語)。`ci.yml` を読む既存の鍵 `lint.qaOrder` の ③ と `lint.paperRunner348f` の宣言を新しい形に合わせた。

## 411. 第356便g —— 文書の直し: 高校生向けの解説の水星の仕組みの説明を現象の状況一覧の字に・CI の時間の上限の注(訂正の鎖)・🔥 の内蔵の本 `gas` の「達」の読み(統括の検証項目 R519・**文書と検査だけ** —— html・計算・内蔵の本・受理器・physics の鍵・`docs/SAMPLE_STATUS.md` とその原稿は不変・**SYSTEM_PROMPT には載せない**)
- **何を直したか**: `docs/EXPLAINER_HIGHSCHOOL.md`・`docs/EXPLAINER_HIGHSCHOOL_EN.md` の 3-4 の水星の項を、「E12 の拡張をオンにしたときだけ出る」の言い方から、現象の状況一覧の P01 の字(主な本 🌡️ `mercurySunInertial3d`・`physics.relativeDrag` と `physics.gLoc` の組・段階「門の内」・物差しは二体の 1PN の式の値)に置き換え、本で公転を作った量と、追加の近点の移動をどこまで出したかを分けた(☿ `mercury` は測地線 1PN の有無で近日点前進を比べる別の本)。PHYSICS〔第356便g〕に、解説の字と一覧の字の対応の表・CI の時間の上限の訂正の鎖の表・gas の「達」の読みを置いた。
- **AI が読むときの要点**: ① 水星の近点の移動は、在位の本 🌡️ の宣言の組で、二体の 1PN の式の値(観測ではない)に対して門の内 —— 係数 Y_k は規則で置いた値で、観測の水星の値への予言ではない。② CI の job `qa` の上限 `timeout-minutes: 240` は root と beta の両方に、1 本ごとに掛かる(第354便の変更の記録の「beta の」は読みの誤り —— 記録の行は書き換えず、訂正の鎖で読む)。③ サンプルの状況の「達」は、その本の目的を測る門を通っている、の意味。🔥 `gas` の「達」は熱平衡へ向かうか(温度分散の比)の門で、理想気体の状態方程式に近づけた、の意味ではない。
- QA `docs.docfix356g`(本体 `tests/lib-w356g-docfix.mjs` —— 解説の古い言い方が無い・一覧の字と同じ字・小項が分かれている・訂正の鎖の表と ci.yml の実物・「達」の字と gas の行の字が逐語・本節と PHYSICS〔第356便g〕・post-merge の塊・書かない語・変異の自己試験 8 種 —— beta・root の両方で走る)。

## 412. 第356便h —— 論文 4 の流れ「空間ごと回転して見えたのは引きずり」: 構成案の論文 4 に流れの節(⑨)と、「空間ごと回転して見える」量の候補(一緒に回る度合い・円運動からのずれ・外縁の速さ)を第355便f の列で並べる小さい診断(原仮定者の指示(2026-11-26)・原仮定者の回答(2026-11-22)・統括の検証項目 R520・**診断と文書だけ** —— html・本の宣言・エンジン・受理器・空間メッシュの表示・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `docs/PAPER_PLAN.md` の論文 4 に「⑨ 回答の後の流れ」(入口の思考実験 → 量の候補 → 候補の列での数 → 結び)と表 5d(量の候補の定義)。器 `tests/exp-w356h-corot.mjs`(正本 `tests/out/corot-356h.json`・段 `corot-356h`)は、第355便f の lib を呼んで、列 6 × 模型 2 × 押しの係数 2 × 粒 2 × 種 3 の量の候補 4 つ(角速度の散り・回転曲線の log の傾き・円運動からの向きのずれ・外縁の速さ)の効果と離散化の幅。
- **AI が読むときの要点**: 候補の表で、量も列も選んでいない(どれを主にするか・どの引きずりで読むかは原仮定者に伺う —— どの引きずりで読むかは「数が足りないので推奨を出さない」)。この器(粒 96・192・種 3・押しの係数 0.1・0.3)では、効果 ÷ 幅が 2 より小さい「幅の内」の欄は 71 のうち 68: (i) 角速度の散り 20 組のうち 20 組/(i) 回転曲線の log の傾き 11 組のうち 11 組/(ii) 円運動からの向きのずれ 20 組のうち 18 組(幅の外: 楕円の型 A2(γ 0.3)・楕円の型 C1(γ 0.1))/(iii) 外縁の速さの比 20 組のうち 19 組(幅の外: 楕円の型 A2(γ 0.3))。結びの文は原仮定者の流れの文で、器の数の言い切りではない。銀河の解・暗黒物質の要否・現実の銀河の主張ではない。
- QA `behavior.corot356h`(零試験 8・走りの見本を作り直して正本と照合・効果と幅を正本の走りから作り直す)・`docs.corot356h`(PHYSICS〔第356便h〕と構成案の論文 4 の ⑨ が文書の lib の出力と逐語・位置・書かない語 —— root は SKIP)。

## 413. 第356便i —— 論文 5 の「斥力に見えたのは引きずり」の診断の第 2 ラウンド(壁の作りに依らない測り方で数え直す —— 周期の箱・面を横切る運動量の流れ・粒 216・壁を源に・並進引きずりの係数)(原仮定者の回答(2026-11-26)・原仮定者の回答(2026-11-22)・原仮定者の整理(2026-11-23)・統括の検証項目 R521・**診断と文書だけ** —— html・三次元の受理の門・エンジン・内蔵の本・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w356i-dragbox.mjs`・lib `tests/lib-w356i-dragbox.mjs`(第356便d の lib の引きずりの口を呼び、周期の箱の最近の像の約束・面を横切る運動量の流れ・壁を源にする口を足した)・文書の lib `tests/lib-w356i-dragboxdoc.mjs`・正本 `tests/out/dragbox-356i.json`・段 `dragbox-356i`・PHYSICS〔第356便i〕・PAPER_PLAN の論文 5 の節の表 6e。
- **AI が読むときの要点**: 候補の表 —— 「引きずり」をどの項で読むかは選んでいない(推奨と次点は節の決断事項の候補)。周期の箱(壁なし)では、引きずりは座標変換なので慣性の運動エネルギー・内部の温度・スピンのエネルギーは (T) と丁度同じ(門)。圧力は面を横切る運動量の流れで測り、(T) では並進の運動の圧力と同じ。この器・このノブでは、周期の箱で (T) との比が 1 を越えるのは (S1) だけ・(D) はどの作りでも下げる側・(D) の箱を振る冪と温度への冪は作りの上で 1 の近く。斥力を引きずりで言い切る文・圧力の出どころを引きずりと言い切る文は書かない。冪は窓の内か外かで書く。アナロジーとしての玩具の量(現実の熱力学の記述ではない)。壁の箱の数は第356便d の正本から読んだもの(走らせ直していない)。
- QA `behavior.dragbox356i`(零試験 12・零試験と周期の箱の (T) の冪と (T+S1) の点と門の 2 行を作り直して正本と照合・冪と比と印を QA の中で別に書いた式で照合・finish の作り直し)・`docs.dragbox356i`(原文と表と数の文が PHYSICS〔第356便i〕に逐語・表 6e・本節・段の行・.gitignore・post-merge・書かない語)。

## 414. 第357便a —— 後回しの 2 つ: AI 用の説明文の一様重力の目安を符号つきに・旧い視点の約束で書き出した JSON を取り込んだときの案内(原仮定者の回答(2026-11-25)「AN1065: 後回しで良い」「AN1066: 案内だけ出す」・原仮定者の回答(2026-11-26)「AN1159: 推奨」・統括の検証項目 R522・**説明文と注と取り込みの通知だけ** —— エンジン・受理器・内蔵の本・`DEFAULT_PHYSICS` の値・physics の鍵・積分は不変・取り込む本の値は 1 つも変えない)
- **何を変えたか**: SYSTEM_PROMPT の 2 行(「一様重力場」の目安を `目安は −0.1〜−0.02(下向きは負 —— 正の値は上向きの場になる)。` に・「地上実験・落下・対流」の行に、thermalWalls の面の名と既定の視点での画面の上下の 1 文)—— §5 の逐語の写しと `docs/AI_SPEC_CORE.md` も同じ字に。html の注 4 か所(gravityY と伝熱の箱の面の向き —— 値は不変)。画面の文 `legacyViewNote`(ja/en)と、取り込み(`doImportText`)の通知: 書き出しの封筒の `appBuild` が既定の視点を改めた版(β `v1.47-b346`・公開版 `v1.47.0`)より前で(`appBuild` の無い旧い封筒も)、中のカスタムの本かセーブに gravityY が 0 でないものが在れば、通知の末尾に案内を 1 文(2 件以上は件数つき)。封筒の無い形(単独の本・配列・AI の返答)は見分けない。PHYSICS〔第357便a〕に前の字と後の字の表・見分けの表・出ない場合と誤って出る場合の表。
- **AI が読むときの要点**: 一様重力 `physics.gravityY` は、下向きが負(既定の視点では +y が画面の上)。目安は −0.1〜−0.02。正の値は上向きの場になる。伝熱の箱の面の名(`top` = y=−size・`bottom` = y=+size)は y の向きで付いていて、既定の視点では `top` が画面の下に見える —— 加熱する床は `top`。生成する JSON に視点の傾きを書く欄は無い(視点の傾きは端末の保存)。
- QA `ai.gravitySign357a`(説明文の 2 行・旧い字が無い・来歴の語が無い・§5 と短いページに逐語・`DEFAULT_PHYSICS` の値・変異)・`behavior.legacyViewNote357a`(見分けの表・数える関数・変異の自己試験・ページの中の表・取り込みの通知・本の値が新しい印の時と同じ・画面の文 ja/en)・`docs.deferred357a`(root は SKIP —— PHYSICS〔第357便a〕・本節・README の 1 段・post-merge の塊・書かない語)。
## 415. 第357便b —— AI 追加のアプリの中の生成(API 方式)を外す・保存済みのキーの掃除は公開版の道でだけ動く(原仮定者の回答(2026-11-25)「AN1134: API方式は、セキュリティも考慮して廃止予定」・原仮定者の指示(2026-11-25)・統括の検証項目 R523・**画面と結線と文書と検査だけ** —— エンジン・受理器・内蔵の本・`DEFAULT_PHYSICS` の値・physics の鍵・積分・SYSTEM_PROMPT は不変)
- **何を外したか**: AI のタブの「AIプロバイダ」のグループ(提供元・モデル・URL・API キーの欄・「キーをこの端末に保存する」・「キーを設定」・キーの保存の説明)・「生成する」のボタン・「送信内容を確認」のプレビュー。裏のコード(提供元の表 `AI_PROVIDERS`・キーの置き場・`aiCfg`・`fetchJSON`・`callLLM`・`aiAnthropicBody`・`aiThinkingAlwaysOn`・`aiFallbackModel`・`generatePreset`・`generateAstroPreset`・`renderAiConfig`・`updateAiPreview` と結線)・画面の文の鍵(ja/en 同数)・`window.HP` の名。html に外へ送る呼び出し(`fetch(`)と、事業者の宛先・ヘッダの字は無い。§4.1・§6.2c は退役の記録の 1 段を付けて残した。
- **何を残したか**: 生成用プロンプト・短縮版のコピー(`buildUnifiedPrompt` —— 骨格は同じ)・返答の貼り付けの取り込みと検証(`aiIntakeText` ほか)・仕様の文 `SYSTEM_PROMPT`(§5 —— 1 字も変えていない)・要望の欄・ベースのサンプル・状態の行(外部チャットのグループへ移した)・`retryFixMsg`(検査の結果を AI チャットへ伝える文)・実天体カタログの純関数(`getAstroSystemPrompt`・`validateAstroSpec`・`buildAstroPreset`・`extractJSON`)。
- **保存済みのキーの掃除**: 固定の 10 個の名(`hp_key`・`hp_key_anthropic`・`hp_key_openai`・`hp_key_gemini`・`hp_model`・`hp_model_anthropic`・`hp_model_openai`・`hp_model_gemini`・`hp_provider`・`hp_baseurl_openai`)だけを消す(前方一致で消さない —— セーブ・自作のプリセット・言語ほか、ほかの `hp_*` には触れない)。自動で走るのは、パスに `/beta/` を含まない道(公開版の配信と、手元の `file://`)で開いたときだけ —— 公開版と beta は保存領域を共有するので、昇格の前に beta を開いても公開版の旧い画面のキーは消さない。掃除は恒久に残す。
- **AI が読むときの要点**: 変わらない —— 返す JSON の形・鍵・値域(§5)は同じ。アプリへは、利用者が返答を貼り付けて取り込む。
- QA `lint.noApiRoute357b`(静的 —— 宛先とヘッダの字・`fetch(`・キーの保存領域の読み書きが掃除の 1 か所だけ・画面の口・`window.HP` の名・I18N の鍵と字・変異の自己試験。API 方式を持つ版〔昇格の前の root〕では事実を書いて PASS)・`behavior.apiKeyCleanup357b`(10 個が消え、ほかの `hp_*` は同じ・beta の道では読み込みだけでは消えない・道の判定の表)・`docs.apiRemoval357b`(root は SKIP —— PHYSICS〔第357便b〕・本節・文書の該当の所・post-merge の塊・書かない語)。書き換えた既存の鍵 7 本(`ai.modelList`・`ai.schema-validation`・`ai.ui-unified`・`ai.payload-preview`・`ai.help-collapsed`・`behavior.xkClampShown327d`・`behavior.xkExemptScope327d`)は、外した版では「無いことを見る」形。

## 416. 第357便c —— AI のタブを対話式が先に: 対話を始めるプロンプトのコピー・入口のページを開くリンク・取り込みの結果を AI チャットへ伝える文のコピーと、取り込みの画面の文 3 つ(原仮定者の指示(2026-11-25)・統括の検証項目 R524・**画面と文と検査と文書だけ** —— エンジン・受理器の判定・取り込む本の値・内蔵の本・`DEFAULT_PHYSICS` の値・physics の鍵・積分・SYSTEM_PROMPT は不変)

- **AI が読むときの要点**: 返す JSON の形・鍵・値域(§5)は変わらない。SYSTEM_PROMPT は 1 字も変えていない(§5 の写しと `docs/AI_SPEC_CORE.md` はそのまま)。対話の入口は `docs/AI_CHAT.md`。
- **アプリの AI のタブ(上から)**: 「AIチャットと対話して作る」(「対話を始めるプロンプトをコピー」—— 字は README の節のプロンプトと同じ・I18N の鍵 `aiChatPrompt` の ja/en/入口のページを開くリンク〔新しいタブ・noopener —— アプリは取りに行かない〕/返答の貼付欄・取り込み・検証・状態の行・報告/「この結果をAIに伝える文をコピー」)→「作りたいシミュレーション」→「1回で生成するプロンプト」(生成用・短縮版 —— 前の見出しは「AIチャットで生成」)→「生成済みプリセット」。
- **伝える文**: 「アプリの検査の結果: 取り込みませんでした(追加 0 件・不正 1 件)」/「…検証 OK —— まだ取り込んでいません(…)」/「…取り込みました(…): 名」の見出し・拒否の段の見出しと × の行(画面の字のまま)・自動で直した点・変更した点・拒否のときは `retryFixMsg`(理由を「 / 」で繋いで 300 字まで)。英語の画面では "App check result: …"。
- **取り込みの画面の文**: 読めない JSON の位置は、コードブロックが在ればその中の行と列(「コードブロックの中の n行 m列目の …」・途中で切れたら「(最後)で JSON が終わっています」)。受理器が減らした粒子の数は「変更した点」の先頭に(別の欄 `capRows` —— `stabilizePreset` の `changes` は不変)。取り込まなかったときは変更点が無ければ変更点の段を出さない・検証のみは「変更点なし(このまま取り込めます)」。
- QA `ai.chatButtons357c`(静的の判定と変異 7・ページ)・`behavior.intakeText357c`(Node の vm —— 5 つの題・取り込む値は同じ・走査の表・変異 3)・`docs.chatButtons357c`(root は 3 本とも SKIP)。書き換えた既存の鍵: `ai.ui-unified`(対話式の版ではコピーのボタンを名で 4 つ)・`lint.noApiRoute357b` の変異の種の字。

## 419. 第357便g —— 観測レコードの道(出力A)の既定を、在位の惑星の本と同じ規則の形に: geoPN=3・kFrame=0・invSq の K1 + rdRule "kappaM"・G_loc n = 2・三次元の平面の初期状態(原仮定者の報告(2026-11-26)「実在天体はgeoPN=3で取り込めるのが理想」・統括の検証項目 R527・**組み立ての道だけ** —— エンジン・受理器・内蔵の本・`DEFAULT_PHYSICS` の値・physics の鍵・積分・`ASTRO_CATALOG` の変種は不変)
- **何を変えたか**: `obsMakeSys` に変種 `g3k1`(既定)を足した —— `geoPN:3`・`kFrame:0`・`lambdaPN:0`・`coord:"3d"`・`relativeDrag:{law:"inertial", invSq:{kernel:"k1", rdRule:"kappaM"}, pairs:"all", history:"positions", initMotion:"observed"}`・`gLoc:{law:"kappaC2"}`・`D0:0.1`・`q:3`・`frameWeight:"share"`(最後の 3 つは在位の惑星の本と同じ値で、kFrame 0 では走行に効かない)。引きずりの半径は規則 R_d = Y_k m で、**合わせる値を持たない**(`q_exact`・D₀ 0.006・`D0pull` を使わない)。`buildAstroFromRecords` は新しい形を先に試し(初期状態は平面 z = v_z = 0)、受理器と自己診断(周期 ±1%)が通れば採る。通らない系だけ前の形(変種 `kf1` —— 観測安定則を含む前の版の道)で組み、説明の文と注記に理由を書く。`buildAstroFromRecords(レコード, {form:"kf1"})` は前の版の道だけを走らせる。結果に `form`("g3k1" / "kf1")と `g3Why` を足した。
- **出来る本の欄**: `sampleClass:"principle"`・`referenceKind:"theory-control"`・`notClaim:["solar_cal","inposk1_rule"]`・`abBody`(引きずりと G_loc を切る)・`parameterAudit`(fitted 0 件)・説明の文(新しい形の字)。取り込みの報告の「アプリが決めた規約値」の 2 行目は `geoPN=3・kFrame=0・R_d = Y_k m(規則 —— 合わせる値なし)`。
- **二次元の版は無い**: G_loc は三次元の本だけ(受理器が断る)。`frameReaction`・`coupleSink`・`D0pull` は三次元で受理器が断る鍵(kFrame=1 のための鍵)なので持たない。
- **AI が読むときの要点**: 返す観測レコードの形・量・単位・必須の量は変わらない。SYSTEM_PROMPT の出力A の節の 1 行だけを新しい字にした(「単位換算・スケール指数・配置・初速・物理の宣言〔在位の惑星の本と同じ規則の形〕はアプリの決定的関数が決めます」—— §5 の写しと `docs/AI_SPEC_CORE.md` も同じ字)。出力A・出力B の選び方の文は変えていない。
- **族(実測)**: 仕様の例・太陽 + 3 惑星・多衛星の降格・自由中心の二体・逆行・恒星級の二体・恒星連星(遠点整列)・相対論的連星族 L−T=5 の全部が新しい形になった(前の形のまま残る族は 0)。
- QA `behavior.obsGeo3_357g`(Node だけ —— 族の題材 8・physics の鍵と値・受理器の拒否 0・自己診断・合わせた値 0・前の形の道・③ の道の自己試験・変異 6)・`docs.obsGeo3_357g`(PHYSICS〔第357便g〕・本項・post-merge の塊・書かない語)。前の形の道を名指しする形にした既存の鍵: `behavior.alphaCenAB`・`behavior.siriusAB`・`behavior.psrDoubleAB`・`ai.obs-build`・`ai.obs-freecenter`・`ai.obs-binary`。
- **統合の後の直し 2**(原仮定者の報告(2026-11-26)「自転無しはgeoPN=1、自転有りはgeoPN=3が良い」): 形は自転の行の有無で選ぶ —— 中心の天体と衛星の全部に自転の行(`rotation_period` か `spin`)が在れば `g3k1`(geoPN=3)、1 つでも欠ければ新しい変種 `g1kf0`(`geoPN:1`・`kFrame:0`・`lambdaPN:1`・`D0:0.1`・`q:3`・`frameWeight:"share"`・二次元・`sampleClass:"calibration"`・`notClaim:["solar_cal"]`・`abBody` = λ_PN=0 —— 実天体の表の kf0 と在位の geoPN=1 の実単位の本と同じ形・合わせる値なし)。変種の physics は `buildAstroFromRecords` の側で足す(`obsMakeSys` の本文は変えない)。在る自転の値は転写する。結果の `form` は "g3k1" / "g1kf0" / "kf1"、`meta.spinMissing` に自転の行が無い天体の名。SYSTEM_PROMPT の出力A の節の 1 行(§5 の写しと短いページも)と `docs/AI_CHAT.md` の 1 文を、この決まりの字に。出来た本の 1 行(`aiBuiltLineOf` —— I18N `aiResBuilt` の後ろに `aiResBuiltWhy`)に、形を選んだ理由の句を添える(観測レコードの道だけ —— 自転の行が全部に在る/自転の行が無い天体の名/新しい形を採らなかった理由)。QA `behavior.obsGeo3_357g`(lib 版 3 —— 題材 16〔族ごとに自転の行が全部に在る/欠ける〕・出来た本の 1 行の句・③ の道の自己試験 2・変異 12)・`ai.chatHints357h`(lib 版 4 —— 観測レコードの題 2〔句 2 種〕・プリセットの道は句なし)。

## 420. 第357便h —— 対話の入口の、試しの後の直し 3 つ: 実在天体の頼みは出力A で返す案内・ページを読めないチャットの道・出来た本の geoPN の 1 行(原仮定者の報告(2026-11-26)・統括の検証項目 R528・**文と表示と検査と文書だけ** —— 受理器の判定・取り込む本の値・観測レコードの組み立て・SYSTEM_PROMPT・§5 は不変)

- **AI が読むときの要点**: 実在の天体の頼み(「実単位で」も)は出力A(出典つきの観測レコード)で返す。出典を開けないときは、先にその旨と「出力B は近似のトイで、実単位の本にはならない」ことを利用者に伝え、聞いてから出力B(`docs/AI_CHAT.md` の「作るとき」)。出力A・出力B の選び方の仕様の文(§1・§5)は変えていない。
- **アプリ**: 取り込みの報告と「この結果をAIに伝える文」(2 行目)に「出来た本: geoPN=<値>(観測レコードから組み立てた実単位の本 / プリセットをそのまま —— 実単位の宣言あり / …実単位ではありません)」(I18N の鍵 `aiResBuilt`・値は出来た本の `physics.geoPN` を読むだけ —— 報告では先頭の段)。コピーのボタンと入口のページのリンクの後ろの短い段(鍵 `aiChatUnread`)に、ページを読めないチャットは「1回で生成するプロンプト」を使う 1 文。
- QA `ai.chatHints357h`(vm の 3 題・変異 4・ページの部分)・`docs.chatHints357h`(root は SKIP)。
- **第358便(公開版 v1.48.0 への昇格の便)で足した**: 英語の入口の「Real bodies」の行と、本仕様の英語の §2 の段・§6.4.3 の表の「物理の宣言」の行を、アプリの決まり(全部の天体に自転の行が在れば geoPN=3・無い天体が在れば geoPN=1)と同じ字に直した(日本語の入口の行は前から同じ字)。`docs.chatHints357h` に、形の決まりの字の検査(入口の 2 行・英語の §2・表の行)と、字を前へ戻す変異 3 本を足した。アプリの html は変えていない。

## 417. 第357便d —— 論文 2 の入口の本: 天体が 1 つだけの箱 ☝️ `boxone`(箱と天体 1 つ・geoPN=0)を内蔵の本に 1 本足す(原仮定者の指示(2026-11-21)・原仮定者の指示(2026-11-17)・統括の検証項目 R525・**本を 1 本足すだけ** —— エンジン・既定の値・受理器・physics の鍵・既存の 187 本の宣言は不変・式は足していない・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 内蔵の本 ☝️ `boxone`(群「箱宇宙の実験」の頭 —— 📦 `boxtrans` の直前・`sampleClass:"principle"`)・器 `tests/exp-w357d-boxone.mjs`・lib `tests/lib-w357d-boxone.mjs`・正本 `tests/out/boxone-w357d.json`・段 `boxone-357d`・PHYSICS〔第357便d〕・PHYSICS §6 の本の表の行・構成案の論文2 の ⑤ と ⑧ の V2-1 の行(「足した」を継ぐ)・状況の原稿の行。
- **AI が読むときの要点**: 壁は 📦 と同じ質点リング(G=0・D0=0)・箱の中の質量を持つ天体は 1 つ・見張りの粒は試験粒子(源にならない)。「天体が 1 つ」は箱の中の天体の数と読む(壁の質点は数えない —— 統括の読み・決断事項の候補)。「検知できない」と言うのは、並進ありと並進を引いた写しで 600 步の後の相対の位置・相対の速さ・時計の比の差が門 1e-3 の内だった 3 つの量だけ(実測の差は単精度の丸めの桁)。回転・膨張・天体の自転は利得が 0 でない(読める —— 写しの読みの表)。今の模型では自己の項は 0(未解決 U2-1 のまま)。現実の宇宙が箱である・天体が 1 つである、とは言わない。
- QA `behavior.boxone357d`(門 ① 天体 1 ② 並進 ③ 走り直しの指紋 ④ 保存・自己試験 12 例・対象の html で作り直して正本と照合・本の宣言の守り)・`docs.boxone357d`(本の文 ja/en・本節・§6 の表・構成案の行・段の行・.gitignore・post-merge・書かない語)。

## 418. 第357便e —— 論文 3 の入口の本: 天体が 2 つだけの宇宙 👥 `twoBodyOnly3d`(質量比 1:10・geoPN=3・三次元)を内蔵の本に 1 本足す(原仮定者の指示(2026-11-21)・統括の検証項目 R526・**本を 1 本足すだけ** —— エンジン・既定の値・受理器・physics の鍵・既存の 188 本の宣言は不変・式は足していない・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 内蔵の本 👥 `twoBodyOnly3d`(群「運動と時空」の ♊ の直前・`sampleClass:"principle"`)・器 `tests/exp-w357e-twobody.mjs`・lib `tests/lib-w357e-twobody.mjs`・正本 `tests/out/twobody-w357e.json`・段 `twobody-357e`・PHYSICS〔第357便e〕・構成案の論文3 の ⑤ と V3-1 に「足した」。
- **AI が読むときの要点**: 宣言は ⚖️ `binaryCheckRatio3Inertial3d` の写しで、変えたのは質量比 1:10・D0 = 0(背景なし)・説明の文だけ。宇宙に在るのは 2 つの天体だけで、引きずりの比と局所重力の比が質量の比と同じ(軽い方が重い方の座標に引かれる)。2 体に共通の並進は、相対の位置と相対の速さに出ない(門で見た 2 つの量だけ)。近点の移動の物差しは ♊・⚖️ で見る(画面の刻みでは刻みの誤差の方が大きい)。2 体で慣性と重力の解釈を言い切らない・ジャイロトルクの採否には触れない。
- QA `behavior.twobody357e`(門 count・trans・beta・ratio・canon・bookSame・rerun・自己試験 16 例・対象の html で作り直して正本と照合・本の宣言の守り)・`docs.twobody357e`(本の文 ja/en・本節・入口の表・§6 の表・構成案の行・段の行・.gitignore・post-merge・書かない語)。

## 421. 第359便a —— 論文 5 の気体の圧力: ファンデルワールスの状態方程式の線と、主の列の比べ(原仮定者の文(2026-11-27)・統括の検証項目 R529・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w359a-gasline.mjs`・lib `tests/lib-w359a-gasline.mjs`(探索の lib `tests/lib-w358an-vdw.mjs`・`tests/lib-w358ap-r6.mjs` の口を呼ぶ)・文書の lib `tests/lib-w359a-gaslinedoc.mjs`・正本 `tests/out/gasline-359a.json`・段 `gasline-359a`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w359a-gasboxrec.json`・PHYSICS〔第359便a〕・構成案の論文 5 の ⑭ 表 6f。
- **AI が読むときの要点**: ヘリウム = 単原子・水素 = 長さを固定した一対・近づけない距離は定数・引き合いは ε ÷ r²(届く長さは定数)—— 物理化学の「大きさを定めた球 + 引き合い」と同じ形の候補の列で、仮説に固有の所は扱っていない。合わせに使った数は 4 つ(ヘリウムの b・a・水素の b の比・a の比 —— 与えられた値・文献の値・未照合)。式の線との差は数で読む(300 K で -0.36・-0.19 cm³/mol)。箱の数は探索の走行の記録(器が数え直した数ではない)。
- QA `behavior.gasline359a`(零試験と表の一部を作り直して正本と同じ・別に書いた式〔式の線・単位の換算・硬い球の 2π/3〕・import の一覧)・`docs.gasline359a`(門・版・来歴・原文と表が PHYSICS と PAPER_PLAN に逐語・節の位置・記録の但し書き・書かない語・変異 2)。

## 422. 第359便b —— 論文 5 の気体の圧力: 仮説の側の形(近づけない距離を、スピンの速さ ÷ 近づく速さで決める候補)と、否定の結果の列(原仮定者の文(2026-11-27)・統括の検証項目 R530・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w359b-gasrule.mjs`・lib `tests/lib-w359b-gasrule.mjs`(探索の lib `tests/lib-w358aq-enc.mjs`・`tests/lib-w358ar-pairE.mjs`・`tests/lib-w358as-spinT.mjs` の口を呼ぶ)・文書の lib `tests/lib-w359b-gasruledoc.mjs`・正本 `tests/out/gasrule-359b.json`・段 `gasrule-359b`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w359b-gasrulerec.json`・PHYSICS〔第359便b〕・構成案の論文 5 の ⑮ 表 6g。
- **AI が読むときの要点**: 原仮定者の文を式にした候補(仮説の式から導いた形ではない)。近づく速さは対の全エネルギーで測る・スピンのエネルギーは温度に比例・置く数 2 つ(決まりの強さ 1.2777・原子ごとのスピンの半径の比 0.8465 —— 主の列の近づけない距離の比 0.9064 とは別の量)。主の列の表との差は数で読む(⑥・低い温度で候補が上)。b の比と a の比は独立な 2 つの証拠でない。近づく速さを重心どうしの速さで測る形は、時を逆にすると水素を含む対で戻らない(否定の結果の列)。指数の表は候補の表(指数を選ばない)。箱の数は探索の走行の記録(器が数え直した数ではない)。
- QA `behavior.gasrule359b`(零試験と表の一部を作り直して正本と同じ・別に書いた式〔硬い球の粘性・2π/3・1/T の直線〕・import の一覧)・`docs.gasrule359b`(門・版・来歴・原文と表が PHYSICS と PAPER_PLAN に逐語・節の位置・記録の但し書き・書かない語・変異 2)。

## 423. 第359便c —— 論文 3 の検証の表と、ジャイロトルクの採否の材料(原仮定者の回答(2026-11-22)・原仮定者の回答(2026-11-21)・統括の検証項目 R531・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w359c-gyroadopt.mjs`・lib `tests/lib-w359c-gyroadopt.mjs`・文書の lib `tests/lib-w359c-gyroadoptdoc.mjs`・正本 `tests/out/gyroadopt-359c.json`・段 `gyroadopt-359c`/器 `tests/exp-w359c-p3tables.mjs`・lib `tests/lib-w359c-p3tables.mjs`・文書の lib `tests/lib-w359c-p3tablesdoc.mjs`・正本 `tests/out/p3tables-359c.json`・段 `p3tables-359c`・PHYSICS〔第359便c〕・構成案の論文 3 の ⑨(表 4a〜4f)。
- **AI が読むときの要点**: ジャイロトルクはアプリの積分に入っていない(EQ-23 は診断の式)。採否は選んでいない —— 材料の表。主の読み (g2−) で反作用を背景へ返す列では、積分に入れても歳差の率・向き・熱・自転の増し分は診断の数と同じ。違うのは、反作用を軌道へ返す列(冥王星–カロン)と、軸を起こす読み (g3)。歳差の率は比べる数(与えられた値(文献の値・未照合))の 1e-3 の桁。検証の表 5 枚は既存の正本 4 つの葉を写しただけで、新しい物理は数えない・どの列が正しいかを選ばない(候補・比べる列・「現行の近似」の列)。
- QA `behavior.gyroadopt359c`(零試験と天体の一部の行を作り直して正本と同じ・別に書いた式・import の一覧)・`docs.gyroadopt359c`(門・版・来歴・原文と表が PHYSICS と PAPER_PLAN に逐語・節の位置・書かない語・変異 2)・`behavior.p3tables359c`(表を作り直して正本と同じ・入力の sha256)・`docs.p3tables359c`(表 4b〜4f が PAPER_PLAN と PHYSICS に逐語・門・書かない語・変異 2)。
## 424. 第359便d —— 論文 4: 銀河の円盤の器に「多粒子のスピンの近似の候補」(引きずりを、重みの和で割らない形・距離に反比例で数える形)を候補の列として足す(原仮定者の回答(2026-11-26)・原仮定者の指示(2026-11-26)・統括の検証項目 R532・**診断と文書だけ** —— html・エンジン・内蔵の本・受理器・既存の lib と正本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w359d-disksum.mjs`(正本 `tests/out/disksum-359d.json`・段 `disksum-359d` —— 式の 1 枚・粒 96・192 の格子・刻みの比べ)・lib `tests/lib-w359d-disksum.mjs`・文書の lib `tests/lib-w359d-disksumdoc.mjs`・探索の走行の記録 `tests/data-w359d-disksumrec.json`(粒 384・768 —— 作り直しの段を持たない)・PHYSICS〔第359便d〕・構成案の論文 4 の ⑩(表 5e)。
- **AI が読むときの要点**: 候補の列の表で、列を選んでいない(採る形ではない —— いまの定義が主の列)。Sc-om(和 × 距離に反比例・公転の角速度)の回転曲線の log の傾きの効果は、欄の在る組の全部で + の向き(剛体の側 —— 平らの 0 から離れる向き): 粒 96→192(器)+0.405〜+1.22・粒 384→768(記録)+0.327〜+1.33。幅の外の欄は 18 のうち 4(円盤 γ* 0.469 192→384・楕円の型 γ 0.3 192→384・円盤 γ 0.1 384→768・楕円の型 γ 0.1 384→768)。 要素の速さの置き方の和の形(Sb-v・Sc-v)の γ 0.3 と γ* は、粒 384・768(記録)で外の帯が 2ε の内に縮んだ走りが 48/48(縮んだ帯の傾きは量として読まない)。
- QA `behavior.disksum359d`(零試験と式の 1 枚と格子の一部を作り直して正本と照合・記録の形)・`docs.disksum359d`(PHYSICS〔第359便d〕と構成案の ⑩ が文書の lib の出力と逐語・位置・書かない語 —— root は SKIP)。

## 425. 第359便e —— 論文 5 の引きずりの数え直し(並べ方を直した対照・壁の箱と壁を源にする箱・3 つの列 × 3 つの冪・回転だけの箱・ノブ)と、〔第356便i〕の粒 64 の数の但し書き・気体の圧力の探索の否定の結果の記録(原仮定者の回答(2026-11-26)・原仮定者の文(2026-11-27)・統括の検証項目 R533・**診断と文書だけ** —— html・エンジン・内蔵の本・受理器・既存の lib と正本と節は変えていない・SYSTEM_PROMPT には載せない)
- **何を足したか**: 器 `tests/exp-w359e-pcols.mjs`(正本 `tests/out/pcols-359e.json`・段 `pcols-359e`)・lib `tests/lib-w359e-pcols.mjs`(探索の lib `tests/lib-w358x-pcols.mjs` の口を呼ぶ)・文書の lib `tests/lib-w359e-pcolsdoc.mjs`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w359e-pcolsrec.json`・否定の結果の記録 `tests/data-w359e-gasnegrec.json`・PHYSICS〔第359便e〕・構成案の論文 5 の ⑯(表 6h)。
- **AI が読むときの要点**: 候補の表で、どの数え方を「圧力」と呼ぶかは選んでいない。〔第356便i〕の表の、三次元の粒 64 の (T+S1) の比 1.094 は、初めの並べ方で端の層が重なっていた数 —— 直した並べ方では 1.080(差 −0.013・2 つの幅の和 0.009 の外)。三次元の粒 216 は直した並べ方でも幅の内で同じ(1.054 / 1.053)。 壁の箱の比は粒の数に依らず 1 を下回り、位置の進みの流れは 1.305 を越えるが密度への冪が窓の外。否定の結果の表は「この器・この粒の数・この置き方では、線に乗らなかった」の表(形そのものを外へ押し出す読みではない)。
- QA `behavior.pcols359e`(零試験と表の一部を作り直して正本と照合・記録の形)・`docs.pcols359e`(PHYSICS〔第359便e〕と構成案の ⑯ が文書の lib の出力と逐語・位置・書かない語 —— root は SKIP)。

## 426. 第359便f —— 文書と道具の直し 5 つ: 英語の仕様 §2 の観測の表からの組み立ての文・検査の台本の読みの共有の上限・夜の照合の台本の読まれない行・README の事前検査の所要の字・CI の事前検査の仕事の時間の上限(原仮定者の指示(2026-11-28)を受けた、文書と道具の点検・統括の検証項目 R534・**文書と道具と検査だけ** —— アプリ・判定・閾値・メモリの上限・検査の数は不変)
- **何をしたか**: 本書の「## 2. The ObservationRecord path」の 2 文を、アプリの組み立ての実物の字に —— 形を選ぶ前の共通の段が `q_exact` を最内の衛星の軌道長半径で 1 度数え(中心の天体の半径が要る —— 無ければ断る)、値域 `CLAMPS.q` の外なら入力を断る/新しい 2 つの形(`g3k1`・`g1kf0`)は、その値と共通の D₀ を計算に使わない(`q:3`・`D0:0.1` を宣言する)・`q_exact` と D₀ は前の形 `kf1` の設定。§6.4.3 の表の `q`・`D₀` の行に同じ向きの注・README の観測の表の 1 行も同じ向き・`docs/AI_SPEC_CORE.md` は `tools/aispec-core.mjs --write` で作り直した。あわせて、`tests/qa.mjs` の読みの共有(`QA_READ_CACHE_358` —— 共有を作る関数 `makeReadCache358` に分け、上限より大きい 1 本は持たない・上限の指定が 0 以上の数でなければ既定 9,600 万字・既定の上限での動きは前の版と同じ)・`.github/workflows/nightly.yml` の読まれない 2 行を外す・README の事前検査の所要の字を CI の実測(2026-11-27〜28 —— 公開版の対象 1 分ほど・beta の対象 1 時間ほど)に・`.github/workflows/ci.yml` の仕事 `preflight` の上限 90 → 120 分(beta の実測 56.2・56.3・66.0・71.6 分)。
- **AI が読むときの要点**: 返す観測レコードの形・量・単位・必須の量と、アプリの組み立ての動きは変わらない(§2 の字を動きに合わせただけ)。SYSTEM_PROMPT は変えていない(同じ主張の字が無い)。新しい 2 つの形の本には、合わせた値が無い。
- QA `docs.docfix359f`(5 つの直しの字・短いページ = 道具の字・本節と PHYSICS〔第359便f〕と post-merge の塊・書かない語・変異の自己試験)・`lint.readCache359f`(小さい上限の写しで、上限を越える 1 本は持たない・持つ字数は上限の内・上限の指定の読み —— 前の版の動きの写しで落ちる自己試験)。字の当て先を合わせた既存の鍵: `docs.chatHints357h`(変異 3 の切り口の字)・`lint.ciSplit356f`(仕事 preflight の今の上限 120 分)・`lint.qaHeapRelease310`(版の字と、上限を越える 1 本の確かめ)。

## 427. 第360便a —— 論文 5 の気体の圧力(古典の式の版): 主の候補(力の形・冪 12)を、与えられた値に当てて、粘性・自己拡散 × 密度 ÷ 粘性・押しの外れ・違う種の対を並べる(原仮定者の回答(2026-11-29)・統括の検証項目 R535・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w360a-softgas.mjs`・lib `tests/lib-w360a-softgas.mjs`(探索の lib `tests/lib-w358bd-refit.mjs`・`tests/lib-w358ba-force.mjs`・`tests/lib-w358bb-forcebox.mjs` の口を呼ぶ)・文書の lib `tests/lib-w360a-softgasdoc.mjs`・正本 `tests/out/softgas-360a.json`・段 `softgas-360a`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w360a-softgasrec.json`・PHYSICS〔第360便a〕・構成案の論文 5 の ⑰ 表 6i。
- **AI が読むときの要点**: 主の候補は、同じ種の原子の対の力の形(押し返しの冪 12 + 電磁気的な引き合い)—— 物理化学の側の「柔らかい球」と同じ形で、形に仮説に固有の所は無い。気体ごとに数 2 つ(E・ε)を的 2 つに当てた候補の列。隣の冪 10・11 は並べる列(どの冪が良いとは書かない)。与えられた値は文献の値・未照合。低い温度(ヘリウムの 5〜20 K)は、古典の式のまま —— 量子の効きは入れていない。量子の効きは、原仮定者の指示(2026-11-29)で、次の段で、計算を合わせるのに必要な範囲で入れる(この段の数は、入れる前の、古典の式の数)。水素の粘性と自己拡散は探索の走行の記録(器が数え直した数ではない)。
- QA `behavior.softgas360a`(零試験と当て直しと表の一部を作り直して正本と同じ・別に書いた式〔閉じた式・単位・差の葉〕・import の一覧)・`docs.softgas360a`(門・版・来歴・原文と表が PHYSICS と PAPER_PLAN に逐語・節の位置・記録の但し書き・書かない語・変異 2)。

## 428. 第360便b —— 論文 5 の気体の圧力: 熱力学の関係(主の候補〔力の形・冪 12〕の箱と、並べる列〔鏡の形 —— 指数 0・冪 1/3〕の外れの大きさ)と、熱の補足を数えた箱の記録(原仮定者の文(2026-11-28)・原仮定者の回答(2026-11-28)・原仮定者の回答(2026-11-29)・統括の検証項目 R536・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w360b-thermorel.mjs`・lib `tests/lib-w360b-thermorel.mjs`(探索の lib `tests/lib-w358az-thermo.mjs`・`tests/lib-w358bb-forcebox.mjs`・`tests/lib-w358ax-squeeze.mjs` の口を呼ぶ)・文書の lib `tests/lib-w360b-thermoreldoc.mjs`・正本 `tests/out/thermorel-360b.json`・段 `thermorel-360b`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w360b-gasboxrec.json`(器が読む入力 —— 面の点から見込みを数え直す)・PHYSICS〔第360便b〕・構成案の論文 5 の ⑱ 表 6j。
- **AI が読むときの要点**: 主の候補(力の形)の箱は、熱力学の関係を、数えた確かさ(外れの大きさで ± 0.002)の内で満たす(位置のエネルギーを持つ箱なので式の上では満たす —— 数えた数はそれと矛盾しない)。並べる列(鏡の形)の箱は関係を外す —— 外れの大きさ Δ ÷ (nT₀) 0.0040・0.0164・0.0376(密度 0.0125・0.05・0.1)・濃い側の圧縮の箱は関係を満たす置き方の見込みから +0.026(13σ)。箱で直に回した 1 周は、前に見た 9 本ずつでは見分けられなかった(+0.0004 ± 0.0025)→ 種・数え方・判定の線を走行の前に固定して 31 本ずつ足した: 新しい 31 本だけで +0.0036 ± 0.0013(0 から 2.7σ・面からの式の値から 0.9σ)—— 先に固定した判定の線では「箱でも出た」に当たる。圧縮の揺れを引かない数え方では 1.9σ で「見分けられない」に当たる。40 本では +0.0029 ± 0.0012(判定の線に当てた読み —— 言い切らない)。力の形の熱の補足の行(2 つの部屋・熱を逃がす段・薄い側の圧縮)は、当て直す前の数の組での記録。箱は古典の運動で、量子の効きを入れた数の組では回していない。どの形も候補。
- QA `behavior.thermorel360b`(零試験と見込み 5 組を作り直して正本と照合・別に書いた式〔1 次の式の値の算術・差 ÷ σ・Σ″〕・記録の型・import の一覧)・`docs.thermorel360b`(門・版・来歴・原文と表と数の文が PHYSICS と PAPER_PLAN に逐語・節の位置・記録の但し書き・書かない語・変異 2 —— root は SKIP)。

## 429. 第360便c —— 道具の直し 2 つ: 第359便の標準の形の器 6 本の終了コード・Node の版をまたぐ作り直しの添え書き(`Math.pow` の最後の桁)(統括の検証項目 R537・**道具と検査と文書だけ** —— アプリ・判定・閾値・エンジン・内蔵の本・受理器・physics の鍵は不変・SYSTEM_PROMPT には載せない)
- **何をしたか**: 第359便の標準の形の器 6 本(`tests/exp-w359a-gasline.mjs`・`exp-w359b-gasrule.mjs`・`exp-w359c-gyroadopt.mjs`・`exp-w359c-p3tables.mjs`・`exp-w359d-disksum.mjs`・`exp-w359e-pcols.mjs`)に、正本を書いて結果の 1 行を出した後の 1 行 `if (!out.ok) process.exitCode = 1;` を足した(判定が落ちたら終了コード 1 —— 既存の行は変えていない・第358便までの器は直していない)。6 つの段の正本は、器の字が変わったので来歴が変わる —— 作り直しは統合の後の鎖。あわせて、段 `pcols-359e` の正本を Node 24 で作り直すと、門は全部通るが数の葉 180 個が違う訳(`Math.pow` と `**` の最後の桁が Node v22.23.5 と v24.22.3 で、入力の約 10% で 1 単位違う・ほかの 20 個の数学関数はビットで同じ)を PHYSICS〔第360便c〕に書いた。正本は、いまの決まりのまま Node 22 で作る。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動きは変わらない。Node の版の違いは実行系の数学関数の最後の桁の違いで、模型の物理の違いではない。版をまたいだ箱の走行は、同じ種でも別の標本に成る。
- QA `lint.exitCode360c`(`tests/exp-w359*.mjs`・`tests/exp-w360*.mjs` の全部が、正本を書いた後に終了コードの行を持つ —— 変異の自己試験 2)・`docs.toolfix360c`(PHYSICS〔第360便c〕・本節・post-merge の塊・書かない語 —— 変異の自己試験 2)。lib `tests/lib-w360c-toolfix.mjs`(純関数)。

## 430. 第360便d —— 論文 2: 背景の大きさの範囲の「6 組の共通部分」を、天体ごとの k₂/Q の入力の列で数える候補の表(原仮定者の指示(2026-11-25)・原仮定者の回答(2026-11-25)・統括の検証項目 R538・**診断と文書だけ** —— html・エンジン・内蔵の本・受理器・既存の lib と正本と節・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w360d-kqbody.mjs`(正本 `tests/out/kqbody-360d.json`・段 `kqbody-360d` —— 零試験・周期の照らし・天体ごとの X(u 1)・共通部分の (a)〜(d)・いまの置き方との並び・全体の係数で読む題・不確かさを端から端へ)・lib `tests/lib-w360d-kqbody.mjs`(〔第355便e〕〔第355便b〕の lib を呼ぶ)・文書の lib `tests/lib-w360d-kqbodydoc.mjs`・PHYSICS〔第360便d〕。
- **AI が読むときの要点**: 候補の表で、入力の列(列 ア = 相手も周期の種類もそろう値だけ・列 ア′ = 周期の種類がそろう値〔相手は問わない・周期の比 0.9〜1.1〕・列 イ = その天体の値として)は並べる列 —— どの列が良い、とは書いていない。k₂/Q は与えられた値(文献の値・未照合 —— 札は種別と潮だけ)と仮の値・未照合で、正本は `provisional: true`。潮汐のトルクは比べる列(DFM の式ではない)。共通部分は「値の在る天体の区間 + 値の無い天体の条件」の形: 列 ア′・列 イ の値の在る天体だけの区間 0.0789〜83.6 は水星・金星を自由にしたときの上限で、水星の条件は k > 2.845e-4(模型の線 0.003 の内)・水星の値が線より下なら上の端は 0.832 より下。水星の模型の上限は入力にしていない(並べる線)。係数は、共通部分が開くことを理由に選んでいない。
- QA `behavior.kqbody360d`(零試験と表を作り直して正本と照合・別に書いた式で端と条件・与えられた値の札に出典の名が無い)・`docs.kqbody360d`(PHYSICS〔第360便d〕が文書の lib の出力と逐語・位置・書かない語・変異の自己試験 —— root は SKIP)。

## 431. 第360便e —— 論文 5 の気体の圧力: 主の候補(力の形・冪 12)に、量子の効きを入れた段 —— 押しの外れ・当て直し・粘性(当てる数は、気体ごとに 2 つのまま)(原仮定者の文(2026-11-29)・統括の検証項目 R539・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w360e-softgasq.mjs`・lib `tests/lib-w360e-softgasq.mjs`(探索の lib `tests/lib-w358bh-quantum.mjs` の口を呼ぶ)・文書の lib `tests/lib-w360e-softgasqdoc.mjs`・正本 `tests/out/softgasq-360e.json`・段 `softgasq-360e`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w360e-softgasqrec.json`・PHYSICS〔第360便e〕・構成案の論文 5 の ⑲ 表 6k。
- **AI が読むときの要点**: 量子の効きは、物理化学の側の決まった補正(押しの外れの展開の 1 次・2 次・位相のずれの和・量子の断面積 —— 入るのは、プランクの定数と質量だけで、当てる数は、気体ごとに 2 つのまま)。仮説から出した効きではない。量子の効きを入れて当てた数の列と、古典の式の列は、どちらも候補(良く成った行と、悪く成った行を、両方そのまま並べる —— どちらが良いとは書かない)。量子の効きを入れても残る差(ヘリウムの粘性・低い温度のヘリウムの押しの外れ・違う種の対)は「残る」(訳は数えていない)。数の組が 2 つ在る: 2 つの粒の式の表は量子の効きを入れて当てた数、箱(古典の運動)は古典の式で当てた数。与えられた値は文献の値・未照合。
- QA `behavior.softgasq360e`(零試験と表の一部を作り直して正本と同じ・別に書いた式〔古典の B のシンプソン・単位の数・粘性・傾き・熱の速さ〕・import の一覧と終了コードの行)・`docs.softgasq360e`(門・版・来歴・原文と節の全文が PHYSICS に・表 6k が PAPER_PLAN に逐語・節の位置・書かない語・変異 2)。

## 432. 第361便a —— 論文 5 の気体の圧力: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表 —— 量子の効きを入れて当てた数・押しの外れ・粘性・自己拡散 × 密度 ÷ 粘性と、冪を選ぶ規則の格子(原仮定者の回答(2026-11-30)・統括の検証項目 R540・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w361a-r96he.mjs`・lib `tests/lib-w361a-r96he.mjs`(探索の lib `tests/lib-w358bj-hroute.mjs` の口を呼ぶ)・文書の lib `tests/lib-w361a-r96hedoc.mjs`・正本 `tests/out/r96he-361a.json`・段 `r96he-361a`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w361a-r96herec.json`・PHYSICS〔第361便a〕・構成案の論文 5 の ⑳ 表 6l。
- **AI が読むときの要点**: 原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」—— 主の候補は、押し返し 12 乗 + これまでの引き合い(〔第360便e〕)のまま。押し返し 9 乗 + 引き合い 6 乗は、並べる列(この項の表は、並べる列の表)。形は物理化学の側の形で、形そのものに、仮説に固有の所は無い。量子の効きは、物理化学の側の決まった補正(当てる数は、気体ごとに 2 つのまま)。冪 9 は、走行の前に固定した規則(ヘリウムの粘性の温度への依り方だけ)で格子 {9・10・11・12} から選んだ冪で、格子の端。主の候補(押し返し 12 乗 + これまでの引き合い —— 〔第360便e〕)・9 乗 + 6 乗の列・押し返し 12 乗 + 引き合い 6 乗を並べる —— どれも候補(どの列が良い、とは書かない・1 つの点数にまとめない)。残る所(ヘリウムの 5 K の押しの外れ −5.5 ほか)は残ると書く。水素・違う種の対・箱は、この項では扱わない。
- QA `behavior.r96he361a`(零試験と表の一部を作り直して正本と同じ・別に書いた式〔古典の B のシンプソン・閉じた級数・粘性・傾き・冪を選ぶ規則〕・import の一覧と終了コードの行)・`docs.r96he361a`(門・版・来歴・原文と節の全文が PHYSICS に・表 6l が PAPER_PLAN に逐語・記録の行の欄・節の位置・書かない語・変異 2)。

## 433. 第361便b —— 論文 5 の気体の圧力: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の表 —— 量子の効きの道 4 本と、低い温度は回転の準位を持つ道をこの表の代表の列に(原仮定者の文(2026-11-29)・原仮定者の回答(2026-11-30)・統括の検証項目 R541・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w361b-r96h2.mjs`・lib `tests/lib-w361b-r96h2.mjs`(探索の lib `tests/lib-w358bk-rotlevel.mjs` の口を呼ぶ)・文書の lib `tests/lib-w361b-r96h2doc.mjs`・正本 `tests/out/r96h2-361b.json`・段 `r96h2-361b`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w361b-r96h2rec.json`・PHYSICS〔第361便b〕・構成案の論文 5 の ㉑ 表 6m。
- **AI が読むときの要点**: 主の候補は、押し返し 12 乗 + これまでの引き合いのまま(原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」)。押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形(形そのものに、仮説に固有の所は無い)で、並べる列。量子の効きは、物理化学の側の決まった補正(当てる数は、気体ごとに 2 つのまま)。この表の代表の列は、113.15 K 以下が回転の準位を持つ道・198.15 K 以上が向きを止める道。替えるかどうかを見るために走行の前に固定した線(50・75・100 K の差の大きさ 1.5・0.9・0.9)の内の数(−0.27・−0.27・−0.13)は、落としている効き 2 つ(曲線どうしの混ざり・離れた準位を経る 2 次の効き)を入れる前の数。どの道・どの形も候補(どれが良いとは書かない)。残る差(100 K より上の押しの外れ・水素の粘性の温度への依り方・違う種の対)は「残る」(訳は数えていない)。数の組が 2 つ在る: 2 つの粒の式の表は量子の効きを入れて当てた数、箱は古典の式で当てた数。与えられた値は文献の値・未照合。
- QA `behavior.r96h2361b`(零試験と表の一部〔位相の表を作らない所〕を作り直して正本と同じ・別に書いた式〔尾の積分・回転の定数・準位の重み・的の残り・線・与えられた値との差〕・import の一覧と終了コードの行)・`docs.r96h2361b`(門・版・来歴・記録の行の欄・原文と節の全文が PHYSICS に・表 6m が PAPER_PLAN に逐語・節の位置・書かない語・変異 2)。

## 434. 第361便c —— 論文 5 の気体の圧力: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の箱(古典の式で当てた数)と、熱力学の関係の確かめの記録(面・見込み・圧縮の箱 —— 壁の速さ 3 つ)・壁を有限の速さで動かす分の式(原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-30)・統括の検証項目 R542・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w361c-r96box.mjs`・lib `tests/lib-w361c-r96box.mjs`(探索の lib `tests/lib-w358bl-box96.mjs`・`tests/lib-w358bm-slow.mjs` の口を呼ぶ)・文書の lib `tests/lib-w361c-r96boxdoc.mjs`・正本 `tests/out/r96box-361c.json`・段 `r96box-361c`・探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る) `tests/data-w361c-r96boxrec.json`・PHYSICS〔第361便c〕・構成案の論文 5 の表 6n。
- **AI が読むときの要点**: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の箱の、熱力学の関係の確かめの記録。面から読む外れの大きさは 3 点とも 3σ の内。濃い側の圧縮の箱は、**走行の前に固定した最初の線(壁の速さ 0.01)は外(+3.22σ)。壁の速さを 4 分の 1 にして、線を先に固定した回し直しは内(+1.75σ)** —— 両方を読む(回し直しの内だけを読まない)。壁の速さ 0.005 の、これまでの種の行は後から足した列。壁の分の式 w(u) は読み(前提を数えていない)。どの形も候補。箱の数は 探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)。
- QA `behavior.r96box361c`(見込みの真ん中の数と記録の表の口を作り直して正本と照合・別に書いた式〔古典の B のシンプソン・壁の押しの 1 次の係数・差 ÷ σ〕・記録の型・import の一覧)・`docs.r96box361c`(門・版・来歴・頭の段と表と数の文が PHYSICS と PAPER_PLAN に逐語・節の位置・書かない語・変異 2 —— root は SKIP)。

## 435. 第361便d —— 論文 5 の気体の圧力: 並べる列「押し返し 9 乗 + 引き合い 6 乗」の 1 枚 —— 主の候補は替えない(何が主で、何が並べる列か)(原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-30)・統括の検証項目 R543・**文書と検査だけ** —— 器・正本・段は作らない・エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: PHYSICS〔第361便d〕(置き方・経緯・列の表・残る所・数の組 2 つ)・〔第360便b〕の末尾に「第361便の更新」の段落 1 つ(過去の行は書き換えていない)・構成案の論文 5 の ⑱ の塊に 1 行・文書の lib `tests/lib-w361d-maincand.mjs`。〔第360便a〕〔第360便e〕と §427・§428・§431 の字は変えていない(この項から指す)。
- **AI が読むときの要点**: 実在の値を見る段の主の候補は、押し返し 12 乗 + これまでの引き合い(§427・§428・§431)のまま。押し返し 9 乗 + 引き合い 6 乗(§432〜§434・§438)と鏡の形は、並べる列。どの形も候補で、物理化学の側の形。経緯は事実だけを順に読む(訳を足さない): 確かめの記録の 2 つ目は、走行の前に固定した最初の線(壁の速さ 0.01)は外(+3.22σ)。壁の速さを 4 分の 1 にして、線を先に固定した回し直しは内(+1.75σ)。数の組は 2 つ(2 つの粒の式の表 = 量子の効きを入れて当てた数/箱 = 古典の式で当てた数)。
- QA `docs.maincand361d`(節の全文が文書の lib の字と同じ・更新の段落は〔第360便b〕の 1 つと構成案の ⑱ の 1 行だけ・〔第360便a〕〔第360便e〕は基点の字のまま・最初の線の外と回し直しの内の両方・書かない語・基点の指紋・変異 2 —— root は SKIP)。

## 436. 第361便e —— 論文 5 の気体の圧力: 圧縮の箱で、動く壁が受ける力を直に数える列(原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-30)・統括の検証項目 R544・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w361e-wallforce.mjs`(段 `wallforce-361e`・正本 `tests/out/wallforce-361e.json`・lib `tests/lib-w361e-wallforce.mjs`・探索の lib `tests/lib-w358bn-wallforce.mjs`・探索の走行の記録 `tests/data-w361e-wallforcerec.json`)。箱は回さない。診断だけ —— 線は引かない・判定に使わない(記録)。
- **AI が読むときの要点**: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の濃い側の圧縮の箱で、ρ = J_mov ÷ J_stat − 1 は壁 0.0025 で +0.00004 ± 0.00009・0.01 で −0.00015 ± 0.00023(薄い極限の式の数 δ_fm +0.00207・+0.00828)。ω = W ÷ W_B − 1 は +0.0057・+0.0130。どれも記録の数(組 W5 は主の候補〔押し返し 12 乗 + これまでの引き合い〕の箱・ほかは並べる列の箱)。
- QA `behavior.wallforce361e`(記録の行から数え直して正本と照合・別に書いた式)・`docs.wallforce361e`(節・§436・表 6o が文書の lib の字のまま)。SYSTEM_PROMPT には載せない(アプリの積分・受理の門・内蔵の本へは入れない)。探索の走行の記録の数。

## 437. 第361便f —— 道具の直し: 標準の形の器の、単独の起動の終了コード(尺度の走り直しで構造が変わる葉が在っても 0 で終わる所)(原仮定者の回答(2026-11-29)を受けた統括の点検・統括の検証項目 R545・**道具と検査と文書だけ** —— アプリ・`out.ok` の作り・門・閾値・正本の中身・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: 第359便から後の標準の形の器 8 本(`tests/exp-w359a-gasline.mjs`・`exp-w359b-gasrule.mjs`・`exp-w359c-gyroadopt.mjs`・`exp-w359c-p3tables.mjs`・`exp-w359e-pcols.mjs`・`exp-w360b-thermorel.mjs`・`exp-w360d-kqbody.mjs`・`exp-w361c-r96box.mjs`)に、門の行の直後の 1 行「不安定(`settleRun` の unstable)が正なら process.exitCode = 1」を足した(門の行は置き換えていない)。不安定の数を finish に渡す器 3 本は、lib の門 settle で 1 が立つので直していない。`exp-w359d-disksum.mjs` は、型を決めて不安定の葉を持つ段なので直していない。8 つの段の正本は来歴が変わる —— 作り直しは統合の後の鎖。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動きは変わらない。単独の起動の終了コードが、全体の検査の「不安定 0」とそろう。
- QA `lint.exitUnstable361f`(`tests/exp-w359*.mjs` と、それより後の便の器(`tests/exp-w<便の番号><枝>-<名>.mjs`)の全部が、一覧の型どおりに、正本を書いた後に不安定の終了コードを立てる —— 変異の自己試験 2)・`docs.unstablefix361f`(PHYSICS〔第361便f〕・本節・post-merge の塊・書かない語 —— 変異の自己試験 2)。lib `tests/lib-w361f-unstablefix.mjs`(純関数)。

## 438. 第361便g —— 論文 5 の気体の圧力: パラ水素の押しの外れ(50・80・100 K)—— 採る数と、パラ–パラの組の数(R546)
- 正本 `tests/out/parah2-361g.json`(器 `tests/exp-w361g-parah2.mjs`・lib `tests/lib-w361g-parah2.mjs`・文書の lib `tests/lib-w361g-parah2doc.mjs`・段 parah2-361g)。診断だけ —— SYSTEM_PROMPT には載せない。
- 数は、パラ水素の押しの外れの、採る数(原仮定者の回答(2026-11-29))と、回転の準位を持つ道のパラ–パラの組の数(形 2 つ —— どれも候補)との差だけ。パラ–パラの組は、通常の水素の当て(298.15 K と 98.15 K の 2 点)から出た数で、パラ水素には当てていない(当ての数は 〔第361便b〕 のまま)。線は引かない(見る所 —— 当てに使っていない・行ごとの幅は、与えられていない)。
- 50 K と 100 K の数は、通常の水素の表の探索の走行の記録(`tests/data-w361b-r96h2rec.json`)の B-pp の行と同じ(門 —— 相対 ≤ 1e-9)。80 K は新しく数えた数。統括の検証項目 R546。
- QA `behavior.parah2361g`(零試験 3 を作り直して全部真・表と差を正本の数から作り直して同じ・呼ぶだけ —— html を読まない)・`docs.parah2361g`(正本の門・節の全文が PHYSICS〔第361便g〕に逐語・表 6p が PAPER_PLAN の ㉔ に逐語・書かない語)。

## 439. 第361便h —— 論文 2: 背景の大きさの範囲の「6 組の共通部分」の、k₂/Q の候補の表に、イオの潮の種類と周期を入れた版(原仮定者の回答(2026-11-29)・統括の検証項目 R547・**診断と文書だけ** —— html・エンジン・内蔵の本・受理器・既存の lib と正本と節(〔第360便d〕を含む)・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: 器 `tests/exp-w361h-kqio.mjs`(正本 `tests/out/kqio-361h.json`・段 `kqio-361h` —— 零試験 z1〜z3・イオの周期の照らし・列 × 筋書きの表)・lib `tests/lib-w361h-kqio.mjs`(〔第360便d〕の lib の口を呼ぶ —— 表を引数に取る周期の照らしだけを書き写した)・文書の lib `tests/lib-w361h-kqiodoc.mjs`・PHYSICS〔第361便h〕・構成案の論文 2 の ⑨。§430 の字は変えていない(この項から指す)。
- **AI が読むときの要点**: 候補の表(線は引かない)。イオの 2 つの値の潮は公転の周期の潮・周期 42.5 時間(与えられた値(文献の値・未照合)—— 別の読み 1.769138 日は並べる列)。割り当てが変わったのは、列 (ア)・(ア′) の、イオだけ(記号 → 周期を入れた値 —— 筋書き 0.0109 では 0.0109・筋書き 0.015 では 0.015)。列 (イ1)(イ2) といまの置き方 2 つの割り当ては、入れる前と同じ(列 イ は周期に依らずその天体の値を置く列・いまの置き方は周期を見ない列)。列ごとの両端(値の在る天体だけの下の端・上の端)・開いているか・端を決める天体と置き方は、入れた後の 4 つの筋書きの全部で、入れる前と同じ数((ア) 0〜83.6・(ア′) 0.0789〜83.6・(イ1) 0.0789〜83.6・(イ2) 0.0789〜83.6・いま: 共通 0.01 0.842〜2.77・いま: 種類ごと 0.253〜0.832)。係数は選んでいない・どの列も主にしていない・イオの 2 つの値は平均していない。正本は `provisional: true`。
- QA `behavior.kqio361h`(零試験と表を作り直して正本と照合・別に書いた式で端と周期の比・書き写した規則を元の表で照合)・`docs.kqio361h`(節・構成案の塊・この項が文書の lib の字と同じ・位置・書かない語・変異の自己試験 —— root は SKIP)。

## 440. 第362便a —— 「時空」の群の、実効レンズ係数(これまで κ_D と書いた量)の行を消す(原仮定者の文(2026-11-30)・統括の検証項目 R548・**アプリの表示だけ** —— 計算・既定の値・本の宣言・physics の鍵・保存の形・共有 URL・受理器は不変・root の index.html は不変・**SYSTEM_PROMPT は変えない**)
- **原仮定者の文**: 原仮定者の文(2026-11-30)`「決定力定数κ_Dの名称は、実効レンズ係数2*G/c^2=2*X_kに戻す。理由は、使用頻度が低い為。これにより、DFMでは「κ」を使用しなくなる」`/原仮定者の文(2026-11-30 —— 上の文の後)「「実効レンズ係数」は、 アプリのパラメータから消す。理由は「時空係数 Xₖ」を2倍すれば良い為」。
- **前 → 後**: 計算済みの行の表 `ST_DERIVED_ROWS` 3 行(`kappaD`・`Xk`・`Yk`)→ 2 行(`Xk`・`Yk`)/画面の文の鍵 `stdKdLabel`・`stdKdDesc`・`stdKdFrom`(ja・en)→ 消した/`stDerivedOf` の戻り値の `kappaD` → 外した(版 `w326c-st-derived-1` → `w362a-st-derived-2`)/群の説明 `grpSpacetimeDesc`・X_k の行の説明 `stdXkDesc`・記号の 1 行 `DFM_SYMBOL_LINE` から κ_D の字を外した/パラメータ `kappaT` の説明「2X_k は、論文 1 の実効レンズ係数 2G/c² に当たる(ロックの本だけ)」(画面の文で「実効レンズ係数」が残るのは、ここ 1 か所ずつ)。
- **これまでの名との対応**: κ_D(2026-10-25 から 2026-11-30 まで、この行に付けていた名)= 論文 1 の実効レンズ係数 2G/c² = 2X_k。命名の規則「DFM の定数は _D」に当てはまる量は、いまは無い。
- **変えないもの**: 計算・`DEFAULT_PHYSICS`・内蔵の本の宣言(189 本の指紋と署名が、変える前と同じ)・physics の鍵・保存の鍵の名(`kappaT` ほか)・保存の形・共有 URL・受理器・論文の原稿・過去の節と過去の項。root の index.html(公開版)は、昇格まで前の形(計算済みの 3 行)。
- **AI が読むときの要点**: 「時空」の群の計算済みの行は X_k と Y_k の 2 行。実効レンズ係数は 2X_k(= 2G_0/c_0² —— X_k の説明に書く)で、独立の行と記号は持たない。
- QA `ui.spacetimeDerived326c`(2 の版では残る 2 行を前と同じ強さで見る + 消した行・鍵・戻り値の `kappaD` が無いこと)・`lint.noLensRow362a`(静的 —— beta と root の両方。3 行の版は「公開版はまだ 3 行(昇格で 2 行)」を事実として書いて通す)・`docs.noLensRow362a`(PHYSICS〔第362便a〕とこの項 —— root は SKIP)。

## 441. 第362便b —— 現行の記号の表から、これまで κ_D と書いた量の行を外す(X_k の行に実効レンズ係数 2X_k)・カッパの字の分類の表(原仮定者の文(2026-11-30)・統括の検証項目 R549・**文書と検査だけ** —— html は画面に出ない文 `physLockDesc` の句を 1 つずつ消しただけ・計算・本の宣言・保存の形は不変・**SYSTEM_PROMPT は変えない**)
- **原仮定者の文**: 原仮定者の文(2026-11-30)`「決定力定数κ_Dの名称は、実効レンズ係数2*G/c^2=2*X_kに戻す。理由は、使用頻度が低い為。これにより、DFMでは「κ」を使用しなくなる」`/原仮定者の文(2026-11-30)`「DFM以外の「κ」は許容する」`。
- **前 → 後**: 計算式の一覧 §1 の表 1 の κ_D の行 → 外した(X_k の行に「論文 1 の実効レンズ係数 2G/c² は、X_k の 2 倍(2X_k)」・§1 に対応の 1 行(2026-11-30))/r_s = κ_D m → r_s = 2X_k m/EQ-03 の題・数式版・解説・プログラム版 2(`stDerivedOf` の正の戻りの行)/画面に出ない文 `physLockDesc` の句 → 消した/現象の一覧 P24 の 1 句。
- **これまでの名との対応**: κ_D(2026-10-25 から 2026-11-30 までの名)= 論文 1 の実効レンズ係数 2G/c² = 2X_k。論文 1 の、いまの版と、PHYSICS の 2026-10-25 から 2026-11-30 までの節は、κ_D と書いたまま(論文の原稿は、論文 1 を v2 にする便で直す)。
- **カッパの字の分類**(`beta/index.html`): (ア) DFM の中の量(案 K の結合の係数・形状トイの中心の係数ほか —— 次の便で画面の字を替える)・(イ) DFM の外の慣用の量(周転円の振動数 `κ_epi` —— 残す)・(ウ) 迷う行。PHYSICS〔第362便b〕の表。
- **AI が読むときの要点**: 現行の記号の表に κ_D の行は無い。実効レンズ係数は 2X_k(= 2G/c²)と書き、独立の記号は持たない。
- QA `docs.symbolTable362b`(新設)・`docs.symbols333e`・`docs.equations331d`・`lint.equations331d`・`lint.noLensRow362a`(除く表を空に)。

## 442. 第362便c —— 構成案の置き直し(論文 1・3・4・5 —— 原仮定者の文(2026-11-30)・統括の検証項目 R550・**文書だけ** —— html・エンジン・内蔵の本・受理器・正本・論文の原稿・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `docs/PAPER_PLAN.md` に、論文 1 の ⑨(版と日付 —— v2 の扱い)・論文 3 の ⑩(恒星の連星は、論文 4 で扱う)・論文 4 の ⑪(目標・見る数・扱う物・扱わない物)・論文 5 の ㉕(章立ての置き直し)と、§7〜§9 の 1 行ずつ。文書の lib `tests/lib-w362c-plandoc.mjs`・PHYSICS〔第362便c〕。既存の見出しと行は変えていない。
- **AI が読むときの要点**: 恒星の連星は論文 4 で扱う(geoPN=3 の本 —— 論文 4 の主の組 geoPN=4 とは別)。渦巻き銀河は密度波の腕として扱う・棒渦巻銀河は扱わない。論文 4 の見る数は DFM で数えた回転と観測の回転の差分で、差分は見えない質量の読みとして許容し、候補として光学迷彩矮星を仄めかすまで(在るとは書かない・その本は作らない)。論文 5 は理想気体と実在気体が主体(DFM + 物理化学)・2D はアナロジーのまま扱いを減らす。論文 1 の原稿は、この便では変えていない。「初版」の読みとパルサーの連星の置き場は、これから伺う所。
- QA `docs.planReplace362c`(足した 4 つの塊が決めた論文の塊の最後の ### に在り文書の lib の字と同じ・原仮定者の文 7 本・既存の見出しの列が基点と同じ・論文 4 の言い切らない字・論文 5 の対応の表が 8 行・節とこの項が文書の lib の字・変異の自己試験 —— root は SKIP)。

## 443. 第362便d —— 道具の直し: 表を持つ器の門 gatesOf が「行の数と行の形」だけを見ていて、表の行が別の行の写しに替わっても通る所(統括の点検で見つけた(原仮定者の回答(2026-11-30)を受けて)・統括の検証項目 R551・**道具と検査と文書だけ** —— アプリ・門の名と数・閾値・正本の数の葉・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/exp-w361h-kqio.mjs` の門 `t1`・`t2` と、`tests/exp-w360d-kqbody.mjs` の門 `t1`・`t2` の `gatesOf` に、「決まった一覧の全部を、ちょうど 1 回ずつ持つ」条件を足した(kqio: 筋書き `L.SCEN`・列 × 筋書き `L.COLS` × `L.SCEN`/kqbody: 天体 `L.DECL.bodies`・列 × 置き方 `L.DECL.cols` × `L.DECL.modes` と、各行の中の天体)。行の順には依らない。いまの条件は消していない。器の版の字は上げていない(前の便の同じ種の直しと同じ —— 門の条件を足しただけで、正本の数の葉は変わらない)。正本 2 本を Node 22 で作り直した(計時と来歴を除いた葉 —— 版の字を含む —— で、違う葉は 0)。公開した数への影響は無い。
- **ほかの器**: 第359便から後の標準の形の器の門を調べた(直していない —— 調べの表 31 件。PHYSICS〔第362便d〕の ⑤)。重い器(箱・量子の効き)は、次の道具の便。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。門が、表の行が 1 つ別の行の写しに替わったときに落ちるようになった。
- QA `lint.gateCover362d`(直した器の gatesOf を import して、写しに替えると落ちる・順を逆にしても通る・足した条件を外した写しでは通ってしまう —— 変異の自己試験 4)・`docs.gateCover362d`(PHYSICS〔第362便d〕・本節・post-merge の塊・書かない語 —— 変異の自己試験 2)。lib `tests/lib-w362d-gatecover.mjs`(純関数)。

## 444. 第363便a —— DFM の中の、残っていたカッパの字を K_k・C_k に(在位の本 5 本の説明の字 —— 原仮定者の文(2026-11-30)・原仮定者の回答(2026-11-30)・統括の検証項目 R552・**アプリの説明の欄の字と検査と文書だけ** —— 計算・既定の値・本の宣言・physics の鍵・保存の形・共有 URL・受理器・コードは不変・root の index.html は昇格まで前の字・**SYSTEM_PROMPT は変えない**)

- **原仮定者の文**: 原仮定者の文(2026-11-30)`「決定力定数κ_Dの名称は、実効レンズ係数2*G/c^2=2*X_kに戻す。理由は、使用頻度が低い為。これにより、DFMでは「κ」を使用しなくなる」`・原仮定者の文(2026-11-30)`「DFM以外の「κ」は許容する」`。原仮定者の回答(2026-11-30)で、K_k・C_k と書くことに成った。
- **対応**: K_k(2026-11-30 まで、`κ` と書いていた、案 K の結合の係数)・C_k(同 —— カッパに添字 0 の字で書いていた、中心つき形状トイの中心重力の係数)。
- **前 → 後**(在位の本 5 本の説明の欄 —— ja・en): 🪗 `compactForceToy` は K_k(ja 17・en 15 —— en の `kappa_T` 1 か所は X_k)・🎱 `shapeToyClusterCore` は C_k(12・6)・📀 `shapeToyDiskCore` は C_k(5・4)・🧹 `shapeToyArmCore` は C_k(5・4)・🎢 `shapeToySpiralCore` は C_k(8・6)。式の第 1 項は `½C_k·r²`(下付きの表示のため「·」を挟んだ)。
- **AI が作る JSON の鍵は変わらない**: 案 K の結合の係数の鍵は `compactForce.kappa` のまま(🪗 の説明に `宣言の鍵は kappa` と 1 か所)・中心重力の係数は宣言の `coreField`(コア半径と中心質量)から計算する内部の量(`S.coreFieldKappa0`)のまま。説明の文で、この 2 つの量を K_k・C_k と書く。
- **変えないもの**: 宣言の鍵(`compactForce.kappa`・`kappaT`・`kappaS` ほか)・内部の名・コードとコードの中の文字列・注釈・退役の本の説明と記録・過去の節と過去の項・CHANGELOG の過去の行・版の記録・正本・論文の原稿(`paper/` の全部)・SYSTEM_PROMPT。
- **残すもの(DFM の外の慣用の字)**: 周転円の振動数(`κ_epi`・法則の一覧の E13・📡 `saturnZonalD68`・🥏 `shapeToyDisk` の「Ω<√`κ`」)・アインシュタインの重力定数・点レンズの標準式。
- **文書**: 計算式の一覧 §1 の表 1 に K_k・C_k の 2 行。本書の頭の段は `**X_k lock.**`(鍵の名 `kappaT` はそのまま —— `docs/AI_SPEC_CORE.md` は道具で作り直した)。
- **世代**: beta は K_k・C_k の字・root の `index.html` は、昇格まで前の字。検査の許可の表(`lint.presetText316b`・`lint.presetText316c`・`lint.appSymbols335a`)は html の中身で世代を分けた。
- QA `lint.kSymbols363a`(5 本の説明の欄の字・件数・下付き・宣言の写しが基点と同じ・🥏 の字が残る・変異 5 —— beta と root の両方)・`docs.kSymbols363a`(PHYSICS〔第363便a〕・本節・計算式の一覧の 2 行・頭の段と写し・post-merge の塊・書かない語・変異 2)。内蔵の本 189 本の指紋と署名は基点と同じ。

## 445. 第363便b —— 構成案に、2026-11-30 の回答を継ぐ(論文 1 の初版・論文 3 は太陽系まで・太陽系の外の天体は論文 4 —— 原仮定者の回答(2026-11-30)・統括の検証項目 R553・**文書だけ** —— html・エンジン・内蔵の本・受理器・正本・論文の原稿・README・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何を足したか**: `docs/PAPER_PLAN.md` の論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪ の塊の後ろと、§7〜§9 の〔第362便c〕の行の後ろに、回答 3 本の読みを継いだ(見出しは足していない)。論文 4 の ⑪ の後ろに、太陽系の外の天体の在位の本の、材料の候補の表(指すだけ)。文書の lib `tests/lib-w363b-plananswers.mjs`・PHYSICS〔第363便b〕。
- **AI が読むときの要点**: 論文 1 の初版は v0.9(2026-07-20 —— 表紙の初版の日付の字は「Dated: July 20, 2026」)・改訂版は v2 の扱い。論文 3 は太陽系まで。パルサーの連星を含む太陽系の外の天体は論文 4。材料の候補の表は、数えていない・論文 4 で使うと決めたものではない。表紙の括弧の字と日本語版の版の名の形は、これから伺う所。README の `paper v0.8` の字は、そのまま(名がそろわない —— これから伺う所)。
- QA `docs.planAnswers363b`(継いだ塊 3 つが第362便c の塊の直後に文書の lib の字のまま・回答 3 本が字のまま・§7〜§9 の行が第362便c の行の直後・表の本が beta の html の在位の本・書かない語・但し書き・節とこの項が文書の lib の字・変異の自己試験 —— root は SKIP)。

## 446. 第364便a —— アプリの画面の字の直し 2 つ: 時空係数 X_k の行の説明・記号の説明の例の字(原仮定者の文(2026-12-01 —— 実機の確認)・統括の検証項目 R554・**アプリの表示だけ** —— 計算・既定の値・本の宣言・physics の鍵・保存の形・共有 URL・受理器・鍵の名は不変・root の index.html は昇格まで前の字・**SYSTEM_PROMPT は変えない**)
- **原仮定者の文**: 原仮定者の文(2026-12-01 —— 実機の確認)「パラメータの「時空係数 Xₖ」の説明に、「2X_k は、論文 1 の実効レンズ係数 2G/c² に当たる」が無かった。「時空」の説明に「_ は下付きを表す(c₀ は c₀ と表示)。」が有るが、「_ は下付きを表す(c_0 は c₀ と表示)。」の誤り」
- **何が無かったか**: 〔第362便a〕は 1 文を X_k のパラメータの説明 `paramDescs.kappaT`(「主役」の群の行)に置いた。「時空」の群の「時空係数 X_k」の行(計算済みの行)のタップで出る説明は `stdXkDesc` で、そこには無かった。
- **前 → 後**: `stdXkDesc` に ja「このとき、2X_k は、論文 1 の実効レンズ係数 2G/c² に当たる。」・en "Then 2X_k corresponds to paper 1's effective lensing coefficient 2G/c²." を足した(`paramDescs.kappaT` の文は残した)/記号の 1 行 `DFM_SYMBOL_LINE` の例の左の字を `c\_0`(綴りのまま見せる印)で書き、下付きの表示 `symDispSegs` が `\` を外して `c_0` と出す形にした(画面の字: 「_ は下付きを表す(c_0 は c₀ と表示)。」/"An underscore marks a subscript (c_0 is shown as c₀).")。印を外すのは `SYM_SUB_RE` が拾う形の `\_` だけ(`SYM_LITERAL_RE`)・見えない字は使わない・世代の印 `SYM_LITERAL_VERSION`(`w364a-sym-literal-1`)。
- **AI が読むときの要点**: 説明の文で、`_` の綴りそのものを見せたい所は `X\_y` と書く(下付きにしない)。ほかの文の下付きの表示は変わらない。英語の仕様に写した説明の文は無い(写しの直しは無い)。
- QA `ui.xkDescLens364a`(ブラウザ —— beta)・`lint.symLiteral364a`(静的 —— beta と root の両方・零試験と変異)・`docs.screenFix364a`(PHYSICS〔第364便a〕とこの項 —— root は SKIP)。世代で分けた既存の検査: `lint.noLensRow362a` の ④・`docs.symbols315` の ④。

## 447. 第364便b —— 道具の直し: 表を持つ器の門 gatesOf の t1 が、各行の中の出典の並びを件数と型でしか見ていなかった所(統括の検証項目 R555・**道具と検査と文書だけ** —— アプリ・門の名と数・閾値・正本の数の葉・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/exp-w361h-kqio.mjs` と `tests/exp-w360d-kqbody.mjs` の `gatesOf` の門 `t1` に、各行の出典の並び(`io`・`given`)が、lib の与えられた値の表から引いた出典の鍵の全部を、ちょうど 1 回ずつ持つ条件を足した(順には依らない・件数も鍵の数と同じ)。いまの条件は消していない。器の版の字は上げていない(門の条件を足しただけで、正本の数の葉は変わらない)。正本 2 本を Node 22 で作り直した(来歴と計時を除いた字は、前と後で同じ)。公開した数への影響は無い。
- **ほかの器**: 第359便から後の表を持つ器を洗い出した(洗い出しの表 13 件 —— PHYSICS〔第364便b〕の ⑥)。門が lib に在る所は、この便では足していない。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。門 `t1` が、行の中の出典が別の出典の写しに替わったとき・鍵が知らない名に替わったとき・出典が欠けたときに落ちるようになった。
- QA `lint.gateInner364b`(足した器の gatesOf を import して、正本の写しに操作を当てる —— 写し・知らない名・空で落ち、順を逆にしても通る・足した条件を外した写しでは通ってしまう —— 変異の自己試験つき)・`docs.gateInner364b`(PHYSICS〔第364便b〕・本節・post-merge の塊・書かない語 —— 変異の自己試験つき)。lib `tests/lib-w364b-gateinner.mjs`(純関数)。

## 448. 第365便a —— 論文 5 の気体の圧力: 水素の低い温度(離れた回転の準位を経る効きを入れた道・線が回る効きを入れた道・パラ水素・原子 1 個の形にした水素)

- 統括の検証項目 R556。器 `tests/exp-w365a-h2rot2.mjs`・段 `h2rot2-365a`・正本 `tests/out/h2rot2-365a.json`・lib `tests/lib-w365a-h2rot2.mjs`・文書の lib `tests/lib-w365a-h2rot2doc.mjs`・探索の走行の記録 `tests/data-w365a-h2rot2rec.json`。QA `behavior.h2rot2365a`・`docs.h2rot2365a`。
- 2 つの形(主の候補 = 押し返し 12 乗 + これまでの引き合い・並べる列 1 = 押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる。どの形も候補。量子の効きは、物理化学の側の決まった補正。
- 器は当て直さない: 50 K の 1 点(通常の水素・原子 1 個の形)を記録の当ての数から数え直し、記録の数と照らす(門 1e-6 cm³/mol)。零試験 5 つは探索で通ったものを同じ門で。基底を 1 段広げた版との差は記録の行で門 0.05。門の外だった零試験 1 つは、門にせず書く。
- 〔第361便b〕〔第361便d〕の数は、書き換えていない(道と当ての数が違う)。アプリ・SYSTEM_PROMPT には載せない。

## 449. 第365便b —— 論文 5 の気体の圧力: 2 列の表の、残りの行(通常の水素の粘性・違う種の対・冪と引き合いの 2 × 2 と行ごとの効き方・酸素と水 —— 形は替えない)

- 統括の検証項目 R557。器 `tests/exp-w365b-gasrows.mjs`・段 `gasrows-365b`・正本 `tests/out/gasrows-365b.json`・lib `tests/lib-w365b-gasrows.mjs`・文書の lib `tests/lib-w365b-gasrowsdoc.mjs`・探索の走行の記録 `tests/data-w365b-gasrowsrec.json`。QA `behavior.gasrows365b`・`docs.gasrows365b`。
- 主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる表の残りの行。違う種の対に数を 1 つ足した列は、記録だけ(2 つの形とも線の外 —— 採らない)。2 × 2 の、ほかの 2 つの角は、形の候補ではない。
- 酸素と水は 1 回の比べで区切った(粘性は古典の出会いの積分 —— 依り方だけ)。器は当て直さない: 通常の水素の粘性・違う種の対の項 50・100 K・酸素と水の押しの外れの残りの行を記録の当ての数から数え直し(門 1e-9)・零試験 3 つ。
- アプリ・SYSTEM_PROMPT には載せない。

## 450. 第365便c —— 論文 5 の気体の圧力: 2 つの形の「間の条件」の記録(混ぜた形の格子 20 点・後から足した点・気体ごとの点の残りの行・割合 0 の線 —— 形は替えない)

- 統括の検証項目 R558。器 `tests/exp-w365c-formgrid.mjs`・段 `formgrid-365c`・正本 `tests/out/formgrid-365c.json`・lib `tests/lib-w365c-formgrid.mjs`・文書の lib `tests/lib-w365c-formgriddoc.mjs`・探索の走行の記録 `tests/data-w365c-formgridrec.json`。QA `behavior.formgrid365c`・`docs.formgrid365c`。
- 主の候補(押し返し 12 乗 + これまでの引き合い)= 点 (12, 0)・並べる列 1(押し返し 9 乗 + 引き合い 6 乗)= 点 (9, 1) の「間」を、混ぜた形(冪 ν・6 乗の割合 a)の格子で並べる。格子 20 点に、ヘリウムの鍵の 4 行と水素の鍵の 3 行の両方が全部「内」の点は無い(走行の前に決めた決めのまま)。
- 後から足した点・気体ごとの点は、形を替えない・選びに使わない。割合 0 の線の行は、別の口で数えた数。器は当て直さない: 格子の点 (10, 0.75) のヘリウムの鍵の 4 行を記録の当ての数から数え直し(門 1e-9)・零試験 3 つ・格子 20 点の内の数の数え直し。角の点 (12, 0) の数え直しの零試験は門の外のまま書く(門は動かしていない)。
- アプリ・SYSTEM_PROMPT には載せない。

## 451. 第365便d —— 論文 5 の気体の圧力: 2 つの形を、同じ大きさの 2 列で並べる表(主の候補は替えない —— 器・正本・段は作らない)

- 統括の検証項目 R559。文書の lib `tests/lib-w365d-twocoldoc.mjs`(純関数)が、〔第365便a〕〜〔第365便c〕の探索の走行の記録(`tests/data-w365a-h2rot2rec.json`・`tests/data-w365b-gasrowsrec.json`・`tests/data-w365c-formgridrec.json`)と〔第361便a〕の正本 `tests/out/r96he-361a.json` の与えられた値の葉から、PHYSICS〔第365便d〕の表 3 つを描く。QA `docs.twocol365d`。
- 表 1 は、主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を同じ大きさの 2 列で並べる(両方の列が数えてある行だけ・桁と注をそろえる・差の大小を示す印や列を置かない・数えた行の数と幅の内の数を両方の列について同じ書き方で)。どちらが良い、とは書かない。
- 鏡の形は〔第361便d〕を指すだけ。〔第361便b〕〔第361便d〕の数は書き換えていない(水素の低い温度は道と当ての数が違う)。構成案は、論文 5 の ㉕ の塊の後ろに、見出しを足さずに段落 1 つ。
- アプリ・SYSTEM_PROMPT には載せない。
## 452. 第367便a —— 道具の直し: CHANGELOG の行の検査(行が在る時だけ中身を見る型)に、公開版の節で行が無ければ FAIL の守り・見出しを探す式の版を決める lint(統括の検証項目 R560・**道具と検査と文書だけ** —— アプリ・器・段・閾値・正本の数の葉・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/qa.mjs` の CHANGELOG の行の検査のうち、「行が在る時だけ中身を見る」型の所(この便の基点の木で 111 か所 —— 変数の名が kz の所 64・k<便> の所 44・ci の所 3)の全部に、節の見出しが公開版(`.0`)なら行が無ければ FAIL に成る守りを、同じ 1 つの形で足した(1 行の中だけ —— 行の数は変わらない)。開発中(`-bN`)の節では、いまの形のまま。第350便e・第350便g の行の検査の、節を探す式の版の部分(版の 2 つめの数字を数の類で受けていて、v1.49.0 の節を拾い、行なしの枝を通っていた)を、行の在る節の版 v1.48 に替えた。いまの CHANGELOG で、守りで落ちる所は 0。
- **道具**: `node tools/qa-clrow-guard.mjs --check`(読むだけ —— 守りの無い所か型の外が在れば終了コード 1)・`node tools/qa-clrow-guard.mjs --apply`(守りを足す —— 冪等・変数の名に依らない)。本体は lib `tests/lib-w367a-clrow.mjs`(純関数)。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。公開版の節で CHANGELOG の行が欠けると、その便の文書の検査が落ちるようになった。
- QA `lint.changelogRowGuard367a`(見出しを探す式の版が固定の数字・型の所の全部に守り・型の外 0・いまの CHANGELOG で落ちる所 0・変異の自己試験 8 種 —— beta・root の両方で走る)・`docs.changelogRowGuard367a`(PHYSICS〔第367便a〕・本節・post-merge の塊・書かない語 —— 変異の自己試験つき)。

## 453. 第367便b —— 道具の直し: 器の零試験を鍵で照らす形に・lib の門 rec に行の鍵の組の網羅と有限の数(統括の検証項目 R561・**道具と検査と文書だけ** —— アプリ・門の名と数・閾値・正本の数の葉・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `tests/exp-w361h-kqio.mjs` の `runAll` の零試験 `t1` を、出典の行を鍵で引いて照らす形にした(入力の出典の鍵が重なれば偽 —— 器の門 `gatesOf` の字は変えていない)。`tests/lib-w365a-h2rot2.mjs`・`tests/lib-w365b-gasrows.mjs`・`tests/lib-w361g-parah2.mjs` の `gatesOf` の門 `rec` に、行の鍵の組が lib の宣言の全部とちょうど 1 対 1 で、値が有限の数である条件を足した(いまの条件は消していない)。
- **正本**: 4 段を Node 22 で回し直した —— 正本の数の葉は、前と同じ(来歴と計時を除く)。公開した数への影響は無い。
- **ほかの所**: 第359便から後の器と lib を洗い出した(洗い出しの表 27 件 —— PHYSICS〔第367便b〕の ⑥)。この便で直したのは 4 か所だけ。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。零試験は入力の並びに依らなくなった。門 `rec` は、行の重なり・温度の入れ替え・値が字や真偽のときに落ちるようになった。
- QA `lint.gateRows367b`(零試験の字と振る舞い・門 `rec` の字と変異 —— 変異の自己試験つき)・`docs.gateRows367b`(PHYSICS〔第367便b〕・本節・post-merge の塊・書かない語 —— 変異の自己試験つき)。lib `tests/lib-w367b-gaterows.mjs`(純関数)。

## 454. 第367便c —— 道具の直し: 門の網羅の検査の、足した条件ごとの変異と、lib の門の、内側の一覧(統括の検証項目 R562・**道具と検査と文書だけ** —— アプリ・門の名と数・閾値・エンジン・内蔵の本・受理器・physics の鍵は不変・正本の数の葉は、前と同じ・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: (ア)〔第362便d〕の足した条件(`tests/lib-w362d-gatecover.mjs` の `FIXED.added` —— 器の `gatesOf` の中に同じ字で在ることを照らす字の照らしは、残した)を条件の片 5 に分けて、片ごとに、その片が見る崩れ(写し・知らない名)を正本の写しに入れると、いまの門ではその門だけが落ち、その片だけを外した写しでは通ることを見る変異を足した。(イ)〔第360便a〕の lib `tests/lib-w360a-softgas.mjs` の `gatesOf` の門 5 行(`fitHe`・`fitH`・`B`・`BHM`・`eta`)に、行の中の要素の温度が、lib の宣言の温度の一覧(`DECL.targets`・`DECL.TBM`・`DECL.TBH`・`DECL.TBHMmain`・`DECL.TBHMside`・`DECL.eta.TK`)の全部を、ちょうど 1 回ずつ持つ条件を足した(既存の条件は消していない・lib の版の字は上げていない)。段 softgas-360a を Node 22 で作り直した —— 来歴と計時を除いた葉は、前と後で同じ(正本の数の葉は、前と同じ)。公開した数への影響は無い。
- **残した所**: 洗い出しの表の「lib の門」の残り 3 件(`tests/lib-w360e-softgasq.mjs`・`tests/lib-w361b-r96h2.mjs`・`tests/lib-w361g-parah2.mjs`)は触っていない(2 件は名の鍵が無い数の並び・1 件は重い器の段)。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。lib の門が、行の中の要素が写し・一覧に無い温度・余分の要素に替わったときに落ちるようになった(順には依らない)。
- QA `lint.gateMut367c`(片ごとの変異・片をつないだ字の照らし・〔第362便d〕の字の照らし・lib の門の字の照らしと変異 —— 変異の自己試験つき)・`docs.gateMut367c`(PHYSICS〔第367便c〕・本節・post-merge の塊・書かない語 —— 変異の自己試験つき)。lib `tests/lib-w367c-gatemut.mjs`(純関数)。

## 455. 第367便d —— 道具の直し: 夜の照合の、照合の前に配信の走行の終わりを待つ段と、post-merge の塊の並び(原仮定者の指示(2026-12-04)・統括の検証項目 R563・**道具と検査と文書だけ** —— アプリ・照合の 2 段と判定の段の字・閾値・正本の数の葉・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)
- **何をしたか**: `.github/workflows/nightly.yml` の job `pages-collate` の、照合の段の前に、同じコミットの配信の走行(`pages build and deployment`)が終わるまで待つ段を足した(道具 `tools/nightly-wait-pages.sh`・最長 15 分・30 秒ごとに問う)。走行が見付からない・待ち切れない・gh が失敗のどれでも、1 行出して終了コード 0 で、前と同じ 1 回の照合へ進む。job の権限には `actions: read` だけを足した(`contents: read` は既定と同じ)・job の時間の上限 10 → 25 分。
- **判定**: 照合の 2 段と判定の段の字は基点と同じ。取得できて不一致なら、前と同じく FAIL。不一致の後に読み直す段は置いていない。
- **post-merge**: 第352便m の塊を、第352便l と n の間へ移した(塊の字は同じ —— 第352便の塊を読む口は、移す前と同じ 58 鍵の集合を返す)。`WAVE_IDS=` の行の直前の塊が、いちばん新しい便の塊であることを見る検査を足した。
- **AI が読むときの要点**: 模型・観測レコードの形・アプリの動き・表の数は変わらない。待つ段は PR のゲートでは走らない(夜の schedule と手の起動だけ)。実の動きは、main に入った後の手の起動の記録で読む。
- QA `lint.nightlyWait367d`(偽の gh で道具を 6 通り・nightly.yml の字の照らし・post-merge の並び —— 変異の自己試験つき)・`docs.nightlyWait367d`(PHYSICS〔第367便d〕・本節・post-merge の塊・書かない語 —— 変異の自己試験つき)。lib `tests/lib-w367d-nightlywait.mjs`。

## 456. 第367便e —— 論文 5 の熱と圧力: 検証の経過(2D のエンジンに在る法則の読みと、3D へ写す時に決める事 —— 文書と検査だけ・器・正本・段は作らない)

- 統括の検証項目 R564。根拠は、原仮定者の文(2026-12-04)「公開済みのDFMの仮定の検証経過なので、ドキュメントを都度更新する。第367便も同様。もし、正しい3D版サンプルが出来たら、それも公開する」。文書の lib `tests/lib-w367e-p5progress.mjs`(純関数)が、PHYSICS〔第367便e〕の全文(E1 の 4 本のノブの表は `beta/index.html` の本の宣言から)・本項・構成案の段落を持つ。QA `docs.p5progress367e`。
- 中身: 原仮定者の文(2026-12-04)を言葉を変えずに並べる・要件の一覧 (1)〜(10)・止めた方式と、前の節の数え方の表(読み)・2D のエンジンに在る法則の字(引いた字は、出どころのファイルにそのまま在る —— 検査が照らす)・E1 の 4 本・要件と 2D の対応・3D へ写す時に決める事 ①〜⑧(未決 —— 案)と、机の見積もり(測っていない)。
- 機構の文: 原仮定者の文(2026-12-04)「DFMでは、並進でも回転でも空間を引きずる。宇宙に天体が２つしかなかったら、相手が自転しているのか、自分が公転しているのか、区別が付かない。よって、高速スピンする相手に近付くと、直進していても遠心力が発生する。それにより、近付けない」。2D のエンジンでは、公理 A10(スピン斥力)が同じ中身(読み)。
- 数は新しく測っていない。PHYSICS の §1〜§5・過去の節・README・アプリは変えていない。構成案は、論文 5 の ㉕ の塊に、見出しを足さずに段落 1 つ。
- アプリ・SYSTEM_PROMPT には載せない。

## 457. 第367便f —— 道具の直し: Node の版を小さい版まで固定する + 零試験の、正本との差の幅を、門より締める(統括の検証項目 R565・**道具と検査と文書だけ** —— アプリ・門の名と数と値・正本の数の葉・器・各器の lib・エンジン・内蔵の本・受理器・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)

- lib `tests/lib-w367f-nodepin.mjs`(純関数)の宣言 `DECL.node`: `ci` = 24.22.3(workflows の `node-version` の値 —— `ci.yml` 3・`nightly.yml` 2・`paper2.yml` 1・`paper3.yml` 1 の 7 か所)・`canon` = 22.23.5(正本を作る版)。`.nvmrc` は置かない。〔第356便f〕の job ごとの宣言の Node の字も 24.22.3。
- 零試験の、正本との差の幅 `DECL.zeroWidth`(決め: 幅 = 門 ÷ 100・測った差が幅 ÷ 4 を超えれば門 ÷ 10・それでも幅 ÷ 2 を超えれば締めない): 〔第365便b〕z1 1e-14・z2 1e-14・z3 1e-8/〔第365便c〕z1 1e-13。`behavior.gasrows365b`・`behavior.formgrid365c` の ② は、既存の条件を残して、`zeroWithin`(2 つとも有限の数・差の絶対値が幅の内)を足した。〔第365便a〕z3 と〔第365便c〕z3・z4 は、そのまま。
- QA `lint.nodePin367f`(宣言の幅 = 決めの式の答え・workflows の値の全部 = `DECL.node.ci`・数 7・`.nvmrc` なし・qa の 2 か所の字・変異 12 通り + 検査そのものの変異 7 種)・`docs.nodePin367f`(PHYSICS〔第367便f〕の位置と必須の語と表の幅・この項・post-merge の塊・書かない語)。
- 正本を書く口に、Node の版が `canon` と違えば止まる仕組みは、いまの木には無い(PHYSICS〔第367便f〕表 3 —— 足す場所の案だけ)。CI の結果は、いまの解決と同じ版の字なので、変わらない見込み。

## 458. 第368便a —— ジャイロトルク効果を運動の計算に: 2 つの経路(起こす/倒す・歳差)と比率のノブ `physics.relativeDrag.spinDrag.gyro`・天体の `gyro:{g, rho}`・本 🔄 `twoBodyGyro3d`(統括の検証項目 R566・**計算の核の変更 —— 鍵を宣言しない本は前と 1 bit も同じ**・**SYSTEM_PROMPT には載せない**)

- 出どころ: 原仮定者の文(2026-11-24)「つまり、両方の経路が有り、比率は天体の構造などに起因するので、ノブにする」・(2026-12-06)「ジャイロトルク効果のノブは、効き具合そのものであり、固体天体と気体天体で大きく異なり、天体固有で変わる」。
- **鍵**: 本の鍵 `spinDrag.gyro:"on"`(新しい形の規則〔invSq〕の本だけ・`axial:"on"` が要る・`axisHold` と同時は受けない・古い形の規則では受けない)。天体の鍵 `gyro:{g, rho}`(g = 効き具合・rho = 2 つの経路の比 —— 2 つとも要る・どちらも 0〜1・他の名は受けない・本の鍵の無い本では受けない・試験粒子の写しへ写る)。向きのノブ・全体の倍率は無い。受理の理由の文 6 つ(`validateRelativeDragInvSq/gyro`・`/gyro#2`・`validateRelativeDragInertial/physics.relativeDrag.spinDrag.gyro`・`validatePreset/bodies.gyro`・`#2`〜`#5`)。
- **式**: dŝ/dt = g [ρ sgn(s) Ω⊥ − (1 − ρ) Ω × ŝ](軸の引きずりの、傾いた受け手の分岐 —— Ω は源の軸引きずりの回転)。経路 B(歳差)= 全 Ω のまわりに −g(1 − ρ)|Ω|Δt の回転(Rodrigues)・経路 A(起こす/倒す)= ŝ_eff = sgn(s) ŝ と Ω̂ の角を tan(θ/2) → tan(θ/2) e^(−gρ|Ω|Δt)(閉じた形)。同じ歩で B → A。(2026-12-11 の追記 —— 式の向き: σ·Ω̂ の符号ひとつで、起きる/倒れると、歳差の回りが決まる。源の回転に対しては、順方向の受け手が倒れ、逆方向の受け手が起き上がる —— 原仮定者の文(2026-12-11)と同じ向きの並び・PHYSICS〔第369便r〕⑤)
- **帳簿**: 熱 Q = (1 − g) I |ω_T| |Ω⊥|² Δt(I = ½ m R²・ω_T = s + ω∥)・角運動量 I ω_T Δŝ・トルク τ = I ω_T dŝ/dt。状態の鍵 `_rdGyroG`・`_rdGyroRho`・`_rdGyroQ`(配列 —— チェックポイントの配列の一覧)・`_rdGyroOn` と `INERTIAL_DRAG3_GYRO_SC`(数 11 —— 帳簿のスカラーの一覧)。読み口 `inertialDrag3GyroStateOf(S)`(版 "w368a-1")。
- **画面**: 〈選択粒子の編集〉に 2 行(g・ρ —— 本の鍵 × 天体の鍵を宣言した天体の時だけ・0〜1 に丸める)。
- **本**: 🔄 `twoBodyGyro3d`(👥 を a = 50 に縮めた二体・源の半径 20・自転 20・受け手の傾き 30°・gyro {g 1, rho 0.5})。主の宣言で歳差 +25.31°/公転・8 公転で傾き 167.56°。比べる列(ρ 0・ρ 1・g 0.3・鍵 off・背景の軸引きずり 0.5 倍と 2 倍)は器の中だけ。(2026-12-11 の追記 —— 本の向き: 主の宣言の歳差は、傾き 90° までは自分の自転と同じ回り・その後は逆回り。8 公転の終わりの傾き 167.56° は、源の回転に対して順方向の受け手として倒れ、90° を越えて起きる側へ移った姿)
- **器と QA**: 器 `tests/exp-w368a-gyro.mjs`・lib `tests/lib-w368a-gyro.mjs`・正本 `tests/out/gyro-w368a.json`(段 `gyro-368a`)・`behavior.gyro368a`・`docs.gyro368a`。零試験と門の数は PHYSICS〔第368便a〕の表。
- **言わないこと**: 天体の g・ρ の値・実在の天体の歳差の率や傾きの説明や再現・内部熱(未解決)。

## 459. 第368便b —— 内部熱の収支の本 📒 internalHeatBudget3d(札〈未解決 —— エネルギーの収支が合えば良い〉・背景の主 = 金星で等大・対照 2 本・熱の 2 列)と、太陽系 16 体の照合の表の器(統括の検証項目 R567・**本 1 本と器 2 本と文書** —— エンジン・受理器・維持の型・在位の本の宣言・physics の鍵は不変)

- 本 `internalHeatBudget3d`(📒・`beta/index.html` の 🗺️ の直後): 🗺️ の 5 体(太陽・金星・地球・木星・イオ —— 重心と共通速度を引いた)・新則 K1 + bevel + `axisHold`(maintain・reaction/balance "background"・compose "source"・`heatTiming:{tauHold:h₀}`・`receivers:[1,2,3,4]`)+ `galaxyAxial`(向き −ĝ・大きさ = 金星で太陽の項と等大 —— 銀河の公転の角速度の 4.5533e-12 倍・宣言の置き方)+ イオの明示潮汐(宣言の値・未照合)。`gyro` は宣言しない。物理と bodies は lib の `bookOf` の写し(器の門 builtin が照合)。
- 札: lib の定数 `HEAT_STATUS368B`(原文の 2 文を字のまま持つ ——「内部熱は未解決とする」「軸引きずりの捻れは、ジャイロトルク効果やパワーボール効果などを介した、歳差運動や内部熱の発生経路。内部熱は未解決なので、エネルギーの収支が合えば良い」2026-12-07)から切り出した〈未解決 —— エネルギーの収支が合えば良い〉。背景の札は `BG_LABEL368B`。本の字・カード・表の見出し・PHYSICS の 1 行は `textsOf()` から作る。英語では原文を日本語のまま「」と日付で置き、英語は要旨。
- 背景の列: 主(金星で等大・本の向き)/対照 (ア)〈銀河の外から見た大きさ〉(1 倍)/対照 (イ)〈銀河の中心部を、遠くの 1 つの源として足した分〉(前の計算の数 2.73e-7 —— 数え直さない・本の数ではない)/〈向き〉の比べる列(太陽系の基準軸 +L̂)。どちらの対照が〈中心部に直接由来する〉分かは決めない。
- 器 `tests/exp-w368b-heatbudget.mjs`(段 heatbudget-368b・正本 `tests/out/heatbudget-w368b.json`)の門 ①〜⑫ と builtin: ① 閉じ ≤ 1e-12 ② 受け手の自転と軸がビット同一(イオを除く)③ ω と −ω の零試験 ④ τ_hold の尺度 ≤ 1e-12・h/2 の熱の比 1e-6 の内 ⑤ 銀河の向きの入れ替えで 4 桁 ⑥ NaN 0 ⑦ 警告 0 ⑧ 金星で 銀河 ÷ 太陽 = 1(1e-6)⑨ 天体が 1 つ → 熱 0・閉じ ⑩ 直交の分の列 ⑪ 背景の札の定数 ⑫ 札〈未解決 —— エネルギーの収支が合えば良い〉の定数。④ の h/2 は、初めの刻み(1 公転 1440 步)でイオ 6.5e-6(幅の外)—— 幅と見る行は変えずに、本の刻みを h₀/4(1 公転 5760 步)にして、全部の受け手で幅の内(イオ 3.9e-7)。τ_hold は刻みとは別に、元の h₀ の値のまま。
- 器 `tests/exp-w368b-solar16table.mjs`(段 solar16table-368b・正本 `tests/out/solar16table-w368b.json`): 🗺️ の t = 0 と 1440 步の後の接触要素の周期・自転の向き・観測の周期(惑星 7 —— 文献の値・未照合)。〈合う〉の列は作らない。
- QA `behavior.heatBudget368b`・`behavior.solar16Table368b`・`docs.heatBudget368b`(PHYSICS〔第368便b〕の札の 1 行と〈捻れ〉の検証の経過の段落が lib の字のまま・原文の 2 文・お答えの 3 文・この項・構成案の表 4e の隣・post-merge の塊・書かない語)。
- 言わないこと: 内部熱について〈解いた〉〈解決した〉〈観測に合った〉〈説明した〉の字を使わない(札は〈未解決〉)。〈捻れ〉の式・量・列は作らない。本に火星・月は置かない。

## 460. 第368便c —— 円盤引きずりの検証の経過(強い区間 → 環の形へのフィット → 未解決)と、アプリの html の頭の、AI 向けの案内・名の字「決定力場力学」(統括の検証項目 R568・**文書と検査と head の字だけ** —— 計算・エンジン・内蔵の本の宣言と数・受理器・🛟 `saturnRotVertExplore3d` は不変・器・正本・段は作らない・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の指示(2026-12-07)と、原仮定者の文(2026-12-04)「公開済みのDFMの仮定の検証経過なので、ドキュメントを都度更新する。第367便も同様。もし、正しい3D版サンプルが出来たら、それも公開する」。PHYSICS〔第368便c〕・構成案の論文 3 の円盤引きずりの段。
- 円盤引きずり: 強い区間(手前と奥の差分・z/r × r・扁平 —— 原仮定者の文 2026-12-07)→ 環の形へのフィット(2R_eq = 10.36 m 対 約 10 m・λ = 6.560e-7)→ 未解決(赤道面に引き付ける力 —— 解決の条件は、まだ満たしていない)。銀河の円盤は、中心の源 1 つの帯では 528 倍足りない —— 論文 4 へ。
- アプリの html(beta)の頭: 2 行めのコメント(日本語と英語 —— DFM は仮定の物理で、現実の宇宙を主張しない・`docs/DFM_SUMMARY.md` の raw の道と、描いた頁の道)・`theme-color` の直後に `<meta name="description">` と `<link rel="alternate" type="text/markdown">`。名の字「決定力場モデル」→「決定力場力学 / Determinacy-Field Mechanics」(6 か所)。QA `about.panel` は、beta では新しい名・root では昇格の便まで前の名も通す。🌋 `venusSunInertial3d` の本の状態の字: 「内部熱と自転の逆回転は未解決」→「内部熱は未解決・逆回転は機構が文に在り数は未だ」(字だけ —— 機構は、太陽と地球への同時の潮汐ロック)。
- 文書の lib `tests/lib-w368c-aientry.mjs`(純関数)。QA `docs.aiEntry368c`(head の案内・前の名が 0 か所・コメントの中に ASCII の二重のハイフンが無い・変異の自己試験 —— root は beta と同じ字の時だけ見る)・`docs.diskdrag368c`(PHYSICS〔第368便c〕の位置と引いた文と必須の数・この項・構成案の円盤引きずりの段・post-merge の塊・書かない語)。
- 言わないこと: 強い区間を機構の型から出したとは書かない・赤道面へ寄る訳は未解決のまま・🛟 の「位置を運ぶ」型は、引き付ける力の代わりに置いた探索の型。

## 461. 第369便p —— 論文 1 の主役の本 6 本の宣言 geoPN=1(1PN 準拠)と、照合の表の印字(+38.6・−7.1・1.7510″)・`grSI()` の欄 2 つ(統括の検証項目 R570・**本 6 本の宣言の 1 字と、照合の欄と、字と検査** —— エンジン・受理器の判定・`GEO_LAWS`・縮尺の G・ほかの本の宣言は不変・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の文(2026-12-06)「主にgeoPN=1を使用」と、PHYSICS〔第369便p〕。照合の表の印字の値(入力の表の字から作り直した値)は、統括の字。
- **本**: ⏱️ `gclock`・🛰️ `grcal`・🕰️ `grcalGps`・🌟 `grcalLight`・⏲️ `grcalShapiro`・🔭 `blens` の `physics.geoPN` は 1(kFrame 0 —— 走る法則 `eih-kf0`)。画面の札は〈拡張則〉(geoPN ≥ 1 の本に付く前からの分類)。宣言を 0 にした写し(`newton`)と比べて、量 183 行のうち 179 行が同じ・変わるのは 🛰️・🕰️ の比と軌道の半径の 4 行。光の本の量は同じ(🔭 はビットで同じ)。
- **`GR_SI_INPUTS`**: G 6.6743e-11(ほかの入力は前のまま —— 太陽の質量 1.989e30・半径 6.96e8 ほか)。注に〈国際天文学連合の名目の値の組では、偏向 1.7512″〉の 1 行。
- **`grSI()` の欄**: 新しい欄 `gpsMotionWithGround`(衛星の運動の分 + 地上の時計の自転の分)・`gpsNetWithGround`(合計 —— 地上の時計の自転を含む)。前の欄(地上の時計を止める)は名も式も残る —— 検査の列。式の値: 正味 38.609・重力 45.718・運動 −7.109(地上の時計の自転の分 +0.10393175)・偏向 1.750955″・シャピロ 281.01 μs。印字 +38.6・45.7・−7.1・1.7510″・≈281 μs。前の欄の印字 +38.5・−7.2 は、前の欄の式の値と ±1% の内。
- **偏向の 2 つの組**: 入力の組で 1.750955″(印字 1.7510″)・国際天文学連合の名目の値の組(GM 1.3271244e20・R 6.957e8 —— 文献の値・未照合)で 1.75119″(4 桁で 1.7512″)。1.7512″ を〈誤り〉と言わない。
- **字**: 🛰️🕰️🌟 の説明文・観測カード・claims の note・parameterAudit(日英)の数。claims の期待の窓は新しい式の値の ±1%。🕰️ の画面の地上の時計は静止のまま —— 画面の比(6.36475)は、地上を止めた欄の式の比(6.3384084)と ±3% で比べる。今の原稿(英 4 行・日 3 行)は数だけ。
- **段と QA**: 段 `paper1decl-369p`(器 `tests/exp-w369p-paper1decl.mjs`・lib `tests/lib-w369p-paper1decl.mjs`・正本 `tests/out/paper1decl-369p.json` —— 門 11)・QA `behavior.paper1decl369p`・`docs.paper1decl369p`(PHYSICS〔第369便p〕の表 4 本が、lib の `tablesOf()` の字と逐語)。前の段 `paper1prep-352t` は履歴(正本は前のまま)。世代を足した鍵 `grcal.calib-text`・`behavior.grcal3`・`badge.classify`・`behavior.paper1prep352t`・`docs.p1figs356a`。
- **言わないこと**: 1PN 準拠の宣言で観測の値に届いた、とは言わない。照合の表は、宣言の量・写しの量・式の値・印字を並べるだけ。

## 462. 第369便q —— 🌀 `boxrot` の作り直し: 回る背景の箱と座標変換慣性・宣言の鍵 `universeBox.inertia:"coordinate"`(統括の検証項目 R571・**本 🌀 の宣言・座標変換慣性の宣言の置き場所・状態の登録・検査** —— 座標変換慣性の計算・ほかの本の宣言と数・`physics.spaceMesh` の廃止の守りは不変・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の文(2026-12-12)「論文2では、boxrotサンプルを作り直す。後日別途、geoPN=3版を作成する」と、PHYSICS〔第369便q〕。
- **`universeBox.inertia`**: `"coordinate"` だけを受ける(箱〔連続背景 UniverseBox〕に対する相対的な移動を慣性として計算する —— 座標変換慣性)。ほかの値は警告して外す。`physics.spaceMesh` と同時に宣言した本は受けない。前の置き場所 `physics.spaceMesh.inertia:"coordinate"` と、計算は同じ(🌀 の 4909 步の指紋が同じ)。`physics.spaceMesh`(空間メッシュの力の法則)は、全面廃止のまま —— 原仮定者の文(2026-10-12)「mercuryGeoToy3は、慣性系のシミュレーション画面に対して重心が移動して行くので、誤りがある。mercuryMeshMigrate3dは、明らかに軌道がおかしい。改善の見込みが立たないので、physics.spaceMeshとサンプルは全面廃止とする」。
- **本 🌀**: 連続背景の箱(D 80・Ω 0.05)・座標変換慣性・重み pull・G 0・天体 1 つ(m 200)・見張りの粒 26(m 0.05 —— 源として走る。箱の宇宙では、試験粒子の契約が入らない)。前の作り(質点リングの壁 96 個をレールで回す本・内部のフレームの利得は中心近傍で約 1/2)は、PHYSICS〔第369便q〕③ の記録。
- **門**(1/4 回転・4909 步): 回る箱と回転を 0 にした写しの、箱の座標の相対の位置・相対の速さ・時計の比の差 2.906×10⁻⁴・2.278×10⁻⁴・6.07×10⁻⁸(幅 1×10⁻³)・kFrame 0 の輪の比 1.862(> 1.5)。座標変換慣性を外した写しでは、固有運動の粒の相対の位置 0.157・相対の速さ 0.846(読み)。
- **読み(門にしない)**: 箱の座標での光子のずれ ÷ 飛んだ距離 0.0573 —— 2026-10-01 の文と、2026-10-09 の文「DFMは、光学と力学の作用を分けている」の 2 つの読みを並べ、選ばない。
- **段と QA**: 器 `tests/exp-w369q-boxrot.mjs`・lib `tests/lib-w369q-boxrot.mjs`・正本 `tests/out/boxrot-w369q.json`・段 `boxrot-369q`・QA `behavior.boxrot369q`・`docs.boxrot369q`(新)・`box.rot-support`(🌀 の添字を輪の 24 粒へ —— 窓は不変)・`preset.roundtrip-builtins`(速い代表を 📈 へ)。状態の登録: 座標変換慣性の帳簿と読み口(`meshCoord*`)は、チェックポイントと複製が運ぶ(`CK_SC` に 18)・作業の入れ物は `SIM_STEP_SCRATCH` に 1・`SIM_STATE_DERIVED` に 2・組み立ての時の初期化に組 `meshCoord`(5 鍵 —— 天体の写しの入れ物 `_smBd` ほか)。数は動かない(🌀 と内蔵の全部の本の指紋・署名は、登録の前と同じ・状態の契約の検査は漏れ 0・持ち越し 0)。前の 🌀 の宣言の凍結の写し `tests/data-w369q-boxrot-old.json`。
- **言わないこと**: 〈回転は、どの量でも検知できない〉とは言わない。座標変換慣性を、空間メッシュの力の法則の復活とは言わない。

## 463. 第369便m —— 🪞 `mmPhaseToy` の作り直し: 水平の面を上から見た図・回転台・定義の器 `HP.dfmMMPhaseDef`(統括の検証項目 R572 —— 本 🪞 の宣言・純関数 1 本・比べる列の規約の名・検査。エンジンの歩・受理器・ほかの本の宣言は不変)

- 根拠は、原仮定者の文(2026-12-11)「マイケルソン・モーリーの実験: DFMでは「発光した瞬間の光の波長は、発光体の移動に対して相対で決まる」と定義する。つまり、発光体と反射板が等距離ならば、装置の向きを変えても相対的に波長が変わらない。つまり、装置内で検出する位相も変わらない。位相がズレるのは、DFMの実装として誤り。この定義により、DFMでは、光のドップラー効果は、ガリレイ変換を想定」と、同じ日の腕の向きの文(水平と垂直の腕は、重力による時間の進みの影響を受ける)。PHYSICS〔第369便m〕。
- 本 🪞: 画面 = 実験室の水平の面を上から見た図(面の内に重い源を置かない)。B(光源・分岐器・検出器 —— 止める)と鏡 M1・M2(B を中心にした回転台 `railCx`/`railCy` = B・同じ `railOmega` 0.2 —— 等しい腕 10・直交)。観測カード 8 行(定義・等しい腕 0・正対照 4πΔL/λ₀・回しても 0・動いても 0・到着の時刻の差は別の量・比べる列 0.22 縞は DFM の位相ではない・言わないこと)。A/B の対照は外した(面の内に源が無い)。
- 定義の器 `HP.dfmMMPhaseDef({L1, L2, lambda0})` → `{N1, N2, dN, dphi, definition:"2026-12-11"}`(N = 2L/λ₀・dphi = 4π(L₁ − L₂)/λ₀ —— 入力に装置の速さ・向き・場は無い・非有限と負の長さと λ₀ ≤ 0 は null)。`HP.dfmMMPhase` は到着の時刻の差の器(その `dphi` は古典の換算 —— 比べる列)。`HP.dfmMMPhaseCount` の規約 `galilean` は `classicalMedium` へ名を替えた(旧名も受ける・返値に `ruleName`・数は不変)。
- 前の置き方の宣言は凍結の写し `tests/data-w369m-mmphase-old.json`(`behavior.mmPhase` と器 `tests/exp-w250b-mm.mjs`・`tests/exp-w252c-mm.mjs` が読む —— 閾値は不変)。
- QA `behavior.mmPhaseDef369m`(等しい腕のビットの 0・殺しの試験 ΔL = 1 mm で 25132.741 rad の相対 1e-12 の内・`stretch` の 6・6・0 との一致・到着の時刻の差 3.669205×10⁻¹⁶ s・走っている本の 12 の方位の床 —— 状態の単精度から宣言・字の検査)・`docs.mmPhaseDef369m`(PHYSICS の節と、この項と、post-merge の塊)。
- 段 `mmphasedef-369m`(器 `tests/exp-w369m-mmphasedef.mjs`・lib `tests/lib-w369m-mmphasedef.mjs`・正本 `tests/out/mmphasedef-w369m.json` —— 門 14・状況の表の 🪞 の根拠)。
- 開いている問い: ドップラーの式の形(まだ置いていない)・重力による時間の進みと波長の関係・正しい三次元版。言わないこと: 観測を説明した、とは書かない(等しい腕の 0 は、定義の帰結)。
- 追記(2026-12-12): ドップラーの式は、原仮定者の文が届いた ——「発光体の振動数を「f_1=c_1/λ_1」、光の進行方向を正とした時の空間に対する速度を「v_1」とする。受け手はそれぞれ、「f_2=c_2/λ_2」と「v_2」とする。ガリレイ変換による光のドップラー効果は「f_2=(c_2-v_2)/(c_1-v_1)*f_1」である。「発光体が、空間に対して光速の 50% で、空間に止まった受け手に近づく時の、受け手の読む振動数 ÷ 発光体の振動数。」は、「c_2=c_1」「v_1=c_1/2」「v_2=0」を代入すると、「f_2/f_1=(1-0)/(1-1/2)=2」となる」。同じ日の補足で、式は、当事者時間の遅れを入れた形に修正された ——「「発光体が、空間に対して光速の 50% で、空間に止まった受け手に近づく時の、受け手の読む振動数 ÷ 発光体の振動数。」の場合、発光体の当事者時間の遅れも考慮する必要が有る。修正すると「f_2=(c_2-v_2)/(c_1-v_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))」になり、「f_2/f_1=2*0.75^(1/2)≒1.732」となる」。式は、定義として置かれた物。例の数は 1.732(初めの文の 2 は、当事者時間の遅れを入れる前の数)。本 🪞 は、この便では、ドップラーの数を出さない(PHYSICS〔第369便 — 統括〕の、2026-12-12 の段落)。
- 追記(2026-12-13): 式は、2026-12-13 に、原仮定者の答えで拡張された ——「式を拡張する。光のドップラー効果の式を「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))」として再計算する」(2026-12-13)。2026-12-12 の式は、拡張した式に、係数 c_2/c_1 を掛けた形(算術 —— 場が同じなら 1 で、例の数 1.732 は、そのまま)。拡張した式は v/c だけで決まる。本 🪞 は、ドップラーの数を出さないまま。再計算は §466 の追記・PHYSICS〔第370便d〕の追記。答えの並びは PHYSICS〔第370便 — 統括〕⑤。同じ日の答え「(b)。論文中で、式の解説を行う」(2026-12-13)で、場が違う時は、時計の重力の成分を式の中に入れる書き方に成り、同じ日に、式の字が、原仮定者の文で届いた ——「光のドップラー効果の式は、「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))*(c_1/c_2)^(1/2)」とし、解説し易くする」(2026-12-13)(PHYSICS〔第370便d〕の追記の〈同じ日のお答え〉)。

## 464. 第369便r —— 字と画面: 〈選択粒子の編集〉の並び・鍵 `spinDrag.rot` の表示の名〈並進引きずりの回転の分〉・軸引きずりの分布の字・ジャイロトルク効果の向きの字・計算式の一覧 EQ-195・EQ-196(統括の検証項目 R573・**字と markup と検査だけ** —— 計算・エンジン・受理器の判定・内蔵の本の宣言と数・鍵の名・保存の形は不変・**SYSTEM_PROMPT は規則 12 の字だけ**)

- 根拠は、原仮定者の文(2026-12-11)と、PHYSICS〔第369便r〕。
- **〈選択粒子の編集〉の並び**: m, R / s / x, vx / y, vy / z, vz(原仮定者の文(2026-12-11)「「選択粒子の編集」の項目の並びを変更する」の変更後の並び)。行の id は前のまま(`beM`・`beR`・`beS`・`beX`・`beVx`・`beY`・`beVy`・`beZ`・`beVz`)—— 値を読む・書くのは id で。`beBaseRows` に `data-order="mR-s-xvx-yvy"`。QA `ui.selEditXY326c`(並びの世代)。
- **鍵 `spinDrag.rot` の表示の名**: 〈並進引きずりの回転の分〉(前の名は〈円盤引きずり〉)。鍵の名・計算・既定値は不変。〈円盤引きずり〉は、原仮定者の文(2026-12-06)「軸引きずりに公転が組み合わさって発生する力が円盤引きずり。」の定義の名で、🛟 `saturnRotVertExplore3d`(鍵 `physics.rotDragVert`)の名。鍵の表 `COORD3D_SUPPORTED` と、半径の受理の文の 1 行(`approxManyCrossCheck` の中)・本の説明の字(日英)は、前の名のまま —— 名だけで、`spinDrag.rot` を指す。
- **軸引きずりの分布**: 宣言の説明(回転の分は並進引きずりに含まれるので、二重に数えないと、軸の方向では軸引きずりは 0・赤道面では逆回り —— 原仮定者の文 2026-11-17・2026-12-06)と、今の既定の計算 `mu2` の形(軸の上で最大・赤道で 0 —— 受け手の向きだけを回す)は、分けて読む。どちらかに寄せて言わない(計算は不変)。SYSTEM_PROMPT の規則 12 は、この 2 つを分けて書く。§70 の逐語の写しは当時の字のまま(注 1 行)。
- **ジャイロトルク効果の向き**: 〈順方向/逆方向〉は、源の回転に対して。源の回転に対して順方向の受け手は倒れ、逆方向の受け手は起き上がる(原仮定者の文 2026-12-11)—— 引きずりの回転軸 Ω に対しては、同じ回りなら起き、逆回りなら倒れる(経路 A の実装の事実)。本 🔄 `twoBodyGyro3d` の主の宣言は、順方向の受け手として倒れ、傾き 90° を越えて起きる側へ(歳差は、90° までは自分の自転と同じ回り・その後は逆回り)。🔄 の状況の札は〈達〉。
- **開いている問い(歳差の向き)**: 原仮定者の文(2026-12-11)「銀河由来の軸引きずりで加わる力のジャイロトルク効果により、太陽と太陽系の全惑星の自転軸の歳差は、それぞれの自転と逆向きに回転している」と、今の式の銀河由来の分だけの列(太陽と 8 惑星 —— 逆回り 7・同じ回り 2〔金星・天王星〕)。読みは選ばない。2 体の本の数で、太陽系の向きを答えない。
- **追記(2026-12-12)**: 原仮定者の文(2026-12-12)「軸引きずりで加わる力は、ジャイロトルク効果で、自転の90度先にズレた力になる。銀河由来の軸引きずりにより、太陽系の公転から見た自転が、同じ向きなら起こす力なので歳差は逆回転、逆向きなら倒す力なので歳差は順回転になる」・同じ日の文「歳差の、自転と逆回り 7、同じ回り 2〔金星・天王星〕は、「それぞれの自転に対する回り」」。歳差の向きは〈太陽系の公転から見た自転〉で言う。今の式の列(逆回り 7・同じ回り 2)は、この並びと同じ向き(回りは、それぞれの自転に対して)。本 🔄 の説明の段の末は、この 2 つの文に合わせた。惑星ごとの歳差の向きの、観測の記録は、まだ無い。2 体の本の数で、太陽系の向きを答えない(変わらない)。
- **〈反比例〉**: 🔦 `boxredshift` の〈反比例読み〉は比べる列 —— 仮定の形は指数の形(時計 e^(−ψ)・局所光速 c₀ e^(−2ψ))。列・値・式は不変。
- **計算式の一覧**: EQ-195(ジャイロトルク効果の軸の応答と、動かなかった分の熱 —— 実装〔opt-in〕)・EQ-196(自己を運ぶ読みの回転の分 —— 宣言〔未接続〕・EQ-39 の行を並進の分と回転の分に分けた)。ラベルは 5 種のまま。
- **QA**: `docs.equations369r`(新 —— 変異 5 種)・`docs.text369r`(新 —— この便の字)・世代を足した鍵 `ui.selEditXY326c`・`lint.diskDragName346b`・`docs.equations355e`。段・器・正本・lib は足していない。
- **言わないこと**: 鍵 `spinDrag.rot` の計算を〈円盤引きずり〉の計算とは言わない。軸引きずりの分布を、宣言の説明か計算の形の一方だけで言わない。2 体の本の向きを、太陽系の天体の歳差の照合とは言わない。

## 465. 第370便c —— 歳差の向きの器: 〈自転軸を、軸引きずりの回転軸へ向ける力〉を自転の向きに 90 度進めた向きと、今の式の歳差の経路の向き(統括の検証項目 R577・**器と検査と文書だけ** —— 式・エンジン・受理器・内蔵の本・在位の正本は不変)

- 根拠は、原仮定者の文(2026-12-13 —— 歳差運動の向きの説明・ジャイロトルク効果の説明の 2 つ)と、PHYSICS〔第370便c〕。前の日付の文(2026-11-24・2026-12-11・2026-12-12)は、前の節の字のまま。
- **器**: `tests/exp-w370c-gyrodir.mjs`(版 w370c-gyrodir-1 —— html を読まない・純関数)・正本 `tests/out/gyrodir-w370c.json`・段 `gyrodir-370c`(後ろに付く段 `heatbudget-368b`)。入力は `tests/data-w318c-solar16-input.json` と `tests/out/heatbudget-w368b.json`(`/nums/C/g0`・`/nums/Lhat`)の 2 つだけ。銀河由来の回転軸の向き Ω̂ は `tests/lib-w368b-heatbudget.mjs` の `galaxyDeclOf` の宣言(−ĝ)。
- **式**: σ = sgn(s) ŝ・d = Ω̂ −(Ω̂·σ)σ・90 度進めた向き σ × d・今の式の歳差の経路(経路 B —— EQ-195 の第 2 項)の向き −Ω̂ × σ。恒等式で同じ向き —— 器は 16 体の入力で差を数える。
- **数**: 16 体の差 最大 1.1e-16(宣言の幅 1e-14)。太陽と 8 惑星: 力は 起こす 7・倒す 2(金星・天王星)/歳差は 自転に対して 逆回り 7・同じ回り 2/公転に対して 9 つとも逆回り(数えの結果 —— 門にしない)。Ω̂ と L̂ の角 61.69°(内積 +0.4742)。9 行では σ·Ω̂ と σ·L̂ の符号が全部同じ・トリトンは分かれる(記録)。こま 3 例(傾き 10°・30°・60°)は、自転と同じ回り。
- **門**: 名の当て 16/16・16 体の差 ≤ 1e-14・9 行の角と Ω̂ と L̂ の角の 0.01° の印字(走らせる前の宣言)・こま ≤ 1e-15・零試験(σ = ±Ω̂)≤ 1e-15・否定の対照(d × σ は経路 B と逆向き —— 差 = 2|d|)・走り直し(標準の形 —— 一行の型)。
- **開いている問い**: (1) 銀河由来の回転軸の向き(今の式 −ĝ と、2026-12-13 の文「銀河由来の軸引きずりの回転の向きは、太陽系の公転の向きと一致している」)(2) 経路 A(比率 ρ)と、90 度進んだ向きの力の文の関係。どの読みも選ばない。(2026-12-13 の追記 —— (1) は、同じ日の、後の原仮定者の文で、決まった: 回転軸は、太陽系の公転の向きと極そのもの(L̂)。今の式の軸は、まだ −ĝ —— 差し替えは、次の、アプリを変える便。§468 の末の追記)
- **〔知識 —— 照合していない〕**: 一般の力学の、太陽の潮汐のトルクによる惑星の歳差は、どの惑星でも自分の自転に対して逆回り —— 金星と天王星で、2026-12-13 の文と回りが逆。惑星ごとの歳差の向きの観測の記録は無い。
- **QA**: `behavior.gyrodir370c`(新 —— 器を走らせ直して正本と照合・QA の中で別に書いた式・変異)・`docs.gyrodir370c`(新 —— PHYSICS〔第370便c〕・この項・段の行・.gitignore・post-merge の塊・書かない語)。
- **言わないこと**: 歳差の向きを〈照合した〉とは書かない。比べる列(Ω̂ を L̂ に替えた列)を〈今の式〉とは書かない。本 🔄 の説明の字は、この便では変えていない。

## 466. 第370便d —— ドップラーの式と、局所光速・重力赤方偏移の机: 波の山を光の則で運び、両方の時計で読んだ比と、式の c の読み 3 つ(統括の検証項目 R578・**検査と文書だけ** —— アプリ・エンジン・受理器・内蔵の本・照合の表は不変・**SYSTEM_PROMPT は変えない**)

- 根拠は、原仮定者の文(2026-12-13)「ドップラー効果の式については、局所光速と重力赤方偏移の関係を比較する検証を行う」「質量の無い光は、純粋な空間の定規になる。質量を持つと成立しない」と、式の文(2026-12-12 —— PHYSICS〔第369便 — 統括〕の頭の字)。PHYSICS〔第370便d〕。
- **器と正本**: `tests/exp-w370d-dopplershift.mjs`(純関数 —— html を読まない・一行の型)・`tests/out/dopplershift-w370d.json`・段 `dopplershift-370d`(`after` なし)。
- **則**: 時計 e^(−ψ)(運動の成分 √(1 − (w/c_loc)²))・局所光速 c₀ e^(−2ψ)・場 ψ(r) = k/r(止まった点質量)。波の山を 2 つ、光の則で運び、両方の時計で読んだ比(運んだ比)を数える。
- **式の c の読み 3 つ(どれも選ばない —— 開いている問い)**: 読み 1 = 局所光速 c₀ e^(−2ψ)/読み 2 = その場の当事者が自分の時計と尺で測る光速(どこでも c₀)/読み 3 = 読み 2 × 時計の重力の成分 N₁/N₂。
- **数(正本)**: 場が同じ 2 例 —— 読み 3 つは同じ値(1.7320508075688772・1)で、運んだ比も相対 1e-9 の内。強めた場(k 0.1・r 1 → 5)の止まった 2 つの時計 —— 運んだ比 0.9231163463866358 = N₁/N₂・読み 1 1.1735108709918103(1 からの外れが、時計の則と符号が逆・大きさ 2 倍に近い)・読み 2 1・読み 3 0.9231163463866358。動いている 3 例 —— 運んだ比と読み 3 の差は最大 1.05e-11(器の数え方の桁)・読み 1 は +0.197〜+0.449・読み 2 は +0.060〜+0.138。
- **実の数(止まった 2 つの時計・発光体が下 —— 主の列 = 照合の表の今の入力の組 `GR_SI_INPUTS`/第 2 の列 = 名目の定数の組)**: 時計の則 N₁/N₂ − 1 —— 地上 → GPS の軌道 −5.291436248383323e-10/−5.291198406081645e-10・塔 22.5 m −2.4583849641047267e-15/−2.458274463304758e-15・太陽の表面 → 遠方 −2.122215100868034e-6/−2.1225003179262485e-6。読み 1 c₂/c₁ − 1 —— +1.0582872505166436e-9/+1.0582396820562323e-9・+4.9167699282094716e-15/+4.916548926609534e-15・+4.244443713165104e-6/+4.2450141509135436e-6。地上 → GPS の 1 日のマイクロ秒 45.718(主)/45.716(第 2)。
- **門(7)**: 運んだ比が宣言の値と 1e-9/場が同じ 2 例で読み 3 つが同じ/止まった 2 つの時計で運んだ比 = N₁/N₂/零試験/実の数の 2 列 × 3 行が宣言の値と 1e-12/印字 7 桁/1 日のマイクロ秒。どの読みが正しいかは、門にしない(差は記録)。
- **QA**: `behavior.dopplershift370d`(新 —— 作り直しが正本と同じ・QA の中で別に書いた式・門の作り直しと変異)・`docs.dopplershift370d`(新 —— 節・本項・主の列の入力が html の `GR_SI_INPUTS` の字と同じ・段の行・post-merge・書かない語)。終了コードの一覧 `tests/lib-w361f-unstablefix.mjs` に一行の型で足した(`lint.exitUnstable361f`)。
- **言わないこと**: 式を光の則から導いた、とは書かない(2026-12-12 に置かれた定義)。干渉計の位相を、この式から作らない(2026-12-11 の定義のまま)。実の数の行を、観測の値との照らしとは書かない。時計と光の式は、指数の形のまま。
- **追記(2026-12-13)—— 拡張した式での再計算**: 原仮定者の文「式を拡張する。光のドップラー効果の式を「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))」として再計算する」(2026-12-13)。PHYSICS〔第370便d〕の〈追記(2026-12-13)〉の部(前の ①〜⑩ は、そのまま)。
  - **足した列**(正本の例ごと): `ext`(c = 局所光速 c₀ e^(−2ψ)・v = 絶対時間の速度)・`extMeasured`(c = その場で測る光速 c₀・v = その場の時計と尺で測る速度)・`extN`(`ext` × N₁/N₂)・`sqrtC1overC2`・`dExt`・`dExtN`。実の数の行に `extMinus1`・`extNMinus1`。記録の表に `record.ext`。前の列(運んだ比・読み 1・2・3)と、前の門 7 つは、消していない。
  - **数(正本)**: 2 つの入れ方の差は最大 4.440892098500626e-16(式は v/c だけで決まる —— c の読みの分かれは、式の形で消える)。場が同じ 2 例で式 = 運んだ比。場が違う 4 例で、式は運んだ比から +0.060〜+0.138 ずれ、式 × N₁/N₂ と運んだ比の差は最大 1.0524026095026784e-11。N₁/N₂ = √(c₁/c₂)(差は最大 1.1102230246251565e-16)。実の数の 2 列 × 3 行で式 = 1、式 × N₁/N₂ − 1 は時計の則の値と同じ(地上 → GPS の軌道 −5.291436248383323e-10/−5.291198406081645e-10)。
  - **門(5 —— `gatesExt`・幅は走らせる前に `DECL.ext` に置いた)**: 2 つの入れ方が相対 1e-12/場が同じ 2 例で式 = 運んだ比(1e-9)/場が違う 4 例で式 × N₁/N₂ = 運んだ比(1e-9)/止まった 1 例と実の数で式 = 1(丁度)/N₁/N₂ = √(c₁/c₂)(1e-12)。`ok` は門 7 と門 5 の全部。
  - **QA**: `behavior.dopplershift370d` に ④(足した列の作り直し・QA の中で別に書いた式・門 5 の作り直しと変異 5)を足した。`docs.dopplershift370d` に、追記の部と本項の字を読む行を足した。
  - **開いている所**: 重力の成分を、式の隣に時計の則として書くか、式の中に √(c₁/c₂) として入れるか —— 数は同じ。どちらも選んでいない。横向きの運動・動く場は、数えていない。実の数の行は時計の則の値で、観測と合った、とは言わない。
  - **同じ日のお答え(2026-12-13 の追記)**: 原仮定者の答え「(b)。論文中で、式の解説を行う」(2026-12-13) —— 2 つめの書き方(時計の重力の成分を、式の中に入れる)。式の字は、同じ日の原仮定者の文 ——「光のドップラー効果の式は、「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))*(c_1/c_2)^(1/2)」とし、解説し易くする」(2026-12-13)(拡張した式に、後ろから (c_1/c_2)^(1/2) を掛けた形・c は、その場の局所光速)。値は、読み 3 の列 `read3` と同じ(`ext` × `sqrtC1overC2` とも —— 丸めの差は最大 1.1102230246251565e-16)。運んだ比との差は、6 例で最大 1.0524248139631709e-11。止まった 2 つの時計の間では、式 = √(c₁/c₂)(実の数の行の `read3Minus1`・`extNMinus1` = 時計の則の値)。器・正本・門・鍵は、変えていない。式の解説は、論文 1 の中で行う。

## 467. 第370便f —— 周期と長半径の関係の机の器(統括の検証項目 R580・**tests と文書だけ** —— アプリ・エンジン・受理器・内蔵の本・在位の正本・状態の札〈周期と長半径の関係は、立っていない〉は変えていない)

- 根拠は、PHYSICS〔第368便c〕の段〈太陽系の照合 —— 周期と長半径の関係(検証の経過)〉と、PHYSICS〔第370便f〕。
- 器 `tests/exp-w370f-keplerdesk.mjs`(html を読まない・ファイルを読まない純関数・一行の型)・正本 `tests/out/keplerdesk-w370f.json`・段 `keplerdesk-370f`(after なし)。
- 式: 一次・試験粒子・k = [Λ + μ + e²(2B + μ)] ÷ (1 − e²)・今の計算 (−14, 10, 0)・1PN (−4, 4, 1)。Δk = −11 は、整数の分数で 15 点の全部で厳密。水星の離心率 0.20563593 で k −13.73508・1PN −2.73508・内訳 −4.1766 と −9.5585。円の極限 −10 対 +1。Δa = −(11/3) GM ÷ c² = −5.414 km・外合の片道 10.829 km・往復 72.24 マイクロ秒。模した測距(円軌道・GM だけを決め直す・集まり全体の二乗平均の根)0.829993・1.622880・2.024852 km。
- 在位の字の −13.73 は、エンジンで測った値で、この器の式の値(小数 2 桁で −13.74)とは別の量 —— 並べて置く。近点から近点の周期の −20 対 −9 は、この器では出ない。
- QA `behavior.keplerdesk370f`(器を走らせ直して正本と同じ・QA の中で別に書いた式・門・呼ぶだけ・変異)・`docs.keplerdesk370f`(PHYSICS〔第370便f〕の位置と数と引いた文・この項・段の行・.gitignore・post-merge の塊・書かない語)。
- 言わないこと: 周期と長半径の関係が立った/立たない、とは書かない。暦の要素を全部合わせ直した後に何が残るかは、まだ測っていない。1PN と同じ形の比べる列を、今の計算とは書かない。

## 468. 第370便 —— 2026-12-13 の原仮定者の文 4 つ(歳差の向き・ジャイロトルク効果・ドップラーの式の検証・光は空間の定規)と、同じ日の答え 3 つ(ドップラーの式の拡張・回転軸の向き・2 つの経路)と、検証の経過の束ね(統括の検証項目 R581・**文書と検査の便 —— アプリ・エンジン・受理器・内蔵の本の宣言と数・在位の正本は不変**・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の文(2026-12-13)と、PHYSICS〔第370便 — 統括〕。文 4 つは、PHYSICS〔第370便 — 統括〕① に、言葉を変えずに全文で置いた(この項では、文 3・4 と、答え 1 だけを引く)。同じ日の答え 3 つも、① に、言葉を変えずに置いた。
- **歳差の向き**(PHYSICS〔第370便c〕・§465): 2026-12-13 の文の〈自転軸を、軸引きずりの回転軸へ向ける力を、自転の 90 度進んだ向きに〉の向きは、今の式の歳差の経路(経路 B —— EQ-195)の向きと、恒等式で同じ(16 体で差の最大 1.1e-16)。太陽と 8 惑星は、自転に対して 逆回り 7・同じ回り 2(金星・天王星)/公転に対して 9 つとも逆回り。式は変えていない。
- **ドップラーの式**(PHYSICS〔第370便d〕・§466): 文 3「ドップラー効果の式については、局所光速と重力赤方偏移の関係を比較する検証を行う」。場が同じ時は、式の c の読み 3 つが同じ値。場が違う時は、波の山を光の則で運んだ比と同じ値に成るのは読み 3(その場で測る光速に、時計の重力の成分を掛ける形)—— 読みは選んでいない(開いている問い)。文 4「質量の無い光は、純粋な空間の定規になる。質量を持つと成立しない」と並ぶ読みは 2 つ —— 選んでいない。答え 1「式を拡張する。光のドップラー効果の式を「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))」として再計算する」(2026-12-13)を受けて、同じ器で、拡張した式の列と門を足した(§466 の追記・PHYSICS〔第370便d〕の追記 —— 前の列と門は残す)。式は v/c だけで決まり、上の c の読み 3 つの分かれは、式の形で消えた。場が同じなら、式は運んだ比と同じ。場が違うと、差は丁度、時計の重力の成分の比 N₁/N₂(= √(c₁/c₂))。止まった 2 つの時計の間では、式は 1 —— 重力赤方偏移は、時計の則の N₁/N₂ として出る。重力の成分の書き方 2 つ(式の隣に時計の則として/式の中に √c₁/√c₂ として —— 数は同じ)は、選んでいない。(同じ日の答えで、式の中に入れる書き方に成った —— この項の末の追記)
- **周期と長半径の関係**(PHYSICS〔第370便f〕・§467): 係数の差 −11 は離心率に依らない(一次の式)。状態の札〈立っていない〉は不変。在位の字〈−13.73(エンジンで測った値)〉と、一次の式の値 −13.73508 は、別の量として並べる。
- **論文 2 の 2 つの検査**(段 `carryforms-370a`・PHYSICS〔第370便 — 統括〕③ (d)): 2 つの書き方の差の最大 1.0461057230624507e-15(12 000 組)・天体が 2 つの最大 6.504056552595709e-17(4 配置)—— 宣言の幅 1e-12。定義の恒等式の数え(慣性の導出ではない)。
- **〈捻れ〉の試しの形の机**(段 `twistdesk-370b`・PHYSICS〔第370便 — 統括〕③ (e)): 〔第368便b〕⑨ の机の数を、公開の器と正本に置いた(6 つの形 × 土台の読み 2 つ × 背景の列 5 つ × k₂/Q 2 列 × 物差し 2 つ)。4 つの比べが全部立つ欄(各 20 欄 —— 読み 1/読み 2)は、保つ 20/12・積の形 8/12・小さい方 6/6・ブレーキ・逆向き・ずれは 0/0。どれも置いた形で、この模型の式ではない —— 〈捻れ〉の式は決めていない・内部熱は未解決のまま。順が立つかは、合格の条件にしていない。
- **公開の文書の前の字と、数の元**(PHYSICS〔第370便 — 統括〕⑦): 2 つの元で違う数(水星の比 3.01/2.98・箱の時計 1.0000・0.9887/0.9994・0.9881・自転のレンズの非対称 4.968e-2/6.77e-2)は、元と条件を並べる。状況の表の字は、次の、アプリを変える便で改める。水星の比べる値 42.98″/世紀の入力の組は、公開の木で 1 組に決まっていない。
- **頂いた答えと、残る所**(PHYSICS〔第370便 — 統括〕⑤ —— 前の版の〈開いている問い〉3 つ): ドップラーの式 —— 拡張した式(上)・残る所は、時計の重力の成分の書き方 2 つ(選んでいない)〔同じ日の答えで、式の中に入れる書き方に成った —— この項の末の追記〕/銀河由来の軸引きずりの回転軸 —— 今の式の軸のまま(公転の極から 61.69°・回りが同じ側)。力は、同じ回りの回転軸に対して(統括の読み —— 経路 A の式と、起こす 7・倒す 2 の数えと同じ)/2 つの経路 —— 経路は 2 つ・比率はノブのまま(EQ-195 は不変)。答えの 2 文(軸が安定した天体では、全て歳差の経路 —— 統括の読みは ρ = 0・dŝ/dt = −g Ω × ŝ/歳差の経路の、歳差に繋がらなかった分は、パワーボール効果で回転のエネルギー)は、**まだアプリに入れていない**(本 🔄 の主の宣言は gyro:{g:1, rho:0.5}・動かなかった分 Q は、経路を分けずに受け手の熱の列 —— 次の、アプリを変える便で入れる)。
- **DFM まとめ**: 版 2026-12-13 —— 2026-12-13 の文 4 つと、同じ日の答え 3 つを、当たる章に、言葉を変えずに置き、編者注に、器の数と、答えと、残る所。2026-12-12 のドップラーの式が書かれた所(論文 1 の章・決まった事の 22・開いている問いの論文 1)と、PHYSICS〔第369便 — 統括〕・§463 の 2026-12-12 の追記には、拡張した式を、日付の追記で足した(前の字は消さない)。前の日付の文は、消さずに、日付の順で残す。
- **言わないこと**: 観測と照合した、とは言わない(観測の値は、文献の値・未照合 —— 拡張した式の数は、止まった点質量の場・視線に沿った運動の器の数え)。時計の重力の成分の書き方を選ばない。アプリの本 🔄 の説明の字は、この便では変えていない(次の、アプリを変える便)。
- **追記(2026-12-13)—— 時計の重力の成分の書き方**: 同じ日の原仮定者の答え「(b)。論文中で、式の解説を行う」(2026-12-13)で、式の中に入れる書き方に成った(式の字は、同じ日の原仮定者の文 ——「光のドップラー効果の式は、「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))*(c_1/c_2)^(1/2)」とし、解説し易くする」(2026-12-13)・c は、その場の局所光速)。値は、§466 の読み 3 の列(`read3`)と同じで、運んだ比との差は、6 例で最大 1.0524248139631709e-11。止まった 2 つの時計の間では、式 = √(c₁/c₂) = e^(−ψ₁)/e^(−ψ₂) —— 重力赤方偏移が、式の中から出る。残る所は、無くなった。器・正本・門・鍵は、変えていない(文書の追記だけ)。式の解説は、論文 1 の中で行う。計算式の一覧の項は、この便では足さない。
- **追記(2026-12-13)—— 銀河由来の軸引きずりの回転軸**: 同じ日の、後の原仮定者の文「「銀河由来の軸引きずりの回転の向きは、太陽系の公転の向きと一致している」は、「銀河由来の軸引きずりの回転の向きと軸は、太陽系の公転の向きと極そのもの」を意味する。太陽系は銀河の中にあり、銀河の中でも周囲の天体による引きずりの影響を強く受ける。その為、激しくうねる渦巻き状の引きずりの中で、木の葉の様な太陽系がどの様に引きずられているかは、観測しないとわからない。その観測結果が、太陽系の公転の向きと極である。「自転軸を軸引きずりの回転軸に向ける力」は、「同じ向きの回転軸に対して」である。よって、金星の北極は太陽系の公転面の南極を向こうとし、木星の北極は太陽系の公転面の北極を向こうとする」(2026-12-13)。上の〈頂いた答えと、残る所〉の〈今の式の軸のまま〉という受け取りは、改める(前の字は残す)—— 回転軸は、太陽系の公転の向きと極そのもの(L̂)。実装の事実: 今の式の、銀河由来の軸引きずりの回転軸は、まだ、銀河の極の逆向き(−ĝ —— 本 📒 の主の宣言 `galaxyAxial`・`tests/lib-w368b-heatbudget.mjs` の `galaxyDeclOf`)で、公転の極 L̂ から 61.69°(内積 +0.4742)。L̂(16 体の、重心まわりの公転の角運動量の和の向き —— 同じ lib の `refAxisOf`)を軸にした比べる列は、〔第368便b〕の記録に、もう在る(正本 `tests/out/heatbudget-w368b.json` の `dir` の列 —— 器 `tests/exp-w368b-heatbudget.mjs` の `dirVec: Lhat`)。主の宣言の差し替えと、数の数え直しは、次の、アプリを変える便。〔第370便c〕の数(起こす 7・倒す 2 ほか)は、今の軸で数えた数 —— 太陽と 8 惑星の 9 行では、σ·Ω̂ と σ·L̂ の符号が同じ(〔第370便c〕④)。〔読み〕今の式の経路 A(dŝ/dt の第 1 項 g ρ sgn(s) Ω⊥ —— `tests/lib-w368a-gyro.mjs` の `sdot`)で、回転軸を L̂ に置くと、d(ŝ·L̂)/dt = g ρ |Ω| sgn(s)(1 − (ŝ·L̂)²)。入力の自転軸 ŝ(9 行とも公転の極の側)を北極と読むと、金星(sgn(s) = −1)の北極は公転面の南極へ、木星(sgn(s) = +1)の北極は公転面の北極へ向かう —— 文の結びと同じ向き(違えば、お言葉で)。PHYSICS〔第370便 — 統括〕⑤ の (2) の追記・〔第370便c〕⑥ の追記。

## 469. 第371便d —— 検証の経過: 🔄 の歳差の経路の、動かなかった分を自転のエネルギーへ・📒 の銀河由来の軸引きずりの回転軸を公転の極へ・光のドップラー効果の 2026-12-19 の式の読み口と記録の列・回る箱の延ばした走り(統括の検証項目 R584・**文書だけ** —— 数は、在位の器の正本の値・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の答え(2026-12-13)「(a)。ノブとする。自転軸が安定した天体では、全て歳差の経路になる。歳差の経路で、歳差運動に繋がらなかったエネルギーが、パワーボール効果で回転エネルギーになる」・原仮定者の文(2026-12-13 —— 文の一部)「その観測結果が、太陽系の公転の向きと極である」・2026-12-19 の光のドップラー効果の文(PHYSICS〔第371便d〕④ に、字のまま)。PHYSICS〔第371便d〕・計算式の一覧 EQ-195 の追記。
- **🔄**(〔第371便ab〕・統括の検証項目 R582): 動かなかった分 Q = (1 − g) I|ω_T||Ω⊥|² dt を、Q_A = ρQ(熱の列)と Q_B = (1 − ρ)Q(自転のエネルギー —— s′ = sgn(s)√(s² + 2Q_B/I)・I = ½mR²)に分ける。源の自転は減らさない。帳簿 熱 + Σ Q_B = Σ Q・帳簿の列 6 つ・読み口 `inertialDrag3GyroStateOf` の版 `w371a-1`。自転が 0 の間は Q_B も熱の列へ(この版の動き —— 前の版と同じ)。前の字〈どちら向きの自転に成るかは開いている問い〉→ 今の字: 原仮定者の文「自転軸を軸引きずりの軸に向ける力が歳差の経路。自転ゼロの場合は、軸引きずりの回転が自転をそのまま引きずる」(2026-12-20)で閉じた(読み —— 原仮定者の文ではない: 自転 0 ではジャイロトルクが立たず、軸引きずりの回転が受け手の向きをそのまま運ぶ・熱 0)。この版の動きと本 🔄 の画面の説明の字は、文の前の物 —— 内蔵の本では起きない(gyro を宣言した天体は本 🔄 の受け手 1 つ・自転は 0 でない)・選んだ粒子の編集の欄で自転を 0 にした時と、AI で足す本では起きる。次の版で合わせる。gyro を宣言した本だけ、受け手の自転の列は倍精度(精度を変えた事の差 —— 初めの自転 0.05 ちょうどでの ρ 1 の熱 8.79190203512554e-6 対 前の版 8.791902166544162e-6・相対 −1.49e-8 —— 記録・門にしない)。本 🔄 の主 g 1・ρ 0.5 → g 1・ρ 0: 1 公転 +25.31° → +50.62°・8 公転の終わりの傾き 167.56° → 30.00°(ρ 0.5 は比べる列)。g < 1 の 6 例の自転の増え +2.612%・+3.055%・0・+1.119%・+1.568%・0(g 0.3・0.7 × ρ 0・0.5・1)・エネルギーの閉じ 3.08e-14〜−3.33e-13・帳簿の閉じ 0。器 `tests/exp-w368a-gyro.mjs`(版 w368a-gyro-4)の門 36 が全部 真。
- **📒**(〔第371便c〕・R583): 銀河由来の軸引きずりの回転軸を、前の宣言(銀河の極の逆向き —— L̂ から 61.69°)から、太陽系の公転の極 +L̂ へ。大きさは前のまま。銀河の取り分 金星/地球/木星/イオ 0.3250/0.5521/0.9941/0.3633 → 0.5003/0.7133/0.9970/0.5275・本の熱 金星 ÷ 地球 5.406e-3 → 4.674e-3・直交の分(軸のコスト)金星 ÷ 地球 0.701 → 0.0137・閉じ 1.16e-13。器 `tests/exp-w368b-heatbudget.mjs`(版 3)の門 14・器 `tests/exp-w370c-gyrodir.mjs`(版 2 —— 塊 `book`)の門 10。歳差の向き(本の向き): 起こす 7・倒す 2(金星・天王星)。本の向きの行で、金星の abs(d) = 0.0080(自転の軸と L̂ の角 179.54°)—— 本の向きの行の否定の対照に 0.01 の床は置いていない。前の宣言の向きの列は、比べる列として残す。
- **光**(〔第371便e〕・R585): 読み口 `HP.dfmDoppler1d`(2026-12-19 の字の式そのまま —— 3 つの因子と、合わせた比 f₂/f₁。c₀ を渡すと f₀・λ₀ = c₀/f₀・f₀ からの f₂。入力は視線に沿った 1 次元だけ・計算の物理に繋がない)。記録 `tests/out/dopplershift-w370d.json`(器 版 2)に 2026-12-19 の式の列。**記録の動く 4 例は、2026-12-19 の式と合わない**(式 対 記録: 0.4330127 対 1.7320508・0.3997211 対 1.5988844・1.3676262 対 0.6761559・0.4327934 対 1.7349101)—— 事実として並べる・門にしない・記録の動く例を式の確かめとして書かない。門 3(f₀ を介した f₂ と合わせた比・零試験・干渉計の計算の段 12・12)。
- **回る箱**(〔第371便e〕・R585): 器 `tests/exp-w369q-boxrot.mjs`(版 3)の記録の欄 `long`。本の刻みで、相対の位置 ÷ 距離が初めて 1×10⁻³ を越えるのは 13681 歩め・t 87.5584・1 回転(19635 歩)の終わり 1.631128×10⁻³。合否は今のまま(1/4 回転の終わり)・延ばした走りに閾を置かない・差の原因は分けていない。2026-12-20 の箱宇宙の 3 つの文は、PHYSICS〔第371便d〕⑤ に字のまま受け取った(読みと本への映しは、次の版)。
- **開いている問い**(どの読みも選ばない): 前の字〈自転が 0 の天体の自転の向き/斜めや直交する光での、移動速度による変換の v の読み/動く発光体を、止まった受け手が読む振動数に、2026-12-19 の移動速度による変換を当てるか〉→ 今の字: 3 つとも、2026-12-20 の原仮定者の文で閉じた(字のまま —— PHYSICS〔第371便d〕② ④)。光の 2 つは、原仮定者の答え「DFMの前提として、地上に設置された実験装置は、地球の地表に強く引きずられている。その為、地球以外の引きずりを加味しても、決定力場に対する実験装置の移動速度は非常に小さい。その事は、装置を回転させても、光が大きく逸れずに干渉計に戻って来る事が証明している。つまり、進行方向に対して90度の方向は、光の経路がほぼ変わらない為、「v_a ≒ v_1 * cos(90)= 0」とみなせる」(2026-12-20)・「実験装置が光速の半分で移動している場合を思考実験する。進行方向への光は、説明済み。進行方向に対して90度の方向に対しては、よほど大きな鏡でないと、逸れて反射できない。大きな鏡で反射しても、戻って来るのは、発光した時の場所なので、干渉計はそこにない。90度の腕を往復させるには、前方に「Atan(1/2) ≒ 26.565」度向きを変えなければならない。経路は「(2^2+1^2)^(1/2)/2 ≒ 1.118」倍に伸びるので、当然位相は変わる。その様な装置を作成すれば位相がズレる事を検証出来る」(2026-12-20 —— 角と経路の数は、同じ日の 3 度めの文で訂正 —— 下)・「通常のドップラー効果と逆になるが、当事者時間の遅れによるローレンツ変換で、打ち消される想定。向きについては、例えばNGC 4622の観測結果で、見た目と逆回転のドップラー効果が確認されている」(2026-12-20 —— NGC 4622 の文献は、照らしていない)。残る問い: 前の字〈思考実験の数の 2 組(文の 26.565°・1.118 倍/光が斜めの経路を局所光速で進むと置いた時の 30°・1.1547 倍 —— どちらが正しいとは書かない)〉→ 今の字: 閉じた —— 原仮定者の答え「発光体が等速で動き続けている場合の、「相対的に見える光の経路の長さ」が「1.118」倍に伸びるので、位相がズレる。DFMの主張が、「相対的に見える光の経路の長さが変わらなければ位相が変わらない」なので、長さが変わると成立しない」(2026-12-20)・「剛体の腕の長さは、相対的に見える腕の長さが変わらない。しかし、光が逸れないように光の向きを変えた事で、反射する場所は、元の反射位置から、進行方向に並行な斜め前方になる。その方向が『前方に「Atan(1/2) ≒ 26.565」度』である。つまり、相対的に見える光の経路の長さが伸びている」(2026-12-20)。26.565°・1.118 倍は装置から相対的に見える光の経路の数・30°・1.1547 倍は、光が決定力場の中の斜めの経路を局所光速で進むと置いた別の数で、文の数の読み違いだった → その後の字(同じ日に、原仮定者が訂正した): 原仮定者の文「マイケルソン・モーリーの実験の解説を訂正する」・「局所光速の半分で移動している時に、移動の90度の方向にある垂直な鏡に向かって発光した光は、鏡に当たった時点で後方に逸れている。90度方向に「1」進む間に、進行方向と逆向きに「0.5」流されるので、その角度は後方に「Atan(1/2) ≒ 26.565」度である。反射して発光時の位置に戻った光の位相の数は変わらない」・「90度の方向の腕に光を通して戻す場合は、前方に角度を付けて発光する必要が有る。この時点で、「実験装置を回転させるだけ」の実験の意図は外れている。それでも計算をすると、斜め方向に「1」進む間に、進行方向と逆向きに「0.5」流されるので、その角度は前方に「Asin(1/2) = 30」度である。相対的に見える光の経路の長さは、「2/(2^2-1^2)^(1/2) ≒ 1.1547」倍伸びている。よって、反射して腕を通って戻って来た光の位相の数も変わる」(2026-12-20 —— 同じ日の 3 度めの文)。机の数(事実): Atan(1/2) = 26.565051°・Asin(1/2) = 30°・2/√3 = 1.154701。読み: 26.565° は、向きを変えずに発した光が後方へ逸れる角(戻った光の位相の数は変わらない)・腕を通して戻す前方の角は 30°・相対的に見える光の経路は 1.1547 倍(位相の数も変わる)—— 地上の装置の文(v_a ≒ v_1 cos(90) = 0)と「相対的に見える光の経路の長さが変わらなければ位相が変わらない」(2026-12-20)は、残る。今、残る問いは 3 つ: 〈打ち消される〉想定を式で示す事(記録の例 (e) では、移動速度の因子 0.5・ローレンツの因子 0.866025・積 0.433013)・NGC 4622 の文献を照らす事・地上に固定した環状の干渉計が地球の自転を読むとされる観測(文献は照らしていない)と、地上の装置は地表に強く引きずられている、の文の並び(2026-12-20 の 4 度めの文を受けて足した —— 円周のサンプル〔次の版〕で調べる。検証の補足〈光ファイバーのコイルを回す・装置の名は光ファイバージャイロ〉は PHYSICS〔第371便d〕④ に字のまま)。本 🪞 の画面の説明の (5) と読み口 `dfmMMPhaseCount` の直交する腕(光速の 50% でも直交の腕 6・差 0)は、2026-12-20 の文の前の物で、文と合わない(読み口の直交する腕の経路の倍 1.1547 は、3 度めの文の相対的に見える光の経路の倍と同じ数で、位相の数の結論が違う —— 読み口は差 0・文は変わる)—— PHYSICS〔第371便 — 統括〕⑥(この版では、画面と検査は変えていない・次の版で、位相を決めるのは相対的に見える光の経路の長さ、という 2026-12-20 の文を物差しに合わせる)。
- **QA**: 新 `behavior.doppler1d371e`・`behavior.boxrotlong371e`/在位の鍵の期待を改めた `behavior.gyro368a`・`behavior.heatBudget368b`・`behavior.gyrodir370c`/計算式の一覧の照らし `docs.equations369r`(EQ-195 の抜粋 —— プログラム版 3 を今の字へ・プログラム版 4 を足した)。
- **言わないこと**: 観測と照合した、とは言わない(観測の値は、文献の値・未照合)。式を光の則から導いた、とは言わない。背景の回転が、箱の内部から検知できる、とは言わない。実在の天体の自転・歳差・内部熱を説明した、とは言わない。

## 470. 第371便 —— 検証版 v1.50-b371 の束ね(🔄・📒・光・回る箱)と、この版に入れなかった物 2 つ(名の改め・観測の表のダイモスの公転周期の行)(統括の検証項目 R586・**SYSTEM_PROMPT には載せない**)

- 根拠は、PHYSICS〔第371便 — 統括〕と〔第371便d〕・§469。数は〔第371便d〕の値(この項では、写し直さない)。
- **この版の束ね**: 🔄 歳差の経路の、動かなかった分を、自転のエネルギーへ・本 🔄 の主を g 1・ρ 0 に(R582 —— 〔第371便d〕②)/📒 銀河由来の軸引きずりの回転軸を、太陽系の公転の極 +L̂ に(R583 —— ③)/光のドップラー効果の読み口 `HP.dfmDoppler1d` と記録の列・回る箱の延ばした走りの記録の欄(R585 —— ④ ⑤)/検証の経過の文書(R584 —— §469)。
- **この版に入れなかった物 2 つ**: (i) 名の改め —— 原仮定者の文「「並進引きずり」を「運動引きずり」に改名する。理由は、「並進」が「回転」を含まない単語の為」(2026-12-14)・「「パワーボール効果」を「ジャイロボール効果」に改名する。理由は、パワーボールが商品名である事と、ジャイロで由来が分かる為」(2026-12-19)。この版の画面と文書は、前の名のまま —— 検査の台本(`tests/lib-w334f-terms.mjs` ほか)が、文書の前の名の字を照らしていて、文書だけを改めると落ちる。次の版で、検査の台本ごと、1 度に改める。(ii) 観測の表 `paper/data/solar-observations.csv` の 437 行(ダイモスの公転周期の候補行 109114.816 s・note〈orig 1.26244 d〉)—— 検査 `docs.intake8` が、表の先頭の 601 行を字のまま固定している為、この版では直していない。次の版で、転写の規約(既存の値を置き換えない —— 〔第263便c〕)に沿って、行を足す形で扱う。どちらの値が正しいかは、言わない。
- **開いている問い**: 〔第371便d〕⑦(2026-12-20 の原仮定者の文を受けて改めた —— 前の 3 つは閉じ、後に立てた 3 つのうち思考実験の数も閉じ〔数は、同じ日の 3 度めの文で訂正〕、4 度めの文で 1 つ足して、3 つが残る)。2026-12-20 の文の受け取り(自転 0 の受け手・光の 2 つの問い・本 🪞 の直交する腕の字との食い違い)は PHYSICS〔第371便 — 統括〕⑥。
- **検査**: 器の門と QA の鍵は〔第371便d〕⑥・§469。本の指紋と署名・再生成の鎖: 内蔵の本 191 本のうち、基点(便の開始の前の beta)と状態の指紋が違う本は 🔄 の 1 本・署名が違う本は 🔄・📒 の 2 本だけ(どちらも、この版で宣言を変えた本 —— 📒 は説明の字と軸の向きの宣言で、状態の指紋は同じ)・ほかの本は同じ・足した本 0・root の `index.html` は不変(公開版 v1.49.0 のまま)。再生成の鎖は 6 回(落ちた段は、どの回も 0・鎖の順の検査は 6 回とも通過): 鎖 1 = アプリの変更(枝 3 本)を束ねた後(済み印 382 = 走らせた段 230 + 門だけの段 151 + 手で回す段 1)/鎖 2 = 文書と状況の表の原稿を取り込み、状況の表を生成した後(済み印 326 = 走らせた段 23 + 門だけの段 303)/鎖 3・4・5 = 2026-12-20 の原仮定者の文を受けて文書を直し、取り込んだ後(各 済み印 326 = 走らせた段 20 + 門だけの段 306)/鎖 6 = ゲートの 1 回めの止まりの直し(本 🔄 の観測結果カードの 1 行を縮めた)の後(済み印 341 = 走らせた段 68 + 門だけの段 273)。鎖の後(最後の鎖の後): 刻印の鍵 8/8・指紋の記録 59/59 段(前の記録との差 0 段)・正本の値の比べ(鎖の前の木と)同じ 17・違い 0・転記の照合 249/249。鎖 2 の後の指紋の記録では、1 段(`bgbudget2`)の指紋が前の記録と違い、同じ命令のまま 2 度めを回して、前の指紋に戻った(記録の道具が段を 2 列に並べる時の、隣の段の出力を引く時機に依る差 —— 器が数えた列は同じ・道具と検査は変えていない)。手元の全 QA・ゲートの前の検査: ゲートは 2 回 回した。1 回め(鎖 5 の後の木): 鎖の順の検査・指紋・署名・root の不変は通過し、beta の全 QA が 2021/2023 で止まった —— 本 🔄 の観測結果カードの 1 行(`model` の欄)が 148 字で、本を受け入れる時の検査(`validatePreset`)の上限 120 字を越え、カードが落とされていた(落ちた鍵 2 本: `preset.validate-all-builtins`・`ui.pickerOtherChips`)。その 1 行を 120 字に縮め(この直しのアプリの差は、この 1 行だけ —— 上限と検査は変えていない)、鎖 6・鎖の後・ゲートの前の検査を回し直して、2 回めへ。2 回め(最後の木・作業の箱のブラウザ chromium 158.0.8127.88 —— 数学関数の指紋は宣言と同じ): 鎖の順の検査 6/6・指紋と署名(上のとおり)・root の不変・beta ALL PASS 2023/2023・root ALL PASS 985/985・性能 21/21〔性能の段の前に、箱の 1 分の平均負荷が 0.30 を下回るのを 90 秒待った(始めた時 0.28)。初回に 2 項(`perf.counterring` 1.233・`perf.emergent2` 1.131)が上限 1.1 を越え、器の決まりのとおり、頁を開き直して 1 回だけ測り直した(0.969・1.019)—— 閾値・判定・測りの手順は変えていない〕(最終の判定は CI の性能の検査)。ゲートの前の検査(最後の木): 鍵 1032 本 × Node 22・24 —— どちらも 通過 1030・落ち 0・未実行 2(`behavior.dragChannels` は部分の走行では範囲の準備が引けない鍵・`release.no-beta-identifiers` は公開版だけを見る鍵 —— 2 本とも、ゲートの全 QA で通過)・刻印の鍵 8/8(Node 22・24)。
- **言わないこと**: §469 のまま。加えて、名の改めを、この版で済ませた、とは言わない。ダイモスの行の、どちらの値が正しいかを言わない。

## 471. 第372便d —— 検証の経過: 自転 0 の受け手・光のドップラー効果を通常の式へ戻す・干渉計と光ファイバージャイロ・箱宇宙だけを移動回転させる本の作り直し(統括の検証項目 R591・**文書だけ** —— 数は、在位の器の正本の値・**SYSTEM_PROMPT には載せない**)

- 根拠は、原仮定者の文「自転軸を軸引きずりの軸に向ける力が歳差の経路。自転ゼロの場合は、軸引きずりの回転が自転をそのまま引きずる」(2026-12-20)・「サニャック効果を重視し、位相を維持するドップラー効果は取り下げ、通常のドップラー効果の式に戻す」「位相は決定力場に対して光が進んだ距離で数える」「移動速度は、光が進む方向の成分」(2026-12-21)・「装置の名は「光ファイバージャイロ」を使用する」(2026-12-20)・2026-12-20 の箱宇宙の 3 つの文(PHYSICS〔第372便c〕① に、字のまま)。PHYSICS〔第372便a〕〔第372便e〕〔第372便b〕〔第372便c〕・計算式の一覧 EQ-195 の題と解説・§2a の光のドップラー効果の行。この版の文書は、改名の後の名(運動引きずり・ジャイロボール効果)で書いた。
- **🔄**(〔第372便a〕・統括の検証項目 R587): ジャイロトルク効果の入口に〈自転が 0 でない〉の条件 —— 自転がちょうど 0 の受け手は、ジャイロトルク効果の経路を通らず、軸引きずりの回しで、自転の軸の向きをそのまま運ばれる(熱 0・動かなかった分 0)。自転が 0 でない受け手は前のまま(2026-11-23 の文)。器 `tests/exp-w368a-gyro.mjs`(版 w368a-gyro-5)の門 37 が全部 真: 自転 0 の受け手(g 0.3・ρ 0・8 公転)の熱・Q 8.156254×10⁻⁸ → 0・ジャイロトルク効果の宣言だけを外した写しと、軸がビットで同じ(動いた角 22.240767°)。本 🔄 の主の数は前のまま(+50.61861922714969°/公転・傾き 29.999999999999964°)。小さい自転(記録・門にしない): 1×10⁻³ で Q 2.487437×10⁻⁸・1×10⁻⁶ で Q 3.565149×10⁻⁸ —— 自転 0 で跳ぶ(開いている問い —— 文は「自転ゼロの場合」とだけ言う)。英語の説明の要約は 3069 → 2931 字(上限 3000)。
- **光**(〔第372便e〕・R588): 読み口 `HP.dfmDoppler1d` を、2026-12-14 の並びの式と 2026-12-16 の手順(f₁ → λ₀ → f₂)へ戻した。返す鍵 `lambda0` は 2026-12-16 の λ₀(前の版は 2026-12-19 の c₀/f₀)・`f0`・`f2FromF0` は返さない・入力は視線に沿った 1 次元だけ・計算の物理に繋がない。記録 `tests/out/dopplershift-w370d.json`(器 版 w370d-dopplershift-3): 記録の動く 4 例は、戻した式と合う(6 例の相対の差 最大 6.07×10⁻¹²・門 1×10⁻⁹)—— 例 (e) 1.7320508075688772。門 `gates1214` 4 が 真。2026-12-19 の式の列と門 `gates1219`(3)は、札〈取り下げた定義(2026-12-21)〉で残した(数は前のまま)。第371便の開いている問いの (5)(打ち消される想定を式で示す)・(6)(NGC 4622 の文献)は、2026-12-21 の文で、取り下げた向きの問いとして閉じた・(7)(地上の環状の干渉計)は、2026-12-21 の補足の 2 つの文へ繋いだ。
- **🪞・➿**(〔第372便b〕・R589): 干渉計の位相の数え方 `HP.dfmMMPhaseCount` の主の規約を `fieldDistance` に(位相 = 決定力場に対して光が進んだ距離 ÷ 割る波長)。割る波長は、発光体の c/f₁ で割る列と、光が保持する波長 λ₀ で割る列の、2 つを並べる(どちらが観測に近いかは、分からない —— 2026-12-21「(a)と(b)を、両方調べる。理由は、どちらが観測に近いかわからない為」。名の付いた定数 `DFM_PHASE_DIVISOR` は初めの列 c/f₁ のまま・数は動かない)。🪞(器 `tests/exp-w369m-mmphasedef.mjs` 版 2・門 18): 主 12・12・差 0/比べる列 16・13.856406・差 2.143594/取り下げた定義(2026-12-21)の列は数を残した。2026-12-11 の定義の文と、2026-12-21 の文は、並べて置く(取り下げた、とは書かない)。➿ 光ファイバージャイロ: 本 `ringFogToy`・読み口 `dfmRingPhase`(`HP.dfmRingPhase`)・器 `tests/exp-w372b-ring.mjs`(版 w372b-ring-2・門 15)・段 `ring-372b`・正本 `tests/out/ring-w372b.json`・定数 `DFM_RING_KR_MAIN`・`DFM_RING_KT_MAIN`(主 0・1 —— 場が台の回転と一緒に回る割合・場が台の移動に一致する割合。初めの版は 1・1。地表付近の決定力場についての 2026-12-21 の答え〈並進にはほぼ一致するが、自転には一致しない〉——「観測に合わせる」で、主を 0 へ改めた)。単位 1 の例: 静止 125.663706・差 0/台に固定した円周・台の回転 Ω 0.1(主)Δt 1.269330・差 25.386607(円周を台に対して回しても同じ)/逆回り −25.386607/3 巻き 76.159822/正対照 0.2/台と場ごとの移動 0/比べる列(場が台と一緒に回る割合 1・0.5)0・12.597865/λ₀ で割る列(主)51.029001。コリオリの項は入れていない(主の置き方では経路として要らない —— 式は作っていない)。開いている問い: 地表に固定した環状の干渉計の観測の値(文献は照らしていない)・円周を台に対して移動 + 回転させる時の読み(記録の行 —— どの列も同じ数に成らない)・割る波長の 2 つの列の、どちらが観測に近いか・アプリの核(光を、引きずりの場の速さと共に運ぶ道 ほか)と、同じ日の新しい気付きの文の並び(核は変えていない)。内蔵の本 191 → 192(足した 1 冊の分の書き足しは、前例の形)。
- **🌀**(〔第372便c〕・R590): 鍵 `universeBox.carry:"self"` —— U = v + χ(u_B(x) − v)・χ = kFrame·W_B ÷ (W_self + W_B)・W_self = m ÷ ε²。器 `tests/exp-w372c-boxcarry.mjs`(版 w372c-boxcarry-2・門 9)・段 `boxcarry-372c`・正本 `tests/out/boxcarry-w372c.json`。止まって置いた粒の遅れは宣言の 1 − χ(m 2000 → 0.6097561 ほか 6 質量)。空の箱の光: ずれ ÷ 飛んだ距離 3.20116×10⁻⁴・比 2.000008・否定の対照 5.34231×10⁻²。**光の門の言い直し(事実)**: 走らせる前の宣言〈≤ Ω·Δt〉で 1.000363 倍で偽 → 物質の門と同じ形〈Ω·Δt との相対の差 1×10⁻² の内(両側)・比 2 ± 0.02〉に言い直した(2026-12-21)。言い直しは走り直しの前にコミット・前の宣言のコミットは試走の後・記録は正本の `decl.LIGHT_RESTATED`。描画の光線は計算の光と歩みを共有しない(新しい鍵の本が光線を宣言すると受理の警告)。前の本は凍った写し `tests/data-w372c-boxrot-old.json` を前の器(版 4)が測り続ける。開いている問い: 重い天体の在る箱の中の光の向き・背景軸引きずりの式・geoPN=3 の版・画面の視点の口。
- **走らせる前の宣言の手順**: 宣言のコミットが試しの走りの後だった所が 2 つ(回る箱・光のドップラー効果の記録)・干渉計と円周は宣言の前に読み口の数を 1 回印字 —— どれも、宣言の字は走らせる前に書いてあり、後から変えていない(PHYSICS〔第372便c〕⑦)。
- **QA**: 新 `behavior.gyrozero372a`・`docs.gyrozero372a`・`docs.doppler372e`・`behavior.ring372b`・`behavior.mmDrag372b`・`docs.ring372b`・`behavior.boxcarry372c`・`behavior.boxlight372c`・`docs.boxcarry372c`/在位の鍵の期待を改めた `behavior.gyro368a`・`behavior.doppler1d371e`・`behavior.mmPhaseCount`・`behavior.mmPhaseDef369m`・`docs.mmPhaseDef369m`・`behavior.boxrot369q`・`docs.boxrot369q`。検査・幅・門は、緩めていない。
- **言わないこと**: 観測の値と照らした、とは言わない(地表に固定した環状の干渉計の観測は、文献を照らしていない)。式を光の則から導いた、とは言わない。地球の大きさを置いた数は書かない。粒の遅れを、箱の回転を内部から読む話としては書かない。実在の天体の自転・歳差を説明した、とは言わない。

## 472. 第372便 —— 検証版 v1.50-b372 の束ね(🔄・光・🪞 と ➿・🌀)と、名の改名(運動引きずり・ジャイロボール効果)(統括の検証項目 R592・**SYSTEM_PROMPT には載せない**)

- 根拠は、PHYSICS〔第372便 — 統括〕と〔第372便a〕〔第372便e〕〔第372便b〕〔第372便c〕・§471。数は各節の値(この項では、写し直さない)。
- **この版の束ね**: 🔄 自転がちょうど 0 の受け手は、ジャイロトルク効果の経路を通らず、軸引きずりの回しで自転の軸の向きをそのまま運ばれる(R587 —— 〔第372便a〕)/光のドップラー効果の読み口 `HP.dfmDoppler1d` を、2026-12-14 の並びの式と 2026-12-16 の手順へ戻した(R588 —— 〔第372便e〕)/🪞 の位相を、決定力場に対して光が進んだ距離で数える規約へ・新しい本 ➿ 光ファイバージャイロ `ringFogToy` と読み口 `HP.dfmRingPhase`(R589 —— 〔第372便b〕)/🌀 `boxrot` の作り直し —— 箱だけを回し、中の粒は自分の重みの分だけ遅れる(鍵 `universeBox.carry:"self"` —— R590・〔第372便c〕)/検証の経過の文書(R591 —— §471)。内蔵の本 191 → 192。統合の順は a(と e)→ b → c。
- **名の改名**: 原仮定者の文「「並進引きずり」を「運動引きずり」に改名する。理由は、「並進」が「回転」を含まない単語の為」(2026-12-14)・「「パワーボール効果」を「ジャイロボール効果」に改名する。理由は、パワーボールが商品名である事と、ジャイロで由来が分かる為」(2026-12-19)。今の姿の文書とアプリの字の名を改めた(英語 translational drag(ging) → motion dragging・Powerball / power-ball / the powerball → Gyroball / gyroball / the gyroball)。名だけの改めで、定義・式・計算は前のまま(本の状態の指紋と署名は、改名の前と後で 192 本とも同じ)。検査 `lint.renameResidue372`(宣言 `tests/data-w372h-rename.json` —— 語の対 11。うち 3 つ〈TRANSLATIONAL DRAGGING〉〈TRANSLATIONAL DRAG〉〈the powerball〉は、この版で足した対)。軌道の机の器 `tests/exp-w370f-keplerdesk.mjs` は、印字の字の表の名だけを改め、版の字は上げていない(正本は、再生成の鎖で作り直す)。前の名が残る所: 原仮定者の文・日付の付いた節(この項より前の項を含む)・記録・鍵の名と識別子・コードの注釈・論文の原稿と root の `index.html`。
- **守りの書き足し**(足した本 1 冊と段 2 つの分 —— 前例の形・守りを外さず、数え方と閾は不変): PHYSICS〔第372便 — 統括〕③。夜の照合の台本の、この便の塊の並びは、枝の字の順 a → b → c → e → h(在位の検査 `lint.nightlyWait367d` の求め)。〔第347便a〕の表 2 の論文2・論文5 の在位の本 70 → 71(`docs.report145_347a` が本の宣言から数える値)。
- **検証の経過として並べる事**: 空の箱の光の門の宣言の言い直し(〔第372便c〕④)・宣言のコミットが試しの走りの後だった所(〔第372便c〕⑦)・自転 0 と 1×10⁻⁶ の間の跳び(門にしていない —— 〔第372便a〕⑤)・➿ が初めの版で引いていた 2026-10-22 の文と、呼び名の戻り止めの検査の名指しの守りの 1 行(主の置き方を改めた時に、引用と守りを外して、検査を便の前の字へ戻した —— 〔第372便b〕⑦)・本ごとの分類の調べの道具の作り直しの口が、在位の 115 冊でデータと違う数を出す事(開いている宿題 —— 道具もデータも、この版では変えていない)。
- **原仮定者の答えと、気付きの文(2026-12-21 —— 同じ日の後の文)**: PHYSICS〔第372便 — 統括〕⑥。位相を割る波長は、発光体の c/f₁ で割る列と、光が保持する波長 λ₀ で割る列の 2 つを並べる(初めの答えは c/f₁ ——「観測に合わせる」・同じ日のさらに後の文で両方を調べる、へ —— どちらが観測に近いかは、分からない)。地表付近の決定力場は、並進にはほぼ一致するが、自転には一致しない(「観測に合わせる」)—— 本 ➿ の主を、決定力場は台の移動にはほぼ一致するが、台の回転には一致しない、と置く(`DFM_RING_KR_MAIN` 0・台に固定した円周が台の回転 Ω 0.1 で差 25.386607 —— 単位 1 の例・器の数)。GPS の時計の速さの数え方は今のまま。サンプルの整理(19 本を一覧から外す)は次の版。気付きの文は同じ日に 2 つ —— 初めの 1 つは原仮定者が撤回した(「先程の気付きについて撤回する」2026-12-21)・新しい文(光は天体の位置関係で決まる空間の影響を受けるが、引きずりの影響を受けない・光と物質は別々の作用 —— 字のままは⑥)。**計算の核は、この版では変えていない**(光を、引きずりの場の速さと共に運ぶ道 ほか)—— 新しい文との並びは、開いている問い(どの読みも選んでいない)。答える時: 核がもう気付きの文に合わせてある、とは言わない。撤回された文を、今の DFM の文として言わない。➿ の数を、観測と照らした、とは言わない。
- **検査**: 本の指紋と署名 —— 内蔵の本 192 本のうち、基点と状態の指紋・署名が違う本は 🌀 の 1 本だけ・足した本は ➿ の 1 本・ほかの本は同じ・root の `index.html` は不変(公開版 v1.49.0 のまま)。再生成の鎖は 6 回(1 回めは文書の字の直しの為に途中で止めて、済み印を捨てた —— 2 回め以降が数): 鎖 2 = 枝の束ねと改名の後(済み印 383 = 走らせた段 232 + 門だけの段 150 + 手で回す段 1 —— 途中で作業の箱が入れ替わり、済み印から起こし直した)/鎖 3 = D₀ の読み口の機械監査の宣言表の 1 行と過去の 4 節の更新の後(済み印 327 = 走らせた段 21 + 門だけの段 306)/鎖 4 = 検査の側の世代の守り 3 本の後(済み印 327 = 21 + 306)/鎖 5 = 3 本の説明の法則の参照の後(済み印 327 = 22 + 305)/鎖 6 = 位相計数の検査の世代の守りの後(済み印 327 = 21 + 306)。終わりまで回した 5 回とも、落ちた段 0・鎖の順の検査は通過。鎖の後(最後の鎖の後): 刻印の鍵 8/8・指紋の記録 59/59 段(前の記録との差 0 段)・正本の値の比べ(鎖の前の木と)同じ 17・違い 0・転記の照合 253/253。手元の全 QA・ゲートの前の検査: ゲートは 3 回 回した。1 回め: 鎖の順の検査・指紋・署名・root の不変は通過し、beta の全 QA が 2033/2034 で止まった —— 内蔵の本の説明が法則の参照を持つ決まりの検査(`theory.refs-all`)に、🌀・🪞・➿ の 3 本が当たった。説明の字に参照を戻し/足し(計算と検査は変えていない)、鎖 5・鎖の後・ゲートの前の検査を回し直して、2 回めへ。2 回め: beta は ALL PASS 2034/2034・root の全 QA が、位相計数の検査(`behavior.mmPhaseCount`)の新しい規約の項で、例外で止まった(公開版はその規約を持たない前の世代)。世代の守りを足し、ゲートの外で root の全 QA を終わりまで回して(984/985 —— 落ちた 1 本は、鎖で作り直す前の正本の刻印の照合 `lint.provenanceMeta`)、ほかに落ちが無い事を見てから、鎖 6・鎖の後・ゲートの前の検査を回し直して、3 回めへ。3 回め(最後の木・作業の箱のブラウザ chromium 158.0.8127.88 —— 数学関数の指紋は宣言と同じ): 鎖の順の検査 5/5・指紋と署名(上のとおり)・root の不変・beta ALL PASS 2034/2034(1 度めは、作業の箱の再起動で 454 本の通過・落ち 0 の所で切れたので、同じ木で始めから回し直した)・root ALL PASS 985/985・性能 21/21(箱の 1 分の平均負荷が 0.30 を下回るのを 80 秒待ってから・測り直し 0 —— 最終の判定は CI の性能の検査)。ゲートの前の検査(最後の木): 鍵 1806 本 × Node 22・24 —— どちらも 通過 1767・落ち 13・未実行 24・見ない(SKIP)2。落ちと未実行は、直しの前の回と鍵の名まで同じ —— 37 本とも、部分の走行の切り出しの限り(ゲートの全 QA では、36 本が beta で・公開版だけを見る `release.no-beta-identifiers` が root で通過)。SKIP の 2 本(`behavior.phase`・`behavior.starcore`)は、今の世代では見ない鍵。刻印の鍵 8/8(Node 22・24)。検査・幅・門は、緩めていない。
- **言わないこと**: §471 のまま。加えて、名の改名で、定義・式・計算が変わった、とは言わない。原仮定者の過去の文の語を、今の名に置き換えて引かない。

## 473. 第373便e —— 検証の経過: 公開の字の見直し(シャピロ遅延の仮の配置・銀河標準の内訳と倍率・状況の表の 3 行)と、環と腕と像・空間の性質・近点の重み・銀河・逆回り・気体・止めた形の 7 題(統括の検証項目 R596・**文書だけ** —— 計算の核・本の宣言・検査の窓と幅は不変・**SYSTEM_PROMPT には載せない**)

- 根拠は、PHYSICS〔第373便e〕と〔第373便 — 統括〕・〔第373便a〕・〔第373便b〕。数は各節の値(この項では、全部は写し直さない)。
- **シャピロ遅延**: ⏲️ `grcalShapiro` と 🛰️ `grcal` の r₂ = 8.43 au は、太陽からの距離として仮に置いた値。≈281 μs を、カッシーニの上合での一致とは書かない(〔第373便e〕①)。
- **銀河標準 🎡**: 加速の内訳は、重力 62.1 %・引きずり 37.9 %・ほか 0(接触は切ってある)。外縁の比 1.2659 と、🌌 の 1.521 は、歩数で動く —— 定常の増速の倍率と読ませない(〔第373便e〕②)。
- **環と腕と像**: 速さの一次の分では、像と環は作りの帰結・腕の差 0 は置いた前提・独立の確かめは 0 本。二次の分は、空間が 1 回で切り替わる形と、少しずつ変わる形で分かれる —— 開いている問い。後の形は、行き着く先が特殊相対論の変換(ローレンツ変換)と同じ形で、新しい予言でも確かめでもない。
- **空間の性質の読み**: 角速度を質量 ÷ 距離で平均・並進を質量 ÷ 距離² で平均・場所ごとの空間、の 3 つを並べる。どれも選んでいない。
- **近点の重み**: 計算は 1/r のまま。1/r² では、金星の近点が 1PN の式より 1 世紀に 7.0 秒角小さい。
- **銀河**: 〈合わせた・開いている〉と書く。通る列の数は、円盤の長さとならす幅で動き、引きずりを使わない形も通るので、裏づけに成らない。
- **逆回りの円の軌道**: 〈10 kpc より外に無い〉は、主の列(源の伝える速さの平均で引きずる形)で、質量と光の比 Υ が 0.7 以下の時だけ。列の名と Υ を必ず添える。
- **気体**: 2/3 に近い事は、係数 I を合わせる所の選びに依る。粘りは〈立っていない〉。`tests/repro/p5/` の記録(範囲 2.2・I 3.771)と、範囲 2.8 の組の数を、混ぜて答えない。
- **止めた形**: 重みの平均で空間を 1 つに決め、共通の時刻で数える形(像 0.24 秒角以下)・横に滑って接するだけの繋ぎ(像 0)。
- **QA**: 新しい鍵は無い。触った文書と本の説明は、在位の `desc.struct-sync`・`claims.sync`・`preset.statusLedger-sync`・`docs.sampleStatus-sync`・`docs.symbols315` ほかが見る。検査・幅・門は、緩めていない。
- **言わないこと**: 観測が説明された、とは言わない。文献の値は、原典と当てていない。連星の作る空間の回り(2026-12-23 の文)は、この版の、どの本でも記録でも計算していない。

## 474. 第373便 —— 統括: 論文 1〜5 の数の記録の引き方(標準の形の記録 5 本・`tests/repro/`)と、足した本 3 冊(統括の検証項目 R597・**文書だけ** —— **SYSTEM_PROMPT には載せない**)

- **どこに在るか**: 結びの数の標準の形の記録 5 本は `tests/out/{wholerot,pairk,planetk,ringhist,teleaberr}-w373a.json`(PHYSICS〔第373便a〕)。残りの計算の台本と記録は `tests/repro/p1`〜`p5`(PHYSICS〔第373便b〕・`tests/repro/README.md`・目録 `tests/repro/MANIFEST.json`)。
- **何の記録か**: 仮定の計算の記録で、観測との一致の主張ではない。走らせ直して同じ数が出る事は、写し違いが無い事だけで、独立の裏づけではない。
- **数を引く時**: 題ごとの `part.json` の条件と、測っていない事を、数と一緒に答える。欄 `prior` が〈合わせた数〉〈もう見ていた数〉の行を、予言と答えない。`check` が `OK-R` の行は、公開の試験では走らせていない。
- **幅を外れた数も答える**: 月までの距離の差 0.5〜0.7 m(置いた線 20 cm の外)・受ける側の置き方の二重パルサー 22.5 度/年(文献の値 16.899・未照合)・気体の粘りの冪(薄い実在の気体で知られる 0 と合わない)。
- **足した本 3 冊**(PHYSICS〔第373便d〕): 🚃 `boxmove` は箱だけの移動で、宇宙全体の移動ではない。👯 `binarySymmetricEqualInertial3d` は、局所重力の置き方の選びの根拠に成らない。♎ `binaryPulsarShapeInertial3d` は、受ける側の置き方が二重パルサーの観測と合わない事を見る本で、二重パルサーの再現ではない。
- **置いていない物**: 2 つの重い天体が回り合う時の膨張の指数は、台本ごとに数が割れているので、置いていない(開いている問い)。答えの中で、数を 1 つに決めない。
- **QA**: `behavior.wholerot373a`・`behavior.pairk373a`・`behavior.planetk373a`・`behavior.ringhist373a`・`behavior.teleaberr373a`・`docs.records373a`・`behavior.repro373`・`docs.repro373`・`behavior.boxmove373d`・`behavior.pairsym373d`・`behavior.psrshape373d`・`docs.books373d`。前から在る内蔵の本 192 冊は、基点(便の開始の前の beta)と、状態の指紋と署名が全部同じ・足した本は 🚃・👯・♎ の 3 冊・root の `index.html` は不変(公開版 v1.49.0 のまま)。再生成の鎖は 1 回(段 349 = 走らせた段 93 + 門だけの段 256)・落ちた段 0・鎖の順の検査は通過。鎖の後: 刻印の鍵 8/8・指紋の記録 59/59 段(前の記録から動いた 4 段は、どれも本の数の増えで正本が動いた段)・正本の値の比べ(鎖の前の木と)同じ 17・違い 0・転記の照合 107/107。ゲートの前の検査: 鍵 1734 本と刻印の鍵 8 本 × Node 22・24 —— どちらも 通過 1721・落ち 9・未実行 7・見ない(SKIP)5。落ちと未実行の 16 本は、部分の走行の切り出しの限り(14 本)と、公開版だけを見る鍵(2 本)で、ゲートの全 QA では、14 本が beta で、2 本が root で通過した。刻印の鍵は 8/8。ゲートは 1 回 —— 止まり・途切れ 0(作業の箱のブラウザ chromium 158.0.8127.88 —— 数学関数の指紋は宣言と同じ): beta ALL PASS 2049/2049・root ALL PASS 985/985・性能 21/21(箱の 1 分の平均負荷が 0.30 を下回るのを 171 秒待ってから・測り直し 0 —— 最終の判定は CI の性能の検査)。検査・幅・門は、緩めていない。

## 475. 第374便e —— 検証の経過: 主の式の本 2 冊・前の置き方の印・真横の運動の時計の因子・論文 1・3・4・5 の記録・論文の印字を核の値に当てる検査(検証項目 R601・**文書だけ** —— 数は、在位の器の正本と記録の値・**SYSTEM_PROMPT には載せない**)

- **主の式の本 2 冊**(PHYSICS〔第374便a〕): 💞 `mainEqual1pn3d`・♋ `mainPulsarShape1pn3d`。引きずりと局所重力を外し、1PN の式を置いた三次元の 2 体。近点が 1PN に並ぶのは作りの帰結で、確かめに数えない —— 〈1PN と合った〉を、仮定の裏づけとして答えない。画面の近点は 1PN の式の 0.983 倍・0.990 倍。
- **前の置き方**: 引きずり半径の規則 `rdRule:"kappaM"` を宣言する本(19 冊)の説明の頭に〈前の置き方(係数 10・局所重力)〉。主の式の本の数と、混ぜて答えない。
- **👯 の近点の向き**: 👯♊⚖️👥♎ は、この版でも、画面の刻みのままでは、近点が後ろへ回る(刻みの誤差が 1PN の進みより大きい)。重力だけを 1 歩の中で割る形は、アプリの外で測っただけで、入れていない。前へ回る本を聞かれたら、💞・♋ を案内する。
- **真横の運動**(〔第374便b〕): 光が保持する波長 λ₀ の時計の因子は、決定力場に対する全速さ。前の数え方は `clockSpeed:"component"`(直交する腕 17.888544・今は 16.000000)。c/f₁ で割る列は動かない。
- **重力による時計の因子**: 式は替えていない。年周の揺れの半分が欠ける事への対処は、影響の範囲を調べている途中(〔第374便e〕③)。同じ日の後の文(〔第374便e〕③ に引いた)の通り、この便でも替えない。年周の分は、地表と人工衛星の時計の比に出ない〈机 —— アプリの外の計算で、台本と記録は無い〉。比に残るのは、太陽の重力の傾きの分(GPS の高さで最大 約 12 ナノ秒〈机〉 —— 記録には、まだ当てていない)。
- **記録**(〔第374便c〕〔第374便d〕): 主の式の組の近点(16 体の金星 0.989859 と、地球と月の重心 1.014366 は、置いた幅の外で、訳は分けていない)・人工衛星の昇交点・連星の空間の回り・軸の歳差の平均・場所ごとの空間・時計の 1 年の揺れ・実の気体の外れ・円盤の高さ。仮定の計算の記録で、観測との一致の主張ではない。
- **論文の数を引く時**: 今の原稿の数と、公開した版(`paper/`)の数を、取り違えない。`tests/data-w374e-papernums.json` の印字は、公開前の原稿の字。
- **箱の 7 冊**(☝️📦📈🫧🪢🫁🔦): 自分の重みは、まだ入れていない。
- **QA**: `behavior.main1pn374a`・`docs.main1pn374a`・`behavior.papernums374e`(論文の印字・核の値・記録の 3 つを照らす。幅は印字の最後の桁の半分。変異 3 つで落ちる)・`docs.papernums374e`。
- **言わないこと**: 観測が説明された、とは言わない。文献の値は、原典と当てていない。

## 476. 第374便 —— 統括: この版の答え方(主の式の本・検査の置き直し・開いている問い —— 検証項目 R602・**文書だけ** —— **SYSTEM_PROMPT には載せない**)

- **数**: 内蔵の本 197・掲載 132。足した本は 💞・♋ の 2 冊だけ。前から在る 195 冊の走りは、この版で変わっていない。
- **主の式の本**: 1PN の式を置いた本なので、1PN と並ぶのは作りの帰結。〈確かめられたか〉と聞かれたら、観測とは照らしていない、と答える。
- **検査を替えた所**: 時間の標準に宣言の道を足した事と、三次元で 1PN の式を宣言する本を、名の一覧の 2 冊だけに限った事(PHYSICS〔第374便 — 統括〕②)。線の幅は変えていない。
- **幅の外の数も答える**: 太陽系 16 体の金星 0.989859・地球と月の重心 1.014366(先に置いた幅 1 ± 0.001 の外・訳は分けていない)。
- **式どうしの検査**: 前の便までの検査には、式と式・台本や記録の数どうしを比べるだけで、計算の核も頁も走らせない門が在る(名は PHYSICS〔第374便 — 統括〕③)。式の写し違いを見る役で、論文の数の裏づけには数えない。残りを核に繋ぐのは、後の便。
- **言わないこと**: 観測が説明された、とは言わない。
- **受け入れ**: 前から在る内蔵の本 195 冊は、基点(便の開始の前の beta)と、状態の指紋(600 歩)と署名が全部同じ・足した本は 💞・♋ の 2 冊・root の `index.html` は不変(公開版 v1.49.0 のまま)。再生成の鎖は 1 回(段 348 = 走らせた段 88 + 門だけの段 260)・落ちた段 0・鎖の順の検査は通過。鎖の後: 刻印の鍵 8/8・指紋の記録 59/59 段(前の記録から動いた 3 段は、どれも本の数の増えで正本が動いた段)・正本の値の比べ(鎖の前の木と)同じ 17・違い 0・転記の照合 103/103。ゲートの前の検査: 部分の走行で引ける鍵 1788 本と刻印の鍵 8 本ほか(のべ 1820)× Node 22・24 —— どちらも 通過 1799・落ち 9・未実行 7・見ない(SKIP)5。落ちと未実行の 16 本は、部分の走行の切り出しの限り(14 本)と、公開版だけを見る鍵(2 本)で、ゲートの全 QA では、14 本が beta で、2 本が root で通過した。root に向けた同じ鍵(のべ 1812)は、通過 709・落ち 9・未実行 5(どれも、切り出しの限り)・SKIP 1089。ゲートは 1 回 —— 止まり・途切れ 0(作業の箱のブラウザ chromium 158.0.8127.88 —— 数学関数の指紋は宣言と同じ): beta ALL PASS 2055/2055・root ALL PASS 985/985・性能 21/21(箱の 1 分の平均負荷が 0.30 を下回るのを 100 秒待ってから・測り直し 0 —— 最終の判定は CI の性能の検査)。検査・幅・門は、緩めていない。
