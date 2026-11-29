# Development journey: Library Mayhem API

Student: Janaisah D. Amatonding · Section: 3-2 · Group: TEAM 12

One entry per milestone, written the week you did it. Newest at the bottom.

## M1 · Accounts, passwords and tokens
- Dates worked: November 20–26, 2026 · Time spent: 8 hours
- Goal: Install the kit and add register, login, and me endpoints
- What I built:
  - password_hash migration and demo-passwords seeder
  - POST /auth/register
  - POST /auth/login
  - GET /auth/me
  - Updated User model (username + password_hash)
  - Demo password: DemoPass123
  - Added GET /users and PATCH /users/:id/role (ADMIN only)
- Evidence: PR #5 · commits on feature/auth
- Problem I hit:
  - username column was required but missing in model
  - JWT_SECRET was in .env but not exported by env.js
  - token.sign was not a function
  - /me returned Authentication required because currentUser ran after the auth routes
- How I solved it: 
  - Added username and password_hash to the User model
  - Exported JWT_SECRET from env.js
  - Fixed token.js and current-user.js (payload.user_id)
  - Applied currentUser middleware on the /me route itself
- Decision I made and why: Used the official kit so the check workflow stays correct
- Changes to my design set: none
- What I would explain to a classmate: We need a JWT secret so login tokens can be signed securely, and the password is never returned in the response

## M2 · The question bank
- Dates worked: November 29, 2026 · Time spent: 2 hours
- Goal: Add paged and searchable lists, questions with choices inside a question set, a cover picture upload, and the rule that a set used by a game is frozen.
- What I built:
  - Migration add-question-bank-columns (question_sets.picture and questions.position) and the demo-question-order seeder
  - Models Question and Choice
  - GET /question-sets and GET /users with paging, search and an allow-listed sort in a { data, meta } envelope
  - GET /question-sets/:id?include=questions
  - GET and POST /question-sets/:id/questions, and GET, PATCH and DELETE /question-sets/:id/questions/:questionId
  - PUT /question-sets/:id/cover (one PNG or JPEG, at most 1 MB, named by the server)
  - Postman collection grown to 82 requests (folder "4 - Question bank")
- Evidence: https://github.com/janaisahda-cmd/library-mayhem-api/pull/8 · 4074893 · 7754c9e
- Problem I hit:
  - After GET /question-sets started returning { data, meta }, my old Postman test still expected a plain array, so check line I failed.
  - git diff opened a pager (less), so my terminal looked frozen and Ctrl+C did nothing.
- How I solved it:
  - I rewrote that Postman test to check data and meta, and I added tests for paging, search, a bad sort, include, the upload and the frozen set. Then line I passed again.
  - I pressed q to leave the pager and ran git config core.pager cat so it does not happen again.
- Decision I made and why: I kept the right answer in questions.correct_choice_id, as my Week 10 database already had it, and the server sets each choice label (A to D) and each question position, so a client cannot choose them. A set that a game uses is frozen (409 SET_IN_USE). The cost is that a host must make a new set to change questions that a game already used.
- Changes to my design set: I added the position column to questions and the picture column to question_sets, and I added the nested question endpoints, the cover upload endpoint, and the paging, search and sort parameters on the list endpoints.
- What I would explain to a classmate: ?sort= must be on a fixed list because a column name cannot be passed as a safe SQL parameter, and a question with its choices is saved in one transaction so it is saved all together or not at all.
- AI tools: I used AI assistants (Grok and Claude) to explain the steps and to review my code. I pasted, ran and tested each file myself, and I can explain every file.

## M3 · Gameplay
- Dates worked: November 2026
- Goal: Host starts a game, players answer, someone completes, /results lists them
- What I built:
  - Session status LOBBY → ACTIVE → CLOSED
  - GET current question, POST answers, leaderboard
  - A player is completed when they answered every question (finished_at)
  - Postman flow: add question → start → answer → close → /results shows completed player
- Evidence: feature/gameplay · npm run check lines I and J green
- Problem I hit:
  - Host start returned 409 SET_HAS_NO_QUESTIONS because the collection created a game before any question existed
- How I solved it:
  - Inserted a create-question request before "Host creates a game"
  - Added play requests (get question, answer) so a player completes before close
- Decision I made and why: One question in the test set is enough to prove completion; scoring uses the server clock
- Changes to my design set: none required for this fix
- What I would explain to a classmate: The server rejects ACTIVE if the set has zero questions; completion is finished_at when all questions are answered

## M4 · Automated tests and server preparation

## M5 · API documentation and deployment

## M6 · The SE1 portfolio and the release

## M7 · The Test Report
