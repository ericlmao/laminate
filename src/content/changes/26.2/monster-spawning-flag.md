---
title: "World#setAllowMonsterSpawning replaces the deprecated animal spawn flag"
summary: "Vanilla 26.2 dropped the per-world 'spawn animals' setting, so World#getAllowAnimals and setSpawnFlags are deprecated for removal and the new World#setAllowMonsterSpawning(boolean) controls natural monster spawning."
version: "26.2"
build: 56
date: 2026-07-09
type: deprecated
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.World
prs: [14043]
commits: ["8cd4f472d8"]
---

## What changed
`World#setSpawnFlags(boolean allowMonsters, boolean allowAnimals)` toggled both natural monster and
animal spawning. The vanilla server no longer maintains the animal half, so the API splits it.

## Now
- `void World#setAllowMonsterSpawning(boolean allowMonsters)`: whether monsters spawn naturally.
  Spawn eggs, the summon command, structure mobs and spawners are not affected.
- `World#getAllowAnimals()` and `World#setSpawnFlags(boolean, boolean)` are
  `@Deprecated(since = "26.2", forRemoval = true)`. `World#getAllowMonsters()` is unchanged.

## How to use
```java
world.setAllowMonsterSpawning(false);

// Animals: filter natural spawns yourself
@EventHandler
public void onSpawn(CreatureSpawnEvent event) {
    if (event.getSpawnReason() == CreatureSpawnEvent.SpawnReason.NATURAL
            && event.getEntity() instanceof Animals
            && event.getLocation().getWorld().equals(lobby)) {
        event.setCancelled(true);
    }
}
```

## Migration
Replace `setSpawnFlags(monsters, animals)` with `setAllowMonsterSpawning(monsters)`, and control
animal spawning with `CreatureSpawnEvent` / `EntitySpawnEvent`.
