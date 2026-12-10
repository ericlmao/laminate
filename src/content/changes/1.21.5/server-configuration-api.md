---
title: "Plugins can now ask whether the server is in online mode behind a proxy"
summary: "Server#getServerConfig returns a new ServerConfiguration interface whose isProxyOnlineMode() is true for online-mode servers and for servers behind an online-mode Velocity or BungeeCord proxy."
version: "1.21.5"
build: 69
date: 2025-05-03
type: added
breaking: false
areas: [config, misc]
classes:
  - io.papermc.paper.configuration.ServerConfiguration
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [12273]
commits: ["c98cd65802"]
---

## What changed
`Server#getOnlineMode()` returns `false` on every backend server behind a proxy, because the
proxy does the authentication. Plugins that need to know whether UUIDs are real Mojang UUIDs had
to read `spigot.yml` and `paper-global.yml` themselves.

## Now
`Server#getServerConfig()` / `Bukkit.getServerConfig()` returns
`io.papermc.paper.configuration.ServerConfiguration`. In this release it has one method:
`boolean isProxyOnlineMode()`, which is `true` if the server is in online mode, or Velocity
support is enabled with online mode, or BungeeCord support is enabled with online mode. More
methods were added in 1.21.6.

## How to use
```java
if (!Bukkit.getServerConfig().isProxyOnlineMode()) {
    getLogger().warning("Server is in offline mode; player UUIDs are not authenticated.");
}
```
