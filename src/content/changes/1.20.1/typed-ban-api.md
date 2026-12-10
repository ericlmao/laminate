---
title: "Ban lists are typed: ban by PlayerProfile or InetAddress, with Instant and Duration expiry"
summary: "BanList became BanList<T> with ProfileBanList and IpBanList, bans can expire after a Duration or at an Instant, and Paper fixed the generics so the lists use Paper's PlayerProfile."
version: "1.20.1"
build: 79
date: 2023-07-13
type: changed
breaking: true
areas: [players, misc]
classes:
  - org.bukkit.BanList
  - org.bukkit.BanEntry
  - org.bukkit.ban.ProfileBanList
  - org.bukkit.ban.IpBanList
  - org.bukkit.OfflinePlayer
  - org.bukkit.entity.Player
prs: [9450]
commits: ["22ed60c101"]
---

## What changed
Bukkit reworked the ban API during 1.20.1: ban lists are now generic over what they ban, there is a
profile ban list and an IP ban list, and expiry can be given as `java.time` values. The Bukkit
version used Bukkit's own `org.bukkit.profile.PlayerProfile`; Paper's fix (#9450) makes the profile
list use Paper's `com.destroystokyo.paper.profile.PlayerProfile` and loosens the return types so
existing code keeps compiling.

## Before
```java
Bukkit.getBanList(BanList.Type.NAME).addBan(player.getName(), "Griefing", null, "console");
BanEntry entry = Bukkit.getBanList(BanList.Type.NAME).getBanEntry(player.getName());
String target = entry.getTarget();
```
Bans were keyed by name or IP string only.

## Now
- `BanList<T>` with `addBan(T target, String reason, Date | Instant | Duration expires, String source)`,
  `getBanEntry(T)`, `isBanned(T)`, `pardon(T)` and `getEntries()`. The `String` overloads and
  `getBanEntries()` are deprecated.
- `BanList.Type.PROFILE` (bans by profile); `BanList.Type.NAME` is deprecated.
- `org.bukkit.ban.ProfileBanList extends BanList<com.destroystokyo.paper.profile.PlayerProfile>` and
  `org.bukkit.ban.IpBanList extends BanList<InetAddress>`. `Bukkit.getBanList(Type)` returns
  `<T extends BanList<?>> T`, so you can assign it to either type.
- `BanEntry<T>#getBanTarget()` returns the typed target, `BanEntry#remove()` removes the ban;
  `getTarget()` is deprecated.
- `OfflinePlayer#ban(String reason, Date | Instant | Duration, String source)`,
  `Player#ban(..., boolean kickPlayer)` and `Player#banIp(...)`.
- `Server#banIP(InetAddress)` / `unbanIP(InetAddress)`; the `String` versions are deprecated.

Paper's fix changed `getBanEntry(String)`, `addBan(String, ...)`, `getEntries()` and
`OfflinePlayer#ban`/`Player#ban` to return `<E extends BanEntry<? super T>> E`, and kept
`ProfileBanList` methods that take Bukkit's `org.bukkit.profile.PlayerProfile` as deprecated
overloads.

## How to use
```java
ProfileBanList bans = Bukkit.getBanList(BanList.Type.PROFILE);
bans.addBan(player.getPlayerProfile(), "Griefing", Duration.ofDays(3), "console");

// or directly on the player, kicking them at the same time
player.ban("Griefing", Duration.ofDays(3), "console", true);

IpBanList ipBans = Bukkit.getBanList(BanList.Type.IP);
boolean banned = ipBans.isBanned(player.getAddress().getAddress());
```

## Migration
Switch `BanList.Type.NAME` to `BanList.Type.PROFILE` and pass a `PlayerProfile` instead of a name.
Replace `BanEntry#getTarget()` with `getBanTarget()`. Code that stored the result of
`Bukkit.getBanList(...)` in a raw `BanList` still compiles but gets raw types. In 1.20.4 Paper adds a
type-safe `BanListType` key, see
[Ban lists can be fetched with a typed key](/laminate/changes/1.20.4/ban-list-type/).
