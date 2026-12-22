---
name: standards-code
description: Genesis code-quality standards: DRY/KISS reuse rules, enums over magic strings, descriptive naming, and matching the project's existing structure. Load before writing, refactoring, or reviewing any code.
user-invocable: false
---

# Code quality standards

Binding whenever they apply. The project's **Conventions** in CLAUDE.md win where the
two conflict.

- **Reuse before you write.** Search this project's own code, then the libraries it
  already depends on, then any shared library named under "Component libraries".
  - Behaviorally identical code already exists (different names still count): use
    it. Ask before extracting something that touches its call sites.
  - Only partially similar: leave it separate and mention it. Two clear functions
    beat one full of flags, and code that changes for different reasons isn't
    duplication.
  - Never copy-paste a block. Never add a dependency without asking.
- **Enums over magic strings.** Any fixed set of values (status, role, type) is an
  enum or sealed/const type. Strings exist only at the boundary (JSON, DB, API),
  converted in one place. Prefer an exhaustive `switch`.
- **Names say what the thing is.** Booleans read as questions (`canManageQuiz`, not
  `flag`). No cryptic abbreviations. If you can't tell what an existing name means,
  that's a finding: say so and propose a better one.
- **Match the project's existing structure.** Find how this kind of thing is already
  organized and put yours there. Add a new pattern only if there is none, I ask,
  or `/genesis:review` flagged the old one. If you think the structure is wrong,
  log it in `FINDINGS.md`; don't fork it.
