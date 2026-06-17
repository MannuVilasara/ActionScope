# Security Hardening & Bug Fixes

This document details the security audit and bug fixes applied to the ActionScope backend on 2026-06-17.

---

## 1. Missing `return` After Error in Webhook Handler

**File:** `apps/api/internal/handlers/webhook.go`

### What Was Wrong

When `c.GetRawData()` failed, the handler sent a 500 JSON response but did **not** return. Execution continued past the error block, attempting to unmarshal a nil body, look up a user, and potentially enqueue garbage tasks into the Asynq queue.

### What We Did

Added a `return` statement after the error response.

### Why It Matters

Without the return, a failed body read would cascade into:

- A panic or silent nil-pointer dereference on `json.Unmarshal(nil, ...)`
- A spurious database lookup with a zero-value installation ID
- Potentially corrupt tasks being enqueued into Redis

---

## 2. No Ownership Check on Run Detail & Stream Endpoints

**Files:** `apps/api/internal/handlers/workflow.go`, `apps/api/internal/handlers/stream.go`

### What Was Wrong

`GetWorkflowRunDetail` and `StreamRunTelemetry` accepted a run UUID directly from the URL parameter and returned data without checking whether the authenticated user actually owns that run. Any logged-in user could view any other user's workflow runs and subscribe to their real-time SSE streams.

### What We Did

Both handlers now:

1. Fetch the run by ID from the database
2. Extract the authenticated `user_id` from the Gin context
3. Compare `run.UserID` against the authenticated user
4. Return 401 Unauthorized if they don't match

### Why It Matters

This is an Insecure Direct Object Reference (IDOR) vulnerability. Without ownership verification, a malicious user could enumerate UUIDs and exfiltrate CI/CD data (workflow names, branch names, actors, logs, step details) belonging to other users.

---

## 3. JWT Token Leaked in Redirect URL

**Files:** `apps/api/internal/handlers/auth.go`, `apps/web/components/auth-provider.tsx`

### What Was Wrong

After OAuth login, the backend redirected to:

```
http://localhost:3000/dashboard?token=eyJhbGciOi...
```

The JWT was exposed in:

- Browser history and address bar
- Server access logs
- HTTP `Referer` headers sent to any external resource loaded on `/dashboard`

This was redundant because the backend already set an HttpOnly cookie with the same token.

### What We Did

**Backend:** The redirect now goes to `/dashboard` with no query parameters. The HttpOnly cookie (already set on the response) is the sole authentication mechanism.

**Frontend:** The `AuthProvider` component no longer parses `?token=` from the URL. Instead, it always calls `GET /api/v1/me` with `credentials: 'include'` on mount. The browser automatically sends the HttpOnly cookie, so no client-side token handling is needed.

### Why It Matters

HttpOnly cookies cannot be read by JavaScript (XSS-safe). Putting the token in the URL defeated this protection entirely.

---

## 4. No OAuth `state` Parameter (CSRF Protection)

**File:** `apps/api/internal/handlers/auth.go`

### What Was Wrong

The GitHub OAuth redirect did not include a `state` parameter. Without it, an attacker could craft a URL that forces a victim's browser to complete the OAuth callback with the attacker's GitHub authorization code, potentially linking the wrong GitHub account.

### What We Did

**`GithubLogin`:**

1. Generates 16 random bytes using `crypto/rand`
2. Hex-encodes them into a 32-character state string
3. Stores the state in a short-lived HttpOnly cookie (`oauth_state`, 10 min TTL)
4. Appends `&state=<value>` to the GitHub OAuth redirect URL

**`GithubCallback`:**

1. Reads the `oauth_state` cookie
2. Immediately clears the cookie
3. Compares the cookie value against the `state` query parameter from GitHub
4. Rejects the request if they don't match

### Why It Matters

The OAuth `state` parameter is the standard CSRF mitigation for the Authorization Code flow. Every OAuth provider's security documentation recommends it.

---

## 5. Rate Limiter Was Global Instead of Per-IP

**File:** `apps/api/internal/middleware/ratelimit.go`

### What Was Wrong

A single `rate.Limiter` instance was shared across **all** incoming requests. This meant:

- If one user's traffic exhausted the rate limit, all other users were also blocked
- It provided zero protection against any individual abuser

### What We Did

Rewrote the middleware to maintain a `map[string]*ipLimiter` keyed by `c.ClientIP()`. Each IP address gets its own independent token bucket.

A background goroutine runs every minute to evict entries that haven't been seen in 3 minutes, preventing unbounded memory growth.

### Why It Matters

A global limiter is essentially broken — it punishes legitimate users for other people's traffic and fails to throttle any single abuser.

---

## 6. Shadowed `err` Variable in Log Download Worker

**File:** `apps/api/internal/workers/handle_download_job_log.go`

### What Was Wrong

```go
func HandleDownloadJobLogsTask(...) error {
    var err error          // ← outer err, always nil
    // ...
    if err := json.Unmarshal(...); err != nil {  // ← shadows outer err
        return fmt.Errorf(...)
    }
    // ... more code that uses := for errors ...
    return err  // ← returns the outer nil, not any actual error
}
```

The function always returned `nil` at the end because the outer `err` was never assigned to. All actual errors were caught by inner `:=` declarations that shadowed it.

### What We Did

Removed the misleading `var err error` declaration. The function now explicitly returns `nil` at the end, making the intent clear.

### Why It Matters

If a late-stage operation (like updating the job with the log key) failed, the error was silently swallowed. The Asynq worker would mark the task as successful even though the log key was never persisted.

---

