# AFCA Soft Onboarding & Passwordless POC

A React (Vite) SPA demonstrating anonymous complaint lodgement, "Save Draft" soft-user-registration via the Auth0 Management API, and passwordless resume via OTP/Magic Link.

---

## Quick Start

### 1. Configure environment variables

```bash
# Frontend
cp .env.example .env
# Edit .env — fill in VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID

# Backend
cp server/.env.example server/.env
# Edit server/.env — fill in AUTH0_DOMAIN, AUTH0_M2M_CLIENT_ID, AUTH0_M2M_CLIENT_SECRET
```

### 2. Start both servers

```bash
# Terminal 1 — Frontend (http://localhost:5173)
npm run dev

# Terminal 2 — Backend (http://localhost:3001)
npm run dev:server
```

---

## Auth0 Dashboard Setup

### Step 1 — Enable Passwordless Email Connection
1. Go to **Authentication → Passwordless → Email**
2. Toggle it **On**
3. Choose **OTP** (recommended for this POC) or Magic Link
4. Save

### Step 2 — Create the SPA Application
1. **Applications → Create Application → Single Page Application**
2. Name it `AFCA POC`
3. In **Settings**:
   - Allowed Callback URLs: `http://localhost:5173`
   - Allowed Logout URLs: `http://localhost:5173`
   - Allowed Web Origins: `http://localhost:5173`
4. In **Connections** tab — enable the **email** Passwordless connection (disable Username-Password-Authentication if you want pure passwordless)
5. Copy **Domain** → `VITE_AUTH0_DOMAIN` and **Client ID** → `VITE_AUTH0_CLIENT_ID`

### Step 3 — Create a Machine-to-Machine Application (Backend)
1. **Applications → Create Application → Machine to Machine**
2. Name it `AFCA Management API Proxy`
3. Select **Auth0 Management API** as the authorised API
4. Grant scopes: `create:users`, `read:users`, `update:users`
5. Copy **Client ID** → `AUTH0_M2M_CLIENT_ID` and **Client Secret** → `AUTH0_M2M_CLIENT_SECRET`

### Step 4 — Add an Auth0 Action to expose `user_metadata` in the ID token

The SPA reads the saved draft from the ID token after login. Auth0 does **not** include `user_metadata` in tokens by default — you must add an Action:

1. Go to **Actions → Library → Build Custom**
2. Name it `Add user_metadata claim`, trigger: **Login / Post Login**
3. Paste this code:

```javascript
exports.onExecutePostLogin = async (event, api) => {
  const namespace = 'https://afca.demo/user_metadata';
  if (event.user.user_metadata) {
    api.idToken.setCustomClaim(namespace, event.user.user_metadata);
  }
};
```

4. Deploy and drag it into the **Login** flow.

### Step 5 — Universal Login Passwordless mode
1. Go to **Branding → Universal Login → Advanced**
2. Under **Login**, make sure **Passwordless** is listed/enabled as an allowed factor
3. This ensures `loginWithRedirect({ authorizationParams: { connection: 'email' } })` routes to the OTP screen

---

## Architecture

```
Browser (React SPA)
  │
  ├─ Anonymous form fill → localStorage
  │
  ├─ "Save Draft" click
  │     └─ POST localhost:3001/api/save-draft
  │           ├─ GET Management API token (client_credentials)
  │           ├─ Search user by email (GET /api/v2/users)
  │           └─ Create (POST) or Update (PATCH) user with user_metadata
  │
  └─ "Resume Complaint" click
        └─ loginWithRedirect({ connection: 'email' })
              └─ Auth0 Universal Login (OTP/Magic Link)
                    └─ Callback → ID token contains user_metadata
                          └─ App.jsx hydrateFromMetadata() → form pre-filled
```

---

## File Map

| File | Purpose |
|------|---------|
| `src/main.jsx` | Auth0Provider wrapper |
| `src/App.jsx` | Router + post-login metadata hydration |
| `src/auth0-config.js` | Centralised Auth0 constants |
| `src/context/ComplaintContext.jsx` | Form state + localStorage persistence |
| `src/components/ComplaintForm.jsx` | Multi-step form orchestrator |
| `src/components/SaveDraftModal.jsx` | Email/phone capture + save-draft API call |
| `src/components/steps/Step1Complainant.jsx` | Complainant details (optional/skippable) |
| `src/components/steps/Step2Institution.jsx` | Institution picker |
| `src/components/steps/Step3Description.jsx` | Description + amount + submit |
| `src/components/ProgressBar.jsx` | Step indicator |
| `src/components/SuccessPage.jsx` | Post-submission confirmation |
| `server/server.js` | Express proxy: Auth0 Management API calls |

---

## Testing Checklist

- [ ] Fill form anonymously — state persists in `localStorage` across refresh
- [ ] Click "Save Draft" on step 2 — modal opens, email submitted → check Auth0 Dashboard → Users for new entry
- [ ] Save Draft again with same email → user updated (not duplicated)
- [ ] Click "Resume Complaint" → Auth0 Universal Login shows Email OTP screen
- [ ] Enter OTP → redirect back → form pre-filled at saved step
- [ ] `vite build` — confirm `AUTH0_M2M_CLIENT_SECRET` is NOT in any `dist/` file
