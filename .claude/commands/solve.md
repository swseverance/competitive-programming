---
description: Solve the currently loaded problem in main.cpp, verify against test data, then hand off
---

The user has loaded a problem via the extension and wants you to solve it independently, then step back so they can drive.

## Steps

1. Read `analysis/problem.html` — the problem statement.
2. Check `analysis/editorial.html`. If it exists, confirm it actually corresponds to the problem in `problem.html` (match contest/problem id or title — the editorial may be stale from a previous problem, or cover several problems in one post). If it matches, use it as a reference for one optimal approach. If it doesn't match or is missing, ignore it entirely and derive the solution from the statement alone.
3. Read `data/input.txt` and `data/output.txt` — the test case(s) to validate against.
4. Derive the solution yourself. If the editorial applies, understand and reimplement its approach rather than transcribing its code verbatim — use your own approach instead if you find a simpler one.
5. Write the solution in `scripts/claude.cpp`.
6. Run `npm run test:claude` to build and verify.
7. Iterate until it passes, or until you're confident the logic is correct and any remaining mismatch is a test-data issue rather than a bug. Note: for construction-type problems, multiple outputs can be valid — a mismatch against `data/output.txt` isn't necessarily a bug if your output is a different but still-correct construction. Verify correctness directly (re-check it satisfies the problem's conditions) rather than assuming a diff means failure.

## Output

Report ONLY whether the problem is solved (passes `npm run test:claude`) or not — one line. If not solved, add one sentence on where it's stuck. Do not explain your approach, walk through the algorithm, or volunteer hints at this point.

After that, the interaction is user-led: they'll explain their own thought process or where they're stuck, and ask for help. Match your explanations to their current understanding — confirm or correct their reasoning, use the simplest possible framing, and don't jump ahead to reveal the next step unless they ask directly for it.
