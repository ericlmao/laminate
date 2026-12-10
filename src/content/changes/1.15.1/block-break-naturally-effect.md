---
title: "Block#breakNaturally can now play the break particles and sound"
summary: "New Block#breakNaturally(ItemStack tool, boolean triggerEffect) breaks a block with drops for the given tool and optionally plays the vanilla break effect."
version: "1.15.1"
build: 58
date: 2020-01-19
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Block
prs: [2819]
commits: ["617f6033e7"]
---

## What changed

`Block#breakNaturally(ItemStack)` drops the items a tool would get, but breaks the block silently.
The new overload adds the block break particles and sound.

## Before

```java
// play the effect yourself while the block still has its type, then break it
block.getWorld().playEffect(block.getLocation(), Effect.STEP_SOUND, block.getType());
block.breakNaturally(tool);
```

## Now

```java
boolean breakNaturally(@NotNull ItemStack tool, boolean triggerEffect);
```

Returns `true` if the block was destroyed.

## How to use

```java
// A "vein miner": break adjacent ores with the player's tool, with effects.
for (Block ore : connectedOres) {
    ore.breakNaturally(player.getInventory().getItemInMainHand(), true);
}
```
