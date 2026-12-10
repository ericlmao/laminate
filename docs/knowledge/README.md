# Laminate knowledge base

Read this before working on the repo.

- [writing-entries.md](writing-entries.md): how to write change entries and release overviews
  (format, vocabulary, accuracy rules). Read it before adding or editing content.
- [data-pipeline.md](data-pipeline.md): where the generated data comes from and how to refresh it.
- [review-status.md](review-status.md): what has been fact-checked, common mistakes, what still needs a pass.

## Local toolchain

- Astro 7 needs Node >= 22.23 (`.nvmrc` says 24). If the system Node is older, use a local Node 24.
- Heavy commands (`npm ci`, `npm run build`, `scripts/api-diff.mjs`) go through `rtk proxy t3-build` on the shared build host.

## Owner preferences

- The site must stay fully static (GitHub Pages). Old data is committed and never re-indexed;
  only the newest version line is refetched.
- Clarity over brevity: every API change states what it did before, what it does now, and how
  to use it.
- Visual style follows papermc.io (dark-first, Paper blue, channel colors for build channels).
