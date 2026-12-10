---
title: "ProtoWorld is deprecated; its methods moved to Bukkit's LimitedRegion"
summary: "Bukkit 1.17.1 added a populator API built on LimitedRegion. Paper moved its ProtoWorld helpers (block states, scheduled updates, centre chunk) onto LimitedRegion and deprecated ProtoWorld and ChunkGenerator#generateDecorations for removal."
version: "1.17.1"
build: 85
date: 2021-07-07
type: deprecated
breaking: false
areas: [world]
classes:
  - io.papermc.paper.world.generation.ProtoWorld
  - org.bukkit.generator.LimitedRegion
  - org.bukkit.generator.BlockPopulator
  - org.bukkit.generator.ChunkGenerator
prs: [5929, 6486]
commits: ["b5be382d00", "be269d1cf0"]
---

## What changed
Early in 1.17.1 `ProtoWorld` gained block-state access (#5929):
`setBlockState(int x, int y, int z, BlockState)` and `getBlockState(int x, int y, int z)` plus
`Vector` overloads.

Upstream Bukkit then shipped a new world generation API in 1.17.1: `WorldInfo`, `BiomeProvider`, a
multi-stage `ChunkGenerator` (`generateNoise`, `generateSurface`, `generateBedrock`, `generateCaves`)
and `BlockPopulator#populate(WorldInfo, Random, int chunkX, int chunkZ, LimitedRegion)`. That covers
what `ProtoWorld` was for, so Paper (#6486):

- added the remaining `ProtoWorld` features to `org.bukkit.generator.LimitedRegion`:
  `setBlockState`/`getBlockState` with `Vector` overloads, `scheduleBlockUpdate`,
  `scheduleFluidUpdate`, `getWorld()`, `getCenterChunkX()/Z()`, `getCenterBlockX()/Z()` and
  `Vector` overloads of `setBlockData`/`getBlockData`;
- marked `ProtoWorld` and `ChunkGenerator#generateDecorations(ProtoWorld)` as
  `@Deprecated(forRemoval = true)`.

`ProtoWorld` was removed in 1.18.

## Before
```java
@Override
public void generateDecorations(ProtoWorld world) {
    world.setBlockData(world.getCenterBlockX(), 70, world.getCenterBlockZ(), Material.GLOWSTONE.createBlockData());
}
```

## Now
```java
public final class GlowPopulator extends BlockPopulator {
    @Override
    public void populate(WorldInfo info, Random random, int chunkX, int chunkZ, LimitedRegion region) {
        region.setBlockData(region.getCenterBlockX(), 70, region.getCenterBlockZ(), Material.GLOWSTONE.createBlockData());
        region.scheduleBlockUpdate(region.getCenterBlockX(), 70, region.getCenterBlockZ());
    }
}
```
Return it from `ChunkGenerator#getDefaultPopulators(World)`.

## Migration
Move code from `generateDecorations(ProtoWorld)` into a `BlockPopulator` using the `LimitedRegion`
overload. Method names on `LimitedRegion` match the old `ProtoWorld` ones.
