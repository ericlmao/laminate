---
title: "You can now tell why a player left the server"
summary: "PlayerQuitEvent#getReason() returns a QuitReason: DISCONNECTED, KICKED, TIMED_OUT or ERRONEOUS_STATE."
version: "1.16.4"
build: 278
date: 2020-11-14
type: added
breaking: false
areas: [events, players]
classes:
  - org.bukkit.event.player.PlayerQuitEvent
commits: ["b6d9d63436"]
---

## What changed

`PlayerQuitEvent` fires for every disconnect. Plugins could only guess the cause, for example by
remembering that `PlayerKickEvent` fired just before.

## Now

```java
// org.bukkit.event.player.PlayerQuitEvent
public PlayerQuitEvent(Player who, @Nullable String quitMessage, @Nullable QuitReason quitReason);
@NotNull public QuitReason getReason();

public enum QuitReason {
    DISCONNECTED,     // the client closed the connection
    KICKED,           // kicked by the server or a plugin
    TIMED_OUT,        // no keep-alive response
    ERRONEOUS_STATE   // invalid packets, invalid data, exceptions in the packet handler, ...
}
```

The old constructor defaults to `DISCONNECTED`. `DISCONNECTED` means the client severed the
connection, not necessarily that the player pressed "Disconnect".

## How to use

```java
@EventHandler
public void onQuit(PlayerQuitEvent event) {
    if (event.getReason() == PlayerQuitEvent.QuitReason.TIMED_OUT) {
        combatLog.ignore(event.getPlayer()); // don't punish players whose connection dropped
    }
}
```
