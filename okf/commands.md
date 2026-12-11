---
type: Reference
description: Install, check, build, budget, e2e, preview and deploy commands for oriz-blog-ai, with healthy output.
tags: [commands, ci]
generated:
  by: claude
  at: 2026-12-11
---

# Commands

All commands run from the repo root with pnpm 12. Each one exits non-zero on failure.

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Install | `pnpm install --frozen-lockfile` | `Done in ...` |
| Type-check | `pnpm typecheck` | `Types generated successfully`, exit 0 |
| Lint | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  3 passed (3)` |
| Build | `pnpm build` | `postbuild: N output files (limit 19000), N HTML pages, Pagefind index present.` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| End-to-end | `pnpm test:e2e` | `5 passed` |
| Preview | `pnpm preview` | serves `out/` at `http://127.0.0.1:4324/blog/ai/` |
| Deploy | `pnpm deploy` | workers.dev URL only |

## Notes

- `pnpm build` runs `next build`, then `pagefind --site out --output-subdir pagefind`, then `scripts/postbuild.ts`.
- Run `pnpm build` before `check:budget`, `test:e2e` and `preview`.
- `check:budget` decodes URL-encoded chunk paths (`app/%5B...path%5D/page-*.js`); without that the catch-all route chunk is reported missing.
- CI (`.github/workflows/ci.yml`): install, typecheck, lint, test, build, budget, e2e. `deploy.yml` builds and runs `wrangler deploy` on push to `main` with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- On this Windows host the shared pnpm store stalled installs at about 740 packages; `pnpm install --store-dir <private dir>` finished. [VERIFIED 2026-12-11]
- To update the kit shell: copy the new tarball from the `chirag127/oriz-kit` repo's `.tarballs/` folder (locally `C:/ws/repos/own/public/oriz-in/kit/.tarballs/`) into `vendor/`, update the `file:` version in `package.json`, then `pnpm install`. The build never reads paths outside this repo.
- `.gitattributes` forces LF (`* text=auto eol=lf`). Without it, a fresh clone on a host with system `core.autocrlf=true` checks out CRLF and `pnpm lint` fails with 37 line-ending errors. [VERIFIED 2026-12-11]
- This hub lives at `hubs/oriz-blog-ai/` inside `chirag127/oriz-guides` (locally `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-ai`). Run all commands from that folder.
