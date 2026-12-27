# Keeping HANDOFF.md current (shared by the build commands)

`HANDOFF.md` lets a later session carry on if this one ends. Format:
`${CLAUDE_PLUGIN_ROOT}/templates/HANDOFF.template.md`. Branch and HEAD come from
git. Keep it short; don't commit it.

- **Start:** if one exists for different work, tell me before replacing it.
- **Light route:** write it only before an early stop; the job is small enough to
  redo.
- **Full route: after each phase, and before any early stop** (an approval, a gate, a
  cap, a missing asset, me saying stop): overwrite it. **Next step** says what unblocks
  the work. In plan mode, write it once I approve the plan.
- **Done:** move anything not recorded elsewhere into the spec, roadmap or
  `FINDINGS.md`, then delete it with exactly `rm HANDOFF.md`. If the work ended
  blocked, leave it.
