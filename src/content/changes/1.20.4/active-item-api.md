---
title: "Make entities start and finish using items, with a cleaned-up active item API"
summary: "LivingEntity#startUsingItem and completeUsingActiveItem make a mob draw a bow or eat on command; getActiveItemRemainingTime, getActiveItemUsedTime, hasActiveItem and getActiveItemHand replace the old hand-raised methods."
version: "1.20.4"
build: 472
date: 2024-04-06
type: added
breaking: false
areas: [entities, items]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.HumanEntity
prs: [10304]
commits: ["182e79bce1"]
---

## What changed
The "active item" is the item an entity is using right now: a bow being drawn, food being eaten, a
shield raised. Bukkit moved `getItemInUse()` from `HumanEntity` to `LivingEntity` and added tick
accessors in this release. While merging that, Paper renamed its own methods around one consistent
"active item" name, and #10304 added two methods that start and finish item use.

## Before
Paper had `getActiveItem()`, `clearActiveItem()`, `isHandRaised()`, `getHandRaised()`,
`getHandRaisedTime()` and `getItemUseRemainingTime()`; Bukkit had `HumanEntity#getItemInUse()`.
Nothing could make a mob start drawing its bow.

## Now
- `ItemStack LivingEntity#getActiveItem()` (unchanged, now the documented main getter)
- `int getActiveItemRemainingTime()` / `setActiveItemRemainingTime(int)`
- `int getActiveItemUsedTime()`
- `boolean hasActiveItem()`
- `EquipmentSlot getActiveItemHand()`
- `void startUsingItem(EquipmentSlot hand)` (`HAND` or `OFF_HAND`) and `void completeUsingActiveItem()`
  (experimental). On a skeleton, `startUsingItem` makes it draw its bow and
  `completeUsingActiveItem` makes it release the arrow. On a player, the client stops using the item
  if right click is held down.
- Bukkit's `getItemInUse()`, `getItemInUseTicks()` and `setItemInUseTicks(int)` are
  `@Deprecated(forRemoval = true)` in Paper, in favour of `getActiveItem()`,
  `getActiveItemRemainingTime()` and `setActiveItemRemainingTime(int)`.
- `isHandRaised()`, `getHandRaised()`, `getHandRaisedTime()` and `getItemUseRemainingTime()` are
  marked `@ApiStatus.Obsolete` and delegate to the new methods.

## How to use
```java
Skeleton skeleton = world.spawn(location, Skeleton.class);
skeleton.startUsingItem(EquipmentSlot.HAND); // starts drawing the bow
Bukkit.getScheduler().runTaskLater(plugin, skeleton::completeUsingActiveItem, 20L);

if (player.hasActiveItem() && player.getActiveItem().getType() == Material.SHIELD) {
    // player is blocking
}
```
