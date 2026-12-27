---
name: standards-logging
description: Genesis logging and error-handling standards: log once where handled, never swallow errors, go through the logger abstraction, levels, no secrets or PII in logs. Load when writing or reviewing error handling (try/catch, error paths) or logging.
user-invocable: false
---

# Logging and error-handling standards

Binding whenever they apply. The project's **Conventions** in CLAUDE.md win where the
two conflict.

- **Never swallow an error.** Every caught failure is handled and logged, or
  rethrown.
- **Log once, where it's handled**, not at every layer it passes through.
- **Go through the project's logger abstraction** (CLAUDE.md → Logging), never
  `print`, `console.log`, or a direct SDK call.
- **Levels:** error (needs attention), warn (recovered or degraded), info (notable),
  debug (dev only).
- **Give context** (operation, ids, error type), never secrets, tokens, or PII. Pick
  fields; don't log a whole config, environment, headers, or error object.
- **Stack traces go to the log sink**, never to a client response.
- **Redact at the seam:** the abstraction masks anything credential-shaped before
  writing. A credential that has appeared in a log is leaked: tell me so it gets
  rotated.
