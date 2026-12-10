---
title: "You can now detect every disconnect, including players who never fully joined"
summary: "PlayerConnectionCloseEvent fires when a connection that passed AsyncPlayerPreLoginEvent closes, whether or not the player reached the world."
version: "1.13.2"
build: 479
date: 2018-12-13
type: added
breaking: false
areas: [players, events, network]
classes:
  - com.destroystokyo.paper.event.player.PlayerConnectionCloseEvent
prs: [1552]
commits: ["9cf4eeda47"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerConnectionCloseEvent` is invoked when a player has
disconnected. Its guarantees, from the javadoc:

- It fires for players who had not logged into the world yet, unlike `PlayerQuitEvent`.
- For players who were in the world it fires after `PlayerQuitEvent`; whether a `Player` object can
  still be found is undefined.
- It never fires unless `AsyncPlayerPreLoginEvent` fired before for that connection, and a cancelled
  `AsyncPlayerPreLoginEvent` guarantees it is not called.
- In online mode, the UUID and name are validated.
- It may be called sync or async; check `isAsynchronous()`.

## Before
Plugins that load data in `AsyncPlayerPreLoginEvent` had no reliable hook to release it when the login
failed later (for example a kick in `PlayerLoginEvent`), because `PlayerQuitEvent` only fires for
players who joined.

## Now
```java
public UUID getPlayerUniqueId();
public String getPlayerName();
public InetAddress getIpAddress();
```

## How to use
```java
@EventHandler
public void onPreLogin(AsyncPlayerPreLoginEvent event) {
    sessions.put(event.getUniqueId(), database.load(event.getUniqueId()));
}

@EventHandler
public void onClose(PlayerConnectionCloseEvent event) {
    sessions.remove(event.getPlayerUniqueId()); // always cleaned up, joined or not
}
```
