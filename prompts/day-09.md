# Day 9 — Work That Is Not Code: a Weekly Review and a Design for Your Board

## 1-9-1 The Weekly Review From Your Export: 150 Rows to One Page

```
Make a weekly review from data/sample-week.csv, my board's export for last week (Dec 7 to Dec 13). Count: tasks done, tasks overdue, done and open per category, and the streak of each habit. Write it as one page in reports/week.md. Don't change the CSV. Under each number, say how I can check it.
```

## 1-9-2 Check the Numbers Before You Trust Them: the Task Counted Twice

Count one number yourself first. Put your own numbers in place of 27 and 28:

```
Your report says 27 Work tasks done. I searched the CSV for ,Work,done, and got 28 rows. Show me the rows behind your number.
```

If Claude offers to add a warning to the report, say yes. Then:

```
Thanks. Commit the report.
```

## 1-9-4 The Review Every Monday: a Scheduled Task and Its First Run

In the Desktop app: More, Scheduled, New, Set up manually. Under Advanced settings, turn on Only on this computer.

Name:

```
Weekly board review
```

Instructions:

```
Make the weekly review from data/sample-week.csv, my board's export for last week. Count tasks done, tasks overdue, done and open per category, and the streak of each habit. Count each task id once and leave out deleted rows. Write one page to reports/week.md, and under each number say how to check it. Don't change the CSV. Don't commit.
```

## 1-9-6 /design the Reward Screen: Three Variants, a Comment on the Canvas, Pick One

In a new session, type `/design`, a space, and the brief:

```
/design Design the screen my board shows when every habit for today is ticked. It rewards me with a short round of Habit Hop, my little 3D game. Show a big "All habits done" message, today's four habits with ticks (Water, Walk, Read, Sleep), the streak in days, and a Play button that starts the game. Dark theme, like the board. Make three different variants side by side.
```

A comment on the canvas, pinned to the Back to my board link:

```
Make this a real button too, outlined, so it's easy to see.
```

By hand, the video changes the line under the heading to: Every habit ticked. You earned a round. Then, back in the
session (use the letter of the variant you picked):

```
I pick C, with my edits. Save it as a picture to docs/design/reward.png, put the link to this canvas in docs/design/README.md, and commit both on a branch.
```
