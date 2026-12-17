# My Board design system: tokens

The colours, font and rules of the My Board design system from lesson 1-13-6, as text. Use this file if your design cannot reach Claude Code, or put a link to it in CLAUDE.md.

## Colours

| Token | Hex | Use it for |
|---|---|---|
| ground | #1A2332 | the page; fields inside a panel |
| panel | #213045 | boxes that hold content, with a 1px `line` border |
| backdrop | #111824 | the darkest background |
| line | #34506A | panel and field borders |
| text | #F1FAEE | what people read (12.4:1 on ground) |
| muted | #A8C4CC | what supports it: counts, dates, hints (5.2:1) |
| mint (the accent) | #FFB054 | things to press and things achieved: buttons, links, ticks, the streak ring (5.3:1). Text on it is dark navy (8.7:1) |
| late | #FF8F87 | a task past its due date, and nothing else |
| remove | #8399A8 | the × that removes a task (4.5:1 on panel) |

The accent was mint (#A8DADC) when the system was made; in the lesson it was changed to a warm orange. The token kept its name, `mint`, so everything that uses it keeps working.

## Font

- Inter is the only font, on the board and on the reward screen.
- Make things stand out with size and weight: 700 for headings, 600 or 700 for buttons, 400 for text, 500 for labels.

## Rules

- One theme, and it is dark. No gradients.
- A category is shown with the `tag` style; every category looks the same, the word tells them apart.
- Tone of the text: short, plain and friendly; no exclamation marks, no guilt. For example: "Every habit ticked. You earned a round."
