---
title: "WorldCreator can decide whether a new world keeps its spawn loaded"
summary: "WorldCreator#keepSpawnLoaded(TriState) overrides the server's keep-spawn-loaded setting for the world being created."
version: "1.18.2"
build: 297
date: 2022-04-20
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.WorldCreator
prs: [7673, 8371]
commits: ["4ecc338e09", "fc9ee65a32"]
---

## What changed
Whether a world keeps its spawn area loaded could only be changed on the `World` after it was created
(`World#setKeepSpawnInMemory`). `WorldCreator` can now set it up front:

```java
@NotNull TriState keepSpawnLoaded();
@NotNull WorldCreator keepSpawnLoaded(@NotNull TriState keepSpawnLoaded);
```
`TriState.NOT_SET` (the default) uses the server's configuration; `TRUE` or `FALSE` override it.

The setter first returned `void`; build 388 (#8371, fixes #8321) changed it to return the
`WorldCreator` so it can be chained. The server rewrites calls from plugins compiled against the
`void` signature at load time, so they keep working.

## How to use
```java
World arena = new WorldCreator("arena_" + id)
        .environment(World.Environment.NORMAL)
        .keepSpawnLoaded(TriState.FALSE)
        .createWorld();
```
