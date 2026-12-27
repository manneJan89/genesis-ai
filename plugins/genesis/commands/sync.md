---
description: Pull the latest Genesis Standards/rules into this project's CLAUDE.md after a plugin update
argument-hint: (no arguments)
allowed-tools: Read, Write, Edit, Grep, Glob
---

Bring this project's `CLAUDE.md` up to date with the current Genesis template,
**without clobbering my project-specific edits.**

Context: plugin updates refresh commands and agents, but NOT a project's
`CLAUDE.md` (it's a per-project file written once at setup). So new rules — the
findings-capture rule, design gate, modification contract, logging, security,
scale, etc. — don't reach an existing project until this sync runs.

## 1. Compare
If `CLAUDE.md` imports `@CLAUDE.genesis.md`, the Genesis rules live in that file:
compare and update it instead, and leave `CLAUDE.md` alone. If a
`CLAUDE.genesis.md` exists but `CLAUDE.md` has no `@CLAUDE.genesis.md` line, the
rules aren't loading at all; tell me, and offer to add the line.

Read the project's `CLAUDE.md` (or `CLAUDE.genesis.md`) and the current template at
`${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.template.md`. Focus on the **rule
sections**: everything above the per-project block. Diff them:
- rules present in the template but **missing** from my CLAUDE.md → candidates to add
- rules **changed** in the template → candidates to update
- Genesis rules in my file that the template **no longer has**, or now says more
  briefly → candidates to remove or replace. From v0.28 the template is much
  shorter: general good practice went, safety rules stayed. Left alone, the old
  long text keeps loading in every session, so this matters as much as the
  additions
- rules I appear to have **customized** locally → flag, don't overwrite

Do NOT touch my **PER-PROJECT block** (Project, Commands, Profiles, Component
libraries, Conventions, Codebase map, Logging destinations, Test baseline, Data
safety) —
those are mine and project-specific. Sync only the shared rule sections.

**Exception — a per-project section that doesn't exist yet.** If the template
has a per-project section my CLAUDE.md lacks entirely (e.g. **Data safety**,
added in v0.22.0, or **Profiles**, added in v0.26.0), add it, then fill it by
running that section's step from `/genesis:setup` (for Data safety: ask me,
read config structure only, never connect to a database or print a secret
value; for Profiles: classify the code as setup step 2 does and show me the
list). Never overwrite a section that already exists. The same goes for a new
line in an existing per-project section (e.g. the **Sanitizer test run**
command): add the line, fill it if it applies, and leave the rest alone.

**Profiles matter most.** Without a Profiles section the security and
performance skills have to guess which rules apply, so on a pre-0.26 project,
still offer the Profiles step if I decline everything else, and say why.

**Permission guardrails.** Compare the project's `.claude/settings.json` and
`.claude/settings.local.json` against
`${CLAUDE_PLUGIN_ROOT}/templates/permissions.template.json`. If the template has
`deny` or `ask` rules the project lacks, list them in plain words and offer to add
them, following the merge rules in setup's Permission guardrails step (merge,
never replace; the only `allow` rules are the exact test and lint commands; say
what they don't cover). If the project has no `allow` rule for its test command,
offer it: since v0.25 Genesis commands no longer pre-approve shell commands. If CLAUDE.md
→ Data safety records that I declined the guardrails, mention the new rules once
and don't push.

### Migrating a pre-0.20 CLAUDE.md
From v0.20.0 the detailed Standards moved out of CLAUDE.md into the plugin's
`standards-*` skills; CLAUDE.md keeps a short always-on core plus a table saying
which skill to load when. If this project's CLAUDE.md still has the long Standards
section, the sync replaces it with the new short one. Before doing that:
- compare each old rule against the new always-on core and the
  `${CLAUDE_PLUGIN_ROOT}/skills/standards-*/SKILL.md` files — the rules moved
  there and were shortened in v0.28, so match them by meaning, not wording; one
  that is covered can be removed safely;
- any rule that does **not** match (one I added or edited locally) is a
  customization — move it into **Conventions** (the per-project block) so it
  survives, and list it for me.
Show this as its own group in the summary below ("Moved to skills" / "Kept as
your Conventions").

## 2. Show me the diff and ask
Present a clear, grouped summary:
- **New rules to add** (e.g. "Out-of-scope findings: capture to FINDINGS.md")
- **Rules that changed** (old → new, briefly)
- **Rules to remove** (dropped or shortened in the template; for each safety rule,
  say where it lives in the new text, so I can see none was lost)
- **Local customizations detected** (I'll decide whether to keep mine or take the
  template's — default to keeping mine)

Ask which to apply. Don't apply anything until I confirm.

## 3. Apply
On my okay, merge the approved rules into `CLAUDE.md` in place — add missing ones,
update changed ones, remove dropped ones — preserving my per-project block and any customizations I
chose to keep. Also:
- If the template references files this project lacks because they postdate its
  setup (e.g. `FINDINGS.md`), create them from their templates
  (`${CLAUDE_PLUGIN_ROOT}/templates/FINDINGS.template.md`) so the newly-synced
  rules actually work.
- Note at the top of CLAUDE.md the plugin version synced to (read it from
  `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json`), so next time it's obvious
  whether a sync is needed.

## 4. Confirm
Summarize what changed and confirm the per-project block is untouched. Remind me to
commit the CLAUDE.md change so the update is recorded.
