# Section 8: GitHub: Pull Requests, Your Board Online and a Cloud Session

## 8.2 Your Board on GitHub, Part 1: the Repository and the gh Sign-In

After you create the repository and sign in with `gh`, in the Desktop app:

```
My board is going public on GitHub. Before anything goes online, check: is .env ignored by git, and is there anything secret or personal in the files or in the history? Don't push yet.
```

If Claude offers to add its local settings file to `.gitignore`, say yes. Then put your own repository address in
place of `YOUR-NAME` (the video uses the course account):

```
Yes, commit it. Then connect this folder to https://github.com/YOUR-NAME/my-board and push main.
```

### Your Board on GitHub, Part 1: the Repository and the gh Sign-In

```
gh --version
```

```
gh auth login
```

```
gh auth status
```

### Your Board on GitHub, Part 2: Check What Becomes Public

```
Which name and email are on my commits?
```

```
My real email is on my commits. Use my GitHub no-reply address instead, in every commit, old and new: <paste it here>. Then show me the list. Don't push yet.
```

### Your Board on GitHub, Part 3: the Push

```
Connect this folder to <your address> and push main.
```

```
What failed, and is my board on GitHub now?
```

## 8.3 Issue to Pull Request: a Plan Without Edits, a Branch, Checks: No Merge Yet

The issue from the video, written on GitHub (Issues, New issue), not in Claude. Write your own in the same way.

Title:

```
Search doesn't find tasks with capital letters
```

Description:

```
I have a task called Call the landlord. When I type call in the search box, the list is empty. Typing Call finds it. Search should ignore capital letters.
```

In a new Desktop session, choose Plan under the plus (Permission mode), then:

```
Read issue 1 of this repo on GitHub and find the cause in the code. Don't change anything yet.
```

When Claude asks whether to make the fix:

```
Yes. Work on a new branch, run the checks, and don't commit until I've looked.
```

```
Looks right. Leave tests.js as it is. Commit the fix on this branch, push it, and open a pull request that closes issue 1. Say in the pull request that the new check still has to be added by hand. Don't merge.
```

## 8.4 /code-review on the Pull Request: Fix, Ask Why, or Leave

Use your pull request's number:

```
/code-review 2
```

The answer to the findings from the video. Yours may be different, so sort your own into fix, ask why, or leave:

```
Fix the stray space one on this branch, run the checks, then commit and push. About the Turkish letters: my tasks are all in English. Check again, does that one matter for my board? Leave the tests.js check, I'll add it by hand.
```

```
Good. Merge pull request 2 into main, then switch my folder back to main and pull.
```

## 8.6 Turn On the Site and Open Your Board on Your Phone

```
I want to turn on GitHub Pages so my board opens from a link. Will the board work as a website as it is? Is there anything in the repo that shouldn't be public? Don't change anything.
```

## 8.8 A Cloud Session, Part 1: Hand Over an Issue and Come Back to a Question

The issue from the video, written on GitHub.

Title:

```
Show how many tasks are left in each category
```

Description:

```
Next to each category in the filter, show how many open tasks it has, for example Work (3). Done tasks don't count.
```

In a new Desktop session, switch from Local to Cloud and pick your my-board repository. Use your issue's number:

```
Work on issue 3 in this repo: show how many open tasks each category has in the filter. Run the checks, then open a pull request that closes the issue. Don't merge.
```

If Claude stops and asks about the hook that protects the tests folder:

```
Don't go around the hook. Open the pull request without the check, and say in it that the R14 check still has to be added by hand.
```

```
/code-review 4
```

The answer to the findings from the video. Sort your own the same way:

```
Fix item 3 on the branch and run the checks. Leave 2 for now. For item 4, open a new issue instead of fixing it here. Then merge pull request 4.
```

### A Cloud Session, Part 1: Hand Over an Issue and Come Back to a Question

```
Work on issue <your number> in this repo. Run the checks, then open a pull request that closes the issue. Don't merge.
```

### A Cloud Session, Part 2: Review, Merge and the Live Site

```
Fix the wrong count on the branch, run the checks, and show me what changed. Write the older problem down as a new issue. Don't merge yet.
```

```
Merge pull request <your number>.
```

```
Could text from an imported file run as code on my board?
```

```
Switch my folder to main and pull.
```
