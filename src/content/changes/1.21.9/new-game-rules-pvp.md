---
title: "PvP and other per-world toggles are now game rules"
summary: "1.21.9 adds the PVP, SPAWN_MONSTERS, ALLOW_ENTERING_NETHER_USING_PORTALS, COMMAND_BLOCKS_ENABLED and SPAWNER_BLOCKS_ENABLED game rules; World#getPVP and World#setPVP are deprecated in favour of GameRule.PVP."
version: "1.21.9"
build: 1
date: 2025-09-17
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.GameRule
  - org.bukkit.World
  - org.bukkit.Server
prs: []
commits: ["7e706369b4"]
---

## What changed
Several settings that used to live in `server.properties` became vanilla game rules in 1.21.9,
so they can now differ per world. Paper added the matching `GameRule` constants.

## Now
New `GameRule<Boolean>` constants:
- `GameRule.PVP` (`pvp`): whether players can damage each other.
- `GameRule.SPAWN_MONSTERS` (`spawnMonsters`): whether monsters spawn naturally.
- `GameRule.ALLOW_ENTERING_NETHER_USING_PORTALS` (`allowEnteringNetherUsingPortals`).
  This is separate from `Server#getAllowNether()`.
- `GameRule.COMMAND_BLOCKS_ENABLED` (`commandBlocksEnabled`).
- `GameRule.SPAWNER_BLOCKS_ENABLED` (`spawnerBlocksEnabled`).

`World#getPVP()` and `World#setPVP(boolean)` are `@Deprecated(since = "1.21.9")` and point to
`GameRule.PVP`. `GameRule.SPAWN_CHUNK_RADIUS` was removed (see
[Spawn chunks no longer exist](/laminate/changes/1.21.9/spawn-chunks-removed/)).

## How to use
```java
World arena = Bukkit.getWorld("arena");
arena.setGameRule(GameRule.PVP, true);
arena.setGameRule(GameRule.SPAWN_MONSTERS, false);
```

## Migration
Replace `world.setPVP(x)` with `world.setGameRule(GameRule.PVP, x)`. In 1.21.11 these
constants move again, to `GameRules.PVP` and friends (see
[Game rules are now a registry](/laminate/changes/1.21.11/game-rule-registry/)).
