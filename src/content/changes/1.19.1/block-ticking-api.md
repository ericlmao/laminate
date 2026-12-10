---
title: "You can now force a block to tick or random tick"
summary: "Block#tick() runs the block's scheduled tick logic, Block#randomTick() runs its random tick, and BlockData#isRandomlyTicked() tells you whether the block random ticks naturally."
version: "1.19.1"
build: 109
date: 2022-08-03
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Block
  - org.bukkit.block.data.BlockData
prs: [7202]
commits: ["69950d5a6a"]
---

## What changed
Paper added direct access to the two kinds of block ticks.

## Before
To make a crop grow or sand fall on demand you had to change block data yourself or wait for the
game to tick the block.

## Now
- `void Block#tick()`: runs the block's normal (scheduled) tick, the one used for redstone
  components activating, sand falling and similar.
- `void Block#randomTick()`: runs the random tick (crop growth, leaf decay, ...). For some blocks it
  does the same as `tick()`.
- `boolean BlockData#isRandomlyTicked()`: whether this block state can be random-ticked naturally.
  The value can depend on the current state.

## How to use
```java
// A "growth wand": random-tick every crop around the player a few times.
for (Block block : nearbyBlocks(player.getLocation(), 3)) {
    if (Tag.CROPS.isTagged(block.getType()) && block.getBlockData().isRandomlyTicked()) {
        for (int i = 0; i < 5; i++) {
            block.randomTick();
        }
    }
}
```
(`nearbyBlocks` stands for your own helper that returns the blocks in a cube.)
