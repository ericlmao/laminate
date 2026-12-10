---
title: "Block explosion damage now tells you which block exploded"
summary: "EntityDamageByBlockEvent#getDamagerBlockState returns a snapshot of the bed or respawn anchor that exploded, because the block itself is already gone when the event fires."
version: "1.20.1"
build: 72
date: 2023-07-12
type: added
breaking: false
areas: [events, blocks, entities]
classes:
  - org.bukkit.event.entity.EntityDamageByBlockEvent
  - org.bukkit.event.block.BlockExplodeEvent
prs: [9396]
commits: ["a3c760e6af"]
---

## What changed
When a bed explodes in the Nether or a respawn anchor explodes in the Overworld, the block is
removed before entities are damaged. `EntityDamageByBlockEvent#getDamager()` then points at an air
block. Paper now passes a snapshot of the exploded block along, matching what it already did for
`BlockExplodeEvent#getExplodedBlockState()`.

## Before
`event.getDamager()` returned the (already cleared) block, so there was no way to tell a bed
explosion from a respawn anchor explosion in the damage event.

## Now
- `BlockState EntityDamageByBlockEvent#getDamagerBlockState()`: a snapshot of the block that caused
  the damage, or null if the block was not changed before the event. The snapshot is not placed,
  so `BlockState#isPlaced()` is false.
- The constructors that take the extra `BlockState` are internal; the old constructors on
  `BlockExplodeEvent` are deprecated.

## How to use
```java
@EventHandler
public void onBlockDamage(EntityDamageByBlockEvent event) {
    BlockState source = event.getDamagerBlockState();
    if (source != null && source.getType() == Material.RESPAWN_ANCHOR) {
        event.setDamage(event.getDamage() * 0.5);
    }
}
```
