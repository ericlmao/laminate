---
title: "Chunks can now be force-loaded through the API"
summary: "Chunk#isForceLoaded / setForceLoaded and World#isChunkForceLoaded expose Minecraft 1.13.1's force-loaded chunks."
version: "1.13.1"
build: 210
date: 2018-09-03
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.Chunk
  - org.bukkit.World
prs: [1387]
commits: ["b55b3af9e1"]
---

## What changed
Minecraft 1.13.1 added force-loaded chunks (the `/forceload` command). Paper exposes them:

- `Chunk#isForceLoaded()` / `Chunk#setForceLoaded(boolean)`
- `World#isChunkForceLoaded(int x, int z)`: only returns `true` if the chunk is also generated.

## Before
Plugins kept chunks loaded by cancelling `ChunkUnloadEvent`.

## Now
```java
// org.bukkit.Chunk
boolean isForceLoaded();
void setForceLoaded(boolean force);

// org.bukkit.World
boolean isChunkForceLoaded(int x, int z);
```

## How to use
```java
Chunk spawnChunk = world.getSpawnLocation().getChunk();
spawnChunk.setForceLoaded(true);
```
