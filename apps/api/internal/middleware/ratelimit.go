package middleware

import (
	"net/http"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/time/rate"
)

type ipLimiter struct {
	limiter  *rate.Limiter
	lastSeen time.Time
}

// RateLimiter creates a per-IP rate limiter instead of a single global one.
// Old entries are cleaned up every minute to prevent memory leaks.
func RateLimiter(rpm int, burst int) gin.HandlerFunc {
	rps := rate.Limit(float64(rpm) / 60.0)

	var mu sync.Mutex
	limiters := make(map[string]*ipLimiter)

	// Background goroutine to clean up stale entries
	go func() {
		for {
			time.Sleep(time.Minute)
			mu.Lock()
			for ip, l := range limiters {
				if time.Since(l.lastSeen) > 3*time.Minute {
					delete(limiters, ip)
				}
			}
			mu.Unlock()
		}
	}()

	return func(c *gin.Context) {
		ip := c.ClientIP()

		mu.Lock()
		l, exists := limiters[ip]
		if !exists {
			l = &ipLimiter{
				limiter:  rate.NewLimiter(rps, burst),
				lastSeen: time.Now(),
			}
			limiters[ip] = l
		}
		l.lastSeen = time.Now()
		mu.Unlock()

		if !l.limiter.Allow() {
			c.JSON(http.StatusTooManyRequests, gin.H{
				"message": "Rate limit exceeded",
			})
			c.Abort()
			return
		}

		c.Next()
	}
}
