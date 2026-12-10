---
title: "Async chunk API reworked around CompletableFuture, plus Entity#teleportAsync"
summary: "World#getChunkAtAsync now returns CompletableFuture<Chunk>, accepts Consumer<Chunk> callbacks and a generate flag, and Entity#teleportAsync loads the target chunk before teleporting."
version: "1.13.1"
build: 277
date: 2018-09-21
type: changed
breaking: false
areas: [world, entities, scheduler]
classes:
  - org.bukkit.World
  - org.bukkit.entity.Entity
  - org.bukkit.Chunk
prs: []
commits: ["7438edc9a1"]
---

## What changed
`7438edc9a1` replaced the callback-only async chunk API with a new patch ("Async Chunks API"):

- `World#getChunkAtAsync(int x, int z, boolean gen)` returns a `CompletableFuture<Chunk>`. Overloads take
  a `Location` or `Block`, with or without the `gen` flag (whether to generate a missing chunk).
- `Consumer<Chunk>` overloads replace `ChunkLoadCallback`, which is now deprecated and itself extends
  `Consumer<Chunk>`.
- `Entity#teleportAsync(Location)` and `teleportAsync(Location, TeleportCause)` load (or generate) the
  target chunk first and then teleport, returning a `CompletableFuture<Boolean>` with the teleport result.
- `Chunk.getChunkKey(int x, int z)` and `Chunk.getChunkKey(Location)` are static helpers for the
  [chunk key](/laminate/changes/1.12.2/block-and-chunk-keys/) format.

The commit message is explicit about the state on this line: "Until Async Chunks merges, these API's
are still synchronous, but this commit will allow plugins to start using the API's". Futures and
callbacks complete on the main thread.

## Before
```java
world.getChunkAtAsync(x, z, new World.ChunkLoadCallback() {
    @Override
    public void onLoad(Chunk chunk) { /* ... */ }
});
```

## Now
```java
// org.bukkit.World
CompletableFuture<Chunk> getChunkAtAsync(int x, int z, boolean gen);
default CompletableFuture<Chunk> getChunkAtAsync(int x, int z);
default CompletableFuture<Chunk> getChunkAtAsync(Location loc);
default CompletableFuture<Chunk> getChunkAtAsync(Location loc, boolean gen);
default CompletableFuture<Chunk> getChunkAtAsync(Block block);
default CompletableFuture<Chunk> getChunkAtAsync(Block block, boolean gen);
default void getChunkAtAsync(int x, int z, Consumer<Chunk> cb);
default void getChunkAtAsync(int x, int z, boolean gen, Consumer<Chunk> cb);
default void getChunkAtAsync(Location loc, Consumer<Chunk> cb);
default void getChunkAtAsync(Location loc, boolean gen, Consumer<Chunk> cb);
default void getChunkAtAsync(Block block, Consumer<Chunk> cb);
default void getChunkAtAsync(Block block, boolean gen, Consumer<Chunk> cb);

// org.bukkit.entity.Entity
default CompletableFuture<Boolean> teleportAsync(Location loc);
default CompletableFuture<Boolean> teleportAsync(Location loc, TeleportCause cause);
```

## How to use
```java
player.teleportAsync(warp.getLocation()).thenAccept(success -> {
    if (!success) {
        player.sendMessage("Teleport failed.");
    }
});

world.getChunkAtAsync(x, z, false).thenAccept(chunk -> {
    if (chunk != null) {
        countEntities(chunk);
    }
});
```

## Migration
`ChunkLoadCallback`-based calls still compile (deprecated). Prefer the `CompletableFuture` or
`Consumer<Chunk>` overloads. `e5f0d0f5dc` (1.13.2) fixed the `Location` overloads, which truncated
instead of flooring the X coordinate and so picked the wrong chunk for negative fractional X values.
