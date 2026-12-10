---
title: "Event getters return copies of locations, vectors and block data"
summary: "Many events now clone mutable values (Location, Vector, BlockData) in their getters when changes to them would be ignored anyway, so modifying a returned object no longer leaks into other listeners or server state."
version: "1.20.4"
build: 457
date: 2024-03-20
type: changed
breaking: true
areas: [events]
classes:
  - org.bukkit.event.block.BlockCanBuildEvent
  - org.bukkit.event.entity.EntityChangeBlockEvent
  - org.bukkit.event.entity.EntityExplodeEvent
  - org.bukkit.event.entity.EntityPortalEnterEvent
  - org.bukkit.event.entity.ItemDespawnEvent
  - org.bukkit.event.vehicle.VehicleBlockCollisionEvent
  - org.bukkit.event.vehicle.VehicleMoveEvent
  - org.bukkit.event.world.GenericGameEvent
  - org.bukkit.event.world.SpawnChangeEvent
  - org.bukkit.event.world.StructureGrowEvent
  - com.destroystokyo.paper.event.entity.EntityPathfindEvent
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent
  - com.destroystokyo.paper.event.entity.PreCreatureSpawnEvent
  - com.destroystokyo.paper.event.block.BlockDestroyEvent
  - io.papermc.paper.event.world.StructuresLocateEvent
prs: [10333]
commits: ["de620b8480"]
---

## What changed
Several events handed out the same mutable `Location`, `Vector` or `BlockData` object that the
server (or the next listener) used. Changing it had no effect on the outcome, but could corrupt
state seen by later listeners. Those getters now return a clone.

The affected getters are `BlockCanBuildEvent#getBlockData()`,
`EntityChangeBlockEvent#getBlockData()`, `EntityExplodeEvent#getLocation()`,
`EntityPortalEnterEvent#getLocation()`, `ItemDespawnEvent#getLocation()`,
`VehicleBlockCollisionEvent#getVelocity()`, `VehicleMoveEvent#getFrom()`/`getTo()`,
`GenericGameEvent#getLocation()`, `SpawnChangeEvent#getPreviousLocation()`,
`StructureGrowEvent#getLocation()`, and Paper's `EntityPathfindEvent#getLoc()`,
`AsyncTabCompleteEvent#getLocation()`, `TabCompleteEvent#getLocation()`,
`PreCreatureSpawnEvent#getSpawnLocation()`, `PreSpawnerSpawnEvent#getSpawnerLocation()`,
`BlockPhysicsEvent#getChangedBlockData()`, `BlockDestroyEvent#getNewState()`,
`StructuresLocateEvent#getOrigin()`, `TurtleLayEggEvent#getLocation()`,
`TurtleStartDiggingEvent#getLocation()` and `WorldBorderCenterChangeEvent#getOldCenter()`.

## Before
```java
@EventHandler
public void onMove(VehicleMoveEvent event) {
    Location to = event.getTo();
    to.add(0, 1, 0); // silently changed the object other listeners saw
}
```

## Now
Each call returns a fresh copy. Mutating it only changes your copy.

## Migration
Code that relied on mutating a returned object to pass data to another listener no longer works;
store the value elsewhere. Code that calls these getters in hot paths may want to cache the result,
since every call allocates.
