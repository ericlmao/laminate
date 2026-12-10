---
title: "Ray traces can now skip blocks with a predicate"
summary: "New World#rayTraceBlocks and rayTrace overloads take a Predicate<? super Block> deciding which blocks the ray can hit, and start from any Position."
version: "1.20.2"
build: 274
date: 2023-11-04
type: added
breaking: false
areas: [world, blocks]
classes:
  - org.bukkit.World
  - io.papermc.paper.math.Position
  - org.bukkit.Location
prs: [9691]
commits: ["23860da6c2"]
---

## What changed
Bukkit's ray traces can filter entities but not blocks. Paper adds overloads with a block filter,
so a ray can pass through glass, leaves or your own custom blocks.

## Before
The only block options were the `FluidCollisionMode` and `ignorePassableBlocks`. Ignoring specific
block types meant ray tracing again from the hit point in a loop.

## Now
- `RayTraceResult World#rayTraceBlocks(Position start, Vector direction, double maxDistance,
  FluidCollisionMode fluidCollisionMode, boolean ignorePassableBlocks, Predicate<? super Block> canCollide)`
- `RayTraceResult World#rayTrace(Position start, Vector direction, double maxDistance,
  FluidCollisionMode fluidCollisionMode, boolean ignorePassableBlocks, double raySize,
  Predicate<? super Entity> filter, Predicate<? super Block> canCollide)`
- `RayTraceResult World#rayTraceEntities(Position start, Vector direction, double maxDistance,
  double raySize, Predicate<? super Entity> filter)`
- `Position#isFinite()` and `Location#isFinite()` check that all coordinates (and for `Location`
  yaw and pitch) are finite numbers.

A `null` predicate considers all blocks (or entities). `Location` implements `Position`, so you can
pass a location as the start.

## How to use
```java
Location eye = player.getEyeLocation();
RayTraceResult hit = player.getWorld().rayTraceBlocks(eye, eye.getDirection(), 50,
        FluidCollisionMode.NEVER, true,
        block -> !Tag.LEAVES.isTagged(block.getType()) && block.getType() != Material.GLASS);
if (hit != null && hit.getHitBlock() != null) {
    player.sendMessage("Looking at " + hit.getHitBlock().getType());
}
```
