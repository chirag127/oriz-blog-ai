# Oriz AI blog hub: agent instructions

The AI tools and automation blog hub at `oriz.in/blog/ai/`. Read `okf/index.md` first.

## Location

- This repo (`chirag127/oriz-blog-ai`) is a Git submodule at `hubs/oriz-blog-ai/` in the blog umbrella `chirag127/oriz-guides`.
  The umbrella is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root`.
- Local path: `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-ai`.
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy, new-hub template) live in `oriz-guides`, not here.
- The build uses no paths outside this repo. Kit packages come only from `vendor/` tarballs.

## Stack

- Next.js 16.5.1 static export, `basePath: '/blog/ai'`, webpack build. Fumadocs MDX 16 (macro API in `lib/source.ts`) and Fumadocs UI styles.
- Shell, SEO, consent and ads come from oriz-kit tarballs in `vendor/` (`file:` dependencies).
- Pagefind search, built after `next build`. Assets-only Cloudflare Worker `oriz-blog-ai`.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | exit 0 |
| Lint | `pnpm lint` | `No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  N passed (N)` |
| Build | `pnpm build` | `postbuild: N output files (limit 19000) ...` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| End-to-end | `pnpm test:e2e` | `N passed` |

## Rules

- Posts go in `content/<category>/<subcategory>/<slug>.mdx` with the frontmatter in `okf/decisions.md`. Slugs are unique across all hubs.
- No AI calls at runtime or in CI. TL;DR is frontmatter; related posts and glossary popovers are built at build time.
- Keep every page at or under 300 KB gzipped first-load JS. Heavy libraries (recharts, mermaid) load only by dynamic import.
- Never add a CDN. Deploy only to `*.workers.dev`; `oriz.in` routes are added by the Finalize stage.
- No ads on posts with `sensitive: true`. Trackers load only after consent.
- Never create `log.md`. Update okf notes in place.
