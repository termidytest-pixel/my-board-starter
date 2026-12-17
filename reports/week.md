# Weekly review: Mon 7 – Sun 13 December 2026

Source: `data/sample-week.csv` (155 rows: 132 task rows, 23 habit rows). The CSV was not changed.

How the rows were counted, the same way the board counts them:

- **Deleted tasks are left out** (R8, R13): 7 rows have `deleted` = `true` (t-0127, t-0128, t-0148, t-0198, t-0200, t-0203, t-0210).
- **t-0102 appears twice** (same task, once with `2026-12-14`, once with `12/14/2026`), so it is counted once.
- **Two date formats** are mixed in the export: `YYYY-MM-DD` and `MM/DD/YYYY`. Both were read as the same dates.

The commands below run from the project folder in a terminal. In a spreadsheet you can do the same with filters.

## At a glance

| | Count |
|---|---|
| Tasks done | **85** |
| Tasks overdue at the end of the week | **24** |
| Work | 27 done, 8 open |
| Home | 30 done, 17 open |
| Learning | 28 done, 14 open |
| Habit streaks on Sun 13 Dec | Water 7, Sleep 7, Walk 2, Read 2 |

## Tasks done: 85

All 85 were finished inside the week (`done_at` from 7 to 13 December). 17 of them were finished after their due date.

**How to check:** filter `type` = task, `status` = done, `deleted` = false. That gives 86 rows; t-0102 is there twice, so 85.

```bash
awk -F, '$2=="task" && $5=="done" && $8=="false" {print $1}' data/sample-week.csv | sort -u | wc -l
```

## Tasks overdue: 24

Overdue means not done, not deleted, and due on or before Sunday 13 December, so it was still open when the week ended (the board's R4 rule, seen from Monday 14). On Sunday itself the board showed 21, because the 3 tasks due that day (t-0166, t-0206, t-0222) were not late yet.

**How to check:** filter `type` = task, `status` = todo, `deleted` = false, and keep rows whose `due` is 13 December or earlier. Watch the `MM/DD/YYYY` dates: a text sort puts `12/09/2026` in the wrong place.

```bash
awk -F, '$2=="task" && $5=="todo" && $8=="false" {d=$6; if (d ~ /\//) {split(d,a,"/"); d=a[3]"-"a[1]"-"a[2]} if (d <= "2026-12-13") print $1}' data/sample-week.csv | sort -u | wc -l
```

## Done and open per category

| Category | Done | Open |
|---|---|---|
| Work | 27 | 8 |
| Home | 30 | 17 |
| Learning | 28 | 14 |
| **Total** | **85** | **39** |

Open means not done and not deleted, whatever the due date (R14), so it includes tasks due next week. The 24 overdue tasks are part of the 39.

**How to check:** the done column adds up to 85, the same as above. For each row, filter `type` = task, `deleted` = false, the category and the status, and count unique ids.

A plain search like `,Work,done,` gives a bigger number than the table, for two reasons:

- **Duplicates:** count unique ids, not rows. `,Work,done,` finds 28 rows because t-0102 (Update the on-call runbook) is there twice, on lines 3 and 26.
- **Deleted rows:** a plain search also finds deleted tasks. `,Home,done,` finds 33 (3 deleted), `,Learning,done,` finds 29 (1 deleted) and `,Learning,todo,` finds 17 (3 deleted).

This lists the ids that appear more than once, and prints only `t-0102`:

```bash
grep ',Work,done,' data/sample-week.csv | cut -d, -f1 | sort | uniq -d
```

```bash
awk -F, '$2=="task" && $8=="false" {print $1, $4, $5}' data/sample-week.csv | sort -u | awk '{print $2, $3}' | sort | uniq -c
```

## Habit streaks on Sunday 13 December

A streak is the number of days in a row marked done, counting back from the last day (R6).

| Habit | Days marked | Streak |
|---|---|---|
| Water | 7, 8, 9, 10, 11, 12, 13 | **7** (every day) |
| Sleep | 7, 8, 9, 10, 11, 12, 13 | **7** (every day) |
| Walk | 7, 10, 12, 13 | **2** (missed 11) |
| Read | 7, 8, 9, 12, 13 | **2** (missed 10 and 11; it was 3 earlier in the week) |

**How to check:** list a habit's days and count back from 13 until the first gap. Change `h-walk` to `h-water`, `h-sleep` or `h-read` for the others.

```bash
grep '^h-walk' data/sample-week.csv | cut -d, -f7
```
