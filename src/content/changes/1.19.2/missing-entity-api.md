---
title: "Dozens of entity and projectile fields are now readable and writable"
summary: "Bees, chickens, llama caravans, mooshroom stew, phantoms, ravagers, wandering traders, minecarts, arrows, shulker bullets, tridents and every projectile gained getters and setters for state that was only reachable through NMS."
version: "1.19.2"
build: 203
date: 2022-10-11
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Bat
  - org.bukkit.entity.Bee
  - org.bukkit.entity.Chicken
  - org.bukkit.entity.Endermite
  - org.bukkit.entity.Llama
  - org.bukkit.entity.MushroomCow
  - org.bukkit.entity.Phantom
  - org.bukkit.entity.Ravager
  - org.bukkit.entity.WanderingTrader
  - org.bukkit.entity.minecart.ExplosiveMinecart
  - org.bukkit.entity.minecart.HopperMinecart
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.Projectile
  - org.bukkit.entity.ShulkerBullet
  - org.bukkit.entity.Trident
  - org.bukkit.entity.AbstractHorse
prs: [7632, 8466]
commits: ["6b26cfcd31", "0bdf9973cd"]
---

## What changed
One large pull request filled in entity state that plugins previously had to reach with NMS or
reflection: AI targets, timers and flags that vanilla stores on the entity.

## Now
| Type | New methods |
| --- | --- |
| `Bat` | `getTargetLocation()`, `setTargetLocation(Location)`: where the bat is flying to (`null` = pick a new spot) |
| `Bee` | `get/setCropsGrownSincePollination(int)`, `get/setTicksSincePollination(int)` |
| `Chicken` | `isChickenJockey()`, `setIsChickenJockey(boolean)`, `get/setEggLayTime(int)` |
| `Endermite` | `get/setLifetimeTicks(int)` |
| `Llama` | `inCaravan()`, `joinCaravan(Llama)`, `leaveCaravan()`, `getCaravanHead()`, `hasCaravanTail()`, `getCaravanTail()` |
| `MushroomCow` | `getStewEffectType()`, `setStewEffect(PotionEffectType)`, `get/setStewEffectDuration(int)` |
| `Phantom` | `getAnchorLocation()`, `setAnchorLocation(Location)`: the point it circles |
| `Ravager` | `get/setAttackTicks(int)`, `get/setStunnedTicks(int)`, `get/setRoarTicks(int)` |
| `WanderingTrader` | `getWanderingTowards()`, `setWanderingTowards(Location)` |
| `ExplosiveMinecart` | `get/setFuseTicks(int)` |
| `HopperMinecart` | `get/setPickupCooldown(int)` |
| `AbstractArrow` | `get/setLifetimeTicks(int)`, `getHitSound()`, `setHitSound(Sound)` |
| `Projectile` | `hasLeftShooter()`, `setHasLeftShooter(boolean)`, `hasBeenShot()`, `setHasBeenShot(boolean)` |
| `ShulkerBullet` | `get/setTargetDelta(Vector)`, `get/setCurrentMovementDirection(BlockFace)`, `get/setFlightSteps(int)` |
| `Trident` | `hasDealtDamage()`, `setHasDealtDamage(boolean)` |

`Projectile#hasLeftShooter()` tells you whether the projectile has left its shooter's hitbox and can
hit entities; it is recalculated every tick while the projectile has a shooter.

`AbstractHorse#isEatingHaystack()` / `setEatingHaystack(boolean)` are now deprecated as misnamed;
use `isEatingGrass()` / `setEatingGrass(boolean)`, which are no longer deprecated (`0bdf9973cd`
removed a javadoc cross-reference that pointed the two pairs at each other).

## How to use
```java
// Make a trident that already hit something deal damage again on its next hit.
@EventHandler
public void onHit(ProjectileHitEvent event) {
    if (event.getEntity() instanceof Trident trident && trident.hasDealtDamage()) {
        trident.setHasDealtDamage(false);
    }
}

// Give a mooshroom a specific suspicious stew effect.
cow.setStewEffect(PotionEffectType.NIGHT_VISION);
cow.setStewEffectDuration(200);
```

## Migration
Replace `AbstractHorse#isEatingHaystack()` / `setEatingHaystack(boolean)` with
`isEatingGrass()` / `setEatingGrass(boolean)`. Note that `HopperMinecart#get/setPickupCooldown` was
deprecated for removal in 1.19.4 because vanilla removed the cooldown.
