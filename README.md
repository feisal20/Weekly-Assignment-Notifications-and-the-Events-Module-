# Commonplace — Communities, Notifications & Events

A React + TypeScript + Vite frontend and Express + TypeScript API monorepo.

## Requirements

- Node.js 20+
- npm 10+

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173`; the API runs at `http://localhost:4000`. For Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

## Build and test

```bash
npm run build
npm test
```

## API contract

- `GET /api/health` — health check.
- `GET /api/communities?q=` — community search; supports `AbortSignal` cancellation from the frontend.
- `POST /api/memberships/:communityId/join` — body `{ "userId": "...", "communityName": "..." }`; emits `membership.joined`.
- `GET /api/notifications?userId=` — notification list and unread count.
- `PATCH /api/notifications/:id/read?userId=` — mark a notification read.
- `GET /api/events` — list events.
- `GET /api/events/:id` — retrieve one event.
- `POST /api/events` — create an event. Required body: `title`, `description`, `location`, `startsAt`, `endsAt`, `createdBy`; optional `communityId`. Dates are ISO-8601 strings and `endsAt` must be later than `startsAt`.
- `GET /api/modules` — enabled module manifests (Notifications is always enabled; Events follows `FEATURE_EVENTS`).

## Module flags

Set `FEATURE_EVENTS=false` in the API process to disable the Events API and omit its manifest. Set `VITE_FEATURE_EVENTS=false` for the frontend build to hide the Events navigation and route registration. Both should be set consistently when disabling the module.

## Notifications

The Notifications module exports `notify`, schema validation, list/read operations, and registers a `membership.joined` listener. Joining a community creates a notification for that user. Notifications are stored in process memory in this learning implementation; replace the store with your database repository for persistence in production.

## Authentication note

The previous assignment's demo auth provider is retained for the cohort UI and profile walkthrough. Membership joins, community search, notifications, and Events now use `apiFetch` against the API. Replace the demo auth adapter with your production identity provider before deployment; passwords/session data in localStorage are not production-safe.
