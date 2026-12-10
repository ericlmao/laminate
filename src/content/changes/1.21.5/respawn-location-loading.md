---
title: "getRespawnLocation now behaves the same for online and offline players, with explicit chunk loading control"
summary: "OfflinePlayer#getRespawnLocation(boolean) lets you choose whether to load and validate the respawn block; Player#getRespawnLocation() validates by default and HumanEntity#getPotentialRespawnLocation is deprecated."
version: "1.21.5"
build: 43
date: 2025-04-29
type: changed
breaking: false
areas: [players]
classes:
  - org.bukkit.OfflinePlayer
  - org.bukkit.entity.Player
  - org.bukkit.entity.HumanEntity
prs: [11960]
commits: ["9e873f50d3"]
---

## What changed
The online and offline implementations of the respawn location getter returned different
results (one validated the bed or anchor, the other did not). A new overload makes the choice explicit.

## Now
- `OfflinePlayer#getRespawnLocation(boolean loadLocationAndValidate)`: with `true` the respawn
  block's chunk is loaded synchronously and the location is checked; with `false` the stored
  position is returned without loading.
- `OfflinePlayer#getRespawnLocation()` defaults to `getRespawnLocation(false)`.
- `Player#getRespawnLocation()` defaults to `getRespawnLocation(true)` (online players validate).
- `OfflinePlayer#getBedSpawnLocation()` is now a default method returning `getRespawnLocation()`.
- `HumanEntity#getPotentialRespawnLocation()` is deprecated because it ignores the respawn
  angle; use `getRespawnLocation(false)`.

## How to use
```java
// cheap lookup that never loads chunks, safe for leaderboards or offline players
Location stored = offlinePlayer.getRespawnLocation(false);

// exact, validated position (may load a chunk synchronously)
Location validated = player.getRespawnLocation(true);
```

## Migration
Replace `getPotentialRespawnLocation()` with `getRespawnLocation(false)`.
