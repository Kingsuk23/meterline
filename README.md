# Meterline: LLM Cost Optimizer

Meterline is a free web app that shows engineering teams how much they overspend on LLM APIs. Describe your workload in plain English or fill in a form, and you get an instant cost breakdown, cheaper model options, the pricing levers you're missing (caching, batch, committed capacity), and a shareable report link.

It is built for developers, founders, and engineering leads who picked one frontier model at launch and never revisited it. It is also a lead-generation tool for Meterline, a fictional company that sells discounted committed-use LLM capacity.

**Live demo:** https://meterline-gamma.vercel.app
**Demo video:** <https://link-to-video>

## Screenshots

| Landing and intake                       | Review extracted fields                |
| ---------------------------------------- | -------------------------------------- |
|<img width="869" height="376" alt="image" src="https://github.com/user-attachments/assets/1bbeae87-5de0-489e-a893-bd0c39a09981" />
 | <img width="796" height="673" alt="image" src="https://github.com/user-attachments/assets/1b197087-edf3-4d51-a576-7c1aa97296a8" />
 |

| Results page                             | Shareable report and OG image        |
| ---------------------------------------- | ------------------------------------ |
| <img width="796" height="667" alt="image" src="https://github.com/user-attachments/assets/e1f905f2-3bd5-4929-8bb6-dc39406e5f56" />
 | <img width="1200" height="630" alt="opengraph-image" src="https://github.com/user-attachments/assets/bc7ce5fc-0c1c-43f9-8078-47326d12424b" />
|

## How it works

1. **Describe your workload.** Type something like _"40k support chats a month, long system prompt, nightly job tagging 200k tickets"_, or use the manual form.
2. **Review.** An LLM turns the text into structured workload lines. Every field is marked as `stated`, `inferred`, or `missing`, and you edit it before any math runs.
3. **See your savings.** A deterministic cost engine calculates current spend, the best downgrade, caching, batch, and committed-capacity savings.
4. **Share or save.** Each report gets a public URL with a rich link preview. Email is asked for only after you've seen your results.

The LLM is used only for turning text into form fields. **All cost math and recommendations are plain, tested code.** If the LLM call fails or returns invalid data, the manual form still works.

## Quick start

### Requirements

- Node.js 20+
- pnpm 9+

### Install and run locally

```bash
git clone https://github.com/<your-username>/<repo>.git
cd <repo>
pnpm install
cp .env.example .env.local   # then fill in the values below
pnpm dev
```

Open <http://localhost:3000>.

### Environment variables

| Variable                                                  | Purpose                                   |
| --------------------------------------------------------- | ----------------------------------------- |
| `GEMINI_API_KEY`                                          | Plain-English intake (server-side only)   |
| `<DATABASE_URL>`                                          | Stores reports and leads                  |
| `<UPSTASH_REDIS_REST_URL>` / `<UPSTASH_REDIS_REST_TOKEN>` | Rate limiting                             |
| `NEXT_PUBLIC_APP_URL`                                     | Base URL used for share links and OG tags |

No secrets are committed, and no keys reach the client bundle. All LLM calls go through server routes.

### Scripts

```bash
pnpm dev                  # start the dev server
pnpm build                # production build
pnpm lint                 # lint
pnpm exec tsc --noEmit    # type-check
pnpm test                 # run tests
pnpm run test:coverage    # tests with coverage
```

### Deploy

1. Push the repo to GitHub.
2. Import it into <Vercel / Netlify / etc.>.
3. Add the environment variables above in the project settings.
4. Deploy. Every push to `main` redeploys.

## Tech stack

Next.js (App Router) · TypeScript · Zod · Gemini (intake only) · Vitest · <Tailwind / UI library> · <database> · <email provider> · GitHub Actions CI

## Decisions

1. **LLM for intake only, plain code for all math.** Users find token counts the hardest part to enter, so the LLM helps there. Costs and recommendations must be reproducible and explainable, so they stay deterministic. The trade-off is that the intake can only be as good as the user's description, which is why the user reviews every field first.
2. **Validate LLM output twice.** The model is given a JSON response schema, and the result is also parsed with Zod on the server. A test checks that the two schemas list the same fields. The trade-off is maintaining two definitions, but a malformed response can never reach the cost engine.
3. **Mark every extracted value as stated, inferred, or missing.** This costs extra UI and schema complexity, but it shows the user which numbers are guesses before they trust a savings figure.
4. **Apply levers in sequence instead of summing them independently.** <Describe your order, e.g. downgrade first, then caching and batch on the recommended model, then the committed discount last.> This avoids double-counting, such as claiming caching savings on a model you've just told the user to replace. The trade-off is a more complex engine, and the lever chart shows each lever's marginal contribution rather than a standalone figure.
5. **Drop unknown models instead of guessing.** If a workload line names a model missing from the price table, it is excluded from the report rather than priced with a made-up number. The trade-off is that a report can cover fewer lines than the user entered, but it never shows an invented price.
6. **<Add one about rate limiting, spend cap, hosting, or database choice if you want a sixth.>**

## Honest results

If projected savings are under $50/month, the report says so and offers a price-drop alert signup instead of inventing savings. Above $1,000/month, it offers a call with Meterline.

## Abuse protection

- Per-IP rate limiting on the report and intake endpoints
- Maximum input length on the intake text box
- A hard daily spend cap on the LLM key: <describe the cap and what users see when it is hit>

## Testing and CI

13 automated tests cover the cost engine and LLM output validation. See [TESTS.md](TESTS.md). Lint, type-check, and tests run on every push to `main` via GitHub Actions.

## Documentation

| File                                                                                        | What's in it                         |
| ------------------------------------------------------------------------------------------- | ------------------------------------ |
| [ARCHITECTURE.md](ARCHITECTURE.md)                                                          | System diagram, data flow, scaling   |
| [BUILD_LOG.md](BUILD_LOG.md)                                                                | Daily build diary                    |
| [RETRO.md](RETRO.md)                                                                        | Retrospective                        |
| [PRICING_SOURCES.md](PRICING_SOURCES.md)                                                    | Every price with its official source |
| [MODEL_TIERS.md](MODEL_TIERS.md)                                                            | Quality tiers and evidence           |
| [PROMPTS.md](PROMPTS.md)                                                                    | LLM prompts and schema               |
| [GTM.md](GTM.md) · [UNIT_ECONOMICS.md](UNIT_ECONOMICS.md) · [METRICS.md](METRICS.md)        | Go-to-market, economics, metrics     |
| [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md) · [LANDING_COPY.md](LANDING_COPY.md) | Customer research and copy           |

## License

<MIT, or your choice>
