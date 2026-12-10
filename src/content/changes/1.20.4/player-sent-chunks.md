---
title: "You can check which chunks have been sent to a player"
summary: "Player#getSentChunks, getSentChunkKeys and isChunkSent tell you which chunks the server has sent to a client, for example before sending fake blocks."
version: "1.20.4"
build: 490
date: 2024-04-20
type: added
breaking: false
areas: [players, world, network]
classes:
  - org.bukkit.entity.Player
prs: [10398]
commits: ["a033033b7a"]
---

## What changed
Fake block changes, block displays and other per-player visuals only work in chunks the client has
received. Paper exposes the server's record of sent chunks.

## Before
Plugins guessed from view distance and distance to the player, which breaks with Paper's chunk
send rate limits and when chunks are still loading.

## Now
- `Set<Chunk> Player#getSentChunks()` (experimental): an immutable copy.
- `Set<Long> Player#getSentChunkKeys()` (experimental): the same as chunk keys.
- `boolean Player#isChunkSent(Chunk chunk)` and `isChunkSent(long chunkKey)`.

The two set methods are experimental while the team decides whether they should return a copy or
an unmodifiable view.

## How to use
```java
Chunk chunk = location.getChunk();
if (player.isChunkSent(chunk)) {
    player.sendBlockChange(location, Material.GOLD_BLOCK.createBlockData());
} else {
    pending.add(location); // send when the chunk arrives
}
```
