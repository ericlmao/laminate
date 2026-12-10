---
title: "Block#breakNaturally can drop experience"
summary: "New breakNaturally(boolean triggerEffect, boolean dropExperience) overloads break a block like a player would and optionally drop the experience the block gives (ores, sculk)."
version: "1.19.3"
build: 331
date: 2022-12-15
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Block
prs: [7379]
commits: ["66437d059f"]
---

## What changed
Breaking an ore with `breakNaturally` dropped its items but never the experience orbs a player gets.

## Now
- `boolean breakNaturally(boolean triggerEffect, boolean dropExperience)`
- `boolean breakNaturally(ItemStack tool, boolean triggerEffect, boolean dropExperience)`

`triggerEffect` plays the break particles and sound. `dropExperience` drops experience if the block
normally does. The existing `breakNaturally(boolean)` and `breakNaturally(ItemStack, boolean)` are
now default methods that pass `dropExperience = false`.

## How to use
```java
// A vein-miner that behaves like mining each block by hand.
ItemStack tool = player.getInventory().getItemInMainHand();
for (Block ore : vein) {
    ore.breakNaturally(tool, true, true);
}
```
