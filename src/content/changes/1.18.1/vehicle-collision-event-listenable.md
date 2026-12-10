---
title: "VehicleCollisionEvent can now be listened to directly"
summary: "The HandlerList moved from VehicleBlockCollisionEvent and VehicleEntityCollisionEvent up to VehicleCollisionEvent, so one listener can receive both kinds of vehicle collision."
version: "1.18.1"
build: 89
date: 2021-12-22
type: changed
breaking: false
areas: [events, entities]
classes:
  - org.bukkit.event.vehicle.VehicleCollisionEvent
  - org.bukkit.event.vehicle.VehicleBlockCollisionEvent
  - org.bukkit.event.vehicle.VehicleEntityCollisionEvent
prs: [7112]
commits: ["76f327471d"]
---

## What changed
Bukkit only lets you listen to events that declare a static `getHandlerList()`. The abstract
`VehicleCollisionEvent` had none, so `@EventHandler void on(VehicleCollisionEvent e)` failed to
register. Paper moved the `HandlerList` (and `getHandlers()`/`getHandlerList()`) from the two
subclasses into `VehicleCollisionEvent`.

## Before
```java
@EventHandler public void onBlockHit(VehicleBlockCollisionEvent e) { handle(e.getVehicle()); }
@EventHandler public void onEntityHit(VehicleEntityCollisionEvent e) { handle(e.getVehicle()); }
```

## Now
```java
@EventHandler
public void onCollide(VehicleCollisionEvent event) {
    handle(event.getVehicle()); // block and entity collisions
}
```

## Migration
Listeners for the subclasses still register, and code that calls
`VehicleBlockCollisionEvent.getHandlerList()` still compiles and runs, resolving to the inherited
static method.
