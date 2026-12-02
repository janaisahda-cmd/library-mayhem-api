# API reference — Library Mayhem

Base URL (local): `http://localhost:3001/api/v1`  
Base URL (live): `https://library-mayhem-db.onrender.com/api/v1`

All errors use:
```json
{ "error": { "code": "STRING", "message": "human text", "details": [] } }

Hub Contract

| Method | Path | Auth | Success |
| --- | --- | --- | --- |
| GET | /health | none | 200 status ok |
| GET | /game-info | none | 200 card for Hub |
| GET | /results | X-Hub-Key | 200 finished games |

Accounts
| Method | Path | Auth | Success |
| --- | --- | --- | --- |
| POST | /auth/register | none | 201 user (PLAYER) |
| POST | /auth/login | none | 200 token + user |
| GET | /auth/me | Bearer | 200 user |

Admin users
| Method | Path | Auth | Success |
| --- | --- | --- | --- |
| GET | /users | Bearer ADMIN | 200 page |
| PATCH | /users/:id/role | Bearer ADMIN | 200 user |

Question sets
| Method | Path | Auth | Success |
| --- | --- | --- | --- |
| GET | /question-sets | Bearer | 200 page |
| POST | /question-sets | Bearer HOST/ADMIN | 201 set |
| GET | /question-sets/:id | Bearer owner/ADMIN | 200 set |
| PATCH | /question-sets/:id | Bearer owner/ADMIN | 200 set |
| DELETE | /question-sets/:id | Bearer owner/ADMIN | 204 |
| GET | /question-sets/:id/questions | Bearer | 200 page |
| POST | /question-sets/:id/questions | Bearer owner | 201 question |

Sessions and play
| Method | Path | Auth | Success |
| --- | --- | --- | --- |
| POST | /sessions | Bearer HOST | 201 LOBBY + code |
| GET | /sessions/:code | optional | 200 session |
| PATCH | /sessions/:code | Bearer host | 200 status/position |
| POST | /sessions/:code/players | Bearer | 200/201 seat |
| GET | /sessions/:code/question | Bearer seated | 200 question |
| POST | /sessions/:code/answers | Bearer seated | 201 points |
| GET | /sessions/:code/leaderboard | Bearer | 200 ranks |

Interactive docs: /api/v1/docs/ (Swagger UI). Machine-readable: /api/v1/openapi.json.


**2.** Open `docs/technical-spec.md` — paste:

```markdown
# Technical specification — Library Mayhem API

## 1. Purpose
Backend for a fast-paced library quiz. Hosts create question sets; players join with a code and answer under a time limit. Built alone for CS313 Weeks 12–18 from the class template.

## 2. Stack
- Node.js, Express
- PostgreSQL, Sequelize ORM + sequelize-cli migrations/seeders
- JWT (Bearer) for accounts; X-Hub-Key for /results
- Jest + supertest for automated tests
- OpenAPI 3 + Swagger UI

## 3. Architecture
Request → routes → validators → controllers → services → repositories → Sequelize models → PostgreSQL.

- **Validators:** shape of the body/query only (express-validator)
- **Services:** rules (ownership, status machine, scoring)
- **Repositories:** database only
- **Middlewares:** CORS, current-user (JWT optional), require-user, require-role, error handler

## 4. Auth
- Register always creates PLAYER (role in body ignored)
- Password stored as bcrypt hash only
- Login returns JWT; /auth/me reads Bearer token
- Wrong password and unknown school ID both answer the same 401

## 5. Session status machine
LOBBY → ACTIVE → CLOSED.
- Start ACTIVE only if the set has at least one question
- Join only in LOBBY (rejoin keeps first nickname)
- CLOSED sessions appear on GET /results for the Hub

## 6. Scoring
Server clock from question_started_at. pointsFor(question, isCorrect, elapsedMs) awards 0–5 stars. Rank uses score; incomplete players get null rank on results.

## 7. Deployment
- GitHub repository: https://github.com/janaisahda-cmd/library-mayhem-api
- Live: https://library-mayhem-db.onrender.com/api/v1
- Config via environment variables (never commit .env)

## 8. Testing
- `npm test` — unit + HTTP tests, ≥60% lines
- `npm run check` — class scorecard A–O
- Postman collection under `postman/`