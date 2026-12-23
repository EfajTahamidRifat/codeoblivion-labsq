# Write a small HTTP server

Edit `server.mjs`. Export `createApp()`, which returns a server from `node:http` that is not listening yet. Use no packages.

- `GET /notes` returns 200 and a JSON list. It starts empty.
- `POST /notes` with `{"text": "..."}` returns 201 and the new note: `{"id": 1, "text": "..."}`. Ids count up.
- Broken JSON, or a missing or empty text, returns 400.
- A body larger than 10,000 bytes returns 413.
- Another method on `/notes` returns 405. Any other path returns 404.
- Every answer is JSON. The server must never crash.
