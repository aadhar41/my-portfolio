# Agent instructions

## Project
MERN developer portfolio. Read docs/PRD.md, ARCHITECTURE.md, DATABASE.md and API.md before changing code.

## Commands
- Client: cd client; npm run dev, npm run lint, npm run build
- Server: cd server; npm run dev, npm test, npm run seed

## Conventions
- ES modules, React function components, single quotes.
- Routes use asyncHandler; errors go through errorHandler.

## Rules
- Never read, print or commit .env files or secrets.
- Ask before adding a dependency or changing the database schema.
- Never run npm run seed against production.
- Update the relevant docs file when behaviour changes.
- Run lint and tests before saying a task is finished.
- Memory is limited (8 GB laptop): do not start extra servers or heavy tools.
