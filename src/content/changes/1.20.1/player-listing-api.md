---
title: "You can now hide a player from another player's tab list without hiding them in the world"
summary: "Player#unlistPlayer, listPlayer and isListed control whether one player appears in another player's tab list, independently of hidePlayer."
version: "1.20.1"
build: 144
date: 2023-08-21
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [8782]
commits: ["00a68b1efe"]
---

## What changed
Since 1.19.3 the client separates "this player exists" from "this player is shown in the tab list".
Paper exposes the second flag per viewer.

## Before
`Player#hidePlayer(Plugin, Player)` removed the other player from both the world and the tab list.
Hiding only the tab-list entry required sending player info packets with NMS or ProtocolLib.

## Now
- `boolean Player#unlistPlayer(Player other)`: removes `other` from this player's tab list; returns
  true if `other` was listed.
- `boolean Player#listPlayer(Player other)`: lists `other` again; returns true if it was not listed.
- `boolean Player#isListed(Player other)`: whether `other` is in this player's tab list.

The other player stays visible in the world.

## How to use
```java
// Vanished staff stay visible to each other in the world, but not in regular players' tab lists.
for (Player viewer : Bukkit.getOnlinePlayers()) {
    if (!viewer.hasPermission("staff.see")) {
        viewer.unlistPlayer(staff);
    }
}
```
