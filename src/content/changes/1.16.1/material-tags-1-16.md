---
title: "MaterialTags now cover 1.16 blocks, tools, armor and projectiles"
summary: "Paper's MaterialTags gained TORCHES, SOUL_TORCH, LANTERNS, RAILS, SWORDS, SHOVELS, PICKAXES, AXES, HOES, HELMETS, HEAD_EQUIPPABLE, CHESTPLATES, CHEST_EQUIPPABLE, LEGGINGS, BOOTS, BOWS and THROWABLE_PROJECTILES, and the existing tags were updated and documented for 1.16."
version: "1.16.1"
build: 38
date: 2020-07-02
type: added
breaking: false
areas: [items, blocks]
classes:
  - com.destroystokyo.paper.MaterialTags
prs: [3750, 3964, 4009]
commits: ["f32d7fb2d2", "2e11235d1d", "115972651a", "5791e512b7"]
---

## What changed

`com.destroystokyo.paper.MaterialTags` holds Paper-defined `Tag<Material>` sets (in addition to
the vanilla tags on `org.bukkit.Tag`). They were extended for Minecraft 1.16 and every tag got a
javadoc line describing what it covers.

## Now

New `MaterialSetTag` constants:

| Commit | Tags |
| --- | --- |
| f32d7fb2d2 | `SOUL_TORCH`, `TORCHES`, `LANTERNS` (and javadoc plus 1.16 updates for the existing tags) |
| 2e11235d1d | `RAILS`, `SWORDS`, `SHOVELS`, `PICKAXES`, `AXES`, `HOES`, `HELMETS`, `HEAD_EQUIPPABLE`, `CHESTPLATES`, `CHEST_EQUIPPABLE`, `LEGGINGS`, `BOOTS` |
| 115972651a | `BOWS`, `THROWABLE_PROJECTILES` |
| 5791e512b7 | test fix: `THROWABLE_PROJECTILES` size check corrected |

`HEAD_EQUIPPABLE` and `CHEST_EQUIPPABLE` include items that are not armor but can be worn in that
slot (for example carved pumpkins and heads, or the elytra).

## How to use

```java
@EventHandler
public void onDamageItem(PlayerItemDamageEvent event) {
    Material type = event.getItem().getType();
    if (MaterialTags.PICKAXES.isTagged(type) || MaterialTags.AXES.isTagged(type)) {
        event.setDamage(event.getDamage() * 2); // tools wear out faster in this mode
    }
}
```
