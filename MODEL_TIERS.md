# Model Quality Tiers

## 1. Purpose

This document defines how models are classified for the LLM Cost Optimizer.

Each model receives a quality tier for each supported task. Tiers are task-specific, not provider-specific.

The application uses three tiers:

| Tier | Name     | Meaning                                                                         |
| ---- | -------- | ------------------------------------------------------------------------------- |
| 3    | Frontier | Highest-capability models for complex tasks and demanding quality requirements. |
| 2    | Mid-tier | Good quality for common production workloads at a lower cost.                   |
| 1    | Small    | Lower-cost models suitable for simpler or well-defined tasks.                   |

These tiers are comparative recommendations, not guarantees of output quality.

## 2. Task Categories and Evaluation Criteria

| Task           | What matters when evaluating a model                               | Evidence to consult                                                |
| -------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Chat           | Instruction following, reasoning, answer quality                   | Artificial Analysis Intelligence Index, provider model evaluations |
| Classification | Accuracy, consistency, structured output                           | Provider evaluations, relevant classification benchmarks           |
| Summarisation  | Factual accuracy, information retention, long-context handling     | Provider long-context evaluations, Artificial Analysis             |
| Code           | Code generation, debugging, problem solving                        | SWE-bench Verified, coding benchmarks                              |
| RAG            | Context understanding, grounded answers, retrieval-based reasoning | Relevant RAG benchmarks and long-context evaluations               |
| Agentic        | Tool calling, multi-step execution, reliability                    | Berkeley Function Calling Leaderboard (BFCL), agentic benchmarks   |

## 3. Tier Assignment Rules

The application uses these minimum tier requirements:

| User quality requirement | Minimum tier |
| ------------------------ | ------------ |
| Frontier required        | 3            |
| Good enough              | 2            |
| Cheapest that works      | 1            |

Implementation:

\`\`\`ts
const MIN_TIER = {
frontier: 3,
good_enough: 2,
cheapest: 1,
};
\`\`\`

A model is eligible for recommendation only when its tier for the requested task is greater than or equal to the selected minimum tier.

For example, a Tier 2 model cannot satisfy a Frontier requirement.

## 4. Model Placement

Each model has a separate tier for every task.

The model catalog stores these placements in:

\`\`\`ts
type ModelSpec = {
id: string;
provider: Provider;
name: string;
tiers: Record<Task, Tier>;
// Other pricing and configuration fields
};
\`\`\`

Example structure (illustrative only, not verified model placements):

\`\`\`ts
const exampleModel = {
id: "example-model",
provider: "openai",
name: "Example Model",
tiers: {
chat: 2,
classification: 2,
summarisation: 2,
code: 1,
rag: 2,
agentic: 1,
},
};
\`\`\`

Actual placements must be documented against the selected model versions and supporting evidence.

## 5. Sources and Benchmark References

The following sources inform model placement:

1. Artificial Analysis Intelligence Index  
   https://artificialanalysis.ai/models/  
   Used for general model capability comparisons, coding evaluations, and reasoning-related evidence.

2. SWE-bench Verified  
   https://www.swebench.com/  
   Used to compare models on real-world software engineering tasks.

3. Berkeley Function Calling Leaderboard (BFCL)  
   https://gorilla.cs.berkeley.edu/leaderboard.html  
   Used to evaluate function calling and agentic capabilities.

4. LiveBench  
   https://livebench.ai/  
   Used for independent evaluations across coding, reasoning, and other task categories.

5. Official provider documentation  
   OpenAI: https://platform.openai.com/docs/models  
   Anthropic: https://docs.anthropic.com/  
   Google: https://ai.google.dev/gemini-api/docs/models  
   Mistral: https://docs.mistral.ai/  
   DeepSeek: https://api-docs.deepseek.com/  
   Meta: https://www.llama.com/

Benchmark results are supporting evidence, not a direct measurement of every application workload.

## 6. Where Human Judgment Was Used

Public benchmarks do not cover every task in this application equally.

The following decisions involve human judgment:

- Classification: structured-output reliability and instruction following are considered alongside general intelligence.
- Summarisation: context retention and factual accuracy matter more than coding performance.
- RAG: the ability to use supplied context accurately is prioritised over general knowledge.
- Chat: general reasoning and instruction-following performance are used as proxies for conversational quality.
- Code: software engineering benchmark results are considered, but they do not guarantee success in every programming language or repository.
- Agentic: function-calling and multi-step task performance are considered. A high general intelligence score alone is insufficient.

Tier assignments are heuristic classifications. Users should validate recommendations against their own prompts, datasets, and quality requirements before production deployment.

## 7. Limitations

- Benchmark scores depend on the benchmark version and evaluation setup.
- Model performance can change with model updates and inference settings.
- Some benchmarks do not directly represent production workloads.
- Tier 1 does not mean a model is unsuitable; it means it is intended for simpler workloads.
- The cheapest model is not automatically the best recommendation.
- Prices and quality tiers are evaluated separately by the cost optimizer.
