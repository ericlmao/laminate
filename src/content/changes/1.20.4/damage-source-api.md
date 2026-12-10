---
title: "Damage events expose a DamageSource, and plugins can deal typed damage"
summary: "Bukkit added DamageSource and DamageType: EntityDamageEvent#getDamageSource tells you the vanilla damage type, causing and direct entity, and Damageable#damage(double, DamageSource) deals damage of a chosen type. Paper fixed how the event's damager maps onto the source."
version: "1.20.4"
build: 453
date: 2024-03-16
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.damage.DamageSource
  - org.bukkit.damage.DamageType
  - org.bukkit.event.entity.EntityDamageEvent
  - org.bukkit.event.entity.EntityDamageByEntityEvent
  - org.bukkit.entity.Damageable
prs: [10307]
commits: ["d361a7f609"]
---

## What changed
`DamageCause` is a Bukkit-only enum that cannot describe datapack damage types and mixes up "who
caused it" with "what hit". Bukkit added the vanilla damage source model during 1.20.4 (via an
upstream merge), and Paper fixed it a month later (#10307) so that the source stays consistent with
`EntityDamageByEntityEvent#getDamager()`.

## Before
```java
if (event.getCause() == EntityDamageEvent.DamageCause.PROJECTILE
        && event instanceof EntityDamageByEntityEvent byEntity
        && byEntity.getDamager() instanceof Projectile projectile
        && projectile.getShooter() instanceof Player shooter) { ... }
```
Damage could only be dealt as generic or as an entity attack (`damage(double, Entity)`).

## Now
- `DamageSource EntityDamageEvent#getDamageSource()` with `getDamageType()`, `getCausingEntity()`
  (who is responsible, for example the shooter), `getDirectEntity()` (what hit, for example the
  arrow), `getDamageLocation()`, `getSourceLocation()`, `isIndirect()`, `getFoodExhaustion()`,
  `scalesWithDifficulty()`.
- `DamageType` constants for every vanilla type (`IN_FIRE`, `ARROW`, `MAGIC`, ...) and
  `Registry.DAMAGE_TYPE`.
- `DamageSource.builder(DamageType)` with `withCausingEntity`, `withDirectEntity`,
  `withDamageLocation`, `build()`.
- `void Damageable#damage(double amount, DamageSource source)`.
- The `EntityDamageEvent`, `EntityDamageByEntityEvent` and `EntityDamageByBlockEvent` constructors
  without a `DamageSource` are deprecated.

Paper's fix: for some damage the vanilla source has no entity but the event still reports one (for
example the lightning bolt that struck). Such an entity is now only used as the event's damager and
no longer replaces the source's causing entity. On `EntityDamageByEntityEvent`,
`getDamageSource().getDirectEntity()` can therefore differ from `getDamager()`.

## How to use
```java
@EventHandler
public void onDamage(EntityDamageEvent event) {
    DamageSource source = event.getDamageSource();
    if (source.getDamageType() == DamageType.ARROW && source.getCausingEntity() instanceof Player shooter) {
        shooter.sendActionBar(Component.text("Hit!"));
    }
}

// Deal magic damage attributed to a player
target.damage(4.0, DamageSource.builder(DamageType.MAGIC).withCausingEntity(player).build());
```
