---
title: "Plugins can now cancel mob spawns before the entity is created"
summary: "PreCreatureSpawnEvent fires before natural and spawner spawns build the entity, and PlayerNaturallySpawnCreaturesEvent controls which players' chunks take part in natural spawning."
version: "1.12.2"
build: 1302
date: 2018-01-14
type: added
breaking: false
areas: [entities, events, world]
classes:
  - com.destroystokyo.paper.event.entity.PreCreatureSpawnEvent
  - com.destroystokyo.paper.event.entity.PlayerNaturallySpawnCreaturesEvent
prs: []
commits: ["6a5948b316", "9b1ada78c9", "6068eb129f"]
---

## What changed
- `PreCreatureSpawnEvent` (`com.destroystokyo.paper.event.entity`, issue #917) fires before the server
  creates the entity for a spawn. Cancelling it is cheaper than cancelling `CreatureSpawnEvent`.
  `setShouldAbortSpawn(true)` additionally stops the spawner or natural spawn cycle from trying more
  attempts. It only fires for `NATURAL` and `SPAWNER` reasons; keep `CreatureSpawnEvent` as a fallback.
  `9b1ada78c9` adds to the javadoc that plugins replacing entity registrations with custom entities
  might not fire it.
- `PlayerNaturallySpawnCreaturesEvent` fires while the server picks chunks for the monster spawn tick.
  It exposes the chunk radius around the player (`getSpawnRadius()` / `setSpawnRadius(byte)`);
  cancelling excludes that player's chunks from natural spawning.

## Before
Every spawn built a full entity first. Mob limiters cancelled `CreatureSpawnEvent`, after the costly
construction.

## Now
```java
// PreCreatureSpawnEvent
public Location getSpawnLocation();
public EntityType getType();
public CreatureSpawnEvent.SpawnReason getReason();
public boolean shouldAbortSpawn();
public void setShouldAbortSpawn(boolean shouldAbortSpawn);

// PlayerNaturallySpawnCreaturesEvent (a PlayerEvent)
public byte getSpawnRadius();
public void setSpawnRadius(byte radius);
```

## How to use
```java
@EventHandler
public void onPreSpawn(PreCreatureSpawnEvent event) {
    if (event.getType() == EntityType.WITCH && event.getReason() == CreatureSpawnEvent.SpawnReason.NATURAL) {
        event.setCancelled(true);
        event.setShouldAbortSpawn(true); // do not retry this spawn attempt
    }
}

@EventHandler
public void onNaturalSpawn(PlayerNaturallySpawnCreaturesEvent event) {
    if (event.getPlayer().hasPermission("myplugin.nospawns")) {
        event.setCancelled(true);
    }
}
```
