---
title: "You can now check whether a chunk is generated, partly generated or outdated without loading it"
summary: "World#getChunkGenerationState(x, z) and getChunkGenerationStateAsync(x, z) return a ChunkGenerationState (NOT_GENERATED, PARTIAL, OUTDATED, GENERATED) read from the chunk data."
version: "26.3"
build: 185
date: 2026-10-14
type: added
breaking: false
areas: [world]
classes:
  - io.papermc.paper.world.chunk.ChunkGenerationState
  - org.bukkit.World
prs: [14373]
commits: ["4738ffe335"]
---

## What changed
`World#isChunkGenerated(x, z)` only answers yes or no. Pre-generation tools, world border
trimmers and map renderers also need to know whether a chunk was only partly generated or still
needs a data upgrade, which would change it on load.

## Now
- `ChunkGenerationState getChunkGenerationState(int x, int z)`: blocks until the state is known;
  may read from disk.
- `CompletableFuture<ChunkGenerationState> getChunkGenerationStateAsync(int x, int z)`: completes
  on an unspecified thread; completes exceptionally if the data cannot be read or was saved by a
  newer game version (the blocking variant throws in those cases).

`io.papermc.paper.world.chunk.ChunkGenerationState`:

| Value | Meaning |
| --- | --- |
| `NOT_GENERATED` | Not loaded and no saved data. |
| `PARTIAL` | Generation started but did not finish; loading completes it. |
| `OUTDATED` | Saved data needs an upgrade (older version or pending world height change); loading modifies it. Generation progress is unknown. |
| `GENERATED` | Fully generated and up to date. |

The result is a snapshot and may be stale by the time you use it. If the main thread would block
on the result anyway, the javadoc recommends the blocking method, which reads at a priority
suited to blocking.

## How to use
```java
world.getChunkGenerationStateAsync(chunkX, chunkZ).thenAccept(state -> {
    if (state != ChunkGenerationState.GENERATED) {
        Bukkit.getScheduler().runTask(plugin, () ->
            sender.sendMessage("Chunk " + chunkX + "," + chunkZ + " is " + state));
    }
});
```
