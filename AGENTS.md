<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# MarcusBR.dev agent notes

Static Next.js App Router portfolio for Marcus Brown / DekuWorks LLC. Deploy target is GitHub Pages (`output: "export"`, `trailingSlash: true`). Package manager is npm.

## Working rules

- Work on `feat/*` branches. Do not develop on `main`.
- Do not merge or deploy unless the owner asks.
- Do not invent dates, user counts, revenue, credentials, or completion percentages.
- Keep Pull Syndicate and The Legend of Waya off public surfaces. Do not delete their original repositories.
- Keep private Command Center data out of the static export.
- Prefer extending existing components, tokens, and cinematic background over a rebuild.
- Read `docs/MASTER_TASKS.md` and `docs/ARCHITECTURE.md` before large changes.

## Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
