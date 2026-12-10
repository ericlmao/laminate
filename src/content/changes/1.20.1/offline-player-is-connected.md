---
title: "OfflinePlayer#isConnected tells you if a specific Player object is still online"
summary: "isConnected returns false once that Player instance disconnects, even if the same player has rejoined, unlike isOnline which checks for any online player with that UUID."
version: "1.20.1"
build: 161
date: 2023-08-24
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.OfflinePlayer
prs: [9642]
commits: ["0c8882f7f9"]
---

## What changed
Plugins often keep a `Player` reference in a delayed task. `isOnline()` returns true if *any* player
with that UUID is online, so a stale `Player` object from before a relog looked valid.

## Before
```java
if (player.isOnline()) {
    player.sendMessage("..."); // may be a stale object after the player relogged
}
```

## Now
- `boolean OfflinePlayer#isConnected()`: true only while this specific player instance is
  connected. It returns false after it disconnects, even if the player has reconnected since.
- `isOnline()`'s javadoc now points out the difference.

## How to use
```java
Bukkit.getScheduler().runTaskLater(plugin, () -> {
    if (player.isConnected()) {
        player.sendMessage(Component.text("Welcome back!"));
    }
}, 100L);
```
