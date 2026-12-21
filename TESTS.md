# Tests

## How to run

```bash
npm install
npm test                  # run all tests once
npm run test:coverage     # run tests with a coverage report
```

Tests run automatically in CI (`.github/workflows/ci.yml`) on every push to `main`.

## Test list

| #   | File                             | Area                  | What it covers                                                                   |
| --- | -------------------------------- | --------------------- | -------------------------------------------------------------------------------- |
| 1   | `<tests/cost-engine.test.ts>`    | Cost engine           | Current monthly cost matches hand-calculated per-token math                      |
| 2   | `<tests/cost-engine.test.ts>`    | Cost engine           | Caching savings are zero with no repeated prefix and grow with prefix share      |
| 3   | `<tests/cost-engine.test.ts>`    | Cost engine           | Batch savings apply only to the share of traffic that can wait                   |
| 4   | `<tests/cost-engine.test.ts>`    | Cost engine           | Levers are not double-counted: lever savings sum to current minus optimised cost |
| 5   | `<tests/cost-engine.test.ts>`    | Cost engine           | Already-efficient setups get no invented savings                                 |
| 6   | `<tests/llm-validation.test.ts>` | LLM output validation | Well-formed structured output passes `ai-output-zod-validator`                   |
| 7   | `<tests/llm-validation.test.ts>` | LLM output validation | Wrong types, negatives, out-of-range shares and unknown task types are rejected  |
| 8   | `<tests/llm-validation.test.ts>` | LLM output validation | Empty lines, plain-text replies and `null` are rejected                          |

**Total: 8 tests** (5 cost engine, 3 LLM output validation).

## Coverage

Latest run of `npm run test:coverage`:

| Metric     | Result |
| ---------- | ------ |
| Statements | 98%    |
| Branches   | 76.92% |
| Functions  | 100%   |
| Lines      | 100%   |

| Folder                                 | Stmts | Branch | Funcs | Lines |
| -------------------------------------- | ----- | ------ | ----- | ----- |
| `constants/` (model and provider data) | 100   | 50     | 100   | 100   |
| `lib/` (cost engine)                   | 97.18 | 79.16  | 100   | 100   |
| `schemas/` (LLM output validator)      | 100   | 100    | 100   | 100   |

### Known gaps

Every line is executed, but a few branches are not:

- `constants/all-models.ts`, line 27: one untested branch
- `lib/analyze-line.ts`, line 28: one untested branch
- `lib/downgrade-model.ts`, lines 14 and 27: untested fallback paths
- `lib/line-cost.ts`, lines 21-29: untested branches

These are mostly edge-case fallbacks, such as no cheaper model available. Coverage numbers are a signal, not the goal, so I prioritised testing the behaviours that affect the user's savings figure.
