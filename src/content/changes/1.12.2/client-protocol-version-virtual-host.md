---
title: "You can now read a player's protocol version and the hostname they connected with"
summary: "Player now implements NetworkClient, which exposes getProtocolVersion(), getVirtualHost() and getAddress()."
version: "1.12.2"
build: 1243
date: 2017-10-12
type: added
breaking: false
areas: [players, network]
classes:
  - com.destroystokyo.paper.network.NetworkClient
  - org.bukkit.entity.Player
prs: []
commits: ["1f4d3af169", "d09826faf2"]
---

## What changed
A new interface `com.destroystokyo.paper.network.NetworkClient` represents a connected client, and
`Player` extends it. It reports the client's protocol version and the virtual host (hostname and
port the client typed to connect). The same interface is used by `StatusClient` in the
[server list ping event](/laminate/changes/1.12.2/paper-server-list-ping-event/).

## Before
The protocol number was only available through ViaVersion or ProtocolLib, and the virtual host only
from `PlayerLoginEvent#getHostname()` during login.

## Now
```java
// com.destroystokyo.paper.network.NetworkClient
InetSocketAddress getAddress();
int getProtocolVersion();                  // -1 if unknown
@Nullable InetSocketAddress getVirtualHost();
```

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    InetSocketAddress host = player.getVirtualHost();
    getLogger().info(player.getName() + " joined via "
        + (host != null ? host.getHostString() : "unknown host")
        + " with protocol " + player.getProtocolVersion());
}
```
