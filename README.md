# [Library Mayhem] API

Backend API for **[Library Mayhem]**, a tournament game for the SorSU Bulan Campus library.
CS 313 Software Engineering 1, A.Y. 2026-2027.

- Developer: [Janaisah Dormiendo Amatonding] ([janaisahda-cmd]), BSCS [3-2]
- Group and game concept: [Team 12] [A fast-paced top-down library management game where players return books, 
help students by answering quiz questions, and keep the library under control before time runs out]

This is my own build of my group's game concept. Every commit in this repository was made by me, with Git, on my own computer or in my own Codespace.

## Live API

Live API: https://library-mayhem-db.onrender.com/api/v1

## Tech stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 22 LTS or newer |
| Web framework | Express 5 |
| Database | PostgreSQL 16 or newer |
| ORM and migrations | Sequelize 6 with sequelize-cli |

## Setup

```
git clone [repository-url]
cd [folder-name]
npm install
```

Copy `.env.example` to `.env`, then put your own PostgreSQL password in `DB_PASSWORD`.

```
npm run db:create     (first time only)
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev
```

## Environment variables

| Key | Example | Purpose |
|---|---|---|
| NODE_ENV | development | Which config block to use |
| PORT | 3001 | Port the API listens on (the library assigns the final port at deployment) |
| DB_HOST | 127.0.0.1 | PostgreSQL host |
| DB_PORT | 5432 | PostgreSQL port |
| DB_NAME | your_game_slug | Database name: your game slug, with underscores |
| DB_USER | postgres | Database user |
| DB_PASSWORD | (your own) | Database password. Never commit this. |
| HUB_API_KEY | dev-hub-key | Key the Library Game Hub sends to read results. The library gives the real one at deployment. |

## Endpoints (Hub Contract v1.2)

Base URL: `http://localhost:3001/api/v1`

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | /health | Is the API up and can it reach the database? | 200 (503 when the database is down) |
| GET | /game-info | Slug, name, group, developer, description, player limits, version | 200 |
| GET | /results | Finished games, every player, and the top 3. Needs the `X-Hub-Key` header. Optional `?since=` | 200 (401 without the key) |

## What "completed" means in my game

One or two sentences: A player is considered completed when their finished_at column is not null (they finished the game). Players who left early or did not finish have finished_at = null and are marked as not completed.

## Tables

- users
- question_sets
- questions
- choices
- game_sessions
- players
- answers

## Database scripts

| Command | What it does |
|---|---|
| npm run db:migrate | Runs migrations that have not run yet |
| npm run db:migrate:status | Lists every migration as up or down |
| npm run db:seed | Loads the seed data |
| npm run db:check | Counts the rows in every table |
| npm run db:reset | Empties the database, rebuilds every table and reloads the seed data |
| npm run check | Runs the same automatic check that GitHub runs after every push |

### Demo password

After running the seeders, existing users can log in with: DemoPass123

You can also create a new account with `POST /api/v1/auth/register`.

### Demo accounts
All demo accounts use the password DemoPass123.

| School ID | Role |
|---|---|
| 2099-1000 | ADMIN |
| 2099-1001 | HOST |
| 2099-1002 | PLAYER |
| 2099-1003 | PLAYER |
| 2099-1004 | PLAYER |
| 2099-1005 | PLAYER |
| 2099-1099 | PLAYER |

## Scoring and completion

- The server measures the time. An answer carries only question_id and choice_id.
- Stars for one answer: wrong or late is 0. Correct is 5 stars at the start of the time limit, one star less for every fifth of the limit that passes, and never below 1. Example: a limit of 60 seconds and a correct answer at 12 seconds gives 4 stars.
- A player is completed when every question of the set has an answer. Only completed players get a rank in /results.
- Players with the same score share a rank: 1, 2, 2, 4.
- Game status values: LOBBY, ACTIVE, CLOSED. The host starts the game with status ACTIVE and moves on with current_position.