## 7. Installation ID Parse Error Silently Ignored

**File:** `apps/api/internal/handlers/auth.go`

### What Was Wrong

```go
id, _ := strconv.ParseInt(installationIDStr, 10, 64)
installationID = &id  // if parse fails, id == 0
```

If someone sent `installation_id=abc`, `ParseInt` returned `0` and the error was discarded. The value `0` was then stored in the database via `COALESCE(EXCLUDED.github_installation_id, users.github_installation_id)`, which could overwrite a valid installation ID with zero.

### What We Did

The parse error is now checked. If parsing fails, a warning is logged and `installationID` remains `nil`, which means the `COALESCE` in the upsert query preserves the existing value.

### Why It Matters

A corrupted installation ID would break all GitHub App API calls for that user (repo sync, webhook processing, log downloads) until they re-install the app.

---

## 8. No Pagination When Fetching GitHub Repositories

**File:** `apps/api/internal/handlers/repository.go`

### What Was Wrong

`fetchInstallationRepositories` called `GET /installation/repositories` once with no pagination parameters. GitHub's default page size is 30. Any user with more than 30 repositories in their installation would silently lose repos beyond the first page.

### What We Did

The function now loops with `?per_page=100&page=N`, accumulating results until a response returns fewer than 100 items (indicating the last page).

### Why It Matters

Users with large installations would see a randomly incomplete repository list, with no error or warning.

---

## 9. Config Reloaded on Every Task Execution

**Files:** `apps/api/internal/workers/server.go`, `handle_workflow_run.go`, `handle_poll_job_steps.go`, `handle_download_job_log.go`, `apps/api/cmd/api/main.go`

### What Was Wrong

Three worker handlers called `config.Load()` inside the task function:

- `HandleWorkflowRunTask`
- `HandlePollJobStepsTask`
- `HandleDownloadJobLogsTask`

`config.Load()` reads all environment variables and re-parses the `.env` file on every invocation. For a busy instance processing hundreds of webhook events per hour, this wasted significant CPU cycles on redundant I/O and string parsing.

### What We Did

- `StartWorkerService` now accepts `*config.Config` as a second parameter
- The config is stored in a package-level `appConfig` variable, loaded once at startup
- All three workers reference `appConfig` instead of calling `config.Load()`
- `main.go` passes `cfg` to `StartWorkerService(cfg.RedisURL, cfg)`

### Why It Matters

Beyond performance, calling `config.Load()` per-task also creates a race condition if environment variables change at runtime — different tasks could see different config values mid-flight.

---

## 10. Cookie Domain and Secure Flag Hardcoded to `localhost`

**Files:** `apps/api/internal/config/config.go`, `apps/api/internal/handlers/auth.go`

### What Was Wrong

```go
c.SetCookie("token", token, 3600*24*7, "/", "localhost", false, true)
```

The cookie domain was `"localhost"` and `Secure` was `false`. Deploying to a real domain (e.g., `actionscope.dev`) would cause the browser to reject the cookie entirely because the domain wouldn't match.

### What We Did

Added two new config fields:

| Env Var | Default | Description |
|---|---|---|
| `COOKIE_DOMAIN` | `localhost` | Domain for auth cookies |
| `COOKIE_SECURE` | `false` | Whether to require HTTPS |

All `SetCookie` calls (`GithubCallback`, `LogOut`, and the OAuth state cookie) now use `cfg.CookieDomain` and `cfg.CookieSecure`.

`LogOut` handler now accepts `*config.Config` to access these values.

### Why It Matters

This was a deployment blocker. Authentication would completely break on any non-localhost domain.

---

## 11. Inconsistent `no rows` Error Handling

**File:** `apps/api/internal/repository/workflow_repository.go`

### What Was Wrong

Some repository functions used the proper `pgx.ErrNoRows` sentinel:

```go
if err == pgx.ErrNoRows {  // ← correct
```

Others compared the error string:

```go
if err.Error() == "no rows in result set" {  // ← fragile
```

### What We Did

All three occurrences of string-based checks were replaced with:

```go
if errors.Is(err, pgx.ErrNoRows) {
```

### Why It Matters

If the `pgx` library ever changes its error message text (or wraps the error differently), the string comparison silently breaks. `errors.Is` works correctly with wrapped errors and is the idiomatic Go pattern.

---

## 12. Repository Sync Endpoint Used GET Instead of POST

**Files:** `apps/api/cmd/api/main.go`, `apps/web/components/dashboard/repo-list-panel.tsx`

### What Was Wrong

```go
github.GET("/repositories/sync", ...)
```

The sync operation mutates database state (upserts repositories). Using GET for state-changing operations is problematic because:

- Browser prefetch mechanisms can trigger it unintentionally
- Search engine crawlers or link previews can trigger it
- Proxy servers may cache and replay GET requests

### What We Did

- Backend route changed to `github.POST(...)`
- Frontend `fetch` call changed from `method: 'GET'` to `method: 'POST'`

### Why It Matters

REST convention: GET is safe and idempotent, POST is for state mutations. Using POST prevents accidental or automated triggers and makes the intent explicit.

---

## New Environment Variables

Two new optional environment variables were added. See `.env.example`:

```env
# Domain for auth cookies. Use "localhost" for local dev, your domain for production.
COOKIE_DOMAIN=localhost

# Set to "true" in production (requires HTTPS). Must be "false" for local HTTP dev.
COOKIE_SECURE=false
```

For local development, these defaults work out of the box. For production, set:

```env
COOKIE_DOMAIN=yourdomain.com
COOKIE_SECURE=true
```
