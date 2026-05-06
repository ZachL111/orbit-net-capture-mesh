# orbit-net-capture-mesh

`orbit-net-capture-mesh` keeps a focused TypeScript implementation around networking. The project goal is to design a TypeScript verification harness for capture systems, covering security rule linting, safe and unsafe fixtures, and failure-oriented tests.

## Why This Exists

I want this repository to be useful as a quick reading exercise: fixtures first, implementation second, verifier last.

## Orbit Net Capture Mesh Review Notes

The first comparison I would make is `retry pressure` against `packet span` because it shows where the rule is most opinionated.

## Capabilities

- `fixtures/domain_review.csv` adds cases for packet span and retry pressure.
- `metadata/domain-review.json` records the same cases in structured form.
- `config/review-profile.json` captures the read order and the two review questions.
- `examples/orbit-net-capture-walkthrough.md` walks through the case spread.
- The TypeScript code includes a review path for `retry pressure` and `packet span`.
- `docs/field-notes.md` explains the strongest and weakest cases.

## Implementation Shape

The repository has two validation layers: the original compact policy fixture and the domain review fixture. They are separate so one can change without hiding failures in the other.

The TypeScript code keeps the review rule close to the tests.

## Local Usage

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify.ps1
```

## Verification

The check exercises the source code and the review fixture. `stress` is the high score at 163; `stale` is the low score at 112.

## Roadmap

No external service is required. A deeper version would add more negative cases and a clearer boundary around invalid input.
