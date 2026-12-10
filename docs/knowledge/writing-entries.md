# Writing Laminate entries

Laminate exists because Paper's own release notes skip API changes or describe them in one
vague line. Every entry here must be **clearer than the commit message it came from**, and it
must be correct.

## Files

| What | Path |
| --- | --- |
| One API change | `src/content/changes/<version>/<slug>.md` |
| A release overview | `src/content/releases/<version>.md` |
| Raw build + commit data (generated, do not hand-edit) | `data/builds/`, `data/commits/` |
| Mechanical API diff between releases (generated) | `data/apidiff/<version>.json` |

`<version>` is the **release** the change first shipped in: fold `-pre`, `-rc` builds into
the release they lead to (`1.21.9-pre2` → `1.21.9`, `26.4-rc-1` → `26.4`, `1.13-pre7` → `1.13`).
Slugs are short kebab-case, e.g. `player-give-item-api.md`.

## Change entry format

```markdown
---
title: "Entities can now look at positions and other entities"
summary: "Entity#lookAt was moved down from Player, so any entity (not just players) can be rotated to face a point or another entity."
version: "1.21.4"
build: 61                 # first Paper build containing it (from data/commits/<v>.json), optional
date: 2024-12-24          # commit date
type: added               # added | changed | deprecated | removed | fixed
breaking: false           # true if existing plugins can fail to compile or behave differently
areas: [entities]         # see vocabulary below, at least one
classes:                  # fully qualified, the main types touched
  - org.bukkit.entity.Entity
prs: [11775]
commits: [d568e175ee]     # 10-char SHAs
---

## What changed
One short paragraph in plain words. Why it matters to a plugin developer.

## Before
What you had to do (or could not do) previously. Code if useful.

## Now
The new behaviour or API, with exact signatures.

## How to use
```java
// a short, realistic, compiling example
```

## Migration
Only when something was renamed, deprecated, removed, or behaves differently.
```

Drop sections that would be empty (e.g. no `Migration` for a pure addition, no `Before` for a
brand new event where "there was no way to do this" is one sentence; say that in `What changed`).

### Area vocabulary

`blocks, items, data-components, entities, players, events, world, commands, registry,
inventory, text, scheduler, plugins, config, network, scoreboard, recipes, enchantments,
potions, sound, particles, advancements, persistence, datapacks, misc`

### Types

- `added`: new API (classes, methods, events).
- `changed`: existing API behaves or is shaped differently (signature change, new return type,
  event fired in more places, semantics change).
- `deprecated`: API marked `@Deprecated` (say what replaces it).
- `removed`: API deleted.
- `fixed`: a bug fix in API behaviour that plugin authors would notice.

Set `breaking: true` for removals, signature changes, and behaviour changes that can break a
working plugin.

## Roundups

Small, self-explanatory additions (a getter, one new enum constant, a javadoc fix) should not
get their own page, but they must not be dropped either. Put them in one roundup entry per
release: `src/content/changes/<version>/smaller-api-changes.md` with `roundup: true`,
`type: added` (or the dominant type), the union of `areas`, `classes`, `prs`, `commits`. Use a
list grouped by area, each line naming the exact member and what it does.

## Release overview format

```markdown
---
version: "1.21.4"
title: "Paper 1.21.4"
date: 2024-12-01          # first build date (data/builds/versions.json firstTime)
summary: "One or two sentences: the theme of this release for plugin developers."
highlights:               # 3 to 6 short bullet strings, most important first
  - "Paper hard fork: Paper no longer tracks Spigot, the API is now developed in-tree"
includes: ["1.21.4"]      # every Fill version folded into this page (pre/rc too)
---

Narrative overview (a few short sections): the big API changes with links to the entries
(`[title](/laminate/changes/<version>/<slug>/)`), breaking changes and how to migrate,
notable behaviour changes server owners and plugin authors should know about.
```

## Accuracy rules (non-negotiable)

1. Every class, method and signature you write must exist. Verify against the actual diff
   (`git show <sha>` in the Paper clone or Paper-archive clone) or the released jar
   (`javap -cp ~/.cache/laminate/jars/<version>.jar <fqcn>`).
2. Never guess behaviour. If the commit does not make the behaviour clear, describe only what
   the code shows.
3. Code examples use only API that exists in that version. Prefer realistic plugin code
   (listeners, commands) over pseudo code. Keep them short.
4. Credit is by PR number and commit; no author names in prose.
5. Write in plain, direct English. No marketing words ("powerful", "seamless", "exciting").
   Use present tense for what the API does now.
6. Internal links use the `/laminate/` base path.
