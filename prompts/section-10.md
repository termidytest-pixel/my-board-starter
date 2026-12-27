# Section 10: Final Project: Your Feature From Idea to a Measured Release

## 10.1 Final Project, Part 1: the Idea, Claude's Questions, a Spec and a Plan

In a new session, choose Plan under the plus (Permission mode), then:

```
My final project: when every habit for today is ticked, the board shows the reward screen from docs/design/reward.png, and Play opens Habit Hop from games/habit-hop with one glowing orb for each habit I ticked. Read the design and the game first. Then ask me your questions one at a time, each with your recommendation. Don't write code yet.
```

Answer Claude's questions. In the video, the first answer is C, last tick plus a button; the other four take Claude's
recommendation. When the plan opens, click Revise:

```
Split the work into phases. Phase 1 is only the spec: write this as docs/spec-reward.md with the list of checks, on a new branch, and commit just that file. No code in phase 1.
```

## 10.2 Final Project, Part 2: /goal Until the Checks Pass

```
The spec is good. Phase 2 starts with the checks. The tests folder is protected, so write the new R15 to R17 rows for tests/tests.js here in the chat, and tell me where to paste them. I'll paste them myself.
```

Paste the rows into `tests/tests.js` yourself and save, then:

```
Pasted both. Open tests/tests.html in the browser pane so I can see the red rows.
```

```
Show me the checks page here in the app, in the preview pane.
```

Type `/goal`, a space, and your condition:

```
/goal all 24 checks in tests/tests.html pass, the board and the game work as docs/spec-reward.md says, and each requirement is committed on this branch
```

Now review the board yourself. What the video found:

```
All checks are green and the card works, but I found something the checks don't see: with one day ticked, the Habits panel says "1 days". Write a check for it first, here in the chat. I'll paste it, see it red, and then you fix it.
```

Paste the check yourself, then:

```
Pasted, and R18 is red. Go ahead and fix it.
```

```
/code-review
```

If Claude asks which findings to fix, say yes to the ones it lists. Then:

```
Push the branch and open a pull request for the reward screen. Don't merge it: we release it through a beta first.
```

## 10.4 Final Project, Part 3: Put v1.1 at the Beta Address

In a new local session:

```
Let's release the reward screen as v1.1, safely. First write docs/release.md with the rollback line: one red check or one lost task, and we go back to v1.0. Then tag what is on main now as v1.0, tag the reward-screen branch as v1.1, and publish v1.1 at /beta/ on the site, while the main address stays on v1.0. Show me the plan before you change anything.
```

Say yes to the plan. Use the number of the pull request Claude opened:

```
Merge pull request 9. When the site has rebuilt, open the main address and /beta/ in the preview pane and run both test pages.
```

```
Let's try the rollback once, so we know it works: follow docs/release.md and put /beta/ back on v1.0, check it on the live site, then bring v1.1 back to /beta/.
```

If the drill finds gaps, say yes when Claude offers to update the doc. Use the number of your reward-screen pull request:

```
The beta holds. Now put v1.1 on the main address: merge pull request 8, wait for the rebuild, and run the test page on the main address.
```

When Claude says `docs/release.md` is out of date, say yes to the update. Then:

```
Last step: measure what we got. Write reports/final.md with three numbers: how many checks pass on the live site now and how many were new this week, the Work done count I got by hand on day 9 next to the one in your weekly review, and how long the review took by hand versus by you. Then commit it and push main.
```

Give your own numbers. The video's answer:

```
By hand I counted 28: a search in VS Code took about 10 seconds, but finding why it wasn't 27 took me about two more minutes. Fill that in, then commit and push main.
```

```
/usage
```

### Final Project, Part 3: Merge Day

```
Follow docs/release.md, go back to v1.0 at the main address.
```

### Final Project, Part 3: One Page of Numbers

```
Write one page, reports/final.md: the checks on the live site, one number I counted myself next to yours, and the time we both needed. Ask me for any number you can't find.
```
