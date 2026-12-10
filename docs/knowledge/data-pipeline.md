# Data pipeline

All generated data lives in `data/` and is committed. The site build only reads it.

| Script | Output | Source |
| --- | --- | --- |
| `npm run data:builds` (`scripts/fetch-builds.mjs`) | `data/builds/<version>.json`, `data/builds/versions.json` | PaperMC Fill v3 API (`fill.papermc.io/v3/projects/paper`). Only the newest version group is refetched unless `--all`. |
| `npm run data:commits` (`scripts/extract-commits.mjs`) | `data/commits/<version>.json` | Joins builds with local clones of `PaperMC/Paper` and `PaperMC/Paper-archive` (pre hard fork history, up to 1.21.4) to classify commits as `api`, `server`, `upstream`, `build`, `meta`. Skips existing files unless `--force`/`--only`. |
| `npm run data:apidiff` (`scripts/api-diff.mjs`) | `data/apidiff/<version>.json` | japicmp 0.28.0 run on consecutive `paper-api` jars from `repo.papermc.io`. 1.16.5 is the oldest jar there, so diffs start at 1.17. Skips existing files unless `--force`/`--only`. |

Facts learned the hard way:

- Fill v3 is the only live downloads API; v2 (`api.papermc.io/v2`) is sunset.
- Post-26.1 API jars are published as `paper-api:<version>.build.<n>-<channel>`, not `-SNAPSHOT`.
  Pre-26 versions use `<version>-R0.1-SNAPSHOT`; 1.16.5 lives under `com.destroystokyo.paper`.
- Commits for builds before the hard fork (1.21.4 build ~?) are only in `PaperMC/Paper-archive`
  and change `patches/api/*.patch` files rather than Java sources.
- fast-xml-parser refuses an XML tag named `constructor`; `api-diff.mjs` renames it to `ctor`.
- Clones and jars go in `~/.cache/laminate` (not `/tmp`, which is RAM-backed on the build host).
