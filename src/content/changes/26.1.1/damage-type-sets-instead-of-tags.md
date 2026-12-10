---
title: "Damage-resistance components now take a set of damage types instead of only a tag"
summary: "DamageResistant, BlocksAttacks#bypassedBy and PROVIDES_BANNER_PATTERNS switched from TagKey to RegistryKeySet, and ItemMeta gained getDamageResistantTypes/setDamageResistantTypes; the Tag-based ItemMeta methods are deprecated."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.item.DamageResistant
  - io.papermc.paper.datacomponent.item.BlocksAttacks
  - io.papermc.paper.datacomponent.DataComponentTypes
  - org.bukkit.inventory.meta.ItemMeta
prs: []
commits: ["28f8027abb"]
---

## What changed
In Minecraft 26.1 the `damage_resistant` and `blocks_attacks` item components, and
`provides_banner_patterns`, accept a list of entries or a tag instead of only a tag. Paper's API
follows by using `RegistryKeySet`, which can hold either explicit keys or a tag.

## Before
```java
DamageResistant.damageResistant(DamageTypeTagKeys.IS_FIRE);          // TagKey<DamageType>
TagKey<DamageType> tag = blocksAttacks.bypassedBy();
meta.setDamageResistant(DamageTypeTags.IS_FIRE);                       // Tag<DamageType>
```

## Now
- `DamageResistant.damageResistant(RegistryKeySet<DamageType> types)` and
  `RegistryKeySet<DamageType> DamageResistant#types()`.
- `@Nullable RegistryKeySet<DamageType> BlocksAttacks#bypassedBy()` and
  `BlocksAttacks.Builder#bypassedBy(@Nullable RegistryKeySet<DamageType>)`.
- `DataComponentTypes.PROVIDES_BANNER_PATTERNS` is now `DataComponentType.Valued<RegistryKeySet<PatternType>>`.
- `ItemMeta#getDamageResistantTypes()` / `ItemMeta#setDamageResistantTypes(RegistryKeySet<DamageType>)`
  are new. `ItemMeta#getDamageResistant()` and `setDamageResistant(Tag<DamageType>)` are deprecated
  since 26.1.

A `TagKey` is not a `RegistryKeySet`. Resolve it to an `io.papermc.paper.registry.tag.Tag` with
`Registry#getTag(TagKey)` (a `Tag` is a `RegistryKeySet`), or build an explicit set with
`RegistrySet.keySet(RegistryKey, TypedKey...)`.

## How to use
```java
// Resistant to fire damage types (tag) ...
RegistryKeySet<DamageType> fire = RegistryAccess.registryAccess()
    .getRegistry(RegistryKey.DAMAGE_TYPE)
    .getTag(DamageTypeTagKeys.IS_FIRE);
item.setData(DataComponentTypes.DAMAGE_RESISTANT, DamageResistant.damageResistant(fire));

// ... or to an explicit list of damage types
RegistryKeySet<DamageType> custom = RegistrySet.keySet(RegistryKey.DAMAGE_TYPE,
    DamageTypeKeys.LAVA, DamageTypeKeys.IN_FIRE);
item.setData(DataComponentTypes.DAMAGE_RESISTANT, DamageResistant.damageResistant(custom));
```

## Migration
Code passing a `TagKey` to `DamageResistant.damageResistant`, `BlocksAttacks.Builder#bypassedBy`
or setting `PROVIDES_BANNER_PATTERNS` no longer compiles; wrap the tag in a `RegistryKeySet`.
Code reading `types()` / `bypassedBy()` must handle a `RegistryKeySet` (check `instanceof io.papermc.paper.registry.tag.Tag` for a tag,
or iterate `values()`). Compiled plugins calling the old signatures fail with `NoSuchMethodError`.
