---
title: "You can now cancel firework elytra boosts and keep the firework"
summary: "PlayerElytraBoostEvent fires when a gliding player uses a firework rocket, and can cancel the boost or stop the rocket from being consumed."
version: "1.13"
build: 27
date: 2018-07-21
type: added
breaking: false
areas: [players, items, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerElytraBoostEvent
prs: []
commits: ["c2d29a73ac"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerElytraBoostEvent` (cancellable) is fired when a player
boosts elytra flight with a firework. It exposes the firework item and the spawned `Firework` entity,
and `setShouldConsume(false)` keeps the rocket in the player's hand.

## Before
Plugins had to listen to `PlayerInteractEvent` with a firework while `isGliding()` was true, and could
not tell whether a boost actually happened.

## Now
```java
public ItemStack getItemStack();
public Firework getFirework();
public boolean shouldConsume();
public void setShouldConsume(boolean consume);
```

## How to use
```java
@EventHandler
public void onBoost(PlayerElytraBoostEvent event) {
    if (event.getPlayer().hasPermission("myplugin.infiniteboost")) {
        event.setShouldConsume(false);
    } else if (inNoFlyZone(event.getPlayer().getLocation())) {
        event.setCancelled(true);
    }
}
```
