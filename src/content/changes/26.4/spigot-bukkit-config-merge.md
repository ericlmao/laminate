---
title: "spigot.yml and bukkit.yml were merged into Paper's configs, and the raw config getters are gone"
summary: "Paper 26.4 migrates bukkit.yml and spigot.yml into its own config files; Server.Spigot#getConfig/getBukkitConfig/getSpigotConfig/getPaperConfig were removed and the server-wide spawn limit getters are deprecated for removal."
version: "26.4"
build: 29
date: 2026-12-06
type: removed
breaking: true
areas: [config, world]
classes:
  - org.bukkit.Server
  - org.bukkit.Server$Spigot
  - org.bukkit.Bukkit
  - org.bukkit.World
commits: ["c1d8e97b24", "7a49f39879"]
---

## What changed
Paper now reads the options that used to live in `bukkit.yml` and `spigot.yml` from its own
global and per-world configuration files. On first start, the server converts both files and
logs `Converted bukkit.yml into ...`; world settings from `spigot.yml` are moved into the
per-world configs (if a world's settings cannot be converted, the server logs an error and
leaves them for you to move by hand). Server owners should check their config files after
upgrading.

For plugins, the parts of the API that assumed those files exist were removed or deprecated.

## Before
```java
YamlConfiguration spigot = Bukkit.spigot().getSpigotConfig();   // deprecated since 1.21.4
int limit = Bukkit.getSpawnLimit(SpawnCategory.MONSTER);         // server-wide value
```

## Now
- Removed from `Server.Spigot`: `getConfig()`, `getBukkitConfig()`, `getSpigotConfig()`,
  `getPaperConfig()`. They were deprecated for removal since 1.21.4. Up to 26.3 the server
  still returned the loaded `spigot.yml`, `bukkit.yml` and a legacy view of the Paper config;
  plugins calling them now fail with `NoSuchMethodError`.
- Deprecated for removal (since 26.4) on `Server` and `Bukkit`: `getSpawnLimit(SpawnCategory)`
  and `getTicksPerSpawns(SpawnCategory)`. Spawn limits are configured per world; these now
  return the primary world's value.
- Deprecated for removal: `Server#reloadPermissions()`. `Server#getPermissionMessage()`
  (already deprecated) is now marked for removal; use `permissionMessage()`.
- The javadoc of the per-world spawn limit setters now says a negative value means "use the
  spawn limit from the world's configuration" instead of "the server-wide limit".

## How to use
```java
int limit = world.getSpawnLimit(SpawnCategory.MONSTER);
int ticks = world.getTicksPerSpawns(SpawnCategory.MONSTER);
```

## Migration
- Use the per-world getters `World#getSpawnLimit(SpawnCategory)` and
  `World#getTicksPerSpawns(SpawnCategory)`.
- Do not read server config files from a plugin. If you must read a value, use existing API or
  read the Paper config files yourself, keeping in mind that option names may change.
