---
title: "Configuration API: work with players during login and the configuration phase, and pull joined players back into it"
summary: "New PlayerConnection types and connection events let plugins validate logins, run async setup while a player is still in the configuration phase, reconfigure joined players, and decide whether a full server lets someone in; PlayerLoginEvent is deprecated."
version: "1.21.7"
build: 2
date: 2025-06-26
type: added
breaking: true
areas: [players, events, network]
classes:
  - io.papermc.paper.connection.PlayerConnection
  - io.papermc.paper.connection.PlayerCommonConnection
  - io.papermc.paper.connection.PlayerConfigurationConnection
  - io.papermc.paper.connection.PlayerGameConnection
  - io.papermc.paper.connection.PlayerLoginConnection
  - io.papermc.paper.event.connection.PlayerConnectionValidateLoginEvent
  - io.papermc.paper.event.connection.configuration.AsyncPlayerConnectionConfigureEvent
  - io.papermc.paper.event.connection.configuration.PlayerConnectionInitialConfigureEvent
  - io.papermc.paper.event.connection.configuration.PlayerConnectionReconfigureEvent
  - io.papermc.paper.event.player.PlayerServerFullCheckEvent
  - org.bukkit.event.player.PlayerLoginEvent
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
  - org.bukkit.event.player.PlayerLinksSendEvent
  - org.bukkit.entity.Player
prs: [12301]
commits: ["7f60924390"]
---

## What changed
Since 1.20.2 the protocol has a configuration phase between login and joining the world, where
the server sends registries, resource packs and links. Plugins had no API for it: they could act
in `AsyncPlayerPreLoginEvent` (no connection object) or `PlayerLoginEvent` (which forces Paper to
create the player entity early) and then had to wait for `PlayerJoinEvent`. Paper now models each
connection stage. The API is `@ApiStatus.Experimental`.

This commit (PR 12301) is not in Paper's build changelog: it landed on the 1.21.7 branch before
the first 1.21.7 build, so it first shipped in 1.21.7 build 2.

## Now
Connection types (`io.papermc.paper.connection`):
- `PlayerConnection`: `disconnect(Component)`, `isTransferred()`, `getAddress()`,
  `getClientAddress()`, `getVirtualHost()`, `getHAProxyAddress()`.
- `PlayerLoginConnection` (login stage): `getAuthenticatedProfile()`, `getUnsafeProfile()`, `retrieveCookie(NamespacedKey)`.
- `PlayerCommonConnection` (configuration and game): cookies, `sendReportDetails(Map)`,
  `sendLinks(ServerLinks)`, `transfer(String, int)`, `getClientOption(ClientOption)`.
- `PlayerConfigurationConnection`: `getAudience()`, `getProfile()`, `clearChat()`, `completeReconfiguration()`.
- `PlayerGameConnection`: `getPlayer()`, `reenterConfiguration()`. Get it with `Player#getConnection()`.

Events:
- `PlayerConnectionValidateLoginEvent`: replaces the login checks of `PlayerLoginEvent`.
  `getConnection()`, `allow()`, `kickMessage(Component)`, `getKickMessage()`, `isAllowed()`.
  Fired when a player first logs in and again when they finish configuration.
- `PlayerConnectionInitialConfigureEvent` / `PlayerConnectionReconfigureEvent`: a connection
  enters configuration for the first time, or is sent back into it.
- `AsyncPlayerConnectionConfigureEvent`: fired asynchronously after configuration and before the
  player enters the world; the connection waits until all listeners return.
- `PlayerServerFullCheckEvent`: `getPlayerProfile()`, `isAllowed()`, `allow(boolean)`,
  `deny(Component)`, `kickMessage()`. Use it to let players bypass the player limit.
- `AsyncPlayerPreLoginEvent#getConnection()` returns the `PlayerLoginConnection`.

## How to use
```java
@EventHandler
public void onConfigure(AsyncPlayerConnectionConfigureEvent event) {
    PlayerConfigurationConnection connection = event.getConnection();
    // runs off the main thread; the connection does not continue until listeners return
    PlayerData data = database.load(connection.getProfile().getId()); // blocking is fine here
    cache.put(connection.getProfile().getId(), data);
}

@EventHandler
public void onFullCheck(PlayerServerFullCheckEvent event) {
    if (vipList.contains(event.getPlayerProfile().getId())) {
        event.allow(true);
    }
}

// send a joined player back to the configuration screen, e.g. to resend registries
player.getConnection().reenterConfiguration();
```

## Migration
- `PlayerLoginEvent` is deprecated (and annotated with `@Warning`) because listening to it creates
  the player entity early. While any plugin listens to it, the server logs those plugins and
  `reenterConfiguration()` is unavailable. Move ban/whitelist style checks to
  `PlayerConnectionValidateLoginEvent` and player-limit bypasses to `PlayerServerFullCheckEvent`.
- `PlayerLinksSendEvent` no longer extends `PlayerEvent`; it is fired during configuration, so
  `getPlayer()` is gone. Use `getConnection()` (a `PlayerCommonConnection`). Its constructor now
  takes a `PlayerConfigurationConnection`.
- The public `AsyncPlayerPreLoginEvent` constructor gained a `PlayerLoginConnection` parameter.
