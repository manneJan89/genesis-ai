---
description: Build a feature from an approved spec, then test, fix, and verify it
argument-hint: [path/to/spec.md] (optional: light | full)
allowed-tools: Read, Write, Edit, Grep, Glob, Agent, Skill, Bash(rm HANDOFF.md), Bash(date *)
---

Build the spec at: $ARGUMENTS

If its status is not `approved`, stop and tell me to finish it with
`/genesis:spec`. The spec is the source of truth for every phase.

Read `${CLAUDE_PLUGIN_ROOT}/shared/handoff.md` now and follow it throughout.

## Phase 1 — Look, then plan (read-only)
Find what the spec's targets already look like in the code.
- **Existing code:** you're building onto it, never replacing it. Don't send me to
  another command.
- **Reuse:** if something behaviorally identical to what you'd create exists, use
  it; propose extracting it if it needs a variation, and ask before touching its
  call sites. Leave the merely similar alone.

**Pick the route**, unless I named one:
- **Light** (the default): about ten acceptance criteria or fewer and about ten
  files or fewer, in one or two areas. You do the work yourself.
- **Full:** anything bigger, or a feature that *is* sign-in, permissions, or money.
  Separate agents, in parallel.

Enter plan mode and state:
- the **route**, with the reason in a few words;
- the **touch budget**: files to create, and for existing files the functions or
  sections you'll change; nothing else gets touched;
- the **public surface** you'll add, with signatures (the tests are written against
  it), mapped to the acceptance criteria;
- the **areas and contract**, if there is more than one area;
- for UI, the `COMPONENTS.md` component for each element, or "raw — none
  registered";
- anything that writes to data outside a local or emulator database: it goes
  through the data-operation gate in `genesis:standards-security`.

Stop for my approval before writing code.

## Phase 2 — Design gate (UI only)
The spec needs a resolved design source: a file in `design/`, or an approved
"assume". If it has none, stop and send me to `/genesis:spec`; don't invent a
design. Build it with the project's styling system and house components, not the
design file's raw CSS. Load `genesis:ux`.

## Phases 3 to 5, light route
Read `${CLAUDE_PLUGIN_ROOT}/shared/light-route.md` and follow it. Then go to
**Look at it**.

## Phases 3 to 5, full route
Read `${CLAUDE_PLUGIN_ROOT}/shared/parallel-and-checks.md` and follow it. Delegate to
the subagents by name.

### Phase 3 — Tests first (red)
Unless the Test plan skips unit tests:
1. If existing files will change, have the **characterization-tester** pin their
   current behavior first (one per area).
2. Write the contract, then scaffold the public surface with bodies that throw
   "not implemented". No logic.
3. Have the **test-writer** write the tests in `tests-first` mode (one per area),
   given the spec, its folders, the surface, and the contract.
4. Confirm each new test fails on an assertion or "not implemented", not on an
   import or fixture. One that passes on the scaffold tests nothing, except an
   absence test whose positive counterpart fails. Characterization tests stay
   green.

### Phase 4 — Build (green)
Implement inside the touch budget until the tests pass (see **Areas and the
contract**), then the join.

### Phase 5 — Checks, then fixes
Follow **Checks, in parallel** and **Fix loop**.

## Look at it (both routes)
- If the change touched UI, follow `${CLAUDE_PLUGIN_ROOT}/shared/look.md`.
- If the spec has a performance budget, measure it and report the number against the
  target.

## Phase 6 — Close out
- **Components:** update `COMPONENTS.md` for any shared component created or
  changed, and the component guard test if the project has one.
- **Missing asset:** finish the code, log it in `FINDINGS.md`, and report
  **blocked-on-asset**, not `done`. No placeholder or emoji. I can override.
- **Roadmap**, if the spec names one: set the slice to `done`, or
  `blocked — <what's missing>`; link the spec; move **Next up** only when it's
  done; update Last updated. If a shared decision changed, update Shared
  foundations and tell me. Don't rewrite older specs.

## Summary
Only this, unless something needs me:

    Built: <one line> (<light | full> route)
    Tests: <passed>/<total> (<n> new, <n> of them security); affected tests green
    Updated: <n> existing tests to the spec's changes (test → spec line, one per line), or "none"
    Checks: security <clean | n fixed | skipped: why>, components <clean | n swapped | n/a>, screen <looked at: widths and states | not looked at: why | n/a>
    Time: plan <m>, tests <m>, build <m>, checks and fixes <m>
    Needs you: <(manual) criteria, partial component matches, open items; or "nothing">
