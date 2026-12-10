---
title: "Apply vanilla knockback to any living entity"
summary: "LivingEntity#knockback(strength, directionX, directionZ) pushes an entity away from a direction using vanilla knockback rules, including knockback resistance."
version: "1.19.2"
build: 217
date: 2022-10-18
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.LivingEntity
prs: [8479]
commits: ["ed2c88ba89"]
---

## What changed
Paper exposes vanilla's knockback method.

## Before
Plugins faked knockback with `setVelocity`, which ignores the knockback resistance attribute and
behaves differently from a real hit.

## Now
`void knockback(double strength, double directionX, double directionZ)`

- `strength` must be greater than 0.
- The direction is the direction **of the source**: the entity is pushed the opposite way.
- Mechanics such as knockback resistance are applied.

## How to use
```java
// Push every mob away from an explosion point.
for (LivingEntity entity : center.getNearbyLivingEntities(6)) {
    double dx = center.getX() - entity.getLocation().getX();
    double dz = center.getZ() - entity.getLocation().getZ();
    entity.knockback(1.0, dx, dz);
}
```
