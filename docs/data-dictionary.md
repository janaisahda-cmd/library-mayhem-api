# Data dictionary — Library Mayhem API

Game: Library Mayhem (Team 12). Individual backend build.

## users
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| user_id | INTEGER | NO | serial | PK |
| school_id | VARCHAR(9) | NO | | Unique, pattern 9999-9999 |
| full_name | VARCHAR(100) | NO | | |
| email | VARCHAR(255) | NO | | Unique |
| password_hash | VARCHAR(255) | NO | | bcrypt, never returned in JSON |
| role | ENUM/VARCHAR | NO | PLAYER | PLAYER, HOST, ADMIN |
| created_at | TIMESTAMPTZ | NO | now() | |
| updated_at | TIMESTAMPTZ | NO | now() | |

## question_sets
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| set_id | INTEGER | NO | serial | PK |
| host_id | INTEGER | NO | | FK → users.user_id |
| title | VARCHAR(150) | NO | | |
| description | TEXT | YES | | |
| is_published | BOOLEAN | NO | false | |
| created_at | TIMESTAMPTZ | NO | now() | |
| updated_at | TIMESTAMPTZ | NO | now() | |

## questions
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| question_id | INTEGER | NO | serial | PK |
| set_id | INTEGER | NO | | FK → question_sets, CASCADE |
| position | INTEGER | NO | | Order in set (1..n) |
| question_text | TEXT | NO | | |
| time_limit_seconds | INTEGER | NO | 20 | |
| created_at | TIMESTAMPTZ | NO | now() | |

## choices
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| choice_id | INTEGER | NO | serial | PK |
| question_id | INTEGER | NO | | FK → questions, CASCADE |
| choice_label | CHAR(1) | NO | | A, B, C, ... |
| choice_text | VARCHAR(255) | NO | | |
| is_correct | BOOLEAN | NO | false | Exactly one true per question |

## game_sessions
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| session_id | INTEGER | NO | serial | PK |
| session_code | CHAR(6) | NO | | Unique join code (server-made) |
| host_id | INTEGER | NO | | FK → users |
| set_id | INTEGER | NO | | FK → question_sets |
| status | VARCHAR | NO | LOBBY | LOBBY, ACTIVE, CLOSED |
| current_position | INTEGER | YES | | Current question index when ACTIVE |
| question_started_at | TIMESTAMPTZ | YES | | For scoring clock |
| started_at | TIMESTAMPTZ | YES | | |
| ended_at | TIMESTAMPTZ | YES | | |
| created_at | TIMESTAMPTZ | NO | now() | |

## players
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| player_id | INTEGER | NO | serial | PK |
| session_id | INTEGER | NO | | FK → game_sessions, CASCADE |
| user_id | INTEGER | NO | | FK → users |
| nickname | VARCHAR(24) | NO | | Unique per session |
| score | INTEGER | NO | 0 | |
| joined_at | TIMESTAMPTZ | NO | now() | |
| finished_at | TIMESTAMPTZ | YES | | Set when all questions answered |
| | | | | Unique (session_id, user_id) one seat |

## answers
| Column | Type | Null | Default | Notes |
|--------|------|------|---------|--------|
| answer_id | INTEGER | NO | serial | PK |
| player_id | INTEGER | NO | | FK → players |
| question_id | INTEGER | NO | | FK → questions |
| choice_id | INTEGER | NO | | FK → choices |
| is_correct | BOOLEAN | NO | | |
| points_awarded | INTEGER | NO | 0 | Stars / points |
| answered_at | TIMESTAMPTZ | NO | now() | |
| | | | | Unique (player_id, question_id) |

## Relationships
- User hosts many question_sets and game_sessions
- Question set has many questions; question has many choices
- Session belongs to one set; has many players
- Player belongs to one user and one session; has many answers