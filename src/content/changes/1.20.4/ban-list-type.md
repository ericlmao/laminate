---
title: "Ban lists can be fetched with a typed key; old ban helpers are deprecated"
summary: "Bukkit#getBanList(BanListType) returns a correctly typed ProfileBanList or IpBanList, BanList.Type is deprecated, and Paper's banPlayer/banPlayerFull/banPlayerIP helpers are deprecated for ban and banIp."
version: "1.20.4"
build: 440
date: 2024-03-03
type: deprecated
breaking: false
areas: [players, misc]
classes:
  - io.papermc.paper.ban.BanListType
  - org.bukkit.BanList
  - org.bukkit.Bukkit
  - org.bukkit.Server
  - org.bukkit.OfflinePlayer
  - org.bukkit.entity.Player
prs: [10239, 9580]
commits: ["bbc03d8116", "880fef77ab"]
---

## What changed
`Bukkit.getBanList(BanList.Type)` returns an unchecked generic, so the compiler cannot tell a profile
list from an IP list. Paper adds a typed key, and deprecates its older ban shortcuts that return raw
`BanEntry` types.

## Before
```java
ProfileBanList bans = Bukkit.getBanList(BanList.Type.PROFILE); // compiles, but so does IpBanList
player.banPlayerFull("Cheating");
```

## Now
- `io.papermc.paper.ban.BanListType<T>` with `BanListType.PROFILE` (`ProfileBanList`) and
  `BanListType.IP` (`IpBanList`), and `typeClass()`.
- `<B extends BanList<E>, E> B Bukkit.getBanList(BanListType<B>)` (also on `Server`).
- `BanList.Type` and `getBanList(BanList.Type)` are deprecated.
- Deprecated (#9580): `OfflinePlayer#banPlayer(...)` (use `ban(String, Date, String)`), and
  `Player#banPlayerFull(...)` / `Player#banPlayerIP(...)` (use `ban(...)` and
  `banIp(String, Date, String, boolean)`).

## How to use
```java
ProfileBanList bans = Bukkit.getBanList(BanListType.PROFILE);
bans.addBan(target.getPlayerProfile(), "Cheating", Duration.ofDays(7), sender.getName());

IpBanList ipBans = Bukkit.getBanList(BanListType.IP);
```

## Migration
Swap `BanList.Type.PROFILE`/`IP` for `BanListType.PROFILE`/`IP`. Replace
`player.banPlayerFull(reason)` with `player.ban(reason, (Date) null, null, true)` plus
`player.banIp(reason, (Date) null, null, true)` if you also banned the IP.
