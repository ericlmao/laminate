---
title: "Connection events and players now expose the raw SocketAddress for Unix domain sockets"
summary: "Player, NetworkClient, ServerListPingEvent, PlayerLoginEvent, AsyncPlayerPreLoginEvent and PlayerConnectionCloseEvent gained SocketAddress getters, and their InetAddress getters return the loopback address for Unix domain socket connections instead of failing."
version: "26.3"
build: 196
date: 2026-10-16
type: changed
breaking: true
areas: [network, events, players]
classes:
  - org.bukkit.entity.Player
  - com.destroystokyo.paper.network.NetworkClient
  - org.bukkit.event.server.ServerListPingEvent
  - org.bukkit.event.player.PlayerLoginEvent
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
  - com.destroystokyo.paper.event.player.PlayerConnectionCloseEvent
  - io.papermc.paper.connection.PlayerConnection
prs: [13731]
commits: ["7ec11b289e"]
---

## What changed
Paper can listen on a Unix domain socket (typically behind a proxy on the same machine). Such a
connection has no IP address, but the API typed every address as `InetAddress` or
`InetSocketAddress`. 26.3 adds `SocketAddress` getters that return the real address type, and
the existing IP getters fall back to the loopback address.

## Now
New getters:

- `Player#getSocketAddress()` and `NetworkClient#getSocketAddress()`
- `ServerListPingEvent#getSocketAddress()`
- `PlayerLoginEvent#getRealSocketAddress()`
- `AsyncPlayerPreLoginEvent#getRawSocketAddress()`
- `PlayerConnectionCloseEvent#getSocketAddress()`

Existing getters now return the loopback address for Unix domain socket connections (until a
proxy has forwarded the real player IP): `Player#getAddress()`, `NetworkClient#getAddress()`,
`ServerListPingEvent#getAddress()`, `PlayerLoginEvent#getRealAddress()`,
`AsyncPlayerPreLoginEvent#getRawAddress()`, `PlayerConnectionCloseEvent#getIpAddress()`.
`Player#getAddress()` is also annotated `@Nullable` now. The javadoc of
`PlayerConnection#getAddress()` notes the same loopback fallback.

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    SocketAddress address = event.getPlayer().getSocketAddress();
    if (address instanceof InetSocketAddress inet) {
        getLogger().info(event.getPlayer().getName() + " joined from " + inet.getHostString());
    } else {
        getLogger().info(event.getPlayer().getName() + " joined through " + address);
    }
}
```

## Migration
Only code that constructs these events is affected:

- `ServerListPingEvent` constructors take a `SocketAddress` instead of an `InetAddress`.
- `AsyncPlayerPreLoginEvent(String, InetAddress, SocketAddress rawAddress, UUID, boolean, PlayerProfile, String, PlayerLoginConnection)`
  replaces the `InetAddress rawAddress` version.
- `PlayerConnectionCloseEvent(UUID, String, SocketAddress, boolean)` replaces the `InetAddress` version.
- `PlayerLoginEvent` has a new `SocketAddress` constructor; the `InetAddress` one is now
  `@ApiStatus.Internal`.
