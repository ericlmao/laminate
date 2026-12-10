---
title: "You can now react when an entity has stood in a nether portal long enough to teleport"
summary: "EntityPortalReadyEvent fires once the portal wait time is over and lets you change the target world or reset the entity's portal readiness."
version: "1.19"
build: 73
date: 2022-07-22
type: added
breaking: false
areas: [events, entities, world]
classes:
  - io.papermc.paper.event.entity.EntityPortalReadyEvent
prs: [5619]
commits: ["0193a9db5d", "4952c04610"]
---

## What changed
`io.papermc.paper.event.entity.EntityPortalReadyEvent` is a new cancellable `EntityEvent`. It fires
when an entity becomes ready to be teleported by a portal. Currently that is only after the required
number of ticks in a **nether portal**. It fires before `PlayerPortalEvent` / `EntityPortalEvent`.

## Before
`PlayerPortalEvent` and `EntityPortalEvent` fire only when the teleport is about to happen, after the
destination search. There was no hook at the moment the portal "charges", so you could not send the
entity to a different world before the search, or stop the countdown from completing.

## Now
- `World getTargetWorld()` / `void setTargetWorld(World)`: the world the portal will send the entity
  to. It is `null` when `allow-nether` is off or there is no destination. Setting `null` stops the
  teleport and the later portal events do not fire.
- `PortalType getPortalType()`
- Cancelling the event resets the entity's readiness for the current portal, so the entity has to
  wait again.

## How to use
```java
@EventHandler
public void onPortalReady(EntityPortalReadyEvent event) {
    if (event.getPortalType() != PortalType.NETHER) return;
    // Route every nether portal in the lobby world to a custom world.
    if (event.getEntity().getWorld().getName().equals("lobby")) {
        event.setTargetWorld(Bukkit.getWorld("minigame_nether"));
    }
}
```

`4952c04610` only renumbered the patch file (no API change).
