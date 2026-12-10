---
title: "Pre-spawn events for phantoms and mob spawners"
summary: "PhantomPreSpawnEvent and PreSpawnerSpawnEvent extend PreCreatureSpawnEvent with the player a phantom spawns for and the spawner's location, and Phantom#getSpawningEntity() keeps that player's UUID."
version: "1.13.1"
build: 179
date: 2018-08-27
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.PhantomPreSpawnEvent
  - com.destroystokyo.paper.event.entity.PreSpawnerSpawnEvent
  - org.bukkit.entity.Phantom
prs: [1375, 1455]
commits: ["2d0c9eea98", "1e66b061fa"]
---

## What changed
Two subclasses of the 1.12.2 [PreCreatureSpawnEvent](/laminate/changes/1.12.2/pre-creature-spawn-event/)
in `com.destroystokyo.paper.event.entity`:

- `PhantomPreSpawnEvent` (`2d0c9eea98`, PR #1375): called when a phantom is spawned for an exhausted
  player. `getSpawningEntity()` is that entity. The spawned
  `Phantom#getSpawningEntity()` returns its UUID.
- `PreSpawnerSpawnEvent` (`1e66b061fa`, PR #1455): called before a spawner spawns an entity, with
  `getSpawnerLocation()`. For performance it carries only the spawner location, not its `BlockState`.

Because both extend `PreCreatureSpawnEvent`, listeners for the parent event receive them too.

## Now
```java
// PhantomPreSpawnEvent
@Nullable public Entity getSpawningEntity();

// PreSpawnerSpawnEvent
public Location getSpawnerLocation();

// org.bukkit.entity.Phantom
UUID getSpawningEntity();
```

## How to use
```java
@EventHandler
public void onPhantom(PhantomPreSpawnEvent event) {
    Entity target = event.getSpawningEntity();
    if (target instanceof Player && target.hasPermission("myplugin.nophantoms")) {
        event.setCancelled(true);
    }
}
```
