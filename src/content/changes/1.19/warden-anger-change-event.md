---
title: "You can now cancel or adjust a Warden's anger changes"
summary: "WardenAngerChangeEvent fires when a Warden's anger towards an entity changes and lets you cancel it or set the new value (max 150)."
version: "1.19"
build: 14
date: 2022-06-14
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.WardenAngerChangeEvent
prs: [7943]
commits: ["48f7a1a9ef"]
---

## What changed
The Warden arrived in Minecraft 1.19 with per-target anger. Paper added a cancellable event that fires
when a Warden's anger level changes because of another entity, so plugins can protect players or tune
how fast a Warden becomes hostile.

## Now
`io.papermc.paper.event.entity.WardenAngerChangeEvent extends EntityEvent implements Cancellable`:
- `Warden getEntity()`
- `Entity getTarget()`: the entity that triggered the change, may be `null`
- `int getOldAnger()`, `int getNewAnger()`
- `void setNewAnger(int)`: throws `IllegalArgumentException` above 150, the vanilla cap

Cancelling the event leaves the anger level unchanged.

## How to use
```java
@EventHandler
public void onWardenAnger(WardenAngerChangeEvent event) {
    if (event.getTarget() instanceof Player player && player.hasPermission("arena.staff")) {
        event.setCancelled(true); // Wardens ignore staff
        return;
    }
    // Make Wardens build up anger at half speed.
    int delta = event.getNewAnger() - event.getOldAnger();
    event.setNewAnger(Math.min(150, event.getOldAnger() + delta / 2));
}
```
