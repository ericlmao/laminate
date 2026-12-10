---
title: "PlayerPostRespawnEvent now has the same respawn details as PlayerRespawnEvent"
summary: "A new AbstractRespawnEvent base class gives both respawn events isBedSpawn, isAnchorSpawn, isMissingRespawnBlock, getRespawnReason and getRespawnLocation; the PlayerPostRespawnEvent constructor changed."
version: "1.21.5"
build: 18
date: 2025-04-14
type: changed
breaking: true
areas: [players, events]
classes:
  - io.papermc.paper.event.player.AbstractRespawnEvent
  - org.bukkit.event.player.PlayerRespawnEvent
  - com.destroystokyo.paper.event.player.PlayerPostRespawnEvent
prs: [12422, 11792]
commits: ["6b4ad08259", "567f63ae34"]
---

## What changed
Build 18 added `PlayerRespawnEvent#isMissingRespawnBlock()`, which is `true` when the player's
bed or respawn anchor is obstructed, or on the first death after it was destroyed or (for an
anchor) ran out of charges. This is the case where vanilla shows "You have no home bed or
charged respawn anchor, or it was obstructed".

Build 51 then moved all respawn information into a shared superclass,
`io.papermc.paper.event.player.AbstractRespawnEvent`, which both `PlayerRespawnEvent` and
`PlayerPostRespawnEvent` extend.

## Before
`PlayerPostRespawnEvent` only had `getRespawnedLocation()` and `isBedSpawn()`; to know whether
the player respawned at an anchor or why, you had to remember it from `PlayerRespawnEvent`.

## Now
`AbstractRespawnEvent` provides `getRespawnLocation()`, `isBedSpawn()`, `isAnchorSpawn()`,
`isMissingRespawnBlock()`, `getRespawnReason()` and the deprecated `getRespawnFlags()`.
`PlayerRespawnEvent` keeps `setRespawnLocation(Location)`. `PlayerPostRespawnEvent#getRespawnedLocation()`
is marked `@ApiStatus.Obsolete` in favour of `getRespawnLocation()`.

## How to use
```java
@EventHandler
public void onPostRespawn(PlayerPostRespawnEvent event) {
    if (event.isMissingRespawnBlock()) {
        event.getPlayer().sendMessage(Component.text("Your bed or anchor was missing, you are at world spawn."));
    }
    if (event.getRespawnReason() == PlayerRespawnEvent.RespawnReason.END_PORTAL) {
        // left the End
    }
}
```

## Migration
Listeners need no changes. Code that constructs these events must use the new constructors:
`PlayerPostRespawnEvent(Player, Location, boolean isBedSpawn, boolean isAnchorSpawn, boolean missingRespawnBlock, RespawnReason)`
and `PlayerRespawnEvent(Player, Location, boolean, boolean, boolean, RespawnReason)`. The
`PlayerRespawnEvent` constructor that took an `ImmutableSet.Builder<RespawnFlag>` and the
deprecated five-argument one were removed.
