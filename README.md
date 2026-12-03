# Aadhar Gaur: Developer Portfolio

A responsive MERN-stack developer portfolio for presenting Aadhar Gaur's profile, skills, experience, projects and contact information to recruiters and clients.

- [Repository](https://github.com/aadhar41/my-portfolio)
- [Project Board #32](https://github.com/users/aadhar41/projects/32)
- [Contributing Guide](./CONTRIBUTING.md)
- [Security Policy](./SECURITY.md)
- [MIT License](./LICENSE)

## Overview

The MVP presents one responsive page with hero, about, skills, experience, projects and contact sections. Project and experience content is served by an Express API backed by MongoDB and Mongoose. Loading, empty and error states are included in the product requirements.

The portfolio does not currently advertise live deployment URLs or unbuilt features as available. Upcoming sprint work includes the public API and database integration, while a JWT-protected administration area and project detail pages remain later Track A/optional milestones.

## Tech stack

- React
- Vite
- Node.js
- Express
- MongoDB Atlas
- Mongoose

## Repository structure

- `client/` - React application, components, pages, hooks and public assets
- `server/` - planned Express API, routes, models, middleware and configuration
- `docs/` - product, design, architecture, database and API documentation
- `.github/` - community health files, templates and CI workflows

## Local development

The 8 GB development environment should keep services lightweight. Do not start extra background servers.

### Client

```bash
cd client
npm install
npm run dev
npm run lint
npm run build
```

Before opening a pull request, run both `npm run lint` and `npm test` as applicable to the files changed. The client currently has no test script declared.

### Server

The server implementation is an upcoming milestone. Once `server/package.json` is present:

```bash
cd server
npm install
npm test
npm run dev
```

Never run `npm run seed` against production.

## Environment variables

Configure only these variable names; do not commit values or secrets:

- `PORT` - Express server port
- `MONGODB_URI` - MongoDB Atlas connection string
- `CLIENT_ORIGIN` - allowed browser origin for CORS
- `VITE_API_URL` - API base URL embedded by Vite at build time

No real credentials or `.env` files belong in the repository. Never store secrets in `VITE_*` variables because Vite embeds them in client output.

## API endpoints

- `GET /api/health`
- `GET /api/projects`
- `GET /api/projects/:slug`
- `GET /api/experience`

Optional Track A administration:

- `POST /api/auth/login`
- `POST`, `PUT`, and `DELETE` routes under `/api/admin/*`

## Upcoming sprint milestones

- Build and connect the Express API.
- Add MongoDB Atlas models and seed data.
- Integrate loading, empty and error states in the React application.
- Add CI coverage as the server package and tests become available.
- Consider the JWT-protected admin area and project detail pages in a later track.

## Documentation

- [Product requirements](./docs/PRD.md)
- [Design](./docs/DESIGN.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Database](./docs/DATABASE.md)
- [API](./docs/API.md)
- [Content and project decisions](./docs/decisions.md)
- [Agent instructions](./AGENTS.md)
