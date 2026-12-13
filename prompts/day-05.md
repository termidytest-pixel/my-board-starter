# Day 5 — Teaching Claude Your Board: CLAUDE.md, Rules, Memory and the Right Model

## 1-5-2 CLAUDE.md for Your Board: Before and After on the Same Task

Before: a fresh session, no CLAUDE.md yet.

```
Add a Health category to the board, and make it the default for new tasks.
```

```
Which files did you change? Did you add a requirement or a check for this?
```

Tell Claude not now and to put the code back. Then, in a fresh session:

```
/init
```

Cut the draft down. Each line after the first starts on a new line (Shift+Enter):

```
Too long for my board. Replace CLAUDE.md with exactly these lines:
# My Board
- Plain HTML, CSS and JavaScript. No build step, no libraries.
- To check a change: open tests/tests.html. Every row that was green stays green.
- A new behaviour gets a requirement line in docs/requirements.md and a check with the same number in tests/tests.js.
- Change only what the task needs. Don't touch data/ or prompts/.
- User text goes in with textContent, never innerHTML.
- Commit messages start with the requirement number, like "R12: ...".
```

After: the same task in a brand new session.

```
Add a Health category to the board, and make it the default for new tasks.
```

```
Before that: how do I check a change here? Answer in one line.
```

```
Good. Commit it.
```

## 1-5-3 A Rule for One Folder and a Memory Claude Wrote: Read Both, Keep the Right One

```
Create a rule in .claude/rules/tests.md that applies only to files in tests/: never change a check to make it pass. If a check fails, fix the code or ask me.
```

```
Commit it.
```

In a new session:

```
Open tests/tests.js. Which project rules apply while you work on this file? Quote them.
```

```
Remember that I write task titles in sentence case.
```

```
Where did you save that? Show me the file and what it says.
```

```
Keep one place: add it to CLAUDE.md, delete that memory, and commit CLAUDE.md.
```

## 1-5-5 Same Board, Two Settings: a Small Fix Fast, a Tricky Bug Stronger, and /usage

Pick Haiku and Low effort under the message box:

```
Rename the "Add task" button to "Add to board".
```

In a fresh session, pick Opus and High effort:

```
"Done today" still counts a task after I delete it. Find out why and fix it.
```

```
/usage
```
