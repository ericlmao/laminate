---
title: "You can now cancel thrown projectiles and keep the thrown item"
summary: "PlayerLaunchProjectileEvent fires when a player throws an egg, snowball, ender pearl, experience bottle or splash/lingering potion, with control over item consumption."
version: "1.13"
build: 149
date: 2018-08-17
type: added
breaking: false
areas: [players, items, entities, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerLaunchProjectileEvent
prs: [1249]
commits: ["04f6110896"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerLaunchProjectileEvent` (cancellable) is called when a
player shoots a projectile from an item. In this commit it is fired from the egg, snowball, ender
pearl, experience bottle, splash potion and lingering potion items. It carries the projectile, the item
used, and whether that item is consumed.

## Before
Bukkit's `ProjectileLaunchEvent` gives the projectile but not the item stack it was thrown from, and has
no switch for consuming the item.

## Now
```java
public Projectile getProjectile();
public ItemStack getItemStack();
public boolean shouldConsume();
public void setShouldConsume(boolean consumeItem);
```

## How to use
```java
@EventHandler
public void onThrow(PlayerLaunchProjectileEvent event) {
    if (event.getProjectile() instanceof EnderPearl && pearlCooldown.isActive(event.getPlayer())) {
        event.setCancelled(true);
        event.setShouldConsume(false);
    }
}
```
