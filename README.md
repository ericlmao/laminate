# Laminate

Clear, searchable changelogs for every [PaperMC](https://papermc.io) release.

Paper's release notes skip most API changes. Laminate documents each one: what changed, how it
worked before, how it works now, and how to use it, from 1.7.10 to the latest build.

**Site:** https://ericlmao.github.io/laminate/

## What's in it

- **Written entries** (`src/content/changes/<release>/*.md`): one per meaningful API change,
  with Before / Now / How to use / Migration sections, plus a roundup of small changes per release.
- **Release overviews** (`src/content/releases/<release>.md`): highlights, breaking changes and
  migration notes.
- **Full API diffs** (`data/apidiff/`): japicmp comparison of consecutive `paper-api` jars (1.17+).
- **Build logs** (`data/builds/`, `data/commits/`): every build from Paper's Fill API, each commit
  classified as API / server / upstream / build.
- **Class histories**: every API type with the releases that touched it.
- Full-text search (Pagefind), filters by release, type and area, and an RSS feed.

## Develop

Requires Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev        # local dev server (search works only after a build)
npm run build      # static site in dist/ + search index
npm run check      # content checks: quoted SHAs, API commit coverage (--verbose for details)
```

## Data

All data is committed and never re-indexed. `.github/workflows/refresh-data.yml` runs daily, pulls
new builds for the newest versions, classifies their commits, recomputes the newest API diffs and
redeploys. See [docs/knowledge/data-pipeline.md](docs/knowledge/data-pipeline.md).

## Contributing entries

Read [docs/knowledge/writing-entries.md](docs/knowledge/writing-entries.md). Every entry must be
verified against the real commit diff or the released jar.

Laminate is a community project and is not affiliated with the PaperMC team.
