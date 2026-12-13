# Day 2 — Explore, Plan, Code, Commit: Two Requirements and a First Save Point

## 1-2-2 A Vague Request, Then a Clear One: Overdue Tasks Turn Red

First the vague request. When Claude starts changing lots of files, press the stop button.

```
Make the board look better.
```

```
Undo the edits you just made.
```

Now the clear request, in four parts. Each part starts on a new line (Shift+Enter).

```
Goal: overdue tasks turn red. A task is overdue when it is not done and its due date is before today (R4 in docs/requirements.md).
Context: the task list is drawn in app.js, the colors are in style.css.
Limits: change only what R4 needs. Don't touch the layout or other styles.
Check: tests/tests.html shows both R4 rows green, and a task due yesterday shows in red.
```

A note you can send while Claude works:

```
One more thing: a task due today is not overdue yet.
```

## 1-2-4 Requirements vs Code: a Plan That Finds the Gap, Then We Approve

Type `@` and the start of a file name, then press Enter to attach the file.

```
Compare @docs/requirements.md with @app.js and tell me which requirements are not built yet. Don't change anything.
```

Switch the mode under the message box to Plan, then:

```
Build R7: filter tasks by category. Make a plan first.
```

If the plan touches the style sheet, click Revise and send:

```
Keep it simple: don't touch style.css. Put the dropdown below the search box.
```

After you accept the plan and Claude is done:

```
Start the board in the browser pane so I can try the filter.
```

## 1-2-7 Check Before You Trust: Read the Diff, Comment on a Line, Run /code-review

```
Make this folder a git repository. Save the board as it was at the start of today, before R4 and R7, as the first commit. Leave the R4 and R7 changes uncommitted, so I can review them.
```

Open the Changes view (Shift+Command+D), click the plus next to a line that is hard to read, and write:

```
This line does three things at once and is hard to read. Split it into short steps with clear names.
```

```
/code-review
```

## 1-2-8 The First Commit: Claude Saves the Work, We Read the Log

```
Commit the R4 and R7 changes with a clear message in this project's style.
```

```
Show me the last commits.
```
