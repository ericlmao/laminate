---
title: "BlockDestroyEvent and BlockBreakBlockEvent now carry experience"
summary: "BlockDestroyEvent and BlockBreakBlockEvent now extend BlockExpEvent, and BlockDestroyEvent gained a configurable break effect block. Despite the PR description, plain Block#breakNaturally() still drops no experience."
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
change it. Internally the server also rewired how experience is dropped when a block's drops are
spawned, so that XP is dropped by default and callers that drop a custom amount can turn it off.

## Before
These events extended `BlockEvent`, without any experience information.

## Now
- `BlockDestroyEvent extends BlockExpEvent`: `getExpToDrop()` / `setExpToDrop(int)`.
- `BlockDestroyEvent#getEffectBlock()` / `setEffectBlock(BlockData)`: the block data whose break
  particles and sound are played (#8067; the value was not set correctly until #10131).
- `BlockBreakBlockEvent extends BlockExpEvent`: `getExpToDrop()` / `setExpToDrop(int)`.
- `Block#breakNaturally()`: the PR description says it now drops experience, but the code does not.
  `breakNaturally()` calls `breakNaturally(null)`, which calls `breakNaturally(tool, false)`, which
  passes `dropExperience = false`, and the server now spawns the drops with experience turned off
  and pops XP only when `dropExperience` is `true`. To drop XP, use the overloads with
  `boolean dropExperience`, which exist since 1.19.3 (#7379).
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
Listeners are unaffected; only code that constructs `BlockDestroyEvent` must pass the new arguments.
If you want XP from `breakNaturally`, call `breakNaturally(triggerEffect, true)` or
`breakNaturally(tool, triggerEffect, true)` instead of dropping orbs yourself.
