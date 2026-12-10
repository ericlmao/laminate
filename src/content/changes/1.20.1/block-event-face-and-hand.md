---
title: "BlockDamageEvent exposes the clicked face and BlockCanBuildEvent the hand"
summary: "BlockDamageEvent#getBlockFace returns the face the player started mining, and BlockCanBuildEvent#getHand returns the hand that placed the block."
version: "1.20.1"
build: 148
date: 2023-08-22
type: added
breaking: false
areas: [events, blocks]
classes:
  - org.bukkit.event.block.BlockDamageEvent
  - org.bukkit.event.block.BlockCanBuildEvent
prs: [9632, 9636]
commits: ["b29ecd4c22", "6f30f08b20", "9cbad8ebbf"]
---

## What changed
Two block events gained information the server already had.

## Before
- `BlockDamageEvent` (start of mining) did not say which side of the block was hit. Area-mining
  tools had to ray trace the player's view again.
- `BlockCanBuildEvent` did not say whether the block came from the main or the off hand.

## Now
- `BlockFace BlockDamageEvent#getBlockFace()`: the clicked face.
- `EquipmentSlot BlockCanBuildEvent#getHand()`: `HAND` or `OFF_HAND`.

The new constructors are internal. The old constructors are deprecated: `BlockCanBuildEvent`'s old
constructor assumes `HAND`, and the old `BlockDamageEvent` constructor (re-added for plugins that
construct the event) is `@Deprecated(forRemoval = true)`; calling `getBlockFace()` on an event
created with it throws `IllegalStateException`.

## How to use
```java
@EventHandler
public void onStartMining(BlockDamageEvent event) {
    if (isHammer(event.getItemInHand())) {
        BlockFace face = event.getBlockFace();
        // mine a 3x3 area perpendicular to face
    }
}
```
