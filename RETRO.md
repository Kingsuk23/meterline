# Retro

## 1. The hardest bug I hit, and how I found it

The hardest bug was in the cost engine, where batch pricing and prompt caching interact. Both discount the same tokens, and I was confused about which to apply first and on what base. My first version calculated every lever separately against the original bill. For a test line on GPT-4o (40,000 requests a month, 3,000 input and 1,500 output tokens, 70% repeated prefix), the current bill is $900. With caching and 50% batchable traffic switched on, the lever savings summed to more than the real combined discount, because batch was discounting tokens that caching had already discounted.

I suspected the lever order first, then my formula for the cached part of the input. I tried printing each lever's value and recomputing one line by hand in a spreadsheet. The numbers didn't match, which confirmed the levers were overlapping. I then asked an AI assistant to review my logic. It helped me see that each lever must work on the cost left over after the previous one, not on the original cost. I changed the engine to apply levers in a fixed order, and I checked one line by hand before accepting the change.

The root cause was that I treated the levers as independent when they share the same tokens. To stop it coming back, I added a test that lever savings add up to current cost minus optimised cost and never exceed the current bill. On the last day I reread the whole cost engine looking for leftover bugs, and I split files that had grown too large into smaller, single-purpose ones so each piece was easier to check.

## 2. A decision I reversed during the week

My first design for the plain-English intake was the simplest one: when the AI response came back, I replaced the form state with the extracted lines. It was easy to build and it worked fine in my first test, where the form was empty.

It broke as soon as I tested it the way a real user would. I filled in one workload line by hand, then used the text box to describe a second workload. When the AI response arrived, the line I had already filled in disappeared and only the new AI lines remained. A user would lose their own work for no reason, and they would have no idea why.

I changed my mind and switched to merging. Existing lines are now kept, and the AI lines are added to the form for the user to review and edit. Each extracted value carries a status of stated, inferred or missing, so the user can see which numbers the model guessed before any cost is calculated. This also fits the brief, which says the user must review extracted fields before anything is calculated.

The cost was small in code but real in design. I had to think about how new lines get ids, how they are shown next to the user's own lines, and how the form state persists across a page reload without duplicating lines. I also had to re-test the failure path, because the fallback to the manual form must not wipe anything either. The lesson was to test every feature with a non-empty starting state, not only the clean one.

## 3. How my intake prompt evolved

My first intake prompt returned null for fields the user had clearly given. I tested it with this input: "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets."

Version 1 returned the model and request count for the first line, but set input tokens, output tokens and repeated-prefix share to null, even though "long system prompt" clearly implied a high repeated prefix. The second line (the ticket tagger) lost its task type entirely. The review screen looked broken, and users would have had to retype things they had already told us.

I rewrote the system prompt four or five times and compared the output after each change, validating the JSON against my schema every time:

1. The first version only said "extract the workload". It returned too many nulls.
2. I told it to extract every stated number first, then fill gaps.
3. I told it to estimate sensible defaults for missing values, such as short outputs for classification, instead of returning null.
4. I added a status for every field: stated, inferred or missing.
5. I gave it a fixed list of allowed providers, tasks and quality values.

I used an AI assistant to help rewrite the wording, then judged each result myself against the same test inputs. What fixed it was being explicit about when to infer and when to mark a field missing. The user now sees which values were guessed. The Zod schema validates every response, and a test checks that the Gemini response schema and the Zod schema list the same fields so they can't drift apart. If validation fails, the app falls back to the manual form.

## 4. How I used AI coding tools

**Tools:** Claude.

I used it for four things. It rewrote my intake prompt over several rounds. It reviewed my cost logic when batch and cache pricing confused me. It drafted the unit tests, and it helped me understand the assignment brief and structure the Markdown deliverables. In each case I treated the output as a draft. I ran the tests, compared the numbers against my own hand calculations, and edited names and logic to match my code.

**What I did not trust it with:** prices, benchmark claims and tier placements. I checked those against the providers' official pages. I also did not accept its cost-engine suggestions without recomputing at least one line by hand, because a plausible-looking formula can still be wrong.

**One time it was wrong:** its first draft of my LLM-validation tests used the workload validator for the API route, which is not the schema that validates the model's output. It had guessed my schema without seeing it. I noticed because my coverage report showed the real file was `ai-output-zod-validator.ts`, and I rewrote the tests against it. After that I gave the assistant my real files and field names instead of letting it guess.

## 5. Self-rating (1-10)

| Area             | Score | Why                                                                                                                                      |
| ---------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Discipline       | 7/10  | I worked through the build in order and kept notes, but I did not fill in the build log as early as I should have.                       |
| Code quality     | 7/10  | The code is typed end to end with 13 passing tests and 100% line coverage, but branch coverage is only about 77%.                        |
| Design sense     | 6/10  | The results page is clear and shareable, but I spent more time on correctness than on visual polish.                                     |
| Problem-solving  | 7/10  | I found and fixed the lever-overlap and form-state bugs by testing with real inputs, though I needed AI help to see the lever-order fix. |
| Product thinking | 6/10  | The tool is honest about small savings and keeps AI out of the math, but I have less user evidence than I would like.                    |
