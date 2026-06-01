# Frontend & API Routes Mapping Guide

This document is for frontend developers to understand which backend API routes should be integrated into specific frontend pages and components during the frontend rewrite.

All backend API routes are prefixed with `/api/v1`.

---

## 1. Landing Page / Homepage (`/`)

*The public-facing marketing page.*

- **API Route:** None strictly required.
- **Optional API Route:** `GET /api/v1/health`
  - **Usage:** Can be used to display a subtle "System Operational" status indicator.

---

## 2. Login Page (`/login`)

*The page where users authenticate.*

- **API Route:** `GET /api/v1/auth/github/login`
  - **Usage:** Attach this to the "Login with GitHub" button as an `href` link (not an AJAX fetch request).
  - **Action:** Clicking this button will navigate the browser to the backend, which will redirect the user to GitHub's OAuth approval screen.
  
*Note on the Callback:* Once the user approves the login on GitHub, GitHub redirects them to our backend at `GET /api/v1/auth/github/callback`. The backend will set a secure `jwt` cookie and then redirect the user *back* to the frontend Dashboard (`/dashboard`). The frontend code does not need to handle this callback manually.

---

## 3. Dashboard (`/dashboard/*`)

*The protected area of the application where the user manages their account and repositories.*

### Global App Wrapper / Context Provider
- **API Route:** `GET /api/v1/test` (Or a future `GET /api/v1/users/me`)
  - **Usage:** Fire this request when the dashboard mounts to verify that the user's `jwt` cookie is valid.
  - **Action:** If this returns a `401 Unauthorized`, the frontend should immediately redirect the user back to the `/login` page.

### Dashboard Header / Sidebar
- **API Route:** `GET /api/v1/auth/logout`
  - **Usage:** Attach to the "Logout" button.
  - **Action:** Clears the authentication cookie and should be followed by a frontend redirect to the `/login` or `/` page.

### Repositories Page (`/dashboard/repositories`)
- **API Route:** `POST /api/v1/github/repositories/sync`
  - **Usage:** Attach to a "Sync Repositories" or "Refresh Repositories" button.
  - **Action:** Triggers the backend to fetch all repositories the user has installed the GitHub App on. 
  - **Error Handling (Crucial):** If the user exceeds their subscription tier limits, this route will return a `402 Payment Required` with an error message. The frontend **must** catch this `402` status and display a modal or banner prompting the user to upgrade their plan or remove repositories from GitHub.

---

## 4. Routes NOT for Frontend Use

- **`POST /api/v1/github/webhook`**
  - **Usage:** This route is exclusively for GitHub's servers to send us realtime events (pushes, pull requests, etc.). It uses HMAC signatures for security and will reject any requests sent from the frontend browser.
