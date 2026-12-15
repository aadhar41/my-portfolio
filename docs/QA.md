# Quality Assurance & Verification Checklist

## 1. Automated CI & API Tests (`#34`, `#36`)
- [x] `server`: `npm test` runs Node test runner + Supertest against `MongoMemoryServer` (9/9 passing).
- [x] `server`: Public endpoints (`/api/health`, `/api/profile`, `/api/skills`, `/api/projects`, `/api/experience`, `/api/export/markdown`, `/api/export/pdf`) return `200 OK`.
- [x] `server`: Unauthenticated requests to `/api/admin/*` return `401 Unauthorized`.
- [x] `server`: Authenticated JWT login and full CRUD lifecycle (`POST`, `PUT`, `DELETE`) verified on `Project` and `SkillGroup`.
- [x] `client`: `npm run lint` (`oxlint`) and `npm run build` (`vite build`) pass with zero errors.

## 2. Security & Dependencies (`#35`)
- [x] `server` & `client`: `npm audit --omit=dev` reports `0 vulnerabilities`.
- [x] Secrets (`server/.env`, `JWT_SECRET`, `ADMIN_PASSWORD_HASH`, `MONGODB_URI`) excluded via `.gitignore`.
- [x] `helmet`, `CLIENT_ORIGIN` CORS allowlist, `100kb` JSON body limit, `express-rate-limit` on `/api/auth/login`, and strict field whitelisting on `/api/admin/*` active.

## 3. SEO, Accessibility & Responsive UI (`#33`)
- [x] `client/index.html`: Title, meta description, Open Graph, and Twitter Card metadata configured.
- [x] Keyboard accessibility: `.skip-link` and `:focus-visible` outline styles active across interactive controls.
- [x] Responsive verification: Verified desktop (`1280px`) and mobile (`375px`) layouts across Hero, About, Skills, Experience, Projects, Contact, Login, and Admin dashboard.
