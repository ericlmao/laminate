---
title: "Server.Spigot config getters are deprecated for removal; Server#restart() replaces spigot().restart()"
summary: "Server#spigot() and all Server.Spigot methods (getConfig, getBukkitConfig, getSpigotConfig, getPaperConfig, restart) are deprecated for removal; Server#restart() and Bukkit.restart() were added, and Server#setSpawnRadius is deprecated because it has no effect."
version: "1.21.4"
build: 144
date: 2025-02-08
type: deprecated
breaking: false
areas: [config, misc]
classes:
  - org.bukkit.Server
  - org.bukkit.Server$Spigot
  - org.bukkit.Bukkit
prs: [12189, 12024]
commits: ["a501c45918", "eff617b8f8"]
---

## What changed
Plugins sometimes read server configs through `Bukkit.spigot().getPaperConfig()` and similar
getters. Paper's config options are renamed or removed between versions, so these getters are being
phased out. The only non-config method on `Server.Spigot`, `restart()`, moved to `Server`.

## Before
```java
Bukkit.spigot().restart();
YamlConfiguration paper = Bukkit.spigot().getPaperConfig();
Bukkit.setSpawnRadius(0);
```

## Now
- `Server#restart()` and `Bukkit.restart()`: "Restarts the server. If the server administrator has
  not configured restarting, the server will stop."
- Deprecated `forRemoval = true` since 1.21.4: `Server#spigot()` / `Bukkit.spigot()` and
  `Server.Spigot#getConfig()`, `getBukkitConfig()`, `getSpigotConfig()`, `getPaperConfig()`,
  `restart()`. The javadoc: "Server config options may be renamed or removed without notice.
  Prefer using existing API wherever possible, rather than directly reading from a server config."
- `Server#setSpawnRadius(int)` / `Bukkit.setSpawnRadius(int)`: deprecated for removal. It "has not
  functioned for a long time as the spawn radius is defined by the server.properties file", and
  there is no replacement; use events or a protection plugin's API for spawn protection.

## How to use
```java
getServer().restart();
```

## Migration
Replace `spigot().restart()` with `restart()`. For config values, use the dedicated API where it
exists (for example `World#getViewDistance()`, `Server#getMaxPlayers()`), or read the config file
yourself and accept that keys can change.
