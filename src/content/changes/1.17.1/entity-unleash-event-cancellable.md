---
title: "EntityUnleashEvent can now be cancelled"
summary: "EntityUnleashEvent implements Cancellable, so plugins can keep an entity on its leash."
version: "1.17.1"
build: 178
date: 2021-08-13
type: changed
breaking: false
areas: [events, entities]
classes:
  - org.bukkit.event.entity.EntityUnleashEvent
prs: [4993]
commits: ["ce43ce8265"]
---

## What changed
`org.bukkit.event.entity.EntityUnleashEvent` (and its subclass `PlayerUnleashEntityEvent`) now
implement `org.bukkit.event.Cancellable` with `isCancelled()` and `setCancelled(boolean)`.

## Before
The event was informational only. Keeping a mob leashed meant re-attaching the leash a tick later.

## Now
Cancelling the event keeps the leash in place.

## How to use
```java
@EventHandler
public void onUnleash(EntityUnleashEvent event) {
    if (event.getReason() == EntityUnleashEvent.UnleashReason.DISTANCE
            && event.getEntity().getScoreboardTags().contains("tethered")) {
        event.setCancelled(true);
    }
}
```
