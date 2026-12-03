# Technical specification: Library Mayhem API

Version 1.0.0, SE1 final build. Developer: Janaisah Dormiendo Amatonding (janaisahda-cmd), BSCS 3-2. Group: Team 12.

## 1. Purpose and scope

Library Mayhem is a fast-paced library quiz. Hosts create question sets; players join with a code and answer under a time limit. The Library Game Hub reads /health, /game-info, and /results. SE1 covers this backend API only. SE2 will build the frontend client.

## 2. Architecture

![Architecture](diagrams/architecture.png)

A request goes through middleware, then layers:

| Layer | Folder | Responsibility | Never |
|-------|--------|----------------|-------|
| Routes | `src/routes` | Map URLs to controllers | Business rules |
| Validators | `src/validators` | Shape of body and query | Database reads |
| Controllers | `src/controllers` | HTTP in/out | SQL |
| Services | `src/services` | Rules and status machine | Express objects |
| Repositories | `src/repositories` | Database access | HTTP status codes |
| Models | `src/models` | Sequelize table mapping | Routes |

## 3. Data

Seven tables: users, question_sets, questions, choices, game_sessions, players, answers. Full columns and keys are in [data-dictionary.md](data-dictionary.md).

![ERD](diagrams/erd.png)

The database enforces uniqueness (school_id, email, session code, one seat per user per session, one answer per player per question) and foreign keys. Application rules that the DB cannot express live in services and in constraint mapping.

## 4. Security

| Concern | Decision |
|---------|----------|
| Passwords | bcrypt hash only; never returned in JSON |
| Login and tokens | JWT Bearer; same 401 for unknown school ID and wrong password |
| Roles | Register always creates PLAYER; ADMIN changes roles |
| Input | express-validator on requests; services enforce ownership |
| Game trust boundary | Server clock and scoring; client never sends is_correct on play |
| Browsers (CORS) | Only origins listed in CORS_ORIGINS |
| The Hub | /results requires X-Hub-Key |

## 5. Quality

Jest runs unit and HTTP tests (87+ tests, jest.mock and supertest). Line coverage is above 60% of `src`. Postman collection has 45+ requests and plays a full game. `npm run check` is the class scorecard.

## 6. Deployment

Render free web service plus PostgreSQL. Build runs install, migrate, and seed. Start command is `npm start`. Live API: https://library-mayhem-db.onrender.com/api/v1. Free plan may sleep after idle (first request can be slow).

## 7. Decisions and their reasons

| Decision | Reason | Alternative not taken |
|----------|--------|------------------------|
| Layered services over fat controllers | Rules stay testable without HTTP | Business logic in controllers |
| Server-made join codes | Codes must not be guessable or duplicated by hosts | Host-chosen codes |
| Completion via finished_at when all questions answered | Matches Hub results contract | Client-reported “done” flag |