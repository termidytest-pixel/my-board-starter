# My Board — requirements

What the board must do. Each requirement has a number; the checks page (`tests/tests.html`) has rows labelled with it.

- **R1** A task needs a title; a task with an empty title is not saved.
- **R2** A task has a title, a due date, a category, a status (to do or done) and an optional note.
- **R3** Tasks are sorted by due date, earliest first.
- **R4** Overdue tasks (due before today and not done) are shown in red.
- **R5** Search finds tasks by title, whatever the letter case.
- **R6** Each habit can be marked done for a day; the streak counts the days in a row.
- **R7** Tasks can be filtered by category.
- **R8** "Done today" counts the tasks finished today; a task that has been deleted is not counted.
- **R9** Tasks can be exported to a CSV file (Export CSV button, deleted tasks left out) that Import CSV reads back.
- **R10** The board works on a phone-sized window, and its data survives a page reload.

Your own requirements start at R11.

- **R11** Tasks can be imported from a CSV file with a header row (title, due, category, note). A row with no title,
  a due date that is not YYYY-MM-DD or an unknown category is skipped, and so is a task whose title and due date are
  already on the board; the board says what it imported and what it skipped.
- **R12** There is a Health category, next to Work, Learning and Home, and a new task is in Health unless another
  category is picked.
- **R13** Next to the Tasks heading the board shows how many tasks are still open: not done and not deleted,
  counted over the whole board whatever the search or category filter shows.
- **R14** Next to each category in the category filter the board shows how many open tasks it has, like "Work (3)":
  not done and not deleted, counted over the whole board whatever the search shows.
- **R15** When the last habit for today is ticked, the board shows the "All habits done" card: the all-habits streak
  (the days in a row on which every habit was ticked, today included), today's habits with ticks, "Play Habit Hop"
  and "Back to my board". Reloading the board does not show it again.
- **R16** While every habit for today is ticked, the Habits panel shows a "Play Habit Hop" button.
- **R17** Play opens Habit Hop with one orb for each habit ticked today. The round ends when every orb is caught
  (with the +25 routine bonus) or after 60 seconds, and its end screen links back to the board. Opened on its own,
  the game plays as before.
- **R18** Each habit's streak reads "1 day" for one day and "N days" for any other number, like "0 days" or "12 days".
