# Pricing Sources

All prices are USD per 1M tokens, copied from each provider's official pricing page.
Every "checked" date is the day I compared the value against that page.
Prices change often, so re-check before relying on any figure.

## Anthropic

Source: https://platform.claude.com/docs/en/about-claude/pricing

- Claude Fable 5.2: input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Claude Sonnet 5.5: input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Claude Haiku 5.5: input $0.10 / output $0.50 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (Fable 5.2): write $10 / read $0.20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (Sonnet 5.5): write $2.50 / read $0.10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (Haiku 5.5): write $0.125 / read $0.01 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Batch API: <BATCH discount, e.g. 50%> off input and output — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18

## OpenAI

Source: https://developers.openai.com/api/docs/pricing

- GPT-6.3 Astra: input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- GPT-6.2 Sol: input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- GPT-6 Luna: input $0.10 / output $0.50 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Prompt caching (Astra): write $10 / read $0.40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Prompt caching (Sol): write $2.50 / read $0.10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Prompt caching (Luna): write $0.125 / read $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Batch API: <BATCH discount> off input and output — https://developers.openai.com/api/docs/pricing — checked 2026-12-18

## Google (Gemini)

Source: https://aistudio.google.com/docs/pricing

- Gemini Carbon: input $4 / output $20 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
- Gemini Helium: input $1.50 / output $7.50 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
- Gemini 3.5 Flash-Lite: input $0.30 / output $2.50 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
- Context caching (read): Carbon $0.20 / Helium $0.075 / Flash-Lite $0.03 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-18
- Batch: <BATCH discount> — https://aistudio.google.com/docs/pricing — checked 2026-12-18

## DeepSeek

Source: https://api-docs.deepseek.com/quick_start/pricing/

- DeepSeek V4 Pro: input (cache miss) $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
- DeepSeek V4.1 Flash: input (cache miss) $0.30 / output $1.20 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
- Context caching (cache-hit input): V4 Pro $0.044 / V4.1 Flash $0.006 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
- No batch discount modelled.

## Mistral

Source: https://docs.mistral.ai/inference/pricing

- Mistral Large 4: input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- Mistral 5 Flash: input $0.21 / output $0.60 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- Mistral 5 Nano: input $0.105 / output $0.30 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- Cached input (read): Large 4 $0.07 / 5 Flash $0.025 / 5 Nano $0.0125 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- No batch discount modelled.

## Meta (Muse)

Source: https://dev.meta.ai/docs/pricing-rate-limits

- Muse Wonder 1.0: input $4 / output $20 per 1M tokens — https://dev.meta.ai/docs/pricing-rate-limits — checked 2026-12-18
- Muse Spark 1.3: input $1.25 / output $4.25 per 1M tokens — https://dev.meta.ai/docs/pricing-rate-limits — checked 2026-12-18
- Muse Ember 1.1: input $0.07 / output $0.35 per 1M tokens — https://dev.meta.ai/docs/pricing-rate-limits — checked 2026-12-18
- Cached input (read): Wonder $0.20 / Spark $0.15 / Ember $0.002 per 1M tokens — https://dev.meta.ai/docs/pricing-rate-limits — checked 2026-12-18
- No batch discount modelled.

## Assumptions that are not provider prices

- Meterline committed capacity: flat 20% off list price (from the assignment brief), applied last.
- Where a provider page lists no cache-write price (Google, DeepSeek, Mistral, Meta), the engine models cache reads only. Cache writes are not charged extra.
- Where a provider has no batch discount (DeepSeek, Mistral, Meta), the batch lever is $0. It is not guessed.
