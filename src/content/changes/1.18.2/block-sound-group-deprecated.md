---
title: "Paper's BlockSoundGroup is deprecated in favour of Bukkit's SoundGroup"
summary: "Block#getSoundGroup() and com.destroystokyo.paper.block.BlockSoundGroup are deprecated for removal; use Block#getBlockSoundGroup(), which returns org.bukkit.SoundGroup."
version: "1.18.2"
build: 317
date: 2022-04-30
type: deprecated
breaking: false
areas: [blocks, sound]
classes:
  - com.destroystokyo.paper.block.BlockSoundGroup
  - org.bukkit.block.Block
  - org.bukkit.SoundGroup
prs: [7509]
commits: ["e5da93a608"]
---

## What changed
Paper added `Block#getSoundGroup()` returning its own `BlockSoundGroup` before Bukkit had a sound
group API. Bukkit's `org.bukkit.SoundGroup` (from `BlockData#getSoundGroup()`) covers the same data,
so Paper deprecated its duplicate:

- `com.destroystokyo.paper.block.BlockSoundGroup` and all its getters are
  `@Deprecated(forRemoval = true)`.
- `Block#getSoundGroup()` is deprecated for removal.
- New `@NotNull SoundGroup Block#getBlockSoundGroup()`.

## Before
```java
Sound breakSound = block.getSoundGroup().getBreakSound(); // Paper BlockSoundGroup
```

## Now
```java
Sound breakSound = block.getBlockSoundGroup().getBreakSound(); // org.bukkit.SoundGroup
```

## Migration
Replace `getSoundGroup()` with `getBlockSoundGroup()`. `SoundGroup` additionally exposes
`getVolume()` and `getPitch()`.
