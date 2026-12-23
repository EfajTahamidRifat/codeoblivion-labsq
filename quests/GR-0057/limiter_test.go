package limiter

import (
	"net/http"
	"net/http/httptest"
	"strconv"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

type clock struct {
	mu sync.Mutex
	t  time.Time
}

func (c *clock) now() time.Time        { c.mu.Lock(); defer c.mu.Unlock(); return c.t }
func (c *clock) add(d time.Duration)   { c.mu.Lock(); defer c.mu.Unlock(); c.t = c.t.Add(d) }
func setup(rate float64, burst int) (*Limiter, *clock) {
	c := &clock{t: time.Unix(1000, 0)}
	return New(rate, burst, c.now), c
}

func take(l *Limiter, client string, n int) (ok int) {
	for i := 0; i < n; i++ {
		if l.Allow(client) {
			ok++
		}
	}
	return
}

func TestBurstAndRefill(t *testing.T) {
	l, c := setup(2, 3)
	if got := take(l, "a", 5); got != 3 {
		t.Fatalf("burst: got %d, want 3", got)
	}
	c.add(400 * time.Millisecond)
	if l.Allow("a") {
		t.Fatal("allowed with less than one token")
	}
	c.add(100 * time.Millisecond)
	if got := take(l, "a", 2); got != 1 {
		t.Fatalf("refill: got %d, want 1", got)
	}
	c.add(time.Hour)
	if got := take(l, "a", 10); got != 3 {
		t.Fatalf("never above burst: got %d, want 3", got)
	}
}

func TestClientsAreSeparate(t *testing.T) {
	l, _ := setup(1, 1)
	if !l.Allow("a") || !l.Allow("b") || l.Allow("a") {
		t.Fatal("clients share tokens")
	}
}

func TestClean(t *testing.T) {
	l, c := setup(1, 1)
	l.Allow("old")
	c.add(10 * time.Minute)
	l.Allow("new")
	l.Clean(5 * time.Minute)
	if l.Size() != 1 {
		t.Fatalf("size: got %d, want 1", l.Size())
	}
}

func TestParallel(t *testing.T) {
	l, _ := setup(1, 50)
	var ok atomic.Int64
	var wg sync.WaitGroup
	for i := 0; i < 20; i++ {
		wg.Add(1)
		go func() { defer wg.Done(); ok.Add(int64(take(l, "a", 20))) }()
	}
	wg.Wait()
	if ok.Load() != 50 {
		t.Fatalf("parallel: got %d, want 50", ok.Load())
	}
}

func TestMiddleware(t *testing.T) {
	l, _ := setup(0.5, 1)
	h := l.Middleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(204) }))
	call := func(addr string) *httptest.ResponseRecorder {
		r := httptest.NewRequest("GET", "/", nil)
		r.RemoteAddr = addr
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		return w
	}
	if call("1.2.3.4:1000").Code != 204 {
		t.Fatal("first request should pass")
	}
	w := call("1.2.3.4:2000")
	if w.Code != 429 {
		t.Fatalf("same host, new port: got %d, want 429", w.Code)
	}
	if s, err := strconv.Atoi(w.Header().Get("Retry-After")); err != nil || s < 1 || s > 2 {
		t.Fatalf("Retry-After: got %q, want 1 or 2", w.Header().Get("Retry-After"))
	}
	if call("5.6.7.8:1000").Code != 204 {
		t.Fatal("another host should pass")
	}
}
