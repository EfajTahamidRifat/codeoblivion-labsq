// DELETE THIS LINE TO START
package limiter

import (
	"net/http"
	"time"
)

type Limiter struct{}

func New(rate float64, burst int, now func() time.Time) *Limiter { panic("write me") }

func (l *Limiter) Allow(client string) bool { panic("write me") }

func (l *Limiter) Clean(idle time.Duration) { panic("write me") }

func (l *Limiter) Size() int { panic("write me") }

func (l *Limiter) Middleware(next http.Handler) http.Handler { panic("write me") }
