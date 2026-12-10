---
title: "Players who are allowed to fly can take fall damage"
summary: "Player#setFlyingFallDamage(TriState) enables fall damage while getAllowFlight() is true, and hasFlyingFallDamage() reads the setting."
version: "1.19.3"
build: 363
date: 2022-12-27
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [5357]
commits: ["2040c1ec71"]
---

## What changed
In vanilla, a player who may fly (creative, or `setAllowFlight(true)`) never takes fall damage. That
makes "double jump" plugins, which grant flight to detect the jump, also give fall immunity.

## Now
- `void setFlyingFallDamage(TriState flyingFallDamage)`: `TRUE` enables fall damage while
  `getAllowFlight()` is `true`.
- `TriState hasFlyingFallDamage()`

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    player.setAllowFlight(true);                       // used to detect double jumps
    player.setFlyingFallDamage(TriState.TRUE);         // but falls still hurt
}
```
