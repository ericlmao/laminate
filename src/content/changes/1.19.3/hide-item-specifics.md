---
title: "ItemFlag.HIDE_POTION_EFFECTS is deprecated; use HIDE_ITEM_SPECIFICS"
summary: "The flag hides far more than potion effects, so Paper added ItemFlag.HIDE_ITEM_SPECIFICS as an alias with an accurate name and description and deprecated HIDE_POTION_EFFECTS."
version: "1.19.3"
build: 369
date: 2023-01-05
type: deprecated
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.ItemFlag
prs: [8765]
commits: ["940c9a3493", "b29e07bebd"]
---

## What changed
The vanilla `HideFlags` bit behind `HIDE_POTION_EFFECTS` hides a whole group of item-specific
tooltip lines, not just potion effects.

## Now
`public static final ItemFlag HIDE_ITEM_SPECIFICS = HIDE_POTION_EFFECTS;` The two are the same enum
constant. It hides, among others:
- potion effects on potions, tipped arrows and suspicious stew
- enchanted book enchantments
- book author and generation
- record names, banner and shield patterns, fish bucket variants
- instrument descriptions (goat horn sounds; corrected in `b29e07bebd`)
- map data, firework data, crossbow projectile info, bundle fullness, shulker box contents, spawner
  descriptions

`HIDE_POTION_EFFECTS` is `@Deprecated`.

## How to use
```java
ItemStack book = new ItemStack(Material.ENCHANTED_BOOK);
book.editMeta(meta -> meta.addItemFlags(ItemFlag.HIDE_ITEM_SPECIFICS)); // hides the stored enchants
```

## Migration
Replace `ItemFlag.HIDE_POTION_EFFECTS` with `ItemFlag.HIDE_ITEM_SPECIFICS`. Because it is the same
constant, existing items are not affected; `valueOf("HIDE_POTION_EFFECTS")` and `name()` still use the
old name.
