---
title: "World#rayTrace(Consumer) configures ray traces with a builder"
summary: "A single World#rayTrace overload takes a PositionedRayTraceConfigurationBuilder consumer, replacing long parameter lists with named settings for start, direction, distance, fluid mode, passable blocks, ray size, filters and targets."
version: "1.21.4"
build: 123
date: 2025-01-25
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.World
  - io.papermc.paper.raytracing.PositionedRayTraceConfigurationBuilder
  - io.papermc.paper.raytracing.RayTraceTarget
prs: [11907]
commits: ["939bb7828f"]
---

## What changed
`World#rayTrace(Location, Vector, double, FluidCollisionMode, boolean, double, Predicate, Predicate)`
takes eight positional arguments, which are easy to mix up. The new overload configures the same
options by name.

## Before
```java
RayTraceResult hit = world.rayTrace(eye, eye.getDirection(), 50,
    FluidCollisionMode.NEVER, true, 0.2, e -> e != player, null);
```

## Now
- `@Nullable RayTraceResult World#rayTrace(Consumer<PositionedRayTraceConfigurationBuilder> builderConsumer)`.
  The builder is only valid inside the consumer.
- `PositionedRayTraceConfigurationBuilder` (experimental): `start(Location)`, `direction(Vector)`,
  `maxDistance(double)`, `fluidCollisionMode(FluidCollisionMode)`, `ignorePassableBlocks(boolean)`,
  `raySize(double)`, `entityFilter(Predicate<? super Entity>)`, `blockFilter(Predicate<? super Block>)`,
  `targets(RayTraceTarget first, RayTraceTarget... others)`.
- `RayTraceTarget`: `ENTITY`, `BLOCK`.

Like the other ray trace methods, this may load chunks.

## How to use
```java
Location eye = player.getEyeLocation();
RayTraceResult hit = player.getWorld().rayTrace(builder -> builder
    .start(eye)
    .direction(eye.getDirection())
    .maxDistance(50)
    .raySize(0.2)
    .entityFilter(entity -> entity != player)
    .targets(RayTraceTarget.ENTITY, RayTraceTarget.BLOCK));
if (hit != null && hit.getHitEntity() instanceof LivingEntity target) {
    target.damage(4.0, player);
}
```
