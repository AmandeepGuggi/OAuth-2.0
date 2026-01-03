# OAuth 2.0 Learning Project

This repository contains practice code created while learning **OAuth 2.0 authentication**, with a focus on understanding how third-party login systems (such as Google Sign-In) work behind the scenes.

This is a **learning-focused project**, not a production-ready authentication system.

---

## What I Learned

- What problem OAuth solves (delegated authorization)
- Difference between **authentication** and **authorization**
- OAuth 2.0 **Authorization Code flow**
- Redirect-based authentication flow
- Exchanging authorization codes for tokens
- Understanding:
  - Access tokens
  - ID tokens
  - Scopes
- Fetching user profile data from the OAuth provider
- Basic session handling using cookies

---

## OAuth Flow (High Level)

1. User clicks **Continue with Google**
2. User is redirected to Google's consent screen
3. Google redirects back with an **authorization code**
4. Server exchanges the code for tokens
5. User information is fetched from Google
6. A session is created for the authenticated user

---

## Tech Stack

- JavaScript
- Node.js
- Express
- Google OAuth 2.0
- Cookies for session management
- Fetch API

---

## What This Project Does NOT Include

This repository intentionally does **not** implement:

- Refresh token handling
- PKCE flow
- Token revocation
- Production-grade security hardening
- Database-backed user persistence
- Complete frontend polish

The focus is on **core OAuth concepts**, not completeness.

---

## Purpose of This Repository

Most OAuth tutorials encourage copy-pasting without understanding.

This project exists to:
- break the OAuth flow down step-by-step
- remove black-box thinking
- build a solid foundation in authentication concepts

---

## Status

Learning project ✅  
Used for understanding authentication flows  
May be extended in the future

---

## Security Note

OAuth credentials and secrets are **not committed** to this repository.
