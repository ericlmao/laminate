---
title: "Falling blocks can change their block data and carry tile entity data"
summary: "FallingBlock#setBlockData, getBlockState and setBlockState let you change what a falling block is, including tile entity contents placed on landing; spawnFallingBlock is superseded by spawn + setBlockData."
version: "1.20.2"
build: 237
date: 2023-10-14
type: added
breaking: false
areas: [entities, blocks]
classes:
  - org.bukkit.entity.FallingBlock
  - org.bukkit.World
prs: [9829]
commits: ["3e1c5e3eb0"]
---

## What changed
A falling block entity remembers the block it will place, plus any block entity NBT (for example
a chest's contents). Paper exposes both for reading and writing.

## Before
`FallingBlock#getBlockData()` was read-only. The only way to choose the block was
`World#spawnFallingBlock(Location, BlockData)`, and tile entity data could not be set at all.

## Now
- `void FallingBlock#setBlockData(BlockData)`: changes the block; clears any stored block entity
  data.
- `BlockState FallingBlock#getBlockState()`: the block plus its block entity data that will be
  applied when it lands.
- `void FallingBlock#setBlockState(BlockState)`: sets block data and block entity data together.
- `World#spawnFallingBlock(Location, BlockData)` is marked `@ApiStatus.Obsolete`, and the
  `MaterialData` and magic-value overloads point to `spawn(Location, FallingBlock.class, Consumer)`
  plus `setBlockData`.

## How to use
```java
Chest template = (Chest) chestBlock.getState();
world.spawn(location, FallingBlock.class, falling -> {
    falling.setBlockState(template); // lands as a chest with the same items
    falling.setDropItem(false);
});
```
