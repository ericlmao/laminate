---
title: "Plugin message listeners now receive messages sent during the configuration phase"
summary: "PluginMessageListener has a new onPluginMessageReceived(String, PlayerConnection, byte[]) method that is called for configuring and joined players, and Messenger#dispatchIncomingMessage takes a PlayerConnection."
version: "1.21.7"
build: 10
date: 2025-07-01
type: added
breaking: false
areas: [network, plugins]
classes:
  - org.bukkit.plugin.messaging.PluginMessageListener
  - org.bukkit.plugin.messaging.Messenger
  - org.bukkit.plugin.messaging.StandardMessenger
prs: [12775]
commits: ["6ea679eb07", "3fec37a9c1"]
---

## What changed
Mods and proxies can send custom payloads while the client is in the configuration phase, before
a `Player` exists. Those messages were dropped. With the configuration API they are delivered to
plugin channel listeners with the connection as the source.

## Now
- `default void PluginMessageListener#onPluginMessageReceived(String channel, PlayerConnection connection, byte[] message)`
  (experimental) is called for both configuring and joined players.
- The existing `onPluginMessageReceived(String, Player, byte[])` is still called, but only for joined players.
- `Messenger#dispatchIncomingMessage(PlayerConnection, String, byte[])` calls both methods (the
  `Player` one only when the source is a `PlayerGameConnection`).
  `dispatchIncomingMessage(Player, String, byte[])` is deprecated because it only calls the `Player` method.
- `PluginMessageListener` is annotated `@FunctionalInterface`.

## How to use
```java
public final class HandshakeListener implements PluginMessageListener {
    @Override
    public void onPluginMessageReceived(String channel, Player player, byte[] message) {
        // only joined players
    }

    @Override
    public void onPluginMessageReceived(String channel, PlayerConnection connection, byte[] message) {
        if (connection instanceof PlayerConfigurationConnection config) {
            plugin.getLogger().info(config.getProfile().getName() + " sent " + message.length + " bytes during configuration");
        }
    }
}

getServer().getMessenger().registerIncomingPluginChannel(this, "mymod:hello", new HandshakeListener());
```
