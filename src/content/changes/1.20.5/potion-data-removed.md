---
title: "PotionData and the legacy Potion class were removed; use PotionType directly"
summary: "getBasePotionData()/setBasePotionData(PotionData) were removed from PotionMeta, Arrow and AreaEffectCloud, together with the org.bukkit.potion.Potion and PotionData classes; use getBasePotionType()/setBasePotionType(PotionType)."
version: "1.20.5"
date: 2024-04-23
type: removed
breaking: true
areas: [potions, items, entities]
classes:
  - org.bukkit.potion.PotionData
  - org.bukkit.potion.Potion
  - org.bukkit.inventory.meta.PotionMeta
  - org.bukkit.entity.Arrow
  - org.bukkit.entity.AreaEffectCloud
commits: ["abc49bf069"]
---

## What changed
`PotionData` (a `PotionType` plus `extended`/`upgraded` flags) and the even older
`org.bukkit.potion.Potion` class were deleted from the 1.20.5 API, along with every method that
took or returned them:

- `PotionMeta#getBasePotionData()` / `setBasePotionData(PotionData)`
- `Arrow#getBasePotionData()` / `setBasePotionData(PotionData)`
- `AreaEffectCloud#getBasePotionData()` / `setBasePotionData(PotionData)`

`PotionMeta` also gained `hasBasePotionType()`.

## Before
```java
meta.setBasePotionData(new PotionData(PotionType.SPEED, true, false)); // extended Swiftness
```

## Now
The variants are separate `PotionType` constants (`LONG_SWIFTNESS`, `STRONG_SWIFTNESS`, ...), set
with `setBasePotionType(PotionType)`:

```java
ItemStack potion = new ItemStack(Material.POTION);
potion.editMeta(PotionMeta.class, meta -> meta.setBasePotionType(PotionType.LONG_SWIFTNESS));
```

## Migration
Replace `PotionData(type, extended, upgraded)` with the matching `PotionType` constant
(`LONG_<name>` for extended, `STRONG_<name>` for upgraded) and call `setBasePotionType`. Paper
1.20.6 re-added `PotionData` and the `get/setBasePotionData` methods as deprecated-for-removal
shims for source compatibility, but new code should not use them.
