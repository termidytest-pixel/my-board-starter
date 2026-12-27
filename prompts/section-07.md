# Section 7: Beyond the App Window: Browser Checks, the Terminal and VS Code

## 7.1 Claude Checks the Board in the Browser: Select an Element, Fix, Verify

```
Open the board in the browser pane.
```

Make the pane narrow, use the select tool and click the Add to board button, then:

```
When the window is narrow, this button slides off the screen. Fix it, then check it yourself at phone width and show me.
```

```
Yes, commit it.
```

```
Check it yourself, and show me a picture.
```

## 7.3 Install Claude Code in the Terminal and Check the Version

These go in the terminal, inside your board folder (`cd`, a space, then drag the folder into the window):

```
claude --version
```

```
claude
```

Then, in Claude:

```
What is this project, and which rules from CLAUDE.md will you follow here?
```

```
/exit
```

## 7.4 A Task in the Terminal: Export Your Tasks to CSV

Start `claude` in your board folder. Press Shift+Tab to see the modes, and come back to auto. A command that starts
with `!` runs in the terminal without Claude:

```
! git status
```

```
Add an Export CSV button next to Import CSV. It downloads all tasks as a CSV file that Import CSV can read back. That's R9: make its red check in tests pass.
```

Open the checks page and the board in a browser and check them yourself, then:

```
The tests page shows 17 of 17 and the button saves the file. Commit it.
```

```
/exit
```

Come back to the same session, in the terminal:

```
claude -c
```

```
What did we finish in this session, in one line?
```

```
/resume
```

### A Task in the Terminal: Export Your Tasks to CSV

```
Add an Export CSV button next to Import CSV, and make the red R9 check pass.
```

```
Start the board, and give me the addresses of the board and the checks page.
```

```
Stop the board's server.
```

## 7.5 Claude Code in VS Code: Install It and Point at Exact Lines

If you don't read code, ask Claude first which lines write one field of the CSV file (as said in the video):

```
Which lines in app.js write one field of the CSV file?
```

Select those lines in `app.js`, open the Claude Code panel, pick Manual mode, then:

```
If a value starts with =, +, - or @, a spreadsheet can run it as a formula. Protect the export here, and keep Import CSV reading the file back unchanged.
```

### Yes or No to Each Edit: Review a Change in VS Code

```
Which line holds the words Export CSV?
```

```
Restore all files to the last commit.
```

## 7.6 One Command, No Chat: claude -p Writes the Changelog

These go in the terminal, in your board folder:

```
claude -p "summarize this week's commits as a CHANGELOG entry"
```

```
claude -p "write this week's CHANGELOG entry into CHANGELOG.md"
```

The second one is refused, because nobody is there to approve the edit. Give the permission up front:

```
claude -p "write this week's CHANGELOG entry into CHANGELOG.md" --permission-mode acceptEdits
```

## 7.7 Your Session on Your Phone: /remote-control

In a local Desktop session, type this and press Enter twice, then click Turn on:

```
/remote-control
```

Remote Control connects after the first message (as said in the video):

```
hi
```

On your phone, open the same session in the Claude app and send a small change. Put your own name in place of John
(as said in the video):

```
Change the board's title to John's board.
```

To turn Remote Control off, type `/remote-control` again in the same session.

```
Restore all files to the last commit.
```
