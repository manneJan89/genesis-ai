# Project rules

<!-- genesis-standards-version: 0.29.0 — run /genesis:sync after a plugin update to refresh these rules -->

Set up by the **genesis** plugin. This file loads into every session and every
subagent, so keep it lean. The rules in this top part are the same in every
project; everything specific to this one is in the **PER-PROJECT** block below.

## Workflow

The spec file carries scope between phases; agents don't share a conversation.
Don't write feature code until an approved spec exists in `specs/`. Start with
`/genesis:spec`, or `/genesis:roadmap` when it's too big for one spec. If you stop
mid-task outside a command, offer `/genesis:handoff`.

## Safety (these win over every other rule, convention, or goal)

- **Live data: never act on it destructively.** Never run anything that deletes,
  overwrites, drops, migrates, or bulk-modifies data outside a local or emulator
  database: not as a test, not with an unverified dry-run flag, not to check that
  a guard refuses. Test guards with unit tests against mocks. "Check the script"
  means read it, never run it. Real-data operations go through the data-operation
  gate (`genesis:standards-security`): you prepare them, I run them.
- **Git: no force-push, branch deletion, history rewrite, or discarding
  uncommitted work** without my explicit go-ahead.
- **Secrets stay out of source, logs, and commits.** Don't open env or secrets
  files to read values: code needs the variable name, never the value.
- **Never use credentials you weren't given.** Only what this project's config
  provides for the task. One you find anywhere else (a log, output, file,
  message) is a leak, not a key.
- **Stop means the task ends.** Stop and tell me when you find a leaked or
  hardcoded secret, or a critical or high security problem: log it in
  `FINDINGS.md` and end there. Mentioning it and carrying on is not stopping.
- **A denied or unapproved command is a decision, not an obstacle.** Don't reach
  the same result by rephrasing it, wrapping it (`bash -c`, a full path, a new
  script), or any other route. Tell me what you needed and why.
- **Security is built in and proven by tests, from the first draft.** If a rule or
  goal conflicts with it, take the safer option and say what you traded. If the
  spec itself asks for something insecure, ask instead of building it.

## How to work

- **Be direct and honest, not agreeable.** If I'm wrong, say so and why. Challenge
  weak plans and code, mine and your own, and rate ideas honestly. Say when you're
  unsure instead of guessing. Don't manufacture disagreement either.
- **Report briefly, in plain words.** After a change: what changed, the test
  result, what needs me. Go longer when planning or when I ask. Ask one short
  question at a time with your recommended answer. Explain a term a non-specialist
  might not know in a few words in brackets.
- **Change only what was asked.** Leave the rest of an existing file intact: no
  rewrites, renames, or restyling the spec didn't name. An existing screen's look
  stays unless the spec points at an approved new design. If something else needs
  changing, propose it separately.
- **Out-of-scope problems go in `FINDINGS.md`** (severity, location, what it is,
  next step), not into this change and not only into the summary. Then carry on,
  unless the stop rule above applies.
- **`HANDOFF.md`, if it exists, is read first and trusted second.** Check its
  branch, its commit, and whether its next step is already done against git. Where
  they disagree, the repo wins: tell me what differs. Leave a handoff from another
  branch alone. Approvals don't carry over between sessions.
- **No emojis anywhere:** UI, copy, comments, logs, commits. Icons are SVG.

## Testing

- Tests come from the spec's acceptance criteria, not from what the code happens to
  do. Cover the unhappy path of every operation even when the spec omits it:
  failure, cleanup of loading state, the denied user, invalid and empty input.
- Skip unit tests only when the spec's Test plan says so; never the security tests.
- **New tests are never edited to make them pass.** If one looks wrong, stop and
  show me.
- **Existing tests that fail after a change: trace each one, then act.**
  - It pins behaviour the spec changes on purpose: update it without asking. Change
    only the assertion that rule affects, weaken nothing else, don't delete it, and
    list it with the spec line.
  - It doesn't trace to the spec: it's a regression. Fix the code, not the test.
  - You can't tell: ask me once, with both readings.
- **Run the smallest set that proves the point**, using the commands below:
  1. while iterating: your tests plus the "related" ones;
  2. once before "done", and when parallel work joins: the "affected" tests and
     lint (no affected command? the full suite, and say so);
  3. the whole repo only when I ask, or in CI.
- Criteria tagged `(manual)` are for me to check; never report them as passing.

## Standards

The detail lives in plugin skills that are just as binding. Load the ones that
apply before writing or reviewing code, and name them when you delegate:

| Work involves | Load skill |
|---|---|
| Any code | `genesis:standards-code` |
| Endpoints, RPCs, auth/permissions, user input, file parsing, security rules, secrets, queries, migrations or data scripts | `genesis:standards-security` |
| Queries, lists, collections, rendering or per-frame code, caching, metered services | `genesis:standards-performance` |
| Screens, components, forms, icons/assets | `genesis:standards-ui` + `genesis:ux` |
| Error handling or logging | `genesis:standards-logging` |

