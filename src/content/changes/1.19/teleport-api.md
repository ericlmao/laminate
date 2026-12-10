---
title: "Teleport entities with passengers, keep players mounted, and make players look at things"
summary: "New teleport overloads let an entity keep its passengers or vehicle, players can be teleported with client-side relative flags, rotated in place with setRotation, and turned to face a point or entity with lookAt."
version: "1.19"
build: 72
date: 2022-07-22
type: added
breaking: false
areas: [entities, players, events]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Player
  - org.bukkit.event.player.PlayerTeleportEvent
  - io.papermc.paper.entity.LookAnchor
  - io.papermc.paper.entity.RelativeTeleportFlag
prs: [6562]
commits: ["5deafd1969"]
---

## What changed
Bukkit's `Entity#teleport` refuses to move an entity that has passengers, and it always dismounts
an entity that is riding something. Paper 1.19 adds teleport overloads that can keep both, plus a few
player-only helpers: rotate a player without moving them, teleport them with client-side
"relative" axes so they keep their velocity, and make them look at a position or another entity.
All of this API is marked `@ApiStatus.Experimental`.

## Before
To move a mob together with its rider you had to eject every passenger, teleport each entity, and
re-add the passengers. Rotating a player meant teleporting them to a copy of their own location with
a new yaw and pitch, which resets velocity and fires a full teleport. Making a player face something
required computing yaw and pitch yourself.

## Now
On `Entity`:
- `boolean teleport(Location location, boolean ignorePassengers)`
- `boolean teleport(Location location, TeleportCause cause, boolean ignorePassengers)`
- `boolean teleport(Location location, boolean ignorePassengers, boolean dismount)`
- `boolean teleport(Location location, TeleportCause cause, boolean ignorePassengers, boolean dismount)`

`ignorePassengers = true` lets the entity be teleported while it has passengers. `dismount = false`
keeps it on its vehicle. Teleporting to a **different world** with passengers kept, or without
dismounting, returns `false` and does nothing.

On `Player`:
- `void setRotation(float yaw, float pitch)`
- `boolean teleport(Location, TeleportCause, boolean ignorePassengers, boolean dismount, RelativeTeleportFlag... teleportFlags)`.
  `RelativeTeleportFlag` is `X, Y, Z, YAW, PITCH`. The flags only affect the client: the player keeps
  their velocity on those axes; the target location does not change.
- `void lookAt(double x, double y, double z, LookAnchor playerAnchor)`
- `void lookAt(Location location, LookAnchor playerAnchor)`
- `void lookAt(Entity entity, LookAnchor playerAnchor, LookAnchor entityAnchor)`

`LookAnchor` is `FEET` or `EYES`: which part of the player (and of the target entity) the
direction is computed from.

`PlayerTeleportEvent` gained `willDismountPlayer()` and `getRelativeTeleportationFlags()` (an
immutable `Set<RelativeTeleportFlag>`).

## How to use
```java
// Move a horse together with its rider, without dismounting anyone.
Location target = arena.getSpawn();
boolean moved = horse.teleport(target, PlayerTeleportEvent.TeleportCause.PLUGIN, true, false);

// Turn a player towards a boss's eyes, measured from the player's eyes.
player.lookAt(boss, LookAnchor.EYES, LookAnchor.EYES);

// Snap the camera without moving the player.
player.setRotation(90f, 0f);
```

## Migration
This shape did not last: in 1.19.3 the boolean parameters and `RelativeTeleportFlag` were replaced
by a single `TeleportFlag...` vararg, and `lookAt(Location, …)` became `lookAt(Position, …)`. See
[Teleport options became TeleportFlag values](/laminate/changes/1.19.3/teleport-flags/).
