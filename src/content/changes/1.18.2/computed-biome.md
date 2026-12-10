---
title: "You can get the biome the client actually sees at a block"
summary: "Block#getComputedBiome() and RegionAccessor#getComputedBiome(int, int, int) return the biome as shown in F3 and used for rendering, computed from the surrounding noise biomes."
version: "1.18.2"
build: 251
date: 2022-03-15
type: added
breaking: false
areas: [world, blocks]
classes:
  - org.bukkit.block.Block
  - org.bukkit.RegionAccessor
prs: [5668]
commits: ["0ca80c7ee8"]
---

## What changed
Minecraft stores biomes per 4x4x4 "quart" (the noise biome). `getBiome`/`setBiome` read and write
those values. The biome a client shows in the F3 screen and uses for grass and water colour is
computed from the noise biome at a position and its neighbours, so the two can differ near biome
borders. Paper exposes the computed value:

```java
// Block
@NotNull Biome getComputedBiome();
// RegionAccessor (World, LimitedRegion)
@NotNull Biome getComputedBiome(int x, int y, int z);
```

## Before
`Block#getBiome()` could report a different biome than the player's debug screen at biome borders.

## How to use
```java
Biome shown = player.getLocation().getBlock().getComputedBiome();
player.sendActionBar(Component.text("You are in " + shown.getKey().getKey()));
```
