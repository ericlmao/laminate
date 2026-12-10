---
title: "Dropped items can now be made permanent and unpickable by players"
summary: "Item#setWillAge(boolean) stops a dropped item from despawning, and Item#setCanPlayerPickup(boolean) stops players from picking it up."
version: "1.16.4"
build: 269
date: 2020-11-11
type: added
breaking: false
areas: [entities, items]
classes:
  - org.bukkit.entity.Item
commits: ["068313fa2e"]
---

## What changed

Display items (shop showcases, "item on a pedestal") needed workarounds to stop them from
despawning after five minutes or being picked up.

## Before

Plugins reset `setTicksLived(1)` on a timer and set `setPickupDelay(Integer.MAX_VALUE)` (or
`32767`, the vanilla "never" value), or cancelled pickup events.

## Now

```java
// org.bukkit.entity.Item
boolean canPlayerPickup();
void setCanPlayerPickup(boolean canPlayerPickup); // implemented through the pickup delay
boolean willAge();
void setWillAge(boolean willAge);                 // false = never despawns from age
```

## How to use

```java
Item display = world.dropItem(pedestal.add(0.5, 1.2, 0.5), new ItemStack(Material.DIAMOND_SWORD));
display.setVelocity(new Vector());
display.setWillAge(false);
display.setCanPlayerPickup(false);
```
