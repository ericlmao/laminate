---
title: "You can now listen to (and cancel) mob movement with EntityMoveEvent"
summary: "io.papermc.paper.event.entity.EntityMoveEvent fires when a living entity such as a mob moves or turns, with from/to locations and the same change helpers as PlayerMoveEvent."
version: "1.16.5"
build: 446
date: 2021-01-28
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityMoveEvent
prs: [4614, 5591]
commits: ["d9f5f70188", "d7625d926d"]
---

## What changed

Bukkit only has `PlayerMoveEvent`. Paper adds an equivalent for living entities. The server
only fires it when at least one plugin has registered a listener for it, because it would
otherwise be created for every moving mob every tick.

## Before

Plugins polled entity locations every tick from a repeating task, or used pathfinding events
that only cover path targets.

## Now

```java
// io.papermc.paper.event.entity.EntityMoveEvent extends EntityEvent implements Cancellable
public EntityMoveEvent(@NotNull LivingEntity entity, @NotNull Location from, @NotNull Location to);
@NotNull LivingEntity getEntity();
@NotNull Location getFrom();   void setFrom(@NotNull Location from);
@NotNull Location getTo();     void setTo(@NotNull Location to);

// added by d7625d926d, same as PlayerMoveEvent
boolean hasChangedPosition();            // x/y/z or world changed
boolean hasExplicitlyChangedPosition();  // x/y/z changed
boolean hasChangedBlock();               // block coordinates or world changed
boolean hasExplicitlyChangedBlock();     // block coordinates changed
boolean hasChangedOrientation();         // yaw or pitch changed
```

## How to use

```java
@EventHandler
public void onMobMove(EntityMoveEvent event) {
    if (!event.hasChangedBlock()) return; // ignore head turns and sub-block movement
    if (protectedArea.contains(event.getTo()) && event.getEntity() instanceof Monster) {
        event.setCancelled(true);
    }
}
```
