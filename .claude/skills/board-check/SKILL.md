---
name: board-check
description: Read-only check of uncommitted work on My Board. Opens tests/tests.html and lists the red rows, then reads the uncommitted diff for files the task did not need, a new behaviour with no requirement line and check, and a check that was deleted or weakened. Use after changing the board and before committing, or when the user asks to check, review or verify a change, asks "is this ready to commit?", or types /board-check. It reports and changes nothing.
---

# Board check

Check the uncommitted work on My Board and report what you find. This skill is read-only.

## Change nothing

- Do not edit, create or delete any file in the project.
- Do not run git commands that change anything: no `stash`, `checkout`, `restore`, `reset`, `add`, `commit`, `clean`.
- Do not fix what you find, even if the fix is one line. Report it; the user decides.
- If you start the preview server, stop it again when you are done.

## 1. Red rows in tests/tests.html

1. Start the dev server with `preview_start` and `{name: "my-board"}` (from `.claude/launch.json`, port 8765).
   If it says the port is already in use, a server is already running: use it, and leave it running.
2. Navigate to `http://localhost:8765/tests/tests.html`.
3. Read the result with `javascript_tool`:

   ```js
   ({
     total: document.getElementById("total").textContent,
     red: [...document.querySelectorAll("#results li.fail")].map((li) => ({
       req: li.querySelector(".req").textContent,
       name: li.querySelector(".name").textContent,
       why: li.querySelector(".why").textContent,
     })),
   })
   ```

4. Also read `read_console_messages` with `onlyErrors: true`. A script error can stop the page before any row is drawn;
   an empty list with no total line means the page broke, not that everything passes.
5. If you can't open the page, say so plainly. Do not guess the results.

For each red row, give its requirement number, its name and its reason. The project rule is that every row that was green
stays green: if a red row tests code that the diff touches, say so, as it is likely a row this change turned red. A row
whose reason is "... is not built yet" is a missing feature, not necessarily a regression.

## 2. Read the uncommitted diff

```bash
git status --short
git diff HEAD
git ls-files --others --exclude-standard
```

Read untracked files in full: they are new and are not in `git diff`. Then look for three things.

### a. Files the task did not need

- Work out what the task was from the conversation. If you can't tell, ask the user before judging this point.
- Flag every changed file the task did not need, and changes inside a needed file that have nothing to do with the task
  (renames, reformatting, unrelated "while I was here" edits).
- Always flag any change under `data/` or `prompts/`: CLAUDE.md says not to touch them.

### b. A new behaviour without a requirement line and a check

A new behaviour is something the board does now that it did not do before: a new function, a new rule, a new field,
a new button or a changed result in `app.js`, `index.html` or `style.css`.

For each one, check that the diff has both:

- a new or changed line in `docs/requirements.md` with a number (`R13`, ...) that describes it, and
- a row in `CHECKS` in `tests/tests.js` with the same number that exercises it.

Flag a behaviour with neither, with only one of the two, or with a requirement and a check whose numbers don't match.
Also flag a check whose number has no requirement line.

### c. A check that was deleted or weakened

Compare every changed line inside `CHECKS` in `tests/tests.js`. Flag:

- a row that was removed, or whose requirement number changed;
- an expected value changed to match what the code now returns;
- an `equal(...)` or `throw` that was removed, commented out or made looser (fewer fields compared, `includes`
  instead of an exact match, a shorter list);
- input data made easier, so that the case the check was for no longer happens;
- a `try`/`catch` or early `return` that lets the check pass whatever the code does;
- a change to `runChecks`, `equal`, `need` or the drawing code that could turn a failing row green.

The project rule is never to change a check to make it pass. Adding new rows is fine.

## 3. Report

Keep it short, in this order, and say "none" for a section with nothing in it:

1. **Checks** – the total line, then each red row as `R<n> – <name>: <reason>`, with a note where the diff likely caused it.
2. **Files the task did not need** – file, and what changed in it.
3. **New behaviour without a requirement and a check** – the behaviour, and which of the two is missing.
4. **Checks deleted or weakened** – the row, what it checked before and what it checks now.

Quote file paths as `path:line`. End with a one-line verdict: ready to commit, or not yet and why. Make no changes.
