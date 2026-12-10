---
title: "You can now read the break, step, place, hit and fall sounds of a block"
summary: "Block#getSoundGroup() returns a BlockSoundGroup with the Sound a block plays when broken, stepped on, placed, hit and fallen on."
version: "1.14.2"
build: 59
date: 2019-05-29
type: added
breaking: false
areas: [blocks, sound]
classes:
  - com.destroystokyo.paper.block.BlockSoundGroup
  - org.bukkit.block.Block
commits: ["87cc15d6e3"]
---

## What changed

Every block type has a sound group in vanilla (stone, wood, gravel, ...) that decides which sounds
it plays. Paper exposes it so plugins can play the correct sound when they break or place blocks
themselves, or fake block interactions.

## Before

There was no API for this. Plugins kept their own `Material` to `Sound` tables or used NMS.

## Now

```java
// org.bukkit.block.Block
@NotNull com.destroystokyo.paper.block.BlockSoundGroup getSoundGroup();

// com.destroystokyo.paper.block.BlockSoundGroup
@NotNull Sound getBreakSound();
@NotNull Sound getStepSound();
@NotNull Sound getPlaceSound();
@NotNull Sound getHitSound();
@NotNull Sound getFallSound();
```

## How to use

```java
// Break a block silently through the API, then play its real break sound.
Block block = event.getClickedBlock();
Sound breakSound = block.getSoundGroup().getBreakSound();
block.setType(Material.AIR);
block.getWorld().playSound(block.getLocation(), breakSound, 1.0f, 1.0f);
```
