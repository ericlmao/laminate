---
title: "Make a projectile hit a specific entity, or check whether it could"
summary: "Projectile#canHitEntity(Entity) runs vanilla's hit checks, and Projectile#hitEntity(Entity) / hitEntity(Entity, Vector) make the projectile hit an entity immediately, firing ProjectileHitEvent."
version: "1.19.3"
build: 394
date: 2023-02-11
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Projectile
prs: [8816]
commits: ["de38a45c34"]
---

## What changed
Homing arrows, custom spells and "auto-aim" mechanics need to apply a projectile's hit to a target
without waiting for the physics. Paper exposes the vanilla hit logic.

## Now
On `Projectile`:
- `boolean canHitEntity(Entity entity)`: `true` when the shooter can see the entity
  (`Player#canSee`), the entity is alive and not a spectator, the projectile has left its shooter's
  hitbox (`hasLeftShooter()`), and, for piercing arrows, it has not pierced that entity already.
- `void hitEntity(Entity entity)`: hits the entity from the projectile's current position.
- `void hitEntity(Entity entity, Vector vector)`: hits the entity from the given direction.

Both `hitEntity` methods call `ProjectileHitEvent`.

## How to use
```java
// "Smart" snowballs: hit the nearest zombie within 3 blocks immediately.
for (Zombie zombie : snowball.getLocation().getNearbyEntitiesByType(Zombie.class, 3)) {
    if (snowball.canHitEntity(zombie)) {
        snowball.hitEntity(zombie);
        break;
    }
}
```
