# Architecture

## System diagram

```mermaid
flowchart TD
    U[Visitor browser] -->|1. plain-English text, max 1000 chars| I[POST /api/intake]
    I --> RL1{Rate limit per IP}
    RL1 -->|blocked| E1[429 RATE_LIMITED]
    RL1 -->|ok| CAP{Daily spend cap}
    CAP -->|hit| FB[Fallback: manual form]
    CAP -->|ok| G[Gemini, structured JSON output]
    G --> V{Zod validation}
    V -->|invalid, timeout or error| FB
    V -->|valid| ST[Zustand store, persisted in localStorage]
    FB --> ST
    U -->|2. review and edit lines| ST
    ST -->|3. Calculate savings| R[POST /api/report]
    R --> RL2{Rate limit per IP}
    RL2 --> ZV[Zod: userWorkloadValidator]
    ZV --> AW[analyzeWorkload: deterministic engine]
    AW --> SR[saveReport]
    SR --> DB[(Database)]
    SR -->|slug| U
    U -->|4. GET /report/slug| P[Public report page]
    DB --> P
    P --> OG[Open Graph image route]
    P -->|5. email after results| L[Lead form]
    L --> DB
    L --> M[Transactional email with report link]
```

`[CHECK]` Rename routes, the database and the email provider to match your code. Remove the spend-cap and lead-form boxes if you haven't built them.

## Data flow: plain English to final report

1. **Intake.** The visitor types a description (max 1000 characters, enforced in the form and again on the server). The client sends it to the server, never straight to the LLM, so the API key stays out of the bundle.
2. **Extraction.** The server asks Gemini for structured JSON using a response schema (`intakeResponseSchema`). Each field comes back as `{ value, status }`, where status is `stated`, `inferred` or `missing`.
3. **Validation.** The output is parsed with Zod (`genaiOutputValidation`): enum checks on provider, task and quality, integer and 0-100 range checks, an 81-character label limit, and at most 6 lines. A test checks that the Gemini schema and the Zod schema list the same fields.
4. **Review.** Valid lines go into the Zustand store and render in the editable form. Amber means inferred and red means missing. **No cost is calculated until the user submits.**
5. **Calculation.** The submit button sends the lines to the report route. Zod validates them again, because the user may have edited them, and `analyzeWorkload` computes the costs. This step contains **no AI**.
6. **Storage.** `saveReport` stores the inputs and results and returns a slug. The client redirects to `/report/<slug>`.
7. **Leads.** The results page offers two forms, both backed by one server action
   (`saveLeads`): "Email me this report" (intent `report`) and a Meterline call
   request (intent `call`). Which call-to-action shows depends on monthly savings:
   over $1,000 shows the Meterline call prompt, under $50 shows an honest
   "already efficient" message with a price-drop alert signup, and anything in
   between shows the plain report. `saveLeads` validates with `leadSchema`, applies
   the IP rate limit, stores the lead linked to the report ID, and sends a
   transactional email with the report link. Email and company are never part of
   the public report data.

## Cost engine design

Levers are applied in sequence on a running cost, so each saving is measured against what is left rather than the original bill:

1. **Model downgrade** first, because every later lever depends on which model is used.
2. **Prompt caching** on the _recommended_ model, using that provider's cache prices. Caching savings on a model you are replacing aren't real.
3. **Batch pricing** on the share of traffic that can wait up to 24 hours, applied to what remains.
4. **Meterline committed capacity** last: a flat 20% off list price, applied to the already-reduced cost.

Because each step reduces the remaining cost, the lever savings sum exactly to `current - optimised`. A test checks this.

`[CHECK]` Your tests show four levers (`downgrade`, `caching`, `batch`, `meterline`), but the assignment also requires **routing**. Either add it, or state here that you left it out and why.

## Why this stack

| Choice                                       | Reason                                                                                                                                                                            |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js (App Router) + TypeScript**        | One codebase for pages, API routes and Open Graph image generation. Server routes keep the LLM key private, and TypeScript types are shared between the form, schemas and engine. |
| **Zod**                                      | One source of truth for validation. It guards both the LLM output and the user-edited form.                                                                                       |
| **react-hook-form + Zustand (persisted)**    | The form must survive reloads, and Zustand lets the plain-English intake fill the same lines the manual form edits.                                                               |
| **Gemini with structured output**            | `[CHECK]` State your real reason (free tier, cost per call, JSON schema support).                                                                                                 |
| **Deterministic engine in plain TypeScript** | Same input gives the same output. It's testable, auditable and costs nothing per report.                                                                                          |
| **`[CHECK]` Database and email provider**    | Name them and give one reason each.                                                                                                                                               |
| **pnpm + Vitest + GitHub Actions**           | Fast installs, fast tests, and CI that runs lint, type-check and tests on every push to `main`.                                                                                   |

## How LLM cost and latency are bounded

| Risk                    | Control                                                                                                                                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visitor spams the LLM   | Rate limit per IP (`checkRateLimiter`). `[CHECK]` Add the limit, e.g. "5 requests per minute".                                                                                                     |
| Huge prompts            | The client caps input at 1000 characters, and the server must enforce the same cap.                                                                                                                |
| Expensive output        | Structured output with a fixed schema, a low `maxOutputTokens`, and at most 6 lines.                                                                                                               |
| Runaway daily spend     | `[CHECK]` A hard daily cap, with the figure. The assignment requires no more than $5/day. State what happens when it is hit: intake is disabled and the manual form is shown with a clear message. |
| Slow or failed LLM call | Request timeout, abort on unmount (`AbortController`), and a fallback to the manual form. The tool works with AI turned off.                                                                       |
| Bad LLM output          | Zod validation. Invalid data never reaches the engine.                                                                                                                                             |
| Cost per report         | The LLM runs only at intake. Calculation, the report page and the share image use no LLM calls.                                                                                                    |

## What
