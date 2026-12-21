# Landing copy

## Hero

**Headline (9 words):**
Find out how much your LLM bill could shrink

**Subheadline (21 words):**
Describe your setup in plain English. Get an instant, source-backed estimate of cheaper models and pricing levers you're missing. No login.

**Primary CTA:** Show my savings
(Button inside the form: "Fill in the form". Results button: "Calculate savings".)

**Secondary link:** or enter the numbers yourself

**Helper text under the box:**
Example: "Support bot on GPT-4o, about 40k chats a month, long system prompt, plus a nightly job that tags 200k tickets."

## How it works

1. **Describe your workload.** Type it in your own words, or fill in the form.
2. **Check the numbers.** Amber values are our guesses, so you can edit them before anything is calculated.
3. **See your savings.** Get a model-by-model breakdown and a link you can share.

## Social proof (MOCKED, not real customers)

> **Mocked for the demo. Replace with real quotes after launch.**
>
> "We were sending ticket tagging to a frontier model. The report showed a smaller model was good enough." (Example: Staff engineer, Series A startup)
>
> "The caching line alone paid for an afternoon of work." (Example: Founder, seed-stage SaaS)
>
> **Example report:** 40k chats/month + 200k nightly tickets, **$X/month saved** (replace X with a real run of your engine)

## FAQ

**Is my data stored?**
Only what's needed to show your report. The workload numbers (models, volumes, token counts) are saved so your report has a link. Your browser also remembers your form so it survives a reload. Your email and company name are saved only if you choose to enter them after seeing results, and they are never shown on the public report page. The text you type into the plain-English box is sent to an AI model to extract the numbers. Don't paste secrets or customer data into it.

**How accurate is this?**
It's an estimate. Prices come from each provider's official pricing page (see PRICING_SOURCES.md), and the math is plain code, not AI. The least certain parts are the numbers you or the AI guess, such as token counts and how much of your input is reusable, so check them first. Quality recommendations use public benchmarks and provider docs (see MODEL_TIERS.md), but only a test on your own prompts proves a cheaper model works for you.

**Does AI calculate my savings?**
No. AI only turns your description into form fields, and you review them before anything is calculated. The costs and savings come from deterministic code, so the same inputs give the same answer.

**What if I'm already efficient?**
We'll say so. If your savings are small, we won't invent any, and we'll offer to tell you when prices drop for your stack.

**What is Meterline, and why is this free?**
Meterline sells committed-use API capacity at a discount. The calculator shows an extra 20% off list price as one of the levers (an assumption, labelled as such). If your savings are large, we'll offer a call. If not, you still get the full report with no strings attached.

## Footer note

Prices checked on [18-12-2026]. Estimates only, not financial advice.
