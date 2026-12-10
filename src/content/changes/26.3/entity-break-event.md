---
title: "Breaking any block-attached entity now fires EntityBreakEvent"
summary: "EntityBreakEvent and EntityBreakByEntityEvent cover every block-attached entity (not only Hanging ones), with the same remove causes as HangingBreakEvent."
version: "26.3"
build: 1
date: 2026-09-15
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityBreakEvent
  - io.papermc.paper.event.entity.EntityBreakByEntityEvent
commits: ["2307f8f477"]
---

## What changed
`HangingBreakEvent` only fires for entities that implement `Hanging` (paintings, item frames,
leash knots). Minecraft 26.3's new cushion entity (`org.bukkit.entity.Cushion`) is also attached
to a block but is not `Hanging`, so it needed a different event. Paper 26.3 adds a general one in
`io.papermc.paper.event.entity` that fires for every block-attached entity.

## Now
- `EntityBreakEvent` (cancellable): `getCause()` returns `EntityBreakEvent.RemoveCause`
  (`ENTITY`, `EXPLOSION`, `OBSTRUCTION`, `PHYSICS`, `DEFAULT`).
- `EntityBreakByEntityEvent extends EntityBreakEvent`: adds `Entity getRemover()` and
  `DamageSource getDamageSource()`.

For `Hanging` entities the server still calls `HangingBreakEvent` / `HangingBreakByEntityEvent`
first, then calls `EntityBreakEvent` with the hanging event's cancelled state already applied, so
either event can cancel the break.

## How to use
```java
@EventHandler
public void onBreak(EntityBreakEvent event) {
    if (event.getCause() == EntityBreakEvent.RemoveCause.EXPLOSION
            && protectedArea.contains(event.getEntity().getLocation().toVector())) {
        event.setCancelled(true);
    }
}
```
