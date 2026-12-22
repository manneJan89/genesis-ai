---
name: standards-ui
description: Genesis UI standards: mandatory house components (COMPONENTS.md), extend-never-fork, icons and assets (ask, never invent or emoji), accessibility for new interactive components. Load when building or reviewing UI: screens, components, forms, icons. Use together with the ux skill.
user-invocable: false
---

# UI standards

Binding whenever they apply. The project's **Conventions** in CLAUDE.md win where the
two conflict.

- **House components are mandatory.** Read `COMPONENTS.md` before writing UI. If it
  lists a component for a primitive (button, input, card, modal), the raw element is
  **banned**.
  - Something missing from a house component: propose adding it there and ask me.
    Never hand-roll a raw element or a second component.
  - The same markup twice or more: propose extracting it.
  - Changed or created a shared component: update `COMPONENTS.md`.
- **Icons and assets: ask, don't invent.** Ask for the icon's name (icon library) or
  the file (standalone assets). Never an emoji, an invented SVG, or a placeholder.
  If it's missing, build around it, log it in `FINDINGS.md`, and treat the feature
  as **blocked-on-asset**. Extract an asset from a design only if I ask.
- **New interactive components are accessible from the start:** keyboard operable,
  the right semantic role, visible focus, labels where text doesn't carry the
  meaning, and focus moved in and back out of dialogs.
