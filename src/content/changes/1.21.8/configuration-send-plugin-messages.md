---
title: "Plugin messages can be sent to players in the configuration phase"
summary: "PlayerCommonConnection now extends PluginMessageRecipient, so sendPluginMessage works on a PlayerConfigurationConnection as well as on joined players."
version: "1.21.8"
build: 25
date: 2025-08-04
type: added
breaking: false
areas: [network, plugins]
classes:
  - io.papermc.paper.connection.PlayerCommonConnection
  - org.bukkit.plugin.messaging.PluginMessageRecipient
prs: [12915]
commits: ["846c64f4d1"]
---

## What changed
1.21.7 let plugins receive custom payloads from players in the configuration phase. Sending
them was still only possible through a `Player`, which does not exist yet at that point.

## Now
`PlayerCommonConnection` (and therefore `PlayerConfigurationConnection` and
`PlayerGameConnection`) extends `PluginMessageRecipient`: `sendPluginMessage(Plugin, String, byte[])`
and `getListeningPluginChannels()`. japicmp flags the interface change as breaking because
implementations must provide the new methods; only Paper implements these interfaces.

## How to use
```java
@EventHandler
public void onConfigure(AsyncPlayerConnectionConfigureEvent event) {
    // ask a client mod for its version before the player joins the world
    event.getConnection().sendPluginMessage(plugin, "mymod:hello", new byte[] {1});
}
```
The outgoing channel must be registered with
`getServer().getMessenger().registerOutgoingPluginChannel(plugin, "mymod:hello")`.
