---
title: "You can now choose the SpawnReason when spawning entities"
summary: "World#spawn and World#spawnEntity gained overloads that take a CreatureSpawnEvent.SpawnReason, so plugin spawns are no longer always reported as CUSTOM."
version: "1.15.2"
build: 266
date: 2020-05-09
type: added
breaking: false
areas: [entities, world]
classes:
  - org.bukkit.World
  - org.bukkit.event.entity.CreatureSpawnEvent
commits: ["b3f0527ac4"]
---

## What changed

Entities spawned through the API always fired `CreatureSpawnEvent` with
`SpawnReason.CUSTOM` and had `CUSTOM` as their `Entity#getEntitySpawnReason()`. Plugins that
emulate vanilla mechanics (custom spawners, breeding, eggs) can now pass the reason that matches
what they are doing, so other plugins filtering by reason treat them correctly.

## Now

```java
// org.bukkit.World
default <T extends Entity> T spawn(Location location, Class<T> clazz, SpawnReason reason);
default <T extends Entity> T spawn(Location location, Class<T> clazz, SpawnReason reason,
                                   @Nullable Consumer<T> function);
<T extends Entity> T spawn(Location location, Class<T> clazz, @Nullable Consumer<T> function,
                           SpawnReason reason);
default Entity spawnEntity(Location loc, EntityType type, SpawnReason reason);
default Entity spawnEntity(Location loc, EntityType type, SpawnReason reason,
                           @Nullable Consumer<Entity> function);
```

`Consumer` is `org.bukkit.util.Consumer`. The existing `spawn(Location, Class, Consumer)` is now a
default method that delegates with `SpawnReason.CUSTOM`.

## How to use

```java
// A custom spawner block: report the spawn as SPAWNER so stacking/limit plugins see it
Zombie zombie = world.spawn(location, Zombie.class, CreatureSpawnEvent.SpawnReason.SPAWNER,
    z -> z.setCustomName("Dungeon Zombie"));
```

## Migration

Implementations of `World` (mocks) must implement the new abstract
`spawn(Location, Class<T>, Consumer<T>, SpawnReason)`.
