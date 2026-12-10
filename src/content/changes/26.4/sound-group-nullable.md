---
title: "Block sound group getters can now return null, and BlockSoundGroup is gone"
summary: "SoundGroup#getBreakSound and the other four sound getters are now @Nullable because some blocks have no sound; the long-deprecated BlockSoundGroup interface and Block#getSoundGroup() were removed."
version: "26.4"
build: 29
date: 2026-12-06
type: removed
breaking: true
areas: [blocks, sound]
classes:
  - org.bukkit.SoundGroup
  - org.bukkit.block.Block
  - com.destroystokyo.paper.block.BlockSoundGroup
commits: ["e53c6697fd", "7a49f39879", "2c63d3d0f9", "c3abe94033"]
---

## What changed
In Minecraft 26.4 a block sound type can leave individual sounds empty (fluid blocks are the
example given in the commit). Paper's `SoundGroup` getters therefore became `@Nullable`.
At the same time Paper removed `com.destroystokyo.paper.block.BlockSoundGroup` and the
`Block#getSoundGroup()` method that returned it; both had been deprecated for removal since
1.18.2.

## Before
```java
BlockSoundGroup group = block.getSoundGroup();   // deprecated Paper type
Sound step = block.getBlockSoundGroup().getStepSound(); // never null
```

## Now
```java
@NotNull SoundGroup getBlockSoundGroup();   // on Block, unchanged

// on SoundGroup
float getVolume();
float getPitch();
@Nullable Sound getBreakSound();
@Nullable Sound getStepSound();
@Nullable Sound getPlaceSound();
@Nullable Sound getHitSound();
@Nullable Sound getFallSound();
```

Plugins compiled against 26.3 or older are protected: the server reroutes their calls to these
five getters so that a missing sound comes back as the matching `Sound.BLOCK_STONE_*` constant
(`BLOCK_STONE_BREAK`, `BLOCK_STONE_STEP`, ...) instead of `null`. Plugins that declare
`api-version: 26.4` or newer get the raw nullable value.

## How to use
```java
Sound step = block.getBlockSoundGroup().getStepSound();
if (step != null) {
    block.getWorld().playSound(block.getLocation(), step, 1f, 1f);
}
```

## Migration
- Replace `block.getSoundGroup()` with `block.getBlockSoundGroup()`; the method names on
  `SoundGroup` are the same as on the removed `BlockSoundGroup`.
- When you raise your `api-version` to 26.4, add null checks around the five sound getters.
