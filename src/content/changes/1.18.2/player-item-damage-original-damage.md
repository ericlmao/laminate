---
title: "PlayerItemDamageEvent tells you the damage before Unbreaking"
summary: "PlayerItemDamageEvent#getOriginalDamage() returns the durability damage before the Unbreaking enchantment reduced it."
version: "1.18.2"
build: 293
date: 2022-04-18
type: added
breaking: false
areas: [events, items, enchantments]
classes:
  - org.bukkit.event.player.PlayerItemDamageEvent
prs: [7724]
commits: ["c66b0f99f2"]
---

## What changed
`PlayerItemDamageEvent#getDamage()` is the damage after Unbreaking has been applied, often 0. The new
`getOriginalDamage()` returns the amount before that reduction; without Unbreaking both are equal.
A constructor `PlayerItemDamageEvent(Player, ItemStack, int damage, int originalDamage)` was added and
the three-argument one deprecated.

## Before
Plugins could not tell whether an item took no damage because of Unbreaking or because the action
does not damage items.

## How to use
```java
@EventHandler
public void onItemDamage(PlayerItemDamageEvent event) {
    if (event.getDamage() == 0 && event.getOriginalDamage() > 0) {
        event.getPlayer().sendActionBar(Component.text("Unbreaking saved your tool!"));
    }
}
```
