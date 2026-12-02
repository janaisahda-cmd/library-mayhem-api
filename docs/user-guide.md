# User guide: Library Mayhem API

How each kind of user works with the API. Base URL: https://library-mayhem-db.onrender.com/api/v1. Every endpoint can be tried in Swagger UI at `/docs/`.

## Who uses this API
- **Player:** registers, joins a game with a code, answers questions
- **Host:** creates question sets and sessions, starts and closes games
- **Admin:** promotes users to HOST, lists users
- **Library Game Hub:** calls /health, /game-info, /results with the hub key

## Players

1. POST /auth/register with school_id, full_name, email, password
2. POST /auth/login → copy token
3. POST /sessions/{code}/players with header Authorization: Bearer {token} and body `{ "nickname": "Sam" }`
4. When the host starts the game, GET /sessions/{code}/question
5. POST /sessions/{code}/answers with question_id and choice_id

[Your description: when a player counts as having completed a game.]

## Hosts

1. Login as HOST
2. POST /question-sets then POST /question-sets/{id}/questions (choices: one is_correct true)
3. POST /sessions with question_set_id → save session_code
4. Players join; PATCH /sessions/{code} `{ "status": "ACTIVE" }`
5. Advance or PATCH `{ "status": "CLOSED" }` when done

## Admins

- PATCH /users/{id}/role `{ "role": "HOST" }` (cannot change own role)

## The Library Game Hub

- GET /results with header X-Hub-Key
- Optional query ?since=ISO-date-time

## When something goes wrong

Open /api/v1/docs/ on local or live server, Authorize with Bearer token, try requests.
