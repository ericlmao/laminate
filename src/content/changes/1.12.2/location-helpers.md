---
title: "Location gains block, center, chunk-loaded and in-place math helpers"
summary: "Location#toBlockLocation, toCenterLocation, isChunkLoaded, isGenerated and mutating set/add/subtract helpers remove common boilerplate."
version: "1.12.2"
build: 1409
date: 2018-04-30
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.Location
prs: []
commits: ["0eba89f673", "45308a08d7", "dab41b12ce", "cae33c7e3c"]
---

## What changed
- `Location#isChunkLoaded()` (`0eba89f673`): whether the chunk at this location is loaded, without
  loading it.
- `Location#toBlockLocation()` (`45308a08d7`): a copy with X/Y/Z floored to the block coordinates.
  `dab41b12ce` split the "center" variant into `toCenterLocation()`, a copy at the block center
  (`+0.5` on every axis); the short-lived `toBlockLocation(boolean)` only existed in build 1426.
- `Location#set(double x, double y, double z)`, `add(Location base, double x, double y, double z)` and
  `subtract(Location base, double x, double y, double z)` (`cae33c7e3c`, issue #1265) change this
  location in place and return it. They do not clone.
- `Location#isGenerated()` (from the [chunk key API](/laminate/changes/1.12.2/block-and-chunk-keys/))
  checks whether the chunk was ever generated.

## Before
```java
Location block = new Location(loc.getWorld(), loc.getBlockX(), loc.getBlockY(), loc.getBlockZ());
Location center = block.clone().add(0.5, 0.5, 0.5);
boolean loaded = loc.getWorld().isChunkLoaded(loc.getBlockX() >> 4, loc.getBlockZ() >> 4);
```

## Now
```java
public boolean isChunkLoaded();
public Location toBlockLocation();
public Location toCenterLocation();
public Location set(double x, double y, double z);
public Location add(Location base, double x, double y, double z);
public Location subtract(Location base, double x, double y, double z);
```

## How to use
```java
Location center = player.getLocation().toCenterLocation();
if (center.isChunkLoaded()) {
    center.getWorld().strikeLightningEffect(center);
}

// Reuse one Location in a hot loop instead of allocating
Location cursor = origin.clone();
for (int i = 0; i < 16; i++) {
    cursor.add(origin, 0, i, 0);
    // ... use cursor
}
```
