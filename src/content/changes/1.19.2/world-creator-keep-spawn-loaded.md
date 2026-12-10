---
title: "WorldCreator#keepSpawnLoaded returns the WorldCreator again, for chaining"
summary: "keepSpawnLoaded(TriState) returned void in Paper 1.19 and 1.19.1, which broke builder chains; it now returns WorldCreator, and old compiled plugins are rewritten to keep working."
version: "1.19.2"
build: 156
date: 2022-09-20
type: changed
breaking: false
areas: [world]
classes:
  - org.bukkit.WorldCreator
prs: [8371]
commits: ["dbc2d60ce0"]
---

## What changed
Every other `WorldCreator` setter returns the creator so calls can be chained. Paper's
`keepSpawnLoaded(TriState)` returned `void` (issue #8321).

## Before
```java
WorldCreator creator = new WorldCreator("arena");
creator.keepSpawnLoaded(TriState.FALSE);   // could not be chained
creator.environment(World.Environment.NORMAL);
```

## Now
`public WorldCreator keepSpawnLoaded(TriState keepSpawnLoaded)` returns `this`. The server also
rewrites calls to the old `void` signature in plugin bytecode when it loads the plugin, so plugins
compiled against 1.19 or 1.19.1 keep working.

## How to use
```java
World arena = new WorldCreator("arena")
        .environment(World.Environment.NORMAL)
        .keepSpawnLoaded(TriState.FALSE)
        .createWorld();
```
