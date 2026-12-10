---
title: "World#regenerateChunk works again"
summary: "Paper implemented World#regenerateChunk(int, int), which had not worked since Minecraft 1.14, and updated its javadoc to say neighbouring chunks may also change."
version: "1.18.1"
build: 187
date: 2022-02-05
type: fixed
breaking: false
areas: [world]
classes:
  - org.bukkit.World
prs: [7425]
commits: ["0cc2503b88"]
---

## What changed
`World#regenerateChunk(int x, int z)` regenerates a chunk with the world generator. Upstream had no
working implementation since the 1.14 world generation rewrite (tracked in Paper issue #2551). Paper
1.18.1 implements it on the server side.

The javadoc warning "Use of this method should be avoided as it is known to produce buggy results"
was replaced with: the chunk may not be identical to before, because terrain decoration can span
chunks, and "It may or may not change blocks in the adjacent chunks as well."

## Before
Resetting a chunk required deleting region data while the world was unloaded, or copying blocks from
a template world.

## Now
```java
boolean regenerateChunk(int x, int z);
```

## How to use
```java
// Reset the chunk a player is standing in (e.g. a resource world plot)
Chunk chunk = player.getLocation().getChunk();
player.getWorld().regenerateChunk(chunk.getX(), chunk.getZ());
```
