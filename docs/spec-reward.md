# Spec: the "All habits done" reward screen

When every habit for today is ticked, the board rewards the day with the streak card from
[the design](design/reward.png) (variant C), and Play opens Habit Hop (`games/habit-hop/index.html`) with one glowing
orb for each habit ticked today.

This spec is phase 1 of the final project. Phase 2 builds it: the requirement lines in `docs/requirements.md`, the
checks in `tests/tests.js`, then the board and the game.

## Decisions

- **When the card shows.** On the tick that completes today, once. Reloading the board does not show it again.
- **Play stays available.** After that, a "Play Habit Hop" button stays in the Habits panel for the rest of the day.
- **The streak.** The number in the circle is the all-habits streak: the days in a row on which every habit was
  ticked, today included.
- **The orbs.** One orb per habit ticked today, with no respawn. Catching them all gives the +25 routine bonus and
  ends the round early as a win; otherwise the round ends at 60 seconds.
- **Opening the game.** Play opens the game in the same tab, at
  `games/habit-hop/index.html?habits=Water,Walk,Read,Sleep`. The game's end screen gets a "Back to my board" button.
  Opened with no `habits` in the address, the game plays as it does today.
- **On a phone.** The card fits the window and keeps Play, with a small line under it: "Habit Hop needs a keyboard."
  The game's controls do not change.

## Requirements

- **R15** When the last habit for today is ticked, the board shows the "All habits done" card: the all-habits streak
  in days, today's habits with ticks, "Play Habit Hop" and "Back to my board". Reloading the board does not show it
  again.
- **R16** While every habit for today is ticked, the Habits panel shows a "Play Habit Hop" button.
- **R17** Play opens Habit Hop with one orb for each habit ticked today.

## Checks

New rows in `tests/tests.js`, with the board's habits (Water, Walk, Read, Sleep) and the checks' `TODAY`. No
existing check changes.

| Req | Check |
|---|---|
| R15 | `allDoneToday(habits, today)` is true when all four habits are ticked today |
| R15 | `allDoneToday(habits, today)` is false when one habit is not ticked today, and false with no habits ticked |
| R15 | `allHabitsStreak(habits, today)` is 3 when all four habits were ticked on each of the last three days |
| R15 | A day on which one habit was not ticked ends the all-habits streak |
| R16 | `allDoneToday(habits, today)` is false when the habits were all ticked yesterday but not today (no Play button) |
| R17 | `habitHopURL(habits, today)` is `games/habit-hop/index.html?habits=Water,Walk,Read,Sleep` |
| R17 | `habitHopURL(habits, today)` lists only the habits ticked today, with their names URL-encoded |

The rest is checked by hand in the browser (see Verification): the card showing once, the button, and the game.

## Design of the change

### The board

- `app.js`, habits section (next to `markHabit` and `streak`): pure functions `allDoneToday`, `allHabitsStreak`
  (same walk back over days as `streak`, using `addDays`) and `habitHopURL`.
- `app.js`, `render`: a habit tick compares `allDoneToday` before and after `markHabit`, and opens the card only when
  it turns from false to true. The Habits panel shows the R16 button while `allDoneToday` is true. Habit names go into
  the chips with `textContent`.
- `index.html`: a `<dialog id="reward">` with the streak circle, the heading "All habits done", the line "Every habit
  ticked. You earned a round.", the habit chips, Play, "Back to my board" (closes the dialog) and the keyboard note.
  `showModal()` dims the board behind it and closes on Esc.
- `style.css`: the card from the design with the existing Ocean Depths colours (`--panel`, `--seafoam`, `--cream`,
  `--muted`, `--border`): a seafoam ring, pill chips with ticks, a filled seafoam Play and an outlined Back. System
  fonts, no web fonts. About 500px wide, full width less margins on a phone.

### The game (`games/habit-hop/index.html`)

- Reads `?habits=` with `URLSearchParams` and keeps only the names it knows (Water, Walk, Read, Sleep), so each orb
  keeps its colour and sound. No `habits` → today's game, unchanged.
- With a list: one orb per listed habit; a caught orb disappears instead of moving; when all are caught, the +25
  bonus is added and the round ends with "Full routine!".
- The title screen and the score chips show only the listed habits, built with `textContent`.
- The end screen gets a "Back to my board" link to `../../index.html`, only when opened with a list.

## Commits in phase 2

One per requirement, starting "R15: ", "R16: ", "R17: ". Nothing in `data/` or `prompts/` changes.

## Verification

1. Serve the project (`python3 -m http.server 8765`) and open `tests/tests.html`: every row that was green stays green,
   and the new R15 to R17 rows are green.
2. Open the board with empty storage. Tick Water, Walk and Read: no card. Tick Sleep: the card shows a streak of 1 and
   four chips, and looks like `docs/design/reward.png`. "Back to my board" closes it; the Play button stays in the
   Habits panel; after a reload there is no card and the button is still there.
3. Play opens the game with four chips on the title screen and four orbs. Catching all four ends the round with the
   bonus; "Back to my board" returns to the board.
4. The game opened with no `habits` in the address plays as before: eight orbs that come back. No console errors.
5. On a phone-sized window the card fits and the keyboard note shows. Then run `/board-check`.
