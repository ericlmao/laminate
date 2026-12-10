---
title: "ServerConfiguration#isProxyEnabled and Server#forcesDefaultGameMode"
summary: "Plugins can now check whether Velocity or BungeeCord support is enabled, and whether force-gamemode is on, without reading config files."
version: "1.21.6"
build: 23
date: 2025-06-21
type: added
breaking: false
areas: [config, misc]
classes:
  - io.papermc.paper.configuration.ServerConfiguration
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [12664, 12673]
commits: ["5652882134", "c0dda0ea14"]
---

## What changed
Two more server settings are readable through the API.

## Now
- `ServerConfiguration#isProxyEnabled()`: `true` if Velocity or BungeeCord support is enabled.
  Get the configuration with `Bukkit.getServerConfig()` (added in 1.21.5).
- `Server#forcesDefaultGameMode()` / `Bukkit.forcesDefaultGameMode()`: the `force-gamemode`
  setting from `server.properties`.

## How to use
```java
if (Bukkit.getServerConfig().isProxyEnabled()) {
    getLogger().info("Running behind a proxy; IP-based checks use the forwarded address.");
}
if (!Bukkit.forcesDefaultGameMode()) {
    player.setGameMode(Bukkit.getDefaultGameMode());
}
```
