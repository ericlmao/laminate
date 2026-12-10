---
title: "Most Paper MaterialTags are deprecated in favour of vanilla tags"
summary: "MaterialTags constants that duplicate a vanilla tag (ARROWS, BEDS, DOORS, SWORDS, HELMETS, ...) now delegate to that tag and are deprecated; HEAD_EQUIPPABLE, CHEST_EQUIPPABLE and EntityTags.UNDEADS are deprecated too."
version: "1.21.8"
build: 43
date: 2025-08-23
type: deprecated
breaking: false
areas: [items, blocks, entities]
classes:
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.MaterialSetTag
  - io.papermc.paper.tag.EntityTags
  - org.bukkit.Tag
prs: [12183]
commits: ["1922be9074"]
---

## What changed
Paper's `MaterialTags` were built by matching material names (for example everything ending in
`_DOOR`) and had to be updated by hand for every new block. Vanilla now ships equivalent tags. The
Paper constants are rebuilt from the vanilla tags, so their contents can change slightly, and are
deprecated.

## Now
| Deprecated `MaterialTags` constant | Use instead |
| --- | --- |
| `ARROWS`, `COALS` | `Tag.ITEMS_ARROWS`, `Tag.ITEMS_COALS` |
| `BEDS`, `CONCRETE_POWDER`, `DOORS`, `FENCES`, `FENCE_GATES`, `PRESSURE_PLATES`, `RAILS`, `SHULKER_BOXES`, `TRAPDOORS` | the `Tag` constant with the same name |
| `WOODEN_DOORS`, `WOODEN_FENCES`, `WOODEN_TRAPDOORS` | the `Tag` constant with the same name |
| `WOODEN_GATES` | `Tag.FENCE_GATES` |
| `SIGNS` | `Tag.ALL_SIGNS` |
| `SWORDS`, `SHOVELS`, `PICKAXES`, `AXES`, `HOES` | `Tag.ITEMS_SWORDS`, `ITEMS_SHOVELS`, `ITEMS_PICKAXES`, `ITEMS_AXES`, `ITEMS_HOES` |
| `HELMETS`, `CHESTPLATES`, `LEGGINGS`, `BOOTS` | `Tag.ITEMS_HEAD_ARMOR`, `ITEMS_CHEST_ARMOR`, `ITEMS_LEG_ARMOR`, `ITEMS_FOOT_ARMOR` |
| `ENCHANTABLE` | `Tag.ITEMS_ENCHANTABLE_VANISHING` |
| `HEAD_EQUIPPABLE`, `CHEST_EQUIPPABLE` | no replacement: any item can be equippable through the `equippable` data component |

`MaterialTags.ORES` is now built from the vanilla ore tags plus `ANCIENT_DEBRIS` and
`NETHER_QUARTZ_ORE`. `EntityTags.UNDEADS` is deprecated in favour of `Tag.ENTITY_TYPES_UNDEAD`.

## How to use
```java
boolean isSword = Tag.ITEMS_SWORDS.isTagged(item.getType());
boolean isWoodenDoor = Tag.WOODEN_DOORS.isTagged(block.getType());
```
