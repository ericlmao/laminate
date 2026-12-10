---
title: "TeleportCause.CHORUS_FRUIT is now CONSUMABLE_EFFECT"
summary: "Random teleports from any item with a teleport_randomly consume effect report TeleportCause.CONSUMABLE_EFFECT; CHORUS_FRUIT is a deprecated alias of it."
version: "1.21.5"
build: 84
date: 2025-05-18
type: deprecated
breaking: false
areas: [players, events]
classes:
  - org.bukkit.event.player.PlayerTeleportEvent
prs: [12546]
commits: ["cc38032bee"]
---

## What changed
Since 1.21.2 any item can have a consumable with a `teleport_randomly` effect, not only chorus
fruit. The cause name now reflects that.

## Now
`PlayerTeleportEvent.TeleportCause.CONSUMABLE_EFFECT` is the cause for teleports from a
`ConsumeEffect.TeleportRandomly` effect. `TeleportCause.CHORUS_FRUIT` is now a
`static final` field pointing to `CONSUMABLE_EFFECT`, deprecated for removal.

## How to use
```java
@EventHandler
public void onTeleport(PlayerTeleportEvent event) {
    if (event.getCause() == PlayerTeleportEvent.TeleportCause.CONSUMABLE_EFFECT
        && event.getTo().getWorld().getName().equals("spawn")) {
        event.setCancelled(true);
    }
}
```

## Migration
Replace `CHORUS_FRUIT` with `CONSUMABLE_EFFECT`. Since `CHORUS_FRUIT` is no longer an enum
constant, it cannot be used as a `case` label in a `switch` over `TeleportCause`.
