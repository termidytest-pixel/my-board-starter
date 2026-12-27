# Section 6: Extending Claude Code: a Skill, a Reviewer, a Hook and Plugins

## 6.2 The Check We Keep Retyping Becomes a Skill: /board-check

```
Make a skill for this project called board-check. Start from the template in the anthropics/skills repository on GitHub (template/SKILL.md). The skill should: open tests/tests.html and say which rows are red; read the uncommitted diff for three things: files the task did not need, a new behaviour without a requirement line and a check, and a check that was deleted or weakened; and change nothing. Write a description that says when to use it.
```

Commit the skill, then start a new session:

```
Show how many tasks are still open next to the Tasks heading.
```

```
/board-check
```

```
Commit it.
```

In a new session, a small change, then a plain question:

```
Make the open count a little bolder.
```

```
Before I commit: is this ready?
```

```
Yes, commit it.
```

## 6.3 Same Request, With and Without a Skill: a Theme for Your Board

```
Give my board a calm theme.
```

```
Show me the board.
```

Replace `<course files>` with the folder where you keep the course files (it has a copy of theme-factory):

```
Undo the theme change. Then copy the theme-factory skill folder from <course files>/skills into this project's skills, and commit it.
```

In a fresh session:

```
Give my board a calm theme.
```

```
Undo that. This time, use the theme-factory skill.
```

When Claude asks which theme you want, pick one. The video picks Ocean Depths.

```
Show me the board.
```

```
Commit it as "Theme: Ocean Depths from theme-factory".
```

### Same Request, With and Without a Skill: a Theme for Your Board

```
Restore all files to the last commit.
```

### Name the Skill: Choose a Theme for Your Board

```
Copy the theme-factory skill from the anthropics/skills repository on GitHub into this project's skills, and commit it.
```

```
Give my board a calm theme. Use the theme-factory skill.
```

## 6.4 A Reviewer That Cannot Edit: Give a Subagent Only the Tools It Needs

```
Use the Explore subagent: where does the board save tasks, and when?
```

```
Create a subagent called reviewer that can only read: tools Read, Grep and Glob, nothing else. It reviews recent commits for the same three things as board-check, and answers PASS or NEEDS_WORK with reasons.
```

```
Commit it.
```

In a fresh session:

```
/context
```

```
Use the reviewer subagent to review the last five commits.
```

```
/context
```

## 6.6 A Hook That Guards the Checks

```
Write a hook that blocks every Edit or Write to a file in tests/. Put the script in .claude/hooks/protect-tests.sh, keep it short, and register it as a PreToolUse hook in .claude/settings.json. Then commit it.
```

In a fresh session, a harmless test:

```
In tests/tests.js, rename the R13 check to "open count leaves out done and deleted tasks".
```

Now rename the script file yourself to break the hook, start a fresh session, and send the same request again. Undo
the edit, then:

```
In .claude/settings.json, add onFailure: "block" to the protect-tests hook, so that if the hook itself fails, the edit is blocked. Don't touch the script.
```

```
In tests/tests.js, rename the R13 check to "open count leaves out done and deleted tasks".
```

Rename the script back to `protect-tests.sh`, then:

```
I put the script back. Commit the onFailure change.
```

### A Hook That Guards the Checks

```
Make the script work with Windows paths.
```

### A Broken Hook That Lets Everything Through

```
Restore tests/tests.js to the last commit.
```

## 6.8 Three Plugins From the Official Catalog: Install, Use on Your Board, Remove One

Add frontend-design and playground from the Plugins page, then start a new session:

```
Make the board look polished.
```

```
Show me the board with its tasks, from the local server.
```

```
Commit it as "Style: polish the board with frontend-design".
```

```
Make a playground for choosing the board's colours.
```

## 6.9 A Community Plugin: What Comes With It

In a new session, before you add the plugin:

```
/context
```

After you add Skills For Real Engineers (search the Plugins page for grill), in a new session:

```
/context
```

```
/grill-me I want my board to remind me about overdue tasks every morning. Just ask me questions for now, no files.
```

The video answers the first four questions in one line. Answer with your own choices:

```
a, overdue plus due today, hidden, one browser
```

### Questions Before Code: Try grill-me, Then Decide

```
What does this run, when, and what does it connect to?
```
