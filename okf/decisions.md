---
type: Reference
description: Decisions behind the AI blog hub content (layout, frontmatter, taxonomy, migration, sourcing, MDX components).
tags: [decisions, blog, content, migration, ai]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Layout and URLs (2026-12-11)

- One file per post: `content/<category>/<subcategory>/<slug>.mdx`.
- The `slug` frontmatter field sets the URL `/blog/<slug>/`. Moving a post between categories never changes its URL.
- Slugs must be unique across all 16 hubs, because all post URLs share `/blog/`.

## Taxonomy (2026-12-11)

- 8 categories, from the round 20 accepted research: `assistants`, `prompts`, `ai-media`, `coding-agents`, `local-ai`, `indian-language-ai`, `pricing`, `automation`.
- Brand subcategories only in `assistants` and `coding-agents`; task subcategories elsewhere (round 20 boundary rule).
- Coding agents and MCP belong here; general developer topics belong to the tech hub.

## Frontmatter (2026-12-11)

- Required: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author`, `published`, `updated`, `lastChecked`, `sources`, `ymyl`, `sensitive`.
- `tldr` is written by Claude at write time. No AI calls in CI (round 21).
- `sensitive: true` turns ads off on that page. No AI hub post needs it so far.
- `ymyl: true` only where money is discussed (the pricing post). YMYL posts open with a not-advice callout and show a last-checked date.

## MDX components used (2026-12-11)

- `<Callout type="note|tip|warning" title="...">`, `<Chart type="bar" title unit data={[{label, value}]} />`, `<ToolLink app tool />`, and fenced `mermaid` blocks.
- The shell stage must provide these components. Tool IDs used: `money/sip`, `money/inflation`, `text/summarize`, `text/rewrite`, `text/translate`, `images/alt-text`, `documents/pdf-text`, `dev-tools/json`.
- Internal links point to `/blog/<slug>/` and to category listings `/blog/ai/<category>/`.

## Migration (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before migration, no topic banned.
- Old AI items: 2 library articles and 16 old blog posts. 3 were migrated as rewrites, 14 merged into new posts, 1 pending (n8n self-hosting). See `migration.json`.
- Items that mention AI but belong to other hubs are listed in `migration.json` under `assigned_to_other_hubs`.
- Old repos stay read only. Redirects from `old_url_guess` are a Finalize-stage task.

## Sourcing (2026-12-11)

- India prices are often only in news reports and price trackers. Posts label them "reported" and send readers to checkout. They live in post text for now; a `/data/ai-prices` dataset (round 20 recommendation) is still to build.
- Primary sources preferred: provider help pages, PIB, MeitY, IGST Act text, official docs.
- Facts checked on 2026-12-11 with Sonar: ChatGPT Go free-year claims closed 21 Jan 2026 (reports citing OpenAI release notes); Airtel Perplexity redemption ended 16 Jan 2026 (Perplexity help centre); Claude rupee pricing from July 2026; BHASHINI 36 text / 23 voice languages, 350+ models (PIB, Dec 2026); IndiaAI outlay Rs 10,371.92 crore, March 2024 (PIB); IT Rules SGI amendment notified 10 Feb 2026 (MeitY FAQ). The 18% GST rate on OIDAR services is stated as LIKELY.
