---
title: "You can now read an item's rarity and its name color"
summary: "Material#getItemRarity() and ItemStack#getRarity() return an io.papermc.paper.inventory.ItemRarity (COMMON, UNCOMMON, RARE, EPIC) with the TextColor the client uses for the item name."
version: "1.16.5"
build: 546
date: 2021-03-13
type: added
breaking: false
areas: [items, text]
classes:
  - io.papermc.paper.inventory.ItemRarity
  - org.bukkit.Material
  - org.bukkit.inventory.ItemStack
  - org.bukkit.UnsafeValues
prs: [5352, 5594]
commits: ["cdbf2578c0", "f50171f3bb"]
---

## What changed

Vanilla items have a rarity that colors their name: white, yellow (e.g. bottle o' enchanting),
aqua (e.g. golden apple, beacon) or light purple (e.g. enchanted golden apple). The rarity of an
`ItemStack` can change when it is enchanted.

## Now

```java
// io.papermc.paper.inventory.ItemRarity
COMMON(NamedTextColor.WHITE), UNCOMMON(NamedTextColor.YELLOW),
RARE(NamedTextColor.AQUA), EPIC(NamedTextColor.LIGHT_PURPLE);
@NotNull TextColor getColor();

// org.bukkit.Material
@NotNull ItemRarity getItemRarity();   // the material must be an item (isItem())

// org.bukkit.inventory.ItemStack (f50171f3bb)
@NotNull ItemRarity getRarity();       // takes enchantments into account
```

`UnsafeValues` gained `getItemRarity(Material)` and `getItemStackRarity(ItemStack)`.

## How to use

```java
Component name = Component.text(shopItem.getName(), item.getRarity().getColor());
```