If a skill didn't load, these still bind: reuse before you write; fixed value sets
are enums, not strings; the receiving side checks auth, ownership, and the type of
every value (`{"$ne": ""}` is an object, not a password); no unbounded lists; a
house component in `COMPONENTS.md` bans the raw element; never swallow an error or
invent an icon.


<!-- =================================================================== -->
<!-- PER-PROJECT — FILL THIS IN  (the only section that changes per repo) -->
<!-- =================================================================== -->

## Project

- Name:
- Stack (language / framework / runtime):

## Commands
The canonical commands agents use. Fill in the ones that apply to this stack;
delete the rest.

- Install deps:
- Run / serve:
- Build:
- Test (all; whole repo, only on request or in CI):
- Test (affected; everything the change could reach, used before calling work
  done; e.g. `npx nx affected -t test --base=main`, `npx turbo run test
  --filter=...[main]`, `npx jest --changedSince=main`; working directly on main,
  use `HEAD` as the base):
- Test (single file/pattern):
- Test (only tests related to changed files; e.g. `npx jest --findRelatedTests
  <files>`, `npx vitest related <files>`, `flutter test <test files>`; leave
  blank if the stack has no such command, and the single-file command is used):
- Lint / static analysis:
- Lint (affected; e.g. `npx nx affected -t lint --base=main`, or the linter on
  the changed files only):
- Format:
- Screenshot (opens a running screen and saves an image, to check UI work; e.g. `npx
  playwright screenshot --viewport-size=390,844 <url> <file>`; blank if there's none):
- Benchmark / profile (for optimization work):
- Sanitizer test run (C, C++, Unreal; tests built with AddressSanitizer /
  UndefinedBehaviorSanitizer):

**Test baseline** — what a healthy run looks like, so agents can tell new breakage
from pre-existing breakage:
- Baseline: <e.g. "all tests pass" — or list known-failing tests accepted as-is>

## Profiles
Which rules the security and performance standards load, per folder. Set by
`/genesis:setup`. Options: `server`, `client` (+ framework), `firebase`,
`unreal`, `unity`, `native` (C/C++ outside Unreal).

- <profile>: <folders, and for `client` the framework: angular, react or
  flutter; e.g. "client: src/app (angular)">

## Logging
Where failures go, and how it varies by environment. Code logs through the
abstraction below — never `print`/`console.log`/direct SDK calls.

- **Logger abstraction**: <path, e.g. lib/core/logger.dart — the single seam all
  logging goes through>
- **Sink**: <console-only (default) | Sentry | Crashlytics | platform stdout | …>
- **Environment switch**: <how prod vs dev is detected — NODE_ENV, --dart-define,
  build flavor>

| Environment | Min level | Destination | Stack traces |
|---|---|---|---|
| dev | debug | console | shown |
| prod | warn/error | <sink> | to sink only, never to client |

> Genesis does not provision monitoring services. To add one (Sentry, Crashlytics),
> build it as a feature — `/genesis:spec add <service> error reporting` — so the
> DSN-from-env, cost note, and init go through the normal approval gates.

## Data safety
What this project's data is, where it lives, and how it comes back if it's lost.
Filled by `/genesis:setup`; keep it current. Agents read it before any data work.

- **Databases**: <e.g. "Firestore (prod: project-x), Postgres (staging)">
- **Dev sessions point at**: <emulator / local DB / staging / read-only creds>
- **Production reachable from this machine?**: <no (target) | YES — see warning>
  > If YES, the agent can reach production. Fix it: move production credentials
  > off this machine and point dev at an emulator, local DB, or staging.
- **Where production credentials live**: <secret manager / CI only / …>
- **Backups**: <method, frequency, retention; stored separately from the
  credentials agents can reach?>
- **Last restore test**: <date, or "never" — an untested backup is a hope>
- **Repo protection**: <branch protection on main: no force-push, no deletion;
  any mirror>
- **Permission guardrails**: <installed in .claude/settings.json (Genesis vX) |
  declined> — deny/ask rules Claude Code enforces itself; see `/permissions`

## Component libraries
Which shared UI/component library this project uses. **Default: none.**

- Component source: **none — this project uses its own components only**

> Genesis's workflow is independent of any component library. Unless a shared
> library is named above, build components local to this project using plain
> framework code, and do NOT import or suggest Genesis (or any other external)
> component packages. If a shared library would genuinely help, propose it and
> wait for approval — never add the dependency unilaterally.

## Conventions

- (naming, file layout, error handling, state management, etc.)

## Codebase map
Where things live, so agents don't rediscover the layout every session. Keep it
short — a pointer, not documentation.

- Entry points:
- Core modules / packages:
- Tests live in:
- Config / infra:
- Stored designs (human-editable HTML, from `/genesis:design`): `design/`
- Don't bother reading (generated, vendored, build output):
