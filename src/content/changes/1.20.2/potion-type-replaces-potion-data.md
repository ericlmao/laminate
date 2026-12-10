---
title: "PotionData is deprecated; potions use PotionType variants such as LONG_SWIFTNESS"
summary: "Bukkit deprecated PotionData. PotionType gained LONG_ and STRONG_ variants, and PotionMeta, Arrow and AreaEffectCloud have getBasePotionType/setBasePotionType."
version: "1.20.2"
date: 2023-09-24
type: deprecated
breaking: false
areas: [potions, items, entities]
classes:
  - org.bukkit.potion.PotionData
  - org.bukkit.potion.PotionType
  - org.bukkit.inventory.meta.PotionMeta
  - org.bukkit.entity.Arrow
  - org.bukkit.entity.AreaEffectCloud
---

## What changed
Minecraft stores a potion as one registry entry (`minecraft:long_swiftness`), not as a type with
"extended" and "upgraded" flags. Bukkit changed the API to match during 1.20.2 through its upstream
merges (there is no separate Paper PR).

## Before
```java
meta.setBasePotionData(new PotionData(PotionType.SPEED, true, false)); // extended speed
```

## Now
- `PotionType` has `LONG_*` and `STRONG_*` constants (for example `LONG_SWIFTNESS`,
  `STRONG_HARMING`), plus `getKey()` and `List<PotionEffect> getPotionEffects()`.
  `PotionType#getEffectType()` and `isInstant()` are deprecated.
- `PotionMeta`, `Arrow` and `AreaEffectCloud`: `getBasePotionType()` / `setBasePotionType(PotionType)`.
  `getBasePotionData()`/`setBasePotionData(PotionData)` are deprecated.
- `PotionData` itself is deprecated. `Registry.POTION` lists potion types.

## How to use
```java
ItemStack potion = new ItemStack(Material.POTION);
potion.editMeta(PotionMeta.class, meta -> meta.setBasePotionType(PotionType.LONG_SWIFTNESS));
```

## Migration
Map each `new PotionData(type, extended, upgraded)` to the matching `PotionType` constant
(`LONG_` for extended, `STRONG_` for upgraded). `PotionData` was removed in 1.20.5.
