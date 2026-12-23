# Build a rate limiter

Edit `limiter.go`. Write a token bucket for each client.

- `New(rate, burst, now)` creates a limiter. Each client starts with `burst` tokens and gains `rate` tokens each second, never more than `burst`. `now` is the clock, so tests need no waiting.
- `Allow(client)` takes one token and returns true, or returns false if there is no full token.
- `Clean(idle)` forgets clients not seen for longer than `idle`. `Size()` returns how many are remembered.
- `Middleware(next)` uses the host part of `r.RemoteAddr` as the client. When there are no tokens it answers 429 with a `Retry-After` header in whole seconds, at least 1.
- It must be safe with many goroutines.
