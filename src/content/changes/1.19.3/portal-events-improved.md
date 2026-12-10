---
title: "EntityPortalEvent tells you the portal type, and portal destinations are documented"
summary: "EntityPortalEvent#getPortalType() returns NETHER, ENDER or CUSTOM, and the javadoc now explains that getTo() is a search start point for nether portals but the exact destination for end portals."
version: "1.19.3"
build: 344
date: 2022-12-17
type: added
breaking: false
areas: [events, entities, world]
classes:
  - org.bukkit.event.entity.EntityPortalEvent
  - org.bukkit.event.player.PlayerPortalEvent
prs: [8679]
commits: ["f7a13449e2"]
---

## What changed
For non-player entities there was no way to know which kind of portal triggered `EntityPortalEvent`,
and the meaning of `getTo()` was unclear.

## Now
`EntityPortalEvent`:
- `PortalType getPortalType()`. Events created with the old constructors report
  `PortalType.CUSTOM`.
- New constructor `EntityPortalEvent(Entity, Location from, Location to, int searchRadius, PortalType)`.
- `getTo()` / `setTo(Location)`: for `PortalType.NETHER` this is the **starting point** of the
  search for a destination portal (the from-location scaled for the dimension and clamped inside the
  world border). For `PortalType.ENDER` it is the exact destination: the world spawn when leaving the
  End, the End spawn platform when entering it. `setTo(null)` cancels.

`PlayerPortalEvent` overrides `getTo()` / `setTo()` with the same documentation (by
`TeleportCause.NETHER_PORTAL` / `END_PORTAL`). Its inherited `willDismountPlayer()` and
`getRelativeTeleportationFlags()` are deprecated there because they have no effect.

## How to use
```java
@EventHandler
public void onEntityPortal(EntityPortalEvent event) {
    if (event.getPortalType() == PortalType.ENDER && event.getEntity() instanceof Item) {
        event.setCancelled(true); // no item farms through end portals
    }
}
```
