---
title: "You can now choose which world players respawn in"
summary: "Server#getRespawnWorld and Server#setRespawnWorld(World) expose the vanilla 1.21.9 setting that decides which dimension new and respawning players without a bed are sent to."
version: "1.21.9"
build: 1
date: 2025-09-17
type: added
breaking: false
areas: [world, players]
classes:
  - org.bukkit.Server
  - org.bukkit.World
prs: []
commits: ["0a2881674e"]
---

## What changed
Since 1.21.9 vanilla stores the default respawn point as a dimension plus position, so it no
longer has to be in the overworld. Paper exposes the dimension part on `Server`.

## Before
The default spawn was always the spawn location of the main (first) world. Plugins that wanted
a different spawn world had to teleport players after join or respawn.

## Now
- `World Server#getRespawnWorld()`: the world players respawn in.
- `void Server#setRespawnWorld(World world)`: change it.

`World#getSpawnLocation()` / `World#setSpawnLocation(...)` still set the position inside a world;
their javadoc now links to these methods. New players also start at the spawn location of the
respawn world (see `AsyncPlayerSpawnLocationEvent`).

## How to use
```java
World hub = Bukkit.getWorld("hub");
if (hub != null) {
    Bukkit.getServer().setRespawnWorld(hub);
    hub.setSpawnLocation(new Location(hub, 0.5, 80, 0.5));
}
```
