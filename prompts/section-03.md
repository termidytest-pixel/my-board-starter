# Section 3: When It Goes Wrong: Undo, Catch Up and Fresh Sessions

## 3.1 When Claude Goes the Wrong Way: Notice, Stop, Undo, Ask Again

```
Show me every file you changed.
```

```
What would I lose if we go back? Don't change anything yet.
```

```
Restore all files to the last commit.
```

## 3.2 A Change That Broke the Board: Stop, Roll Back, Then Ask Better

```
Make everything on the board sortable.
```

If Claude asks which kind of sorting, pick drag to reorder, for tasks and habits, as in the video. When the change
turns out much bigger than the task, go back:

```
/rewind
```

```
The files still have the changes. Restore all files to the last commit.
```

Now ask again, with limits:

```
Add a small Sort by menu above the task list: due date (the default, R3) or title. Don't change how tasks are stored, and don't touch docs/requirements.md or the tests.
```

## 3.3 When Your Result Looks Different: Compare Checks, Not Code

The video shows this as a demo, in a fresh session on the board before the filter. You don't need to repeat it.

```
Build R7: filter tasks by category. Keep it simple: don't touch style.css, put the dropdown below the search box, and don't save the filter.
```

In the video, the branch `video-r7` holds the filter from section two:

```
The branch video-r7 has the R7 from the course video. Compare it with yours. Is the code the same? Do both pass the checks?
```

On your own board, describe the behaviour you want instead (as said in the video):

```
When a filter is on and I add a task, switch back to All categories.
```

### When Your Result Looks Different: Compare Checks, Not Code

```
When I add a task that the filter would hide, switch the filter back to All categories.
```

### When Your Board Is Far Behind: Take Ours and Go On

```
Start the board on a local server and open it in the browser pane. Then turn on git in this folder, and save everything as the first commit.
```

## 3.5 See What Fills Your Session: /context and /compact

```
/context
```

```
/compact keep the requirement list and the last commit
```

```
/context
```

A side question that is not added to the session:

```
/btw what does CSV mean in R9?
```

```
Summarize this session as a short note for a fresh session: what we did, what we decided, and what is next.
```

Copy the note, click New, paste the note, add an empty line, then:

```
Read this note. What should we work on next, and why?
```

```
/context
```

### A Quick Side Question: /btw

```
/btw what did we change last?
```

### A Handoff Note and a New Session

```
Fix the habit streak. When I tick today first and then yesterday, it must count both days.
```
