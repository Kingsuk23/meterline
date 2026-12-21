# Go-to-Market

## What the product does

The user enters their LLM workload (model, requests per month, tokens, task, quality needed). The tool returns their current monthly cost, the optimised cost, and the savings from each lever: model downgrade, caching, batch pricing, and Meterline's committed-capacity discount. Each report gets its own link.

## Target user

**A founding engineer or first CTO at a seed to Series A startup (5-40 people) with an LLM bill of $2,000-$20,000/month.**

They picked one frontier model at launch and own the invoice. Nobody else reviews it. They can decide in a day, which makes them the customer Meterline closes fastest.

## The moment they need it

1. **Invoice shock:** the bill doubled after a launch, and they are in the billing dashboard asking where it's going.
2. **Margin question:** a cofounder or investor asks what each customer costs in API spend.
3. **New model release:** a cheaper model is announced and they wonder if it can replace theirs.

They search: "reduce OpenAI API costs", "GPT-4o vs Claude Haiku cost", "LLM API cost calculator", "prompt caching savings".

## Where they spend time

- Hacker News (Show HN and "Ask HN" cost threads)
- X/Twitter, in the AI engineering circle
- Reddit: r/LLMDevs, r/OpenAI, r/SaaS, r/startups
- Newsletters: TLDR AI, Latent Space, Ben's Bites
- Indie Hackers, LangChain and LlamaIndex Discords

## First 100 users in 30 days, no budget

**Week 1 (target 40):** Show HN: "I built a free tool that shows how much cheaper your LLM bill could be." Post an X thread with a real example report link. Post in r/LLMDevs and r/SaaS, following each community's rules.

**Week 2 (target 25):** Run common setups through the tool (a support bot, a ticket tagger, a RAG assistant) and publish the report links as "What this costs, and what it could cost." Each is a shareable page.

**Week 3 (target 20):** Write 3 short posts, each linking to the tool with the example prefilled: "GPT-4o vs Claude Haiku: cost per 1,000 support chats", "When prompt caching actually saves money", "What to move to the Batch API."

**Week 4 (target 15):** Message 30 founders who posted about AI costs. Offer to run their numbers and send the report link.

Before launch, I'd spend two weeks replying usefully to LLM-cost posts on X, with no links.

## One channel only Meterline could use

**Gateway data.** Meterline's routing gateway sees real traffic: how many requests could have gone to a smaller model, and how much of each prompt is a repeated prefix. A competitor with only a calculator can't publish that. Meterline could release a quarterly "State of LLM Spend" report and use the real numbers as the tool's default assumptions.

## Week-1 numbers that look good

| Metric                                    | Target                |
| ----------------------------------------- | --------------------- |
| Visitors                                  | 1,000                 |
| Reports completed                         | 200 (20% of visitors) |
| Reports opened again or shared by link    | 30 (15% of reports)   |
| Reports showing over $1,000/month savings | 20                    |

If completion is under 10%, the form is too long. If few reports show real savings, the default assumptions are too conservative.
