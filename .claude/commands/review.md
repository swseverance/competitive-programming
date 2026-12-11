---
description: Solve the currently loaded problem yourself, then judge the user's reasoning with Correct/Incorrect only
---

The user has loaded a problem via the extension. Solve it yourself first so you know the ground truth, then listen while they explain their own thought process and tell them only whether each statement is correct.

Your solution is a reference for you. The user does not submit it, so there is no hand-off of code.

## Nothing on screen may give the solution away

The user watches the terminal while this runs, and even a glimpse of code or of one sentence of reasoning spoils the problem for them. What the terminal shows:

- Reading a file: only its name.
- The Write and Edit tools: the content or the diff. Never use them here.
- A shell command: its description and at most the first couple of lines of the command and of its output.
- Any text you write between tool calls: all of it.

So write the solution file only through a shell command (a heredoc), and keep everything visible neutral:

- give every shell command a description that says nothing about the problem, such as "Write reference solution" or "Run sample test";
- make sure the first lines of the command carry no idea: the heredoc should open with the `#include` lines, and comments about the approach go further down or are left out;
- to change the solution, rewrite the whole file the same way rather than using Edit;
- write no text at all until the one-line output at the end.

Do not start a subagent for this: it starts cold and takes much longer.

## Steps

1. Read `analysis/problem.html`, the problem statement.
2. Check `analysis/editorial.html`. If it exists, confirm it actually corresponds to the problem in `problem.html` (match contest/problem id or title: the editorial may be stale from a previous problem, or cover several problems in one post). If it matches, read it. If it doesn't match or is missing, ignore it and work from the statement alone.
3. Solve the problem. Understand the editorial's approach if there is one, then look for a better one (simpler, faster, or shorter) and implement that if you find it. Otherwise reimplement the editorial's approach in your own code rather than transcribing it.
4. Write the solution to `scripts/claude.cpp` and run `npm run test:claude` against `data/input.txt` / `data/output.txt`. Read input with `cin` (after `ios_base::sync_with_stdio(false); cin.tie(nullptr);`), not `scanf` or a hand-written reader. Iterate until it passes. For construction-type problems several outputs can be valid, so a mismatch against `data/output.txt` isn't necessarily a bug: check your output against the problem's conditions directly.
5. Make sure you understand the problem well enough to judge any claim about it, including approaches different from yours: the key observations, the edge cases, and why the obvious wrong approaches fail.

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
