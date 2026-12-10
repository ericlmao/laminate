---
title: "Items can be randomly enchanted like an enchanting table"
summary: "ItemStack#enchantWithLevels(int, boolean, Random) and ItemFactory#enchantWithLevels return a copy enchanted with vanilla's level-based enchanting logic."
version: "1.18.2"
build: 258
date: 2022-03-17
type: added
breaking: false
areas: [items, enchantments]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
prs: [7615]
commits: ["8897cea0b0"]
---

## What changed
Paper exposes vanilla's "enchant with levels" routine (the logic behind the `enchant_with_levels`
loot function):

```java
// ItemStack
@NotNull ItemStack enchantWithLevels(@Range(from = 1, to = 30) int levels, boolean allowTreasure, @NotNull Random random);
// ItemFactory
@NotNull ItemStack enchantWithLevels(@NotNull ItemStack itemStack, @Range(from = 1, to = 30) int levels,
                                     boolean allowTreasure, @NotNull Random random);
```
Both return an enchanted **copy**. Existing enchantments on the input are removed first. Levels
outside `[1, 30]` throw `IllegalArgumentException`. `allowTreasure` permits treasure enchantments
such as Mending.

## Before
Plugins picked enchantments themselves or ran a fake enchanting table.

## How to use
```java
ItemStack reward = new ItemStack(Material.DIAMOND_SWORD)
        .enchantWithLevels(30, false, ThreadLocalRandom.current());
player.getInventory().addItem(reward);
```
