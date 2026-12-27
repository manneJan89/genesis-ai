# Parallel work, checks and fixes (shared by the build commands)

## Running agents in parallel
Agents that don't need each other's output and don't write the same files are
launched together, all in **one message**. Subagents start fresh: give each the
spec path, its criteria, files, and the standards skills to load. Note the time
(`date +%H:%M`) at the start of each phase; the summary reports it.

## Areas and the contract
If the feature spans areas (backend, frontend, security rules, a game module),
give each its own touch budget. Budgets never share a file. What both sides need
(endpoint paths, request and response types, enums, events) goes in the
**contract**: files you write first, from the spec's Contract section, or proposed
in the plan if the spec has none. If two areas must edit the same file, build them
as one.

- **Tests:** one **test-writer** per area. Frontend tests mock the backend through
  the contract.
- **Build, one area:** you implement it.
- **Build, several areas:** one **area-builder** per area, each given its touch
  budget, contract files, and tests. On a contract gap or an outside-budget file:
  settle it with me, update the contract yourself, and restart only the areas it
  affects.
- **Join:** when every area is green, run the affected tests and lint once. This is
  where a mismatch between areas shows up.

## Checks, in parallel
None of them edits code.
- **e2e-tester:** the feature against the acceptance criteria. Tell it the affected
  tests just ran green.
- **security-reviewer**, when the change touches the trust boundary: endpoints,
  RPCs, auth or permission code, security rules, queries built from input, parsing,
  uploads or paths, or anything in the spec's Security section. Size doesn't
  matter: the most dangerous edit is often one line that drops a check. Otherwise
  skip it and say so.
- **component-moderator**, when it touched UI. Exact swaps are defects; partial
  matches come to me, never a fork.

## Fix loop
- A security finding scored 70 or above, medium severity or worse, gets a failing
  test first (**test-writer**, from the reviewer's description), then the fix.
- Fixes go to the **bug-fixer**, one per area in parallel when they don't overlap.
- Then run the related tests, and re-run only the checks that had findings.
- **Cap: 3 cycles, 2 for security**, even under a `/goal`. At the cap, stop and
  report what fails, your best hypothesis, and what you'd try next. An open
  critical or high security finding blocks `done`.
- Low security findings, any medium one still open at the cap, and the reviewer's
  "outside this change" list go to `FINDINGS.md`.
- Ending green: affected tests and lint once more.
