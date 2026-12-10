---
title: "Entity#teleportAsync accepts TeleportFlags"
summary: "A new teleportAsync(Location, TeleportCause, TeleportFlag...) overload loads the target chunk asynchronously and then teleports with flags such as RETAIN_PASSENGERS or relative rotation."
version: "1.20.4"
build: 468
date: 2024-04-06
type: added
breaking: false
areas: [entities, players, world]
classes:
  - org.bukkit.entity.Entity
  - io.papermc.paper.entity.TeleportFlag
prs: [10371]
commits: ["a774fbaca8"]
---

## What changed
`Entity#teleport(Location, TeleportCause, TeleportFlag...)` could keep passengers or use relative
rotation, but the async variant had no flags. Now both have the same options.

## Before
To teleport with passengers to an unloaded chunk you had to load it first
(`World#getChunkAtAsync`) and then call the synchronous `teleport` with flags.

## Now
- `CompletableFuture<Boolean> Entity#teleportAsync(Location, TeleportCause, TeleportFlag... flags)`.
- `teleportAsync(Location)` and `teleportAsync(Location, TeleportCause)` call it with no flags.
- Flags: `TeleportFlag.EntityState.RETAIN_PASSENGERS`, `RETAIN_VEHICLE`, `RETAIN_OPEN_INVENTORY`, and
  `TeleportFlag.Relative.X`, `Y`, `Z`, `YAW`, `PITCH`.

## How to use
```java
horse.teleportAsync(destination, PlayerTeleportEvent.TeleportCause.PLUGIN,
        TeleportFlag.EntityState.RETAIN_PASSENGERS)
    .thenAccept(success -> {
        if (!success) rider.sendMessage(Component.text("Teleport failed"));
    });
```
