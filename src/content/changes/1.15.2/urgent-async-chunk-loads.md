---
title: "Async chunk loads can now be requested with urgent priority"
summary: "World#getChunkAtAsyncUrgently(...) and the new getChunkAtAsync(int, int, boolean gen, boolean urgent) load chunks asynchronously at high priority; async teleports use it."
version: "1.15.2"
build: 270
date: 2020-05-10
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.World
  - org.bukkit.entity.Entity
commits: ["e5f6489602"]
---

## What changed

Paper's async chunk loading queues requests by priority. Normal `getChunkAtAsync` calls let the
server pace loads. When a player is waiting (for example a teleport), you can now ask for the
chunk to be loaded ahead of other work.

## Now

```java
// org.bukkit.World
CompletableFuture<Chunk> getChunkAtAsync(int x, int z, boolean gen, boolean urgent); // new abstract method
default CompletableFuture<Chunk> getChunkAtAsyncUrgently(Location loc);
default CompletableFuture<Chunk> getChunkAtAsyncUrgently(Location loc, boolean gen);
default CompletableFuture<Chunk> getChunkAtAsyncUrgently(Block block);
default CompletableFuture<Chunk> getChunkAtAsyncUrgently(Block block, boolean gen);
default CompletableFuture<Chunk> getChunkAtAsyncUrgently(int x, int z);
```

`getChunkAtAsync(int x, int z, boolean gen)` is now a default method calling the new one with
`urgent = false`. The futures complete on the main server thread.

`Entity#teleportAsync(Location, TeleportCause)` now uses `getChunkAtAsyncUrgently` and completes
its future exceptionally if the chunk load fails, instead of never completing.

## How to use

```java
Location target = warp.getLocation();
target.getWorld().getChunkAtAsyncUrgently(target).thenAccept(chunk -> {
    player.teleport(target);
});
```
