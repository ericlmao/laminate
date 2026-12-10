---
title: "You can now transfer players to another server and store cookies on their client"
summary: "Player#transfer(host, port) sends a player to another server without a proxy, and storeCookie/retrieveCookie keep small byte payloads on the client across transfers."
version: "1.20.5"
date: 2024-04-23
type: added
breaking: false
areas: [players, network]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.Server
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
  - org.bukkit.event.player.PlayerKickEvent$Cause
commits: ["abc49bf069"]
---

## What changed
Minecraft 1.20.5 added a vanilla transfer packet and client-side cookies. The API exposes both, so
a plugin can move players between servers without BungeeCord or Velocity, and carry data across
the move.

## Before
Moving a player to another server required a proxy and a plugin messaging channel; there was no
way to store data on the client.

## Now
On `org.bukkit.entity.Player`:

- `void transfer(String host, int port)`: tells the client to connect to another server.
- `void storeCookie(NamespacedKey key, byte[] value)`: stores a small byte payload on the client under `key`.
- `CompletableFuture<byte[]> retrieveCookie(NamespacedKey key)`: asks the client for a stored cookie.
- `boolean isTransferred()`: whether this player joined through a transfer.

Related additions: `Server#isAcceptingTransfers()` (mirrors the `accepts-transfers` server
property; a target server rejects transfers unless it is enabled),
`AsyncPlayerPreLoginEvent#isTransferred()`, and the kick cause
`PlayerKickEvent.Cause.INVALID_COOKIE`.

## How to use
```java
NamespacedKey lobbyKey = new NamespacedKey(plugin, "from_lobby");

// on the lobby server
player.storeCookie(lobbyKey, "parkour".getBytes(StandardCharsets.UTF_8));
player.transfer("games.example.net", 25565);

// on the target server
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    if (!player.isTransferred()) return;
    player.retrieveCookie(lobbyKey).thenAccept(bytes -> {
        if (bytes != null) {
            String mode = new String(bytes, StandardCharsets.UTF_8);
            plugin.getLogger().info(player.getName() + " came from the lobby for " + mode);
        }
    });
}
```

Cookies are stored by the client and can be edited by a modified client; sign or validate them if
you rely on their contents.
