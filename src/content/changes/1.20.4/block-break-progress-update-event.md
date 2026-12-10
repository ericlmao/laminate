---
title: "You can now track block breaking progress"
summary: "BlockBreakProgressUpdateEvent fires whenever the crack stage of a block being broken changes, with the progress from 0.0 to 1.0 and the entity breaking it."
version: "1.20.4"
build: 474
date: 2024-04-06
type: added
breaking: false
areas: [events, blocks]
classes:
  - io.papermc.paper.event.block.BlockBreakProgressUpdateEvent
prs: [10300]
commits: ["3d31e45e7e"]
---

## What changed
The server sends the crack animation for blocks being mined. Paper fires an event each time that
progress changes.

## Before
Only the start (`BlockDamageEvent`), abort (`BlockDamageAbortEvent`) and end (`BlockBreakEvent`) of
mining were visible.

## Now
`io.papermc.paper.event.block.BlockBreakProgressUpdateEvent` (not cancellable):
- `float getProgress()`: 0.0 (no damage) to 1.0 (most damaged).
- `Entity getEntity()`: the entity breaking the block.
- `getBlock()` from `BlockEvent`.

## How to use
```java
@EventHandler
public void onProgress(BlockBreakProgressUpdateEvent event) {
    if (event.getEntity() instanceof Player player) {
        player.sendActionBar(Component.text(Math.round(event.getProgress() * 100) + "%"));
    }
}
```
