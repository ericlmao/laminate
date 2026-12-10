---
title: "RegistryAccess gives one entry point to every registry, keyed by RegistryKey"
summary: "RegistryAccess.registryAccess().getRegistry(RegistryKey.ENCHANTMENT) replaces Bukkit.getRegistry(Class), and RegistryKey gained constants for almost every Bukkit registry."
version: "1.20.6"
build: 38
date: 2024-05-04
type: added
breaking: false
areas: [registry]
classes:
  - io.papermc.paper.registry.RegistryAccess
  - io.papermc.paper.registry.RegistryKey
  - org.bukkit.Bukkit
  - org.bukkit.Registry
prs: [10154]
commits: ["5632210f10"]
---

## What changed
Paper added `io.papermc.paper.registry.RegistryAccess`, a single place to look up registries by a
typed `RegistryKey`. This is the base for Paper's later registry modification API (1.21) and lets
code reach registries that have no `Registry.XYZ` constant.

## Before
```java
Registry<Enchantment> enchantments = Bukkit.getRegistry(Enchantment.class);
```
Lookup by `Class` cannot tell apart registries that share a value type, and not every registry
had a class to look it up by.

## Now
- `RegistryAccess.registryAccess()` returns the server's registry access.
- `<T extends Keyed> Registry<T> getRegistry(RegistryKey<T> key)`.
- `getRegistry(Class<T>)` also exists but, like `Bukkit.getRegistry(Class)` and
  `Server#getRegistry(Class)`, is deprecated.
- New `RegistryKey` constants: `ATTRIBUTE`, `BANNER_PATTERN`, `BLOCK`, `CAT_VARIANT`,
  `DAMAGE_TYPE`, `ENCHANTMENT`, `ENTITY_TYPE`, `FLUID`, `FROG_VARIANT`, `INSTRUMENT`, `ITEM`,
  `MAP_DECORATION_TYPE`, `MEMORY_MODULE_TYPE`, `MOB_EFFECT`, `PAINTING_VARIANT`, `PARTICLE_TYPE`,
  `POTION`, `SOUND_EVENT`, `VILLAGER_PROFESSION`, `VILLAGER_TYPE`, `WOLF_VARIANT`.
- Generated key classes `DamageTypeKeys`, `EnchantmentKeys`, `InstrumentKeys`, `MobEffectKeys`
  and `WolfVariantKeys` (package `io.papermc.paper.registry.keys`) hold a `TypedKey` for every
  vanilla entry.

## How to use
```java
Registry<Enchantment> enchantments = RegistryAccess.registryAccess()
    .getRegistry(RegistryKey.ENCHANTMENT);
Enchantment sharpness = enchantments.get(NamespacedKey.minecraft("sharpness"));
```
(`Registry#get` takes a `NamespacedKey` in 1.20.6; overloads for Adventure `Key` and `TypedKey`
arrive in 1.21.)

## Migration
Replace `Bukkit.getRegistry(SomeType.class)` with
`RegistryAccess.registryAccess().getRegistry(RegistryKey.SOME_TYPE)`. The `Registry` constants
`DAMAGE_TYPE`, `TRIM_MATERIAL`, `TRIM_PATTERN`, `WOLF_VARIANT` and `STRUCTURE` were deprecated at
the same time; their javadoc points to `RegistryAccess#getRegistry(RegistryKey)`. The old
`io.papermc.paper.registry.Reference` helper was deprecated for removal.
