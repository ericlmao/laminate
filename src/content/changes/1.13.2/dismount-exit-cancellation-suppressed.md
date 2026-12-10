---
title: "Dismount and vehicle exit events fire on teleport but cannot be cancelled there"
summary: "EntityDismountEvent and VehicleExitEvent gain isCancellable(); when a player teleports, Paper fires them with cancellation suppressed."
version: "1.13.2"
build: 456
date: 2018-11-20
type: changed
breaking: true
areas: [entities, events]
classes:
  - org.spigotmc.event.entity.EntityDismountEvent
  - org.bukkit.event.vehicle.VehicleExitEvent
prs: []
commits: ["65cc6ba7c4"]
---

## What changed
Entities must be dismounted before a player teleports. Not firing the events caused problems for
plugins that rely on them, so Paper fires `EntityDismountEvent` and `VehicleExitEvent` for player
teleportation, but with cancellation suppressed: `setCancelled(true)` is silently ignored. Both events
gain `isCancellable()` so plugins can tell.

## Before
Players were dismounted for a teleport without these events, which broke plugins that track mounting and
dismounting through them.

## Now
```java
// EntityDismountEvent
public EntityDismountEvent(Entity what, Entity dismounted, boolean isCancellable);
public boolean isCancellable();

// VehicleExitEvent
public VehicleExitEvent(Vehicle vehicle, LivingEntity exited, boolean isCancellable);
public boolean isCancellable();
```

## How to use
```java
@EventHandler
public void onDismount(EntityDismountEvent event) {
    if (!event.isCancellable()) {
        return; // forced dismount (teleport); clean up instead of cancelling
    }
    if (lockedSeats.contains(event.getDismounted().getUniqueId())) {
        event.setCancelled(true);
    }
}
```

## Migration
Plugins that cancel these events to keep players seated must expect the cancellation to be ignored
when `isCancellable()` is `false`.
