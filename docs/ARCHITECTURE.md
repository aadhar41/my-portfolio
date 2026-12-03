# Architecture

Browser (React SPA, Vite build)
   |  HTTPS, JSON
   v
Express API (Node.js, ES modules)
   |  Mongoose
   v
MongoDB Atlas

## Folders
- client/ React app: components, pages, hooks, services, data
- server/ Express app: routes, models, middleware, config
- docs/ project documents

## Decisions
- Public read routes only; write routes (optional admin) behind JWT.
- Configuration through environment variables; .env never committed.
- CORS limited to CLIENT_ORIGIN.
- Central error handler returns JSON errors.
- VITE_API_URL is baked into the client at build time.
- Seed data is read from client/src/data/sampleData.js (single source of truth).
