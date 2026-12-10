---
title: "PlayerRespawnEvent now tells you if the respawn comes from the End portal"
summary: "PlayerRespawnEvent#getRespawnFlags() returns a set of RespawnFlag values: BED_SPAWN, ANCHOR_SPAWN and END_PORTAL, the last one marking a respawn caused by leaving the End through its exit portal."
version: "1.16.5"
build: 633
date: 2021-04-30
type: added
breaking: false
areas: [events, players]
classes:
  - org.bukkit.event.player.PlayerRespawnEvent
prs: [5533]
commits: ["f56989c97d"]
---

## What changed

Leaving the End through the exit portal is handled by the server as a respawn, so
`PlayerRespawnEvent` fires for it as well as for deaths. Plugins could not tell the two apart.

## Now

```java
// org.bukkit.event.player.PlayerRespawnEvent
@NotNull Set<RespawnFlag> getRespawnFlags();
public PlayerRespawnEvent(Player respawnPlayer, Location respawnLocation, boolean isBedSpawn,
                          boolean isAnchorSpawn, ImmutableSet.Builder<RespawnFlag> respawnFlags);

public enum RespawnFlag { BED_SPAWN, ANCHOR_SPAWN, END_PORTAL }
```

`BED_SPAWN` and `ANCHOR_SPAWN` mirror `isBedSpawn()` and `isAnchorSpawn()`. The previous
constructor is deprecated.

## How to use

```java
@EventHandler
public void onRespawn(PlayerRespawnEvent event) {
    if (event.getRespawnFlags().contains(PlayerRespawnEvent.RespawnFlag.END_PORTAL)) {
        return; // not a death: keep their kit and don't count it
    }
    kits.giveRespawnKit(event.getPlayer());
}
```
