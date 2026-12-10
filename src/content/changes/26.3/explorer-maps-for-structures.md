---
title: "Explorer maps can now target one specific structure"
summary: "New Server/Bukkit createExplorerMap overloads take a Structure (for example Structure.TRIAL_CHAMBERS) instead of a StructureType, so the map points at that exact structure."
version: "26.3"
build: 210
date: 2026-10-21
type: added
breaking: false
areas: [items, world]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [14290]
commits: ["2766dd30b1"]
---

## What changed
`createExplorerMap` only accepted a `StructureType` (a category such as "jigsaw" or "ocean
ruin"), which is too coarse for structures that share a type. 26.3 adds overloads that take a
`org.bukkit.generator.structure.Structure`. The javadoc of the existing overloads now also
states the defaults explicitly: radius 100, unexplored structures only.

## Now
```java
@Nullable ItemStack createExplorerMap(World world, Location location, Structure structure, MapCursor.Type mapIcon);
@Nullable ItemStack createExplorerMap(World world, Location location, Structure structure, MapCursor.Type mapIcon,
                                      int radius, boolean findUnexplored);
```

Both return `null` if no matching structure is found. Minecraft 26.3 also added the map cursor
types `ABANDONED_CAMP`, `ANCIENT_CITY`, `DESERT_PYRAMID`, `MINESHAFT` and `OCEAN_RUIN_WARM`.

## How to use
```java
ItemStack map = Bukkit.createExplorerMap(player.getWorld(), player.getLocation(),
    Structure.ANCIENT_CITY, MapCursor.Type.ANCIENT_CITY, 200, true);
if (map != null) {
    player.give(map);
}
```
