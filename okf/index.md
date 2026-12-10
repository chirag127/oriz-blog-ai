---
okf_version: "0.3"
title: Oriz AI blog hub knowledge
description: Content layout, frontmatter, migration and editorial decisions for the AI blog hub (oriz.in/blog/ai/).
license: "MIT"
---

# Oriz AI blog hub knowledge

- [Decisions](decisions.md): layout, frontmatter, taxonomy, migration and sourcing rules for the AI hub.

## Quick facts

- Content lives in `content/<category>/<subcategory>/<slug>.mdx`. Post URLs stay flat at `/blog/<slug>/`.
- `migration.json` maps every old oriz-site item that belongs to this hub to a new slug.
- The site shell (Next.js 16 static export) is added by a later stage in this same repo.
