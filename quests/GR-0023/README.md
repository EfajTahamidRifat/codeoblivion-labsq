# Build a debounced search box

Edit `search.mjs`. The screen part is up to you; the logic is tested.

- `debounce(fn, wait)` returns a function. `fn` runs once, `wait` milliseconds after the last call, with the last arguments and the right `this`.
- The returned function has `cancel()`, which stops a waiting call.
- `filterItems(items, query)` returns items that contain the query. Ignore upper and lower case and spaces around the query. An empty query returns all items.
- Do not change the list you are given.
