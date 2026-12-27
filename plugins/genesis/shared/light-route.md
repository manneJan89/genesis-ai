# The light route (small features)

You do the work yourself: no test-writer, builder, fixer, or e2e agents. Every rule
in CLAUDE.md still applies. Note the time (`date +%H:%M`) at the start of each
phase; the summary reports it.

1. **Load the standards** that apply (CLAUDE.md → Standards) with their profile files,
   all in one go, along with the code you'll touch.
2. **Pin what exists.** If you'll change existing behavior that tests don't cover,
   write a few tests that pass on the current code first.
3. **Tests first.** Scaffold the public surface with bodies that throw "not
   implemented", then write the tests from the spec, before any logic:
   - every acceptance criterion with its boundaries, and the unhappy paths even when
     the spec doesn't name them;
   - for every entry point, the "Prove it with tests" cases in
     `genesis:standards-security`. Always include **one user reaching another
     user's data**, also through an unexpected extra field. The Test plan can't
     skip these.

   **One test per rule.** Put the few variations worth having in a table, and don't
   prove the same check again for every field or entry point that shares it. A long
   list of inputs for one check costs time and adds no safety.

   Run them and see each fail on an assertion or "not implemented". You're about to
   write the code too, so test what the spec says, not what you plan to build.
4. **Build** inside the touch budget until they pass, running only those tests.
5. **Check your own work** against each acceptance criterion and, for UI, against
   `COMPONENTS.md`. Then run the affected tests and lint once.
6. **Get one independent look** when the change touches the trust boundary:
   endpoints, RPCs, auth or permission code, security rules, queries built from
   input, parsing, uploads or paths, or anything in the spec's Security section.
   Send the **security-reviewer** the spec path, changed files, and entry points.
   You can't review your own blind spots. If the change touches none of these, skip
   it and say so.
7. **Fix** what it scored 70 or above, if it's medium severity or worse: failing test
   first, then the fix. Low severity goes to `FINDINGS.md`. Re-run the reviewer only
   on what it found. Cap: 2 rounds for security, 3 for anything else;
   then stop and report. An open critical or high finding blocks `done`. The rest
   goes to `FINDINGS.md`.

**Switch to the full route** if the job turns out bigger than the plan said. Tell me,
and keep what's done.
