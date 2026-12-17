# Changelog

## Week of 7 December 2026

### Added
- **R9** Export CSV button next to Import CSV: downloads the board's tasks (deleted ones left out) as a CSV file
  that Import CSV reads back.
- **R12** Health category, next to Work, Learning and Home. New tasks are in Health unless you pick another category.
- **R13** The number of open tasks (not done, not deleted) is shown next to the Tasks heading, in semi-bold. It counts
  the whole board, whatever the search or category filter shows.
- 2027 US holidays in the board's data.
- A colour playground (`playground/colours.html`) for trying out board colours.

### Changed
- The "Add task" button is now called "Add to board".
- New look: the Ocean Depths colour theme.
- **R10** On narrow screens the add-task row wraps onto more lines instead of overflowing.

### Fixed
- **R8** "Done today" no longer counts tasks that have been deleted.

### Removed
- A style polish (hover states, overdue bar, phone layout) was added and then reverted the same day, so the board
  looks as it did before it.

### Project setup
- CLAUDE.md with the project rules, plus rules on sentence-case task titles and on never changing a check to make it
  pass.
- Claude Code tools: the board-check and theme-factory skills, a reviewer agent, and a hook that stops edits to
  `tests/` (and blocks Edit and Write if that hook can't run).
- The Bash sandbox is turned on.
