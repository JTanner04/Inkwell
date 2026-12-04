# Workshop 22 verification

Implemented registration at /register, immediate shared authentication state, logout, protected writing, expired-session handling, author/date metadata, and public-only authentication user responses. Publishing now sends title and body only.

The starting repository already imported logger and excluded passwordHash using presentUser. The public presenter still exposed email; it now returns exactly id and displayName. Existing assertions changed only to reflect this intended response contract. No application dependencies were added.

## Local verification (December 4, 2026)

- Server `npm test`: 19 tests passed across 4 suites against a separate local PostgreSQL database.
- Client `npx vitest run`: 12 tests passed across 2 files.
- Client `npm run build`: passed.
- Client `npx eslint .`: passed after adding the previously missing core ESLint configuration. ESLint was invoked through npx, without changing package manifests.
- Logger mutation: temporarily removed the logger import; the wrong-password test failed with ReferenceError instead of InvalidCredentialsError. Restored the import and confirmed all 9 authentication service tests pass.
- Live local HTTP registration/publishing: registration user had exactly id/displayName; publication succeeded and the feed carried author and publishedAt.
- Chromium end-to-end tests: attempted; all four tests were blocked before execution by macOS browser launch permission (MachPortRendezvousServer bootstrap_check_in permission denied). They are not claimed as passing locally. Existing GitHub CI runs the updated browser suite on Linux.

The existing browser suite retains mobile, tablet, and desktop coverage plus accessibility. Each publishing journey now registers through the UI, publishes, verifies author/date, logs out, and logs back in. The current repository has no authentication rate-limit middleware; no limits were changed.

The repository already has dependency-audit findings. No checks or dependency constraints were weakened to bypass them. Review CI results before merging; this increment does not deploy or merge itself.
