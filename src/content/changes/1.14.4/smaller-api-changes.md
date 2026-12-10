---
title: "Smaller API changes in 1.14.4"
summary: "Chunk.getChunkKey(Location) now returns the right chunk, the custom generator error names the generator class, PlayerInteractAtEntityEvent documents armor stands, and /version keeps checking for updates."
version: "1.14.4"
build: 135
date: 2019-07-20
type: fixed
breaking: false
areas: [world, events, commands, misc]
classes:
  - org.bukkit.Chunk
  - org.bukkit.generator.ChunkGenerator
  - org.bukkit.event.player.PlayerInteractAtEntityEvent
  - org.bukkit.command.defaults.VersionCommand
prs: [2333, 2309, 2710]
commits: ["9fe63a1673", "edce53843c", "3398704d7f", "b499d0d840", "53c1345e48"]
roundup: true
---

## World

- `Chunk.getChunkKey(Location)` shifted the block coordinates left (`<< 4`) instead of right
  (`>> 4`), so it returned the key of a chunk 256 times further away. It now returns the key of
  the chunk that contains the location, matching `Chunk#getChunkKey()`. If you stored keys
  produced by the static method, they were wrong and need to be recomputed. (b499d0d840)
- When a plugin world generator does not implement `generateChunkData`, the
  `UnsupportedOperationException` now includes the generator's class name:
  `Custom generator is missing required method generateChunkData: com.example.MyGenerator`.
  (3398704d7f)

## Events

- `PlayerInteractAtEntityEvent` javadoc now states that interacting with an armor stand fires only
  this event, not its parent `PlayerInteractEntityEvent`. Listen to `PlayerInteractAtEntityEvent`
  to catch armor stand clicks. (edce53843c)

## Commands

- `/version` keeps running the normal update check. Upstream Spigot replaced it on 1.14.4 with a
  fixed "This is a final build for 1.14.4" message; Paper reverted that. (53c1345e48)

## Misc

- Update to Minecraft 1.14.4; the API patches were rebased onto the 1.14.4 Spigot API without
  Paper API signature changes. (9fe63a1673)
