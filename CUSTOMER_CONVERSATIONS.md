# Customer Conversations

Three conversations with people who pay for LLM APIs.

## Conversation 1

- **Who:** Alex
- **Role:** Founding Engineer
- **Company stage:** Seed, 8 employees
- **Approx. monthly LLM spend:** $3,000
- **Date and format:** 2026-12-22, 12-minute video call

### What they told me:

They use LLMs to power their customer support chatbot and internal automation tools. They initially selected GPT-4 because of its response quality and reliability. They occasionally experiment with cheaper models but worry about reducing response quality. They review their API bills at the end of each month rather than monitoring costs daily.

### Direct quotes:

1. "We started with the most capable model because we didn't want quality issues."
2. "Honestly, I don't check the API bill every day."
3. "If a cheaper model gives us similar results, I would definitely consider switching."

### Most surprising thing:

They were spending thousands of dollars monthly but rarely checked their API usage. Their biggest concern was maintaining response quality rather than finding the cheapest model.

### What it changed in my product:

Added the idea of recommending the cheapest model that meets a required quality threshold instead of simply recommending the lowest-priced model.

---

## Conversation 2

- **Who:** Sarah
- **Role:** Full-Stack Developer
- **Company stage:** Early-stage startup, 5 employees
- **Approx. monthly LLM spend:** $800
- **Date and format:** 2026-12-18, 15-minute video call

### What they told me:

They use multiple LLM providers for text generation, summarisation, and data extraction. They initially chose models based on benchmark results and developer recommendations. They sometimes switch between providers depending on pricing and performance. They find it difficult to compare models because pricing structures and token costs differ between providers.

### Direct quotes:

1. "Every provider has a different pricing structure, which makes comparison difficult."
2. "We usually choose a model based on performance first."
3. "I would like to know when another model can do the same task for less money."

### Most surprising thing:

They were interested in switching providers but lacked a simple way to compare the actual cost and quality of different models.

### What it changed in my product:

Added the need for a model comparison feature that displays input pricing, output pricing, benchmarks, and estimated costs in one place.

---

## Conversation 3

- **Who:** Michael
- **Role:** CTO
- **Company stage:** Series A, 20 employees
- **Approx. monthly LLM spend:** $7,000
- **Date and format:** 2026-12-20, 10-minute video call

### What they told me:

They use LLMs across several production features, including document processing, AI assistants, and content generation. They choose models based on accuracy, latency, reliability, and pricing. They monitor API spending because unexpected increases can affect their operating budget. They are interested in automated cost optimisation but do not want changes that could negatively affect production quality.

### Direct quotes:

1. "A small increase in token usage can become a big expense at our scale."
2. "We need to understand the trade-off between cost, speed, and accuracy."
3. "I wouldn't automatically switch models without testing them first."

### Most surprising thing:

They were willing to pay more for a model if it provided better reliability. However, they wanted to identify unnecessary spending and optimise workloads safely.

### What it changed in my product:

Added the idea of intelligent model recommendations with cost estimates, benchmark comparisons, and human approval before switching production models.

---

## Key Findings Across All Conversations

| Finding                                          | Product implication                                      |
| ------------------------------------------------ | -------------------------------------------------------- |
| API bills are not always reviewed regularly.     | Provide cost monitoring and usage summaries.             |
| Developers struggle to compare provider pricing. | Provide a unified pricing comparison.                    |
| Cheapest models are not always suitable.         | Recommend models based on cost and quality.              |
| Production changes require confidence.           | Provide benchmark evidence and testing before switching. |
| Token usage affects monthly expenses.            | Show estimated input and output costs.                   |

## Main Product Takeaway

The product should not simply tell developers which LLM is cheapest.

It should help developers answer three questions:

1. Which model provides the best value for my workload?
2. How much money can I save without sacrificing quality?
3. Can I safely switch to another model without breaking production?
