---
title: "PlayerPostRespawnEvent fires after a player has respawned"
summary: "A new event that runs once the respawn is complete, with the final location and whether it was a bed spawn, so plugins no longer need a one-tick delay after PlayerRespawnEvent."
version: "1.13.2"
build: 576
date: 2019-03-24
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerPostRespawnEvent
prs: [1622]
commits: ["830137acbe"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerPostRespawnEvent` is fired after a player has respawned.
`getRespawnedLocation()` returns (a copy of) where they ended up and `isBedSpawn()` whether it was their
bed.

## Before
`PlayerRespawnEvent` fires while the respawn is still being processed, so plugins that needed the
player at the final position usually scheduled a task one tick later.

## Now
```java
public Location getRespawnedLocation();
public boolean isBedSpawn();
```

## How to use
```java
@EventHandler
public void onPostRespawn(PlayerPostRespawnEvent event) {
    event.getPlayer().addPotionEffect(new PotionEffect(PotionEffectType.DAMAGE_RESISTANCE, 100, 4));
}
```
