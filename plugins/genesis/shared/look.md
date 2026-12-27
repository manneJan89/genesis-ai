# Look at the running screen (any UI change)

Passing tests don't show a button that's off the screen or a page that hangs. UI work
isn't `done` until someone has looked at it running.

1. **Check where its data comes from first.** Run the app only against the local or
   emulator database in CLAUDE.md → Data safety. If it would reach production, or you
   can't tell, don't run it: use a component preview or mocked data, or report it as
   not looked at.
2. **Open the changed screen** with the "Screenshot" command in CLAUDE.md, or a
   browser tool the project already has. Don't install one without asking.
3. **Look at the screenshots yourself**, at phone and desktop width, for each state
   you changed (loading, empty, error, filled, denied). Check for:
   - errors in the console, or a screen that never finishes loading or stops
     responding to a click;
   - anything cut off, overlapping, off screen, or unreadable;
   - differences from the approved design.
4. **Fix what you find** and look again, at most twice. Then report what's left.

Stop anything you started. Keep screenshots out of git. If you couldn't look (no
browser, a game, a native app), say "not looked at" and why, and list the screen
under **Needs you**. Never report a screen as checked from its code or tests.
