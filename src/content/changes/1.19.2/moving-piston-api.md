---
title: "Inspect blocks while a piston is moving them"
summary: "The moving_piston block entity is exposed as io.papermc.paper.block.MovingPiston, with the block being moved, its direction, and whether it is extending or is the piston head."
version: "1.19.2"
build: 230
date: 2022-10-23
type: added
breaking: false
areas: [blocks]
classes:
  - io.papermc.paper.block.MovingPiston
prs: [7019]
commits: ["6665076342"]
---

## What changed
While a piston pushes or pulls, the moving blocks are temporarily `Material.MOVING_PISTON` with a
block entity that remembers what is moving. Bukkit had no block state type for it.

## Now
`io.papermc.paper.block.MovingPiston extends TileState`:
- `BlockData getMovingBlock()`: the block being moved
- `BlockFace getDirection()`: the direction of the push or pull
- `boolean isExtending()`: `false` while retracting
- `boolean isPistonHead()`: whether this is the main piston head of the original piston

## How to use
```java
if (block.getType() == Material.MOVING_PISTON && block.getState() instanceof MovingPiston moving) {
    player.sendMessage("A " + moving.getMovingBlock().getMaterial() + " is moving "
            + moving.getDirection());
}
```
