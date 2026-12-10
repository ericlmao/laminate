---
title: "Teleporting entities now keeps passengers and follows vanilla behaviour"
summary: "API teleports no longer dismount passengers or close the player's inventory, entities can cross dimensions with passengers, relative velocity flags work on all entities, and the TeleportFlag.EntityState flags are deprecated for removal."
version: "1.21.10"
build: 85
date: 2025-10-23
type: changed
breaking: true
areas: [entities, players]
classes:
  - org.bukkit.entity.Entity
  - io.papermc.paper.entity.TeleportFlag
  - io.papermc.paper.entity.TeleportFlag$EntityState
  - org.bukkit.event.inventory.InventoryCloseEvent$Reason
prs: [13181, 13208]
commits: ["d98142efca", "5fd3c951d4"]
---

## What changed
PR 13181 reworked how `Entity#teleport` and `teleportAsync` work so they match the vanilla
`/tp` logic. The PR description calls this a breaking change. In short:
- Teleporting an entity with passengers is now supported by default; the passengers come along.
- Non-player entities can be teleported to another dimension together with their passengers.
  Teleporting a **player** with passengers to another dimension is still not supported and
  returns `false` (or completes the future with `false`).
- Paper no longer reuses the respawn logic when teleporting players between dimensions.
- `TeleportFlag.Relative` flags (keep velocity on an axis or rotation) now work for all
  entities, not only players.
- The player's open inventory is no longer closed by a teleport.
- `/tp` on entities keeps their velocity, as in vanilla.

## Before
To move a mount with its rider, or to teleport a player without closing their GUI, you passed
`TeleportFlag.EntityState.RETAIN_PASSENGERS`, `RETAIN_VEHICLE` or `RETAIN_OPEN_INVENTORY`.
Without them, passengers were ejected and the inventory was closed with
`InventoryCloseEvent.Reason.TELEPORT`.

## Now
- `TeleportFlag.EntityState` and all three constants are
  `@Deprecated(since = "1.21.10", forRemoval = true)`:
  - `RETAIN_PASSENGERS`: now the default. To drop passengers, call `Entity#removePassenger(Entity)` first.
  - `RETAIN_VEHICLE`: has not worked for many versions; the javadoc says it cannot be replicated.
  - `RETAIN_OPEN_INVENTORY`: inventories are no longer closed. Call `Player#closeInventory()` yourself if needed.
- `InventoryCloseEvent.Reason.TELEPORT` is deprecated; it is no longer used.
- New overload `CompletableFuture<Boolean> Entity#teleportAsync(Location, TeleportFlag...)`
  (PR 13208, build 99), which uses `TeleportCause.PLUGIN`.

## How to use
```java
// Move a horse together with its rider
horse.teleport(destination);

// Keep the player's velocity on Y while teleporting them
player.teleportAsync(destination, TeleportFlag.Relative.VELOCITY_Y)
    .thenAccept(success -> {
        if (!success) player.sendMessage(Component.text("Teleport failed"));
    });
```

## Migration
- Remove `EntityState` flags from your `teleport` calls.
- If your plugin relied on teleport ejecting passengers (for example to prevent players
  smuggling mobs into an arena), eject them explicitly with `entity.eject()` before teleporting.
- If you relied on teleport closing the open inventory, call `player.closeInventory()`.
- Expect `false` when teleporting a player who has passengers into another world.
