---
title: "You can now query the world's heightmaps"
summary: "World#getHighestBlockYAt and getHighestBlockAt accept a HeightmapType (solid, solid or liquid, no leaves, any, light blocking), and Location#toHighestLocation moves a location to the surface."
version: "1.13.2"
build: 615
date: 2019-04-11
type: added
breaking: false
areas: [world, blocks]
classes:
  - com.destroystokyo.paper.HeightmapType
  - org.bukkit.World
  - org.bukkit.Location
prs: [1724]
commits: ["237250c08d", "ab8bbdfd80", "43649ff73a"]
---

## What changed
Minecraft 1.13 keeps several heightmaps per chunk. Paper exposes them through
`com.destroystokyo.paper.HeightmapType`:

| Type | Highest block that is... |
| --- | --- |
| `LIGHT_BLOCKING` | used for lighting; what `World#getHighestBlockYAt(int, int)` returns |
| `ANY` | any block |
| `SOLID` | solid |
| `SOLID_OR_LIQUID` | solid or liquid |
| `SOLID_OR_LIQUID_NO_LEAVES` | solid or liquid, ignoring leaves |

Reading a heightmap is much faster than searching down a column. Implementations may throw
`UnsupportedOperationException` for a type they do not support (the javadoc recommends falling back to
an iterative search instead).

`ab8bbdfd80` renumbered patches and `43649ff73a` fixed javadoc that broke the build.

## Before
Finding the ground under leaves or water meant looping from `getHighestBlockYAt` downwards.

## Now
```java
// org.bukkit.World
int getHighestBlockYAt(int x, int z, HeightmapType heightmap);
default int getHighestBlockYAt(Location location, HeightmapType heightmap);
default Block getHighestBlockAt(int x, int z, HeightmapType heightmap);
default Block getHighestBlockAt(Location location, HeightmapType heightmap);

// org.bukkit.Location
public Location toHighestLocation();                        // LIGHT_BLOCKING
public Location toHighestLocation(HeightmapType heightmap);
```

## How to use
```java
Location ground = randomLocation.toHighestLocation(HeightmapType.SOLID_OR_LIQUID_NO_LEAVES);
player.teleport(ground.add(0.5, 1, 0.5));
```
