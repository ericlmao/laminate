---
title: "World#getChunkAtAsync is back on 1.13, but loads chunks synchronously"
summary: "The callback-based getChunkAtAsync methods were restored so plugins keep working, but on early 1.13 builds the chunk is loaded on the main thread and the callback always runs on the main thread."
version: "1.13"
build: 11
date: 2018-07-21
type: changed
breaking: false
areas: [world, scheduler]
classes:
  - org.bukkit.World
prs: []
commits: ["39ea0d21dc"]
---

## What changed
The 1.13 update dropped Paper's asynchronous chunk loading. `39ea0d21dc` restored the API anyway:
"We are still missing Async Chunk Loading, but plugins may be depending on this API, so it missing
blocks upgrading". The methods exist, but the chunk is loaded synchronously. The callback is always
executed on the main server thread.

## Now
```java
public static interface ChunkLoadCallback {
    public void onLoad(Chunk chunk);
}
public void getChunkAtAsync(int x, int z, ChunkLoadCallback cb);
public void getChunkAtAsync(Location location, ChunkLoadCallback cb);
public void getChunkAtAsync(Block block, ChunkLoadCallback cb);
```

## How to use
```java
world.getChunkAtAsync(x, z, chunk -> {
    // runs on the main thread
    spawnStructure(chunk);
});
```

## Migration
Code written against the 1.12 API compiles unchanged. Do not rely on the call being non-blocking on
1.13. The API was reworked around `CompletableFuture` in
[1.13.1](/laminate/changes/1.13.1/async-chunks-api/).
