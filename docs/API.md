# API

Base URL: http://localhost:5000/api

- GET /health : status and database connection
- GET /projects : list projects (?featured=true)
- GET /projects/:slug : one project
- GET /experience : list experience

Optional admin (Track A): POST /auth/login, then POST, PUT, DELETE under /admin/projects and /admin/experience with a Bearer token.

Errors: JSON body { message, errors? }. Codes: 400 validation, 401 auth, 404 not found, 409 duplicate, 500 server.
