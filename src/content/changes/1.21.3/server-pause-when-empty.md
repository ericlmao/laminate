---
title: "Plugins can check and prevent the server pausing when no players are online"
summary: "Minecraft 1.21.2 pauses an empty server after pause-when-empty-seconds; Server#isPaused() reports it, Server#allowPausing(Plugin, boolean) lets a plugin keep the server ticking, and get/setPauseWhenEmptyTime control the threshold."
version: "1.21.3"
build: 47
date: 2024-11-22
type: added
breaking: false
areas: [scheduler, plugins, misc]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [11605, 11611]
commits: ["8dc42fadfa", "817550c520"]
---

## What changed
Since Minecraft 1.21.2 a dedicated server stops most ticking after it has been empty for
`pause-when-empty-seconds` (server.properties). Plugins that run scheduled work while nobody is
online (backups, world generation, external integrations) need to know about it or prevent it.

## Now
- `Server#isPaused()`: whether the server is currently paused/sleeping (PR 11605, build 47).
- `Server#allowPausing(Plugin plugin, boolean value)`: allow or disallow pausing; if any plugin
  disallows it, the server never pauses (PR 11611, build 48).
- `Server#getPauseWhenEmptyTime()` / `setPauseWhenEmptyTime(int seconds)` (upstream): the
  threshold in seconds; a value below 1 disables pausing.

## How to use
```java
@Override
public void onEnable() {
    // This plugin runs a world pre-generator; keep ticking while it works
    getServer().allowPausing(this, false);
}

public void onPregenFinished() {
    getServer().allowPausing(this, true);
}
```
