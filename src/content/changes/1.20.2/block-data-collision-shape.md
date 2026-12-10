---
title: "You can get a block's collision shape before placing it"
summary: "BlockData#getCollisionShape(Location) returns the VoxelShape a block data would have at a location, without the block being in the world."
version: "1.20.2"
build: 273
date: 2023-11-04
type: added
breaking: false
areas: [blocks, world]
classes:
  - org.bukkit.block.data.BlockData
prs: [9821]
commits: ["8a3980c60b"]
---

## What changed
`Block#getCollisionShape()` only works for a block that is already placed. Paper adds the same on
`BlockData`, using a location for shapes that depend on surroundings or position.

## Before
To know whether a block would fit (for example before placing a structure or a custom item's
block), you had to place it, read the shape and restore the old block.

## Now
`VoxelShape BlockData#getCollisionShape(Location location)`: the collision shape this block data
would have at the given location.

## How to use
```java
BlockData stairs = Material.OAK_STAIRS.createBlockData();
VoxelShape shape = stairs.getCollisionShape(target.getLocation());
// shapes are relative to the block's corner, so move the player's box into block space
BoundingBox playerBox = player.getBoundingBox().shift(-target.getX(), -target.getY(), -target.getZ());
boolean wouldCollide = shape.overlaps(playerBox);
```
