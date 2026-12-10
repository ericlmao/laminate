---
title: "Vehicle and hanging-entity damage events now carry a DamageSource"
summary: "VehicleDamageEvent, VehicleDestroyEvent and HangingBreakByEntityEvent gained getDamageSource(), and HangingBreakByEntityEvent#getRemover() now reports the direct damager (the TNT or arrow) instead of the entity behind it."
version: "26.1.2"
build: 34
date: 2026-04-25
type: added
breaking: true
areas: [events, entities]
classes:
  - org.bukkit.event.vehicle.VehicleDamageEvent
  - org.bukkit.event.vehicle.VehicleDestroyEvent
  - org.bukkit.event.hanging.HangingBreakByEntityEvent
prs: [13572, 12615]
commits: ["b2b1e177cb", "945aea9961"]
---

## What changed
Damage to boats, minecarts, item frames and paintings now reports the full `DamageSource`, the
same object `EntityDamageEvent` exposes, so plugins can see the damage type and both the direct and
causing entity.

For `HangingBreakByEntityEvent`, `getRemover()` returned the causing entity for indirect damage,
for example the player who lit a TNT instead of the TNT itself (Paper issue #12612). It now returns
the direct damager (`DamageSource#getDirectEntity()`); the causing entity is available through
`getDamageSource().getCausingEntity()`. The same commit series changed `VehicleDamageEvent#getAttacker()`
and `VehicleDestroyEvent#getAttacker()` the same way: they used to return the causing entity (the
player who shot the arrow) and now return the direct damager (the arrow).

## Before
- `VehicleDamageEvent` only had `getAttacker()` (nullable, the causing entity) and `getDamage()`.
- `VehicleDestroyEvent` only had `getAttacker()` (the causing entity).
- `HangingBreakByEntityEvent#getRemover()` was the causing entity when there was one (the player who
  primed the TNT or shot the arrow), otherwise the direct entity.

## Now
- `DamageSource VehicleDamageEvent#getDamageSource()`; constructor
  `VehicleDamageEvent(Vehicle, DamageSource, Entity attacker, double damage)`.
- `DamageSource VehicleDestroyEvent#getDamageSource()`; constructor
  `VehicleDestroyEvent(Vehicle, DamageSource, Entity attacker)`.
- `DamageSource HangingBreakByEntityEvent#getDamageSource()`; constructors
  `HangingBreakByEntityEvent(Hanging, Entity remover, DamageSource)` and
  `HangingBreakByEntityEvent(Hanging, Entity remover, DamageSource, RemoveCause)`.

The old constructors were removed.

## How to use
```java
@EventHandler
public void onFrameBreak(HangingBreakByEntityEvent event) {
    DamageSource source = event.getDamageSource();
    if (source.getCausingEntity() instanceof Player player
            && source.getDirectEntity() instanceof Projectile) {
        player.sendMessage(Component.text("Do not shoot the decorations."));
        event.setCancelled(true);
    }
}

@EventHandler
public void onBoatDamage(VehicleDamageEvent event) {
    if (event.getDamageSource().getDamageType() == DamageType.LAVA) {
        event.setCancelled(true);
    }
}
```

## Migration
- Plugins that construct these events themselves (for example to simulate damage) must pass a
  `DamageSource`; the old constructors are gone.
- If you relied on `HangingBreakByEntityEvent#getRemover()` or the vehicle events' `getAttacker()`
  returning the player behind a TNT or projectile (for example for protection plugins), use
  `getDamageSource().getCausingEntity()` instead.
