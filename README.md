# CodeOblivion quests with automatic tests

Solve quests in your own repository and let GitHub test them for you. The CodeOblivion app can then mark them as **Tests passed**.

## Set up once

1. Press **Use this template**, then **Create a new repository**. Keep the name `codeoblivion-labs` and make it **public**.
2. In the CodeOblivion app, open one of the quests below and copy your player code.
3. Replace the text in `player.txt` with your code and commit it.

## Solve a quest

1. Open the quest's folder in `quests/` and read its `README.md`.
2. In the starter file, delete the line that says `DELETE THIS LINE TO START`, then write your solution.
3. Run `bash test.sh` in that folder to test on your own computer.
4. Commit and push. The **Actions** tab runs the tests.
5. When the tick is green, press **Check my work** in the app.

## Rules

Change only the starter files and `player.txt`. Do not add files to a quest's folder. The app checks that the tests are unchanged.

| Quest | Language | Level |
|---|---|---|
| GR-0017 Build a file organizer | Python | Easy |
| GR-0018 Catch the mutable default bug | Python | Easy |
| GR-0023 Build a debounced search box | JavaScript | Easy |
| GR-0025 Write a small HTTP server | JavaScript | Medium |
| GR-0032 Validate data at the border | TypeScript | Medium |
| GR-0035 Build a command-line bank | Java | Easy |
| GR-0047 Build a CLI argument parser | Rust | Easy |
| GR-0057 Build a rate limiter | Go | Hard |
| GR-0059 Build a dynamic array | C | Easy |
| GR-0074 Write a mini router | PHP | Medium |
