---
title: "Ray traces can now hit block outlines or visual shapes instead of collision shapes"
summary: "The ray trace builder gained blockCollisionMode(BlockCollisionMode) with COLLIDER, OUTLINE and VISUAL, so a ray can hit grass, flowers or other blocks without collision."
version: "1.21.11"
build: 64
date: 2025-12-29
type: added
breaking: false
areas: [world, blocks]
classes:
  - io.papermc.paper.raytracing.BlockCollisionMode
  - io.papermc.paper.raytracing.PositionedRayTraceConfigurationBuilder
  - org.bukkit.World
prs: [12162]
commits: ["6d5a450ffb"]
---

## What changed
Ray traces always used each block's collision shape, so blocks without collision (tall grass,
flowers, open fence gates) could not be hit, and the selection outline a player sees did not
match the shape the ray used. PR 12162 adds a choice of shape.

## Now
`io.papermc.paper.raytracing.BlockCollisionMode`:
- `COLLIDER`: the collision shape (previous behaviour).
- `OUTLINE`: the outline shape, the box drawn when a player looks at the block.
- `VISUAL`: the visual shape.

`PositionedRayTraceConfigurationBuilder#blockCollisionMode(BlockCollisionMode)` sets it for
`World#rayTrace(Consumer<PositionedRayTraceConfigurationBuilder>)`.

The javadoc notes saying "if passable blocks are ignored, fluid collisions are ignored too" and
the portal special case were removed from the `rayTrace*` methods.

## How to use
```java
Location eye = player.getEyeLocation();
RayTraceResult result = player.getWorld().rayTrace(builder -> builder
    .start(eye)
    .direction(eye.getDirection())
    .maxDistance(6)
    .blockCollisionMode(BlockCollisionMode.OUTLINE)
    .targets(RayTraceTarget.BLOCK));
if (result != null && result.getHitBlock() != null) {
    player.sendMessage(Component.text("Looking at " + result.getHitBlock().getType()));
}
```
