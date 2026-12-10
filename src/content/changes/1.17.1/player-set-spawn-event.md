---
title: "You can now intercept and change a player's spawn point"
summary: "PlayerSetSpawnEvent fires whenever a player's respawn location is set (bed, respawn anchor, command, plugin) and lets you cancel it, move it or change the notification."
version: "1.17.1"
build: 161
date: 2021-08-06
type: added
breaking: false
areas: [events, players, world]
classes:
  - com.destroystokyo.paper.event.player.PlayerSetSpawnEvent
prs: [5690]
commits: ["23e3a0ccb6"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerSetSpawnEvent` is called when a player's spawn point is
set, by the player or by something else. Cancelling it keeps the old spawn point.

## Before
No event covered the spawn point itself changing, whether through a bed, a respawn anchor,
`/spawnpoint` or `Player#setBedSpawnLocation`.

## Now
```java
public class PlayerSetSpawnEvent extends PlayerEvent implements Cancellable {
    public Cause getCause();
    @Nullable public Location getLocation();          // yaw is the spawn angle
    public void setLocation(@Nullable Location location);
    public boolean isForced();
    public void setForced(boolean forced);
    public boolean willNotifyPlayer();
    public void setNotifyPlayer(boolean notifyPlayer);
    @Nullable public Component getNotification();
    public void setNotification(@Nullable Component notification);

    public enum Cause { BED, RESPAWN_ANCHOR, PLAYER_RESPAWN, COMMAND, PLUGIN, UNKNOWN }
}
```
A `null` location removes the spawn point. `isForced()` is the same "force" flag that
`Player#setBedSpawnLocation(Location, boolean)` takes. The notification is the message sent to the
player when `willNotifyPlayer()` is true; set it to `null` to send nothing. `Cause.PLAYER_RESPAWN`
covers the spawn point being set as part of respawning, `Cause.COMMAND` the `/spawnpoint` command and
`Cause.PLUGIN` calls to `Player#setBedSpawnLocation`.

## How to use
```java
@EventHandler
public void onSetSpawn(PlayerSetSpawnEvent event) {
    if (event.getCause() == PlayerSetSpawnEvent.Cause.BED
            && event.getPlayer().getWorld().getName().equals("event_world")) {
        event.setCancelled(true);
        event.getPlayer().sendMessage(Component.text("Beds do not set your spawn here."));
    }
}
```
