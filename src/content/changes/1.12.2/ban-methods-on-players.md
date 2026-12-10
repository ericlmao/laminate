---
title: "You can now ban a player directly from the player object"
summary: "OfflinePlayer#banPlayer and Player#banPlayerFull/banPlayerIP add name and IP bans (with optional expiry and source) and kick online players."
version: "1.12.2"
build: 1403
date: 2018-04-28
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.OfflinePlayer
  - org.bukkit.entity.Player
prs: []
commits: ["33a6de0f13"]
---

## What changed
Default methods were added to `OfflinePlayer` and `Player` that wrap `BanList`:

- `OfflinePlayer#banPlayer(...)` adds a name ban and, by default, kicks the player if online.
- `Player#banPlayerIP(...)` bans the IP address the player is currently using.
- `Player#banPlayerFull(...)` does both.

`reason` is also used as the kick message.

## Before
```java
Bukkit.getBanList(BanList.Type.NAME).addBan(player.getName(), reason, expires, source);
player.kickPlayer(reason);
```

## Now
```java
// org.bukkit.OfflinePlayer
default BanEntry banPlayer(String reason);
default BanEntry banPlayer(String reason, String source);
default BanEntry banPlayer(String reason, Date expires);
default BanEntry banPlayer(String reason, Date expires, String source);
default BanEntry banPlayer(String reason, Date expires, String source, boolean kickIfOnline);

// org.bukkit.entity.Player
default BanEntry banPlayerFull(String reason);
default BanEntry banPlayerFull(String reason, String source);
default BanEntry banPlayerFull(String reason, Date expires);
default BanEntry banPlayerFull(String reason, Date expires, String source);
default BanEntry banPlayerIP(String reason);
default BanEntry banPlayerIP(String reason, boolean kickPlayer);
default BanEntry banPlayerIP(String reason, String source);
default BanEntry banPlayerIP(String reason, String source, boolean kickPlayer);
default BanEntry banPlayerIP(String reason, Date expires);
default BanEntry banPlayerIP(String reason, Date expires, boolean kickPlayer);
default BanEntry banPlayerIP(String reason, Date expires, String source);
default BanEntry banPlayerIP(String reason, Date expires, String source, boolean kickPlayer);
```
A `null` `expires` means a permanent ban; a `null` `source` uses the default source.

## How to use
```java
Date inOneDay = new Date(System.currentTimeMillis() + TimeUnit.DAYS.toMillis(1));
target.banPlayer("Griefing", inOneDay, sender.getName());
```
