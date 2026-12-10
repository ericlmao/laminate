---
title: "Items can now carry adventure-mode CanPlaceOn and CanDestroy lists"
summary: "ItemMeta#getCanDestroy/setCanDestroy and getCanPlaceOn/setCanPlaceOn read and write the vanilla CanDestroy and CanPlaceOn tags as sets of Material."
version: "1.13.1"
build: 288
date: 2018-09-23
type: added
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.meta.ItemMeta
prs: [1015]
commits: ["3491f5542e"]
---

## What changed
In adventure mode, players can only break blocks listed in an item's `CanDestroy` tag and place blocks
on blocks listed in its `CanPlaceOn` tag. `ItemMeta` now exposes both lists.

## Before
Plugins wrote the NBT tags through NMS or `/give` commands with raw NBT.

## Now
```java
Set<Material> getCanDestroy();
void setCanDestroy(Set<Material> canDestroy);
Set<Material> getCanPlaceOn();
void setCanPlaceOn(Set<Material> canPlaceOn);
```

## How to use
```java
ItemStack pickaxe = new ItemStack(Material.IRON_PICKAXE);
ItemMeta meta = pickaxe.getItemMeta();
meta.setCanDestroy(EnumSet.of(Material.STONE, Material.COBBLESTONE));
pickaxe.setItemMeta(meta);
```

## Migration
These `Material`-based methods were deprecated in
[1.13.2](/laminate/changes/1.13.2/can-place-on-namespaced-keys/) because Minecraft does not limit the
lists to the `Material` enum (block tags such as `#minecraft:logs` are allowed). Use
`getDestroyableKeys()` / `setDestroyableKeys(...)` and `getPlaceableKeys()` / `setPlaceableKeys(...)` there.
