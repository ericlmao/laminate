---
title: "You can now tell when a player starts or stops tracking an entity"
summary: "PlayerTrackEntityEvent and PlayerUntrackEntityEvent fire when an entity enters or leaves a player's tracking range, the moment the client is told to show or remove it."
version: "1.19.2"
build: 304
date: 2022-12-03
type: added
breaking: false
areas: [events, players, entities, network]
classes:
  - io.papermc.paper.event.player.PlayerTrackEntityEvent
  - io.papermc.paper.event.player.PlayerUntrackEntityEvent
prs: [4722]
commits: ["96fdafd935"]
---

## What changed
The server only sends an entity to clients within its tracking range. Paper now fires an event when
a player begins tracking an entity and when they stop.

## Before
Plugins that attach client-side things to entities (fake name tags, packet-based holograms,
per-player glowing) had to poll distances or intercept spawn and destroy packets themselves.

## Now
Two non-cancellable `PlayerEvent`s, each with `Entity getEntity()`:
- `io.papermc.paper.event.player.PlayerTrackEntityEvent`: the player is about to track the entity
- `io.papermc.paper.event.player.PlayerUntrackEntityEvent`: the player stops tracking the entity

They are called from vanilla's `Entity#startSeenByPlayer` / `stopSeenByPlayer` hooks, which run when
the server starts or stops sending that entity to the player.

## How to use
```java
@EventHandler
public void onTrack(PlayerTrackEntityEvent event) {
    if (event.getEntity() instanceof ArmorStand stand && holograms.isHologram(stand)) {
        holograms.sendExtraLines(event.getPlayer(), stand);
    }
}

@EventHandler
public void onUntrack(PlayerUntrackEntityEvent event) {
    holograms.forget(event.getPlayer(), event.getEntity());
}
```
(`holograms` stands for your own hologram manager.)
