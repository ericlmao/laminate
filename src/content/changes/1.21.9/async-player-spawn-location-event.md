---
title: "You can now pick a joining player's spawn location before the player entity exists"
summary: "The new AsyncPlayerSpawnLocationEvent fires during the configuration phase, off the main thread, and replaces the Spigot PlayerSpawnLocationEvent, which is now deprecated for removal."
version: "1.21.9"
build: 1
date: 2025-09-17
type: added
breaking: false
areas: [players, events]
classes:
  - io.papermc.paper.event.player.AsyncPlayerSpawnLocationEvent
  - org.spigotmc.event.player.PlayerSpawnLocationEvent
  - org.bukkit.event.player.PlayerJoinEvent
prs: [13081]
commits: ["7e706369b4", "4d7185f6ab", "2efb400a13"]
---

## What changed
In 1.21.9 the server chooses where a joining player spawns while the connection is still in
the configuration phase, before a `Player` entity normally exists. Paper added
`AsyncPlayerSpawnLocationEvent` for this step. It is called asynchronously, and the player stays
in the configuration phase until every listener has returned and the chosen spawn location is
loaded. The event is marked `@ApiStatus.Experimental`.

The old `org.spigotmc.event.player.PlayerSpawnLocationEvent` still fires, but it is now
`@Deprecated(since = "1.21.9", forRemoval = true)` and carries a `@Warning`: listening to it
forces the player object to be created early, and using anything but `getUniqueId()` and
`getName()` from `getPlayer()` is undefined behaviour.

## Before
You listened to `PlayerSpawnLocationEvent` (or teleported the player in `PlayerJoinEvent`) and
called `setSpawnLocation(Location)`.

## Now
`AsyncPlayerSpawnLocationEvent` (package `io.papermc.paper.event.player`):
- `PlayerConfigurationConnection getConnection()`: the connection; use
  `getConnection().getProfile()` for the name and UUID.
- `Location getSpawnLocation()` / `void setSpawnLocation(Location)`: the location (a clone is stored).
  Returning players default to the location saved in their player data; new players default to
  the spawn location of `Server#getRespawnWorld()`.
- `boolean isNewPlayer()`: `true` when the player is joining this server for the first time
  (added in build 6, PR 13081).

The `PlayerJoinEvent` javadoc now states that it fires once the player is placed in loaded
chunks and that teleporting the player inside that event gives undefined behaviour; change
the spawn location in `AsyncPlayerSpawnLocationEvent` instead.

## How to use
```java
@EventHandler
public void onSpawnLocation(AsyncPlayerSpawnLocationEvent event) {
    if (event.isNewPlayer()) {
        World lobby = Bukkit.getWorld("lobby");
        if (lobby != null) {
            event.setSpawnLocation(lobby.getSpawnLocation());
        }
    }
    getLogger().info(event.getConnection().getProfile().getName()
        + " will spawn at " + event.getSpawnLocation());
}
```

The event runs off the main thread. Only read world data that is safe to access asynchronously
(for example a cached `Location`), and do not touch entities from the listener.

## Migration
Replace `PlayerSpawnLocationEvent` listeners with `AsyncPlayerSpawnLocationEvent`. Use the
profile from `getConnection().getProfile()` instead of `getPlayer()`. Move any teleport done
in `PlayerJoinEvent` to set the initial position into this event.
