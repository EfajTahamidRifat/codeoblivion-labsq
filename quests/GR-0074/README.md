# Write a mini router

Edit `Router.php`.

- `add($method, $pattern, $handler)` saves a route such as `GET /posts/{id}`.
- `run($method, $path)` returns `[status, body]`. The handler gets an array of parameters and returns the body, with status 200.
- `{id}` matches one part of the path, never a `/`. Decode it, so `%20` becomes a space.
- No matching path returns `[404, "Not found"]`. A path that exists with another method returns `[405, "Method not allowed"]`.
- Ignore a query string such as `?page=2`. Treat other characters in a pattern, such as a dot, as plain text.
