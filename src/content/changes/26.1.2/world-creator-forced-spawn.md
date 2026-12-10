---
title: "WorldCreator can now set the spawn point up front, skipping spawn search on creation"
summary: "WorldCreator#forcedSpawnPosition(Position, yaw, pitch) sets a world's spawn when it is created, without loading chunks to search for a spawn location; it also disables the bonus chest."
version: "26.1.2"
build: 40
date: 2026-04-25
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.WorldCreator
prs: [13407]
commits: ["a8c05a35c2"]
---

## What changed
When a world is created, the server searches for a suitable spawn location, which loads and
generates chunks. For plugin worlds (minigames, void worlds) the spawn is usually known already.
`WorldCreator` can now force it.

## Before
The spawn was always computed by vanilla or by `ChunkGenerator#getFixedSpawnLocation`, and moved
afterwards with `World#setSpawnLocation`.

## Now
- `WorldCreator forcedSpawnPosition(Position position, float yaw, float pitch)`: overrides vanilla
  and custom generator behaviour without loading chunks. When a forced spawn is set, the bonus chest
  is not generated.
- `WorldCreator clearForcedSpawnPosition()`: back to normal spawn selection.
- `@Nullable Position forcedSpawnPosition()`, `@Nullable Float forcedSpawnYaw()`,
  `@Nullable Float forcedSpawnPitch()`: the configured values, or `null` for vanilla behaviour.

## How to use
```java
World lobby = new WorldCreator(new NamespacedKey(plugin, "lobby"))
    .generator(new VoidGenerator()) // your own ChunkGenerator
    .forcedSpawnPosition(Position.fine(0.5, 64, 0.5), 180f, 0f)
    .createWorld();
```
