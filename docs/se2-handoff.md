# SE2 handoff: building the Library Mayhem frontend

## Connection

| Item | Value |
|------|--------|
| Base URL (production) | https://library-mayhem-db.onrender.com/api/v1 |
| Base URL (local) | http://localhost:3001/api/v1 |
| Contract | Hub Contract v1.3; Swagger UI at `/docs/`; OpenAPI at `/openapi.json` |
| CORS | Allowed origins from env `CORS_ORIGINS` (comma-separated). Add the SE2 frontend origin before production use. |
| Login | POST `/auth/login` with `school_id` and `password`. Save `token`. Send `Authorization: Bearer <token>` on later requests. On 401, clear the token and show the login screen again. |
| First request | Free Render can sleep. The first call after idle may take 30–60 seconds; show a loading state. |

## Screens and the endpoints they use

| Screen | Endpoints |
|--------|-----------|
| Register / Login | POST `/auth/register`, POST `/auth/login`, GET `/auth/me` |
| Host: my question sets | GET/POST `/question-sets`, GET/PATCH/DELETE `/question-sets/:id` |
| Host: edit questions | GET/POST `/question-sets/:id/questions` |
| Host: lobby | POST `/sessions`, GET/PATCH `/sessions/:code`, GET `/sessions/:code/leaderboard` |
| Player: join | POST `/sessions/:code/players` |
| Player: play | GET `/sessions/:code/question`, POST `/sessions/:code/answers`, GET `/sessions/:code/leaderboard` |
| Results (Hub) | GET `/results` with header `X-Hub-Key` |

## Known limits and the SE2 backlog

1. HTTP only — no WebSockets; poll question/leaderboard if the UI needs live updates.
2. Choice payloads on GET question never include `is_correct`; scoring is server-side.
3. One seat per account per session; nickname is fixed on first join.
4. Host must add at least one question before PATCH status to ACTIVE.
5. Suggested SE2 work: lobby countdown UI, answer timer synced to `question_started_at`, and result podium screen after CLOSED.