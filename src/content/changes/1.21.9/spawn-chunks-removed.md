---
title: "Spawn chunks no longer exist, so the keep-spawn-loaded API does nothing"
summary: "Vanilla 1.21.9 removed always-loaded spawn chunks: GameRule.SPAWN_CHUNK_RADIUS and WorldCreator#keepSpawnInMemory were removed, and World#setKeepSpawnInMemory and WorldCreator#keepSpawnLoaded are now no-ops deprecated for removal."
version: "1.21.9"
build: 1
date: 2025-09-17
type: removed
breaking: true
areas: [world]
classes:
  - org.bukkit.World
  - org.bukkit.WorldCreator
  - org.bukkit.GameRule
prs: []
commits: ["7e706369b4"]
---

## What changed
Minecraft 1.21.9 dropped the concept of spawn chunks that stay loaded around world spawn. The
`spawnChunkRadius` game rule is gone, and the Paper/Bukkit API that controlled spawn chunk
loading no longer has anything to control.

## Before
```java
world.setKeepSpawnInMemory(false);
world.setGameRule(GameRule.SPAWN_CHUNK_RADIUS, 0);
new WorldCreator("arena").keepSpawnInMemory(false);
new WorldCreator("arena").keepSpawnLoaded(TriState.FALSE);
```

## Now
- `GameRule.SPAWN_CHUNK_RADIUS`: **removed** (compile error).
- `WorldCreator#keepSpawnInMemory(boolean)` and `WorldCreator#keepSpawnInMemory()`: **removed**
  (they were already deprecated for removal).
- `World#getKeepSpawnInMemory()` / `setKeepSpawnInMemory(boolean)`: now default methods that
  return `false` / do nothing, `@Deprecated(since = "1.20.5", forRemoval = true)`.
- `WorldCreator#keepSpawnLoaded()` / `keepSpawnLoaded(TriState)`: return `TriState.FALSE` / do
  nothing, `@Deprecated(since = "1.21.9", forRemoval = true)`.

## Migration
Delete these calls. If you need chunks to stay loaded, add a plugin chunk ticket with
`Chunk#addPluginChunkTicket(Plugin)` (or `World#addPluginChunkTicket(int, int, Plugin)`) for the
chunks you need.
