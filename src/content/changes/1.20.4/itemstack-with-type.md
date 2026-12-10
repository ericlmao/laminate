---
title: "ItemStack#setType is deprecated; use withType to get a copy with another material"
summary: "ItemStack#withType(Material) returns a new stack with the same amount and meta, replacing setType, which can bypass item validation."
version: "1.20.4"
build: 484
date: 2024-04-12
type: deprecated
breaking: false
areas: [items, events]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.event.enchantment.EnchantItemEvent
  - com.destroystokyo.paper.event.player.PlayerElytraBoostEvent
prs: [10290]
commits: ["4445d23544"]
---

## What changed
Changing the material of an existing `ItemStack` in place lets code skip validation the server does
for the new item type (for example, meta that does not fit the new material). Paper deprecates the
setter and adds a copying alternative. To support this, a few events that used to change items in
place gained setters.

## Before
```java
ItemStack stack = event.getItem();
stack.setType(Material.DIAMOND_SWORD);
```

## Now
- `ItemStack ItemStack#withType(Material type)`: a new stack of the given type with the same amount
  and item meta.
- `ItemStack#setType(Material)` is deprecated: "Setting the material type of ItemStacks is no longer
  supported."
- `EnchantItemEvent#setItem(ItemStack)`: replace the item being enchanted.
- `PlayerElytraBoostEvent#getHand()`: the hand holding the firework.
- `BrewingStartEvent` and `CampfireStartEvent` are marked `@ApiStatus.Experimental`.

## How to use
```java
ItemStack upgraded = oldSword.withType(Material.NETHERITE_SWORD);
player.getInventory().setItemInMainHand(upgraded);
```

## Migration
Replace `stack.setType(t)` with `stack = stack.withType(t)` and put the new stack back where the old
one was (inventory slot, event setter).
