---
title: "You can now cancel an entity sitting down or standing up"
summary: "EntityToggleSitEvent fires when a sittable entity (such as a tamed wolf, cat or parrot) changes its sitting state, and it can be cancelled."
version: "1.19.2"
build: 226
date: 2022-10-22
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityToggleSitEvent
prs: [7579, 8495]
commits: ["6ea5aa37bd", "0b8f40cf6a"]
---

## What changed
Paper adds a cancellable event for entities that sit down or stand up.

## Before
There was no event; plugins had to detect the change by watching `Sittable#isSitting()` or player
interactions.

## Now
`io.papermc.paper.event.entity.EntityToggleSitEvent extends EntityEvent implements Cancellable`:
- `boolean getSittingState()`: the state the entity is changing to (`true` = sitting)
- `getEntity()` is inherited from `EntityEvent`

Since `0b8f40cf6a` (build 231) the event is no longer fired when the entity is loaded from disk.
That commit also removed the event's own `getEntity()` override; the inherited method returns the
same entity, so callers are not affected.

## How to use
```java
@EventHandler
public void onSit(EntityToggleSitEvent event) {
    if (event.getSittingState() && event.getEntity().getWorld().getName().equals("pvp")) {
        event.setCancelled(true); // pets stay standing in the PvP world
    }
}
```
