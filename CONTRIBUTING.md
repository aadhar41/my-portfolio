# Contributing

Thank you for helping improve the developer portfolio. Please read [AGENTS.md](./AGENTS.md) and the relevant documentation before making changes.

## Branches

Use a short, descriptive branch name:

- `day-XX-*` for sprint-day runbook work
- `feat/*` for new features
- `fix/*` for bug fixes

## Pull requests

1. Create a branch from `main`.
2. Keep the change focused and follow the existing ES module and React conventions.
3. Run `npm run lint` and `npm test` in the relevant application directories before opening a PR.
4. Add `Closes #<issue-number>` to the PR description when the PR closes an issue. This updates Project [#32](https://github.com/users/aadhar41/projects/32) automation.
5. Complete the pull request checklist and include screenshots for visible UI changes.

## Local setup

### Client

```bash
cd client
npm install
npm run dev
npm run lint
npm run build
```

### Server

The server is planned in `server/` and is not implemented yet. Once its package manifest exists:

```bash
cd server
npm install
npm test
npm run dev
```

Do not run the seed command against production.

## Configuration and secrets

- Never commit `.env` files or secrets.
- Use environment variable names rather than sample values containing credentials in documentation.
- Do not place secrets in `VITE_*` variables, because Vite variables are included in the client build.
- When documenting configuration changes, update the relevant file under [docs/](./docs/).
