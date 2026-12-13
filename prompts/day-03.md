# Day 3 — When It Goes Wrong: Undo, Catch Up and Fresh Sessions

## 1-3-2 A Change That Broke the Board: Stop, Roll Back, Then Ask Better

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

## 1-3-3 When Your Result Looks Different: Compare Checks, Not Code, and Catch Up

The video shows this as a demo, in a fresh session on the board before the filter. You don't need to repeat it.

```
Build R7: filter tasks by category. Keep it simple: don't touch style.css, put the dropdown below the search box, and don't save the filter.
```

In the video, the branch `video-r7` holds the filter from day two:

```
The branch video-r7 has the R7 from the course video. Compare it with yours. Is the code the same? Do both pass the checks?
```

On your own board, describe the behaviour you want instead (as said in the video):

```
When a filter is on and I add a task, switch back to All categories.
```

## 1-3-5 Long Session, Fresh Session: /context Before and After, and a Side Question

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
