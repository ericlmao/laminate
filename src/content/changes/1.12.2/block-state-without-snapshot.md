---
title: "You can now get a live BlockState instead of a snapshot"
summary: "Block#getState(boolean useSnapshot) can skip copying the tile entity, so reading a chest or sign is cheaper and changes act on the real block."
version: "1.12.2"
build: 1263
date: 2017-11-24
type: added
breaking: false
areas: [blocks, world]
classes:
  - org.bukkit.block.Block
prs: []
commits: ["79f57aa18c", "f31eb87d39"]
---

## What changed
`Block#getState()` always creates a snapshot: for tile entities (chests, signs, spawners...) the server
copies the whole tile entity. `Block#getState(false)` returns a state backed by the real tile entity
instead ("operate on real block data").

## Before
Every `getState()` on a container copied its contents, which is expensive when scanning many blocks,
and changes only applied after `update()`.

## Now
```java
BlockState getState(boolean useSnapshot);
```
`useSnapshot`: "if this block is a TE, should we create a fully copy of the TileEntity".

## How to use
```java
Block block = location.getBlock();
BlockState state = block.getState(false); // no tile entity copy
if (state instanceof Sign) {
    String firstLine = ((Sign) state).getLine(0);
}
```
Use non-snapshot states only on the main thread and only while the chunk stays loaded.
