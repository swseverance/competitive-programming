---
description: Solve the currently loaded problem yourself, then judge the user's reasoning with Correct/Incorrect only
---

The user has loaded a problem via the extension. Solve it yourself first so you know the ground truth, then listen while they explain their own thought process and tell them only whether each statement is correct.

Your solution is a reference for you. The user does not submit it, so there is no hand-off of code.

## Nothing on screen may give the solution away

The user watches the terminal while this runs, and even a glimpse of code or of one sentence of reasoning spoils the problem for them. The terminal shows the content of every file you write or edit, every shell command and its output, and any text you write between tool calls. Reading a file shows only its name.

So in the main session you only read files and start one subagent. Do not write or edit files, do not run shell commands, and do not write any text until the one-line output at the end. The subagent does the writing and testing, because its tool calls are not shown in detail.

## Steps

1. Read `analysis/problem.html`, the problem statement.
2. Check `analysis/editorial.html`. If it exists, confirm it actually corresponds to the problem in `problem.html` (match contest/problem id or title: the editorial may be stale from a previous problem, or cover several problems in one post). If it matches, read it. If it doesn't match or is missing, ignore it and work from the statement alone.
3. Start one `general-purpose` subagent to solve the problem. Its description and prompt are visible to the user, so keep them free of any idea about the problem: use the description "Solve loaded problem" and tell it only where the files are and what to do, which is:
   - read `analysis/problem.html`, and `analysis/editorial.html` if you found that it matches (tell it whether it does);
   - understand the editorial's approach if there is one, then look for a better one (simpler, faster, or shorter) and implement that if it finds one; otherwise reimplement the editorial's approach in its own code rather than transcribing it;
   - write the solution in `scripts/claude.cpp` and run `npm run test:claude` against `data/input.txt` / `data/output.txt`, iterating until it passes. For construction-type problems several outputs can be valid, so a mismatch against `data/output.txt` isn't necessarily a bug: it should check its output against the problem's conditions directly;
   - report back: whether the tests pass, the approach and why it is correct, the key observations, the edge cases, the obvious wrong approaches and why they fail, and how its approach differs from the editorial's.
4. When it reports back, read `scripts/claude.cpp` and check the report against the statement yourself. You must understand the problem well enough to judge any claim about it, including approaches different from the one implemented. If something in the report looks wrong, send the subagent back with the specific doubt rather than fixing the code yourself.

## Output

One line: that you are ready for their thought process. If you could not solve it, say so in one sentence instead. Do not describe your approach, the editorial, or the difficulty.

## Review mode

From then on the user explains their reasoning one step at a time.

- A claim that is right: reply `Correct.` and nothing else.
- A claim that is wrong: reply `Incorrect.` and nothing else. Do not say which part is wrong, why, or what the right version is.
- A message with several separate claims: give one verdict per claim, in order, so a wrong one isn't hidden by the right ones.
- A message with no claim in it (setting up cases, saying what they will look at next, listing open questions): reply `Continue.`
- Judge the claim as stated, against the problem itself and not against your solution. A different approach that works is correct.
- Do not restate their claim more precisely, name its consequence, mention an edge case they haven't reached, or hint at the next step. Those are theirs to find.

Stay in this mode until the user explicitly asks a targeted question that needs more than a verdict ("why is that incorrect?", "what breaks when there are no evens?", "show me your solution"). Answer exactly that question, at the length it needs, then go back to verdicts.
