---
title: "You can now detect and cancel player jumps"
summary: "PlayerJumpEvent fires when the server detects that a player jumped, so plugins no longer have to infer jumps from PlayerMoveEvent."
version: "1.12.2"
build: 1222
date: 2017-09-28
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerJumpEvent
prs: []
commits: ["83c7399962", "a8c503b86f"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerJumpEvent` is called when the server detects the player
is jumping. Cancelling it moves or teleports the player back to `getFrom()` without firing another
event.

## Before
Plugins compared Y coordinates and on-ground flags in `PlayerMoveEvent`. The event's javadoc says it
was added "to avoid the overhead and special case logic that many plugins use when checking for jumps
via PlayerMoveEvent".

## Now
```java
public Location getFrom();
public void setFrom(Location from); // must be non-null with a world
public Location getTo();            // based on what the client sent
public boolean isCancelled();
public void setCancelled(boolean cancel);
```
`getTo()` comes from the client's movement packet and "typically has little relation to the arc of the
jump" (javadoc, `a8c503b86f`).

## How to use
```java
@EventHandler
public void onJump(PlayerJumpEvent event) {
    if (frozenPlayers.contains(event.getPlayer().getUniqueId())) {
        event.setCancelled(true);
    }
}
```
