---
title: "You can read fluid state (level, source, falling, flow direction) at any block"
summary: "RegionAccessor#getFluidData returns a FluidData with the fluid type, level, source flag, height and flow vector; Block#fluidTick runs a fluid tick on demand."
version: "1.20.4"
build: 428
date: 2024-02-17
type: added
breaking: false
areas: [world, blocks]
classes:
  - io.papermc.paper.block.fluid.FluidData
  - io.papermc.paper.block.fluid.type.FallingFluidData
  - io.papermc.paper.block.fluid.type.FlowingFluidData
  - org.bukkit.RegionAccessor
  - org.bukkit.block.Block
prs: [9951, 10435]
commits: ["d95341e44a", "3b078f822a"]
---

## What changed
Minecraft stores fluids separately from blocks: a waterlogged stair holds water, and flowing water
has a level and a falling flag. Bukkit only had `Levelled` block data for water and lava blocks.
Paper adds a read API for the fluid state of any position, and a way to tick fluids.

## Before
Waterlogged blocks only told you `isWaterlogged()`. The flow direction and the rendered height of a
fluid were not available without NMS.

## Now
- `RegionAccessor#getFluidData(int x, int y, int z)`, `getFluidData(Position)` and
  `getFluidData(Location)` return a `FluidData` (available on `World`).
- `FluidData`: `getFluidType()` (`org.bukkit.Fluid`), `getLevel()`, `isSource()`,
  `computeHeight(Location)`, `computeFlowDirection(Location)` (a `Vector`), `clone()`.
- `FallingFluidData#isFalling()` for water and lava; `FlowingFluidData` extends it.
- `void Block#fluidTick()` (#10435): runs a fluid tick at the block, the fluid counterpart of
  `Block#tick()`. It may fire block events.

## How to use
```java
FluidData fluid = world.getFluidData(block.getLocation());
if (fluid.getFluidType() == Fluid.FLOWING_WATER) {
    Vector push = fluid.computeFlowDirection(block.getLocation());
    player.setVelocity(player.getVelocity().add(push.multiply(0.1)));
}
```
