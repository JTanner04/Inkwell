# Inkwell project instructions

- Express API: routes -> services -> repositories. Only repositories and db/client.js access Prisma.
- React client uses relative /api paths. Follow LoginForm's form pattern; add no dependencies.
- Identity comes from requireAuth and req.user.id, never request bodies.
- Return only public user fields (id, displayName), never database rows.
- Every behavior change needs regression tests. Never weaken checks, rate limits, or assertions.
- Never commit secrets or .env files.
- Work on a branch, use Conventional Commits (docs/process/SCM-POLICY.md), and open a PR.
- Server: cd server && npm test (uses .env.test); never plain npx jest.
- Client: cd client && npx vitest run; npx eslint .; npm run build.
- E2E: npx playwright test --project=chromium from root, with local database and ports 4000/5173 free.
