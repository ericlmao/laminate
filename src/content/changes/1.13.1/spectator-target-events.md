---
title: "You can now control which entity a spectator is watching"
summary: "PlayerStartSpectatingEntityEvent and PlayerStopSpectatingEntityEvent fire when a spectator-mode player starts or stops spectating an entity, and can be cancelled."
version: "1.13.1"
build: 376
date: 2018-10-18
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerStartSpectatingEntityEvent
  - com.destroystokyo.paper.event.player.PlayerStopSpectatingEntityEvent
prs: [1498]
commits: ["3b358452ba"]
---

## What changed
Two cancellable events in `com.destroystokyo.paper.event.player`:

- `PlayerStartSpectatingEntityEvent`: a spectator starts spectating an entity. `getCurrentSpectatorTarget()`
  is what they watched before (themselves if nothing), `getNewSpectatorTarget()` the new entity.
- `PlayerStopSpectatingEntityEvent`: a spectator stops spectating; `getSpectatorTarget()`.

The same commit touched the `PlayerArmorChangeEvent` patch (context only).

## Before
`Player#setSpectatorTarget` existed, but plugins were not told when the player changed targets
themselves (clicking an entity or pressing sneak).

## Now
```java
// PlayerStartSpectatingEntityEvent
public Entity getCurrentSpectatorTarget();
public Entity getNewSpectatorTarget();

// PlayerStopSpectatingEntityEvent
public Entity getSpectatorTarget();
```

## How to use
```java
@EventHandler
public void onSpectate(PlayerStartSpectatingEntityEvent event) {
    if (event.getNewSpectatorTarget() instanceof Player
            && !event.getPlayer().hasPermission("myplugin.spectate.players")) {
        event.setCancelled(true);
    }
}
```
