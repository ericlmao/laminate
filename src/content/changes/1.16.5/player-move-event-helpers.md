---
title: "PlayerMoveEvent can now tell you what actually changed"
summary: "PlayerMoveEvent gained hasChangedPosition(), hasExplicitlyChangedPosition(), hasChangedBlock(), hasExplicitlyChangedBlock() and hasChangedOrientation()."
version: "1.16.5"
build: 632
date: 2021-04-30
type: added
breaking: false
areas: [events, players]
classes:
  - org.bukkit.event.player.PlayerMoveEvent
prs: [5553]
commits: ["7579c26678", "b28ad17ac9"]
---

## What changed

`PlayerMoveEvent` fires for head rotation as well as movement. Most listeners only care about
block changes, and every plugin wrote the same comparison code.

## Before

```java
Location from = event.getFrom(), to = event.getTo();
if (from.getBlockX() == to.getBlockX() && from.getBlockY() == to.getBlockY()
        && from.getBlockZ() == to.getBlockZ()) {
    return;
}
```

## Now

```java
// org.bukkit.event.player.PlayerMoveEvent
boolean hasChangedPosition();            // x, y or z differ, or the world changed
boolean hasExplicitlyChangedPosition();  // x, y or z differ
boolean hasChangedBlock();               // block x, y or z differ, or the world changed
boolean hasExplicitlyChangedBlock();     // block x, y or z differ
boolean hasChangedOrientation();         // yaw or pitch differ
```

The `hasExplicitly...` variants and the world checks were added by b28ad17ac9, a few hours after
the first version, so that a teleport to the same coordinates in another world counts as a change.
`PlayerTeleportEvent` extends `PlayerMoveEvent` and has the same methods.

## How to use

```java
@EventHandler(ignoreCancelled = true)
public void onMove(PlayerMoveEvent event) {
    if (!event.hasChangedBlock()) return;
    regions.handleEnterLeave(event.getPlayer(), event.getFrom(), event.getTo());
}
```
