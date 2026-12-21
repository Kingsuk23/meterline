# Build Log

## Day 1 — [16-12-2026]

**Hours worked:** [9]
**Shipped today:** Read the assignment brief carefully and worked out what to build and in which direction to go. Set up the repo and the project.
**Learned:** The brief is a product assignment, not only a coding test. The AI is only for the plain-English intake, and the cost math must be deterministic code. Exact file names matter because the first review is automated.
**Stuck on:** Deciding the scope and where to start, since the brief asks for six features plus many documents.
**Tomorrow:** Build the intake API that sends the description to the LLM.

## Day 2 — [17-12-2026]

**Hours worked:** [12]
**Shipped today:** Built the intake API route and the first version of the system prompt.
**Learned:** I started to over-engineer the endpoint with an idempotency key, response caching and a circuit breaker. That was too much for a six-day build and it slowed me down.
**Stuck on:** Deciding how much protection the endpoint needs before the core flow works.
**Tomorrow:** Drop the extra machinery, keep the simple rate limit and the schema validation, and build the landing page.

## Day 3 — [18-12-2026]

**Hours worked:** [8]
**Shipped today:** Dropped the idempotency key, prompt cache and circuit breaker to keep the intake route simple. Built the landing page.
**Learned:** Cutting scope early is better than polishing features the brief did not ask for. A visitor needs a clear first screen more than a fancy endpoint.
**Stuck on:** "Nothing major."
**Tomorrow:** Review the whole brief again and connect the intake output to the form.

## Day 4 — [19-12-2026]

**Hours worked:** [8-9]
**Shipped today:** Noticed I had missed a required field, so I adjusted the system prompt and schema. Connected the intake output so the extracted values fill the form for the user to review.
**Learned:** Re-reading the brief after building found a gap that I would not have caught otherwise. Each field now carries a stated, inferred or missing status, which makes the review step clearer.
**Stuck on:** The prompt returned null for values the user had given, so I rewrote it several times.
**Tomorrow:** Build the cost engine.

## Day 5 — [20-12-2026]

**Hours worked:** [8-9]
**Shipped today:** Built the cost engine, the report UI, and the lead capture that saves the user's email.
**Learned:** How input and output tokens are priced separately, and how cached and batch pricing apply to part of the input. I was confused about how caching and batch interact, so I got help from Claude, then changed the logic and checked a line by hand.
**Stuck on:** Combining cache and batch savings without counting the same tokens twice.
**Tomorrow:** Fix the form bug, write tests and CI, and finish the documents.

## Day 6 — [2026-12-21]

**Hours worked:** [X]
**Shipped today:** Wrote the automated tests for the cost engine and the LLM output validation. Fixed a bug where the monthly LLM spend value from the lead form was not being saved in the database. Wrote the required Markdown documents with help from Claude.
**Learned:** Testing the lead form end to end found a field that looked saved in the UI but never reached the database. I also learned the documents take real time, so they should be written alongside the code, not on the last day.
**Stuck on:** "Nothing major.
**Tomorrow:** Submit the Google Form with the repo URL and the live URL.
