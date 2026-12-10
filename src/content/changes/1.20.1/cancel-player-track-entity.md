---
title: "You can now stop a player from tracking (seeing) an entity"
summary: "PlayerTrackEntityEvent is now cancellable; cancelling it keeps the entity from being sent to that player."
version: "1.20.1"
build: 141
date: 2023-08-21
type: changed
breaking: false
areas: [events, entities, players]
classes:
  - io.papermc.paper.event.player.PlayerTrackEntityEvent
prs: [8605]
commits: ["5bf82aa136"]
---

## What changed
`PlayerTrackEntityEvent` fires when an entity comes into a player's tracking range and is about to
be sent to their client. It now implements `Cancellable`.

## Before
The event was informational only. Hiding an entity from one player needed
`Player#hideEntity(Plugin, Entity)` calls kept in sync by the plugin.

## Now
`PlayerTrackEntityEvent#setCancelled(true)` skips sending the entity to that player. The server
retries on later tracker updates, so the event fires again while the player stays in range; cancel
it every time to keep the entity hidden.

## How to use
```java
@EventHandler
public void onTrack(PlayerTrackEntityEvent event) {
    if (event.getEntity() instanceof Item item && isPrivateDrop(item, event.getPlayer())) {
        event.setCancelled(true);
    }
}
```
