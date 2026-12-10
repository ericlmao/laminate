---
title: "BlockDestroyEvent and BlockBreakBlockEvent carry experience; breakNaturally drops XP"
summary: "BlockDestroyEvent and BlockBreakBlockEvent now extend BlockExpEvent, BlockDestroyEvent gained a configurable break effect block, and Block#breakNaturally() now drops experience like a player break."
version: "1.20.4"
build: 374
date: 2024-01-04
type: changed
breaking: true
areas: [events, blocks]
classes:
  - com.destroystokyo.paper.event.block.BlockDestroyEvent
  - io.papermc.paper.event.block.BlockBreakBlockEvent
  - org.bukkit.block.Block
prs: [8067, 10131]
commits: ["19a620213f", "25a99b12e8"]
---

## What changed
Blocks destroyed by the world (`BlockDestroyEvent`, for example `/setblock ... destroy` or a block
losing its support) and blocks broken by other blocks (`BlockBreakBlockEvent`, for example pistons
and flowing water) can drop experience, such as an ore. Both events now say how much and let you
change it. The server also rewired how experience is dropped, so that XP is dropped by default and
can be disabled.

## Before
These events extended `BlockEvent`, without any experience information. `Block#breakNaturally()` did
not drop experience.

## Now
- `BlockDestroyEvent extends BlockExpEvent`: `getExpToDrop()` / `setExpToDrop(int)`.
- `BlockDestroyEvent#getEffectBlock()` / `setEffectBlock(BlockData)`: the block data whose break
  particles and sound are played (#8067; the value was not set correctly until #10131).
- `BlockBreakBlockEvent extends BlockExpEvent`: `getExpToDrop()` / `setExpToDrop(int)`.
- `Block#breakNaturally()` and related overloads now drop experience by default, as noted in the
  PR. The overloads with `boolean dropExperience` control it.
- The `BlockDestroyEvent` constructor now takes the effect block and the XP amount and is internal.

## How to use
```java
@EventHandler
public void onDestroy(BlockDestroyEvent event) {
    if (event.getBlock().getType() == Material.DIAMOND_ORE) {
        event.setExpToDrop(0);
    }
}

// Break without experience:
block.breakNaturally(true, false); // triggerEffect, dropExperience
```

## Migration
If your plugin calls `breakNaturally()` and drops its own experience orbs, you now drop experience
twice. Pass `dropExperience = false` or remove your own drop.
