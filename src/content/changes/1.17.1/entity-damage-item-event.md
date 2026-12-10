---
title: "Item durability loss of non-player entities now has an event"
summary: "EntityDamageItemEvent fires when an item worn or used by an entity loses durability, and lets you change or cancel the damage."
version: "1.17.1"
build: 170
date: 2021-08-10
type: added
breaking: false
areas: [events, entities, items]
classes:
  - io.papermc.paper.event.entity.EntityDamageItemEvent
prs: [4928]
commits: ["80650e8936"]
---

## What changed
Bukkit's `PlayerItemDamageEvent` only covers players. Paper adds
`io.papermc.paper.event.entity.EntityDamageItemEvent` for items "on or used by an entity" that take
durability damage from being hit or used. The javadoc notes that in vanilla, armour and tools that
mobs picked up do not take damage (except from Thorns), so most hits on mobs will not fire it.

## Before
There was no way to change or stop durability loss on a mob's equipment.

## Now
```java
public class EntityDamageItemEvent extends EntityEvent implements Cancellable {
    public ItemStack getItem();
    public int getDamage();
    public void setDamage(int damage);
}
```

## How to use
```java
@EventHandler
public void onMobItemDamage(EntityDamageItemEvent event) {
    if (event.getEntity().getScoreboardTags().contains("boss")) {
        event.setCancelled(true); // boss gear never breaks
    }
}
```
