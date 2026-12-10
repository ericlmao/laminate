---
title: "Plugins can now choose which arrow a bow uses and whether it is consumed"
summary: "PlayerReadyArrowEvent lets plugins skip arrows when a player draws a bow, and EntityShootBowEvent gains getArrowItem() and setConsumeArrow(boolean)."
version: "1.12.2"
build: 1459
date: 2018-06-18
type: added
breaking: false
areas: [items, events, players]
classes:
  - com.destroystokyo.paper.event.player.PlayerReadyArrowEvent
  - org.bukkit.event.entity.EntityShootBowEvent
prs: []
commits: ["76d60b167f", "c92fa14d36"]
---

## What changed
- `PlayerReadyArrowEvent` (`c92fa14d36`, cancellable) fires when a player fires a bow and the server
  is choosing which arrow to use. Cancelling makes the server try the next available arrow and fire the
  event again.
- `EntityShootBowEvent#getArrowItem()` returns the arrow item stack being shot, and
  `setConsumeArrow(boolean)` / `getConsumeArrow()` control whether it is taken from the inventory
  (`76d60b167f`).

## Before
The server always used the first arrow in inventory order, and the only way to refund an arrow was to
add it back after the shot.

## Now
```java
// PlayerReadyArrowEvent
public ItemStack getBow();
public ItemStack getArrow();

// EntityShootBowEvent
public EntityShootBowEvent(LivingEntity shooter, ItemStack bow, ItemStack arrowItem, Projectile projectile, float force);
public ItemStack getArrowItem();
public boolean getConsumeArrow();
public void setConsumeArrow(boolean consumeArrow);
```

## How to use
```java
@EventHandler
public void onReady(PlayerReadyArrowEvent event) {
    // never use tipped arrows unless sneaking
    if (event.getArrow().getType() == Material.TIPPED_ARROW && !event.getPlayer().isSneaking()) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onShoot(EntityShootBowEvent event) {
    if (event.getEntity().hasPermission("myplugin.freearrows")) {
        event.setConsumeArrow(false);
    }
}
```

## Migration
The old `EntityShootBowEvent(LivingEntity, ItemStack, Projectile, float)` constructor is deprecated and
passes an `AIR` arrow item. Only code that constructs the event is affected.
