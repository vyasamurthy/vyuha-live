# vyuha.live

Single-page site for VYUHA — physics-constrained placement and continuous
re-adjudication for enterprise AI workloads. Venture Vertex LLC.

## Build

```
python3 build.py      # inlines instruments.js + the VV mark, asserts invariants, writes index.html
node qa.js            # 7 viewports + reduced-motion + reader, fails on overflow/console errors
```

`index.html` is generated. Edit `src.html` (markup + CSS) and `instruments.js`
(the five instruments), then rebuild — never edit `index.html` directly.

## What the build asserts

- both inline script blocks parse (`node --check`)
- no `classList.add("")` — the empty-token crash that shipped on varc.live v1.9.0
- every in-page anchor resolves to a real id
- every id the instruments reach for exists in the markup
- precedence classes appear in repository order: LEGALITY > PHYSICS > DELIVERABILITY > ECONOMICS > PREFERENCE
- all ten modules from the repository's own layer table are present
- the verified figures survive: 99 rendered files, 4,059 test cases
- claims discipline: no customer, prospect or tenant names; no competitor names;
  no patent-pending claim; no key/token patterns
- insight cards and articles match one-to-one

## Instruments

| # | Section | Source of its figures |
|---|---------|----------------------|
| 0 | AI factory workflow | nine stages, owner / artifact / elapsed; tooling-coverage flags show software exists for 3 of 9 |
| 0b | The hand-off | three published category claims, their stage of origin and the stage their cost lands on — mirrors the engine's own Handoffs surface; no vendor named |
| 1 | Derivation chain | illustrative 70B FP8 workload, internally consistent arithmetic |
| 2 | Three-valued adjudication | precedence order verified in `backend/tests/lab` |
| 3 | Energization gate | illustrative sites; the gate logic is the claim |
| 4 | Agent amplification | sampled fan-out draw, explicitly labelled illustrative |
| 5 | Lab fabric stack | the repository's own module table; `99 files written to ./lab-repo` verified by running the renderer |

No measured coefficient values appear anywhere in this site.

## Deploy

GitHub Pages from `main`, custom domain `vyuha.live` (CNAME in repo root).
Apex A records → 185.199.108–111.153; `www` CNAME → `vyasamurthy.github.io`.

## v1.6.0 — two corrections and the instrument layer

**Corrections.** Both from the vendor's own exporter team, in writing, and both
were live on the site:

- The AMD energy accumulator is not microjoules. The API returns the accumulator
  alongside a per-device resolution and the energy is the product; reading it raw
  understates by roughly fifteen-fold while still looking like plausible watt-hours.
- The guest-tenancy conclusion is withdrawn. The Hypervisor column in the metrics
  reference describes a hypervisor-host exporter, not guest-VM support. What
  replaced it is narrower: which series a guest can read, not whether it can be
  metered at all.

The withdrawal is stated on the page rather than quietly deleted, and build.py
now refuses to ship if either retired claim reappears or if the withdrawal is
removed.

**New sections.** `#instrument` — releasing capacity outward as a transferable
right, why it is not capacity minus contracted, four-state re-attestation with
impaired deliberately tradeable, and a published refusal rate. `#book` — a
ceiling is not a commitment, firm backlog refusing to total rather than reporting
a flattering partial, concentration reported and deliberately not graded, and
idleness partitioned by cause for a federated site owner.

`#fabric` gained achieved rate as a three-valued outcome, and congestion that is
chargeable to nobody under a shared traffic class.

