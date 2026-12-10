---
title: "Teleport options became TeleportFlag values"
summary: "The boolean ignorePassengers/dismount teleport overloads and RelativeTeleportFlag from 1.19 were replaced by Entity#teleport(Location, [TeleportCause,] TeleportFlag...), with flags for keeping passengers, the vehicle, the open inventory, and relative player axes."
version: "1.19.3"
build: 435
date: 2023-03-04
type: changed
breaking: true
areas: [entities, players, events]
classes:
  - io.papermc.paper.entity.TeleportFlag
  - io.papermc.paper.entity.RelativeTeleportFlag
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Player
  - org.bukkit.event.player.PlayerTeleportEvent
prs: [8855]
commits: ["d30cda1273"]
---

## What changed
The experimental [teleport API from 1.19](/laminate/changes/1.19/teleport-api/) used boolean
parameters (`ignorePassengers`, `dismount`) and a player-only `RelativeTeleportFlag...` vararg.
Every new option would have needed more overloads, so it was replaced by one flag type.

## Before
```java
entity.teleport(location, TeleportCause.PLUGIN, true, false);   // keep passengers, keep vehicle
player.teleport(location, TeleportCause.PLUGIN, false, true, RelativeTeleportFlag.YAW);
```

## Now
`io.papermc.paper.entity.TeleportFlag` is a sealed interface with two enums:
- `TeleportFlag.EntityState`:
  - `RETAIN_PASSENGERS`: teleport without removing passengers first. Cross-world teleports with
    passengers fail (return `false`).
  - `RETAIN_VEHICLE`: do not dismount the entity. Cross-world teleports of a riding entity fail.
  - `RETAIN_OPEN_INVENTORY`: a player's open inventory is not closed. Ignored for cross-world
    teleports.
- `TeleportFlag.Relative` (players only): `X`, `Y`, `Z`, `YAW`, `PITCH`. These are client-side: the
  player keeps velocity on those axes; the destination does not change.

Methods on `Entity`:
- `boolean teleport(Location location, TeleportFlag... teleportFlags)` (cause `PLUGIN`)
- `boolean teleport(Location location, TeleportCause cause, TeleportFlag... teleportFlags)`

`PlayerTeleportEvent#getRelativeTeleportationFlags()` returns `Set<TeleportFlag.Relative>`.

## How to use
```java
// Move a boat together with its passengers and keep the player's chest GUI open.
boat.teleport(dock, TeleportFlag.EntityState.RETAIN_PASSENGERS);

player.teleport(checkpoint, PlayerTeleportEvent.TeleportCause.PLUGIN,
        TeleportFlag.EntityState.RETAIN_OPEN_INVENTORY,
        TeleportFlag.Relative.YAW, TeleportFlag.Relative.PITCH); // keep where they look
```

## Migration
| 1.19 to 1.19.2 | 1.19.3 |
| --- | --- |
| `teleport(loc, true)` | `teleport(loc, TeleportFlag.EntityState.RETAIN_PASSENGERS)` |
| `teleport(loc, cause, true, false)` | `teleport(loc, cause, RETAIN_PASSENGERS, RETAIN_VEHICLE)` |
| `teleport(loc, cause, false, true, RelativeTeleportFlag.X)` | `teleport(loc, cause, TeleportFlag.Relative.X)` |
| `RelativeTeleportFlag` | `TeleportFlag.Relative` |

`RelativeTeleportFlag` and all four boolean overloads were removed, so plugins using them fail to
compile and fail at runtime with `NoSuchMethodError`. The API was experimental, which is why it was
changed without a deprecation period.
