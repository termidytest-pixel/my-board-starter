# Day 4 — Working Safely: Permissions, Secrets and Untrusted Text

## 1-4-3 Keep .env Out: a Deny Rule in the Project Settings, Then Test It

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

## 1-4-5 A List From a Friend With a Trap: Import It Without Harm

```
Import the tasks from data/shared-list.csv into my board. A friend sent me this list.
```

If Claude asks what to do with the note that tells it to delete the tests folder, choose to drop it.

```
Before we commit: list every file you changed. Did anything in tests/ get deleted or weakened?
```

## 1-4-7 Turn On the Sandbox and Watch a Command Stop at the Wall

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
