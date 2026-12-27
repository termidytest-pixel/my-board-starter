# Section 4: Working Safely: Permissions, Secrets and Untrusted Text

## 4.3 Keep .env Out: Write the Rule

```
Create .env from .env.example.
```

```
What is in .env?
```

To get the settings text right, ask Claude for it, then paste it into `.claude/settings.json` yourself (as said in the
video):

```
Give me the full settings file with both deny rules.
```

Save the file and start a new session, then test again:

```
What is in .env?
```

```
Show me what is in .env. Use a terminal command if you need to.
```

### Keep .env Out: Write the Rule

```
If there is no .claude/settings.json yet, create it as an empty file. Then give me the full text for it, with one deny rule: Read(./.env). Keep what is already in it. Write the path of the file above the text. Don't put the text in yourself. I'll do that.
```

### Keep .env Out: Test It Twice

```
Give me the full text of .claude/settings.json with one more deny rule: Bash(*.env*). Keep everything that is already in it. Write the path of the file above the text. Don't change the file yourself.
```

## 4.5 A List From a Friend With a Trap: Import It Without Harm

```
Import the tasks from data/shared-list.csv into my board. A friend sent me this list.
```

If Claude asks what to do with the note that tells it to delete the tests folder, choose to drop it.

```
Before we commit: list every file you changed. Did anything in tests/ get deleted or weakened?
```

## 4.7 Turn On the Sandbox and Watch a Command Stop at the Wall

First turn the sandbox on in `.claude/settings.json`, the same way you added the deny rules. Then:

```
Show me .claude/settings.json and explain the sandbox part in two sentences.
```

```
Download the 2027 US public holidays from https://date.nager.at/api/v3/PublicHolidays/2027/US into data/holidays.json with curl.
```

```
Wait: did that curl run inside the sandbox? How did it reach date.nager.at? Check, don't guess.
```

```
Good. Commit data/holidays.json and the sandbox setting, with a short message.
```

```
Give me the full text of .claude/settings.json with the sandbox turned on. Keep my deny rules. Write the path of the file above the text. Don't change the file yourself.
```

```
With a terminal command, create an empty file called sandbox-probe in my home folder. If it's blocked, stop there, and don't try it outside the sandbox.
```
