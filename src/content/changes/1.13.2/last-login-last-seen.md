---
title: "OfflinePlayer#getLastLogin and getLastSeen replace getLastPlayed"
summary: "Two unambiguous timestamps replace OfflinePlayer#getLastPlayed(), which is deprecated because its meaning varied."
version: "1.13.2"
build: 490
date: 2019-01-02
type: deprecated
breaking: false
areas: [players]
classes:
  - org.bukkit.OfflinePlayer
prs: []
commits: ["9af685abe7"]
---

## What changed
`OfflinePlayer#getLastPlayed()` is deprecated: "The API contract is ambiguous and the implementation
may or may not return the correct value". Two new methods replace it:

- `getLastLogin()`: when the player last logged in, in epoch milliseconds, or `0` if never.
- `getLastSeen()`: when the player was last seen on the server; the current time if they are online,
  `0` if never.

## Before
```java
long last = offlinePlayer.getLastPlayed(); // meaning differs between implementations
```

## Now
```java
long getLastLogin();
long getLastSeen();
```

## How to use
```java
OfflinePlayer target = Bukkit.getOfflinePlayer(uuid);
long days = TimeUnit.MILLISECONDS.toDays(System.currentTimeMillis() - target.getLastSeen());
sender.sendMessage(target.getName() + " was last seen " + days + " days ago.");
```

## Migration
Use `getLastSeen()` for "last online" displays and inactivity cleanup, and `getLastLogin()` when you
need the start of the most recent session.
