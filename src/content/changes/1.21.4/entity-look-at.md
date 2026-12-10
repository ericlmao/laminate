---
title: "Any entity can now be turned to look at a position"
summary: "lookAt(double, double, double, LookAnchor) and lookAt(Position, LookAnchor) moved from Player to Entity, so mobs, armor stands and other entities can be rotated to face a point."
version: "1.21.4"
build: 34
date: 2024-12-24
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Player
  - io.papermc.paper.entity.LookAnchor
prs: [11775]
commits: ["d568e175ee"]
---

## What changed
`Player` has had `lookAt` methods for a while. The two position-based overloads were moved up to
`Entity`, so they work on every entity.

## Before
Only players could be rotated this way. For other entities you computed yaw and pitch yourself and
called `setRotation(yaw, pitch)` or teleported the entity.

## Now
On `org.bukkit.entity.Entity`:
- `void lookAt(double x, double y, double z, LookAnchor entityAnchor)`
- `default void lookAt(Position position, LookAnchor entityAnchor)`

`entityAnchor` (`LookAnchor.EYES` or `LookAnchor.FEET`) chooses which part of the entity should
face the point. `Player#lookAt(Entity, LookAnchor, LookAnchor)`, which aims at another entity, is
still player-only.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEntityEvent event) {
    if (event.getRightClicked() instanceof ArmorStand stand) {
        Location eyes = event.getPlayer().getEyeLocation();
        stand.lookAt(eyes.getX(), eyes.getY(), eyes.getZ(), LookAnchor.EYES);
    }
}
```

## Migration
Source-compatible: calls on `Player` resolve to the inherited methods. Code compiled against the
old `Player` methods also keeps working because `Player` extends `Entity`.
