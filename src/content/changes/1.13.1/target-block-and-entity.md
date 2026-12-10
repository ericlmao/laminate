---
title: "You can now ray trace the block or entity a living entity is looking at"
summary: "LivingEntity#getTargetBlock(int, FluidMode), getTargetBlockFace, getTargetBlockInfo, getTargetEntity and getTargetEntityInfo return what an entity is looking at, including the hit face and position."
version: "1.13.1"
build: 215
date: 2018-09-03
type: added
breaking: false
areas: [entities, players, blocks]
classes:
  - org.bukkit.entity.LivingEntity
  - com.destroystokyo.paper.block.TargetBlockInfo
  - com.destroystokyo.paper.entity.TargetEntityInfo
prs: [1410, 1467]
commits: ["997190c3e0", "b1b6a6c4e2"]
---

## What changed
- `997190c3e0` (PR #1410): `LivingEntity#getTargetBlock(int maxDistance)` and
  `getTargetBlock(int, TargetBlockInfo.FluidMode)`, `getTargetBlockFace(...)` and
  `getTargetBlockInfo(...)`. `TargetBlockInfo` holds the block and the face that was hit, and
  `getRelativeBlock()` gives the block next to that face (where a placed block would go). `FluidMode` is
  `NEVER`, `SOURCE_ONLY` or `ALWAYS`; the one-argument variants ignore fluids.
- `b1b6a6c4e2` (PR #1467): `getTargetEntity(int maxDistance)` / `getTargetEntity(int, boolean ignoreBlocks)`
  and `getTargetEntityInfo(...)`. `TargetEntityInfo` holds the entity and the hit position as a `Vector`.

All methods return `null` when nothing is targeted within `maxDistance`.

## Before
Bukkit's `getTargetBlock(Set<Material>, int)` walks block by block without face information, and
there was no entity equivalent; plugins wrote their own ray tracing.

## Now
```java
// org.bukkit.entity.LivingEntity
@Nullable default Block getTargetBlock(int maxDistance);
@Nullable Block getTargetBlock(int maxDistance, TargetBlockInfo.FluidMode fluidMode);
@Nullable default BlockFace getTargetBlockFace(int maxDistance);
@Nullable BlockFace getTargetBlockFace(int maxDistance, TargetBlockInfo.FluidMode fluidMode);
@Nullable default TargetBlockInfo getTargetBlockInfo(int maxDistance);
@Nullable TargetBlockInfo getTargetBlockInfo(int maxDistance, TargetBlockInfo.FluidMode fluidMode);
@Nullable default Entity getTargetEntity(int maxDistance);
@Nullable Entity getTargetEntity(int maxDistance, boolean ignoreBlocks);
@Nullable default TargetEntityInfo getTargetEntityInfo(int maxDistance);
@Nullable TargetEntityInfo getTargetEntityInfo(int maxDistance, boolean ignoreBlocks);
```

## How to use
```java
TargetBlockInfo info = player.getTargetBlockInfo(5);
if (info != null) {
    Block placeAt = info.getRelativeBlock();
    placeAt.setType(Material.GLASS);
}

Entity looked = player.getTargetEntity(30);
if (looked instanceof LivingEntity) {
    ((LivingEntity) looked).setGlowing(true);
}
```
