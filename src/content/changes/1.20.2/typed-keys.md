---
title: "Generated TypedKey constants for biomes, structures, trims and game events"
summary: "New io.papermc.paper.registry.keys classes (BiomeKeys, TrimPatternKeys, ...) hold a TypedKey for every vanilla entry, generated from the game; RegistryKey and TypedKey are the first pieces of Paper's registry API."
version: "1.20.2"
build: 299
date: 2023-11-23
type: added
breaking: false
areas: [registry, world, items]
classes:
  - io.papermc.paper.registry.RegistryKey
  - io.papermc.paper.registry.TypedKey
  - io.papermc.paper.registry.keys.BiomeKeys
  - io.papermc.paper.registry.keys.GameEventKeys
  - io.papermc.paper.registry.keys.StructureTypeKeys
  - io.papermc.paper.registry.keys.TrimMaterialKeys
  - io.papermc.paper.registry.keys.TrimPatternKeys
prs: [9233]
commits: ["96d5e6ca48"]
---

## What changed
Paper started a code generator that reads the vanilla registries and writes key constants into the
API. The first generated classes cover the types the upcoming registry modification API needs. Both
`RegistryKey` and `TypedKey` are marked `@ApiStatus.Experimental`.

## Before
Keys for data-driven entries (biomes, trim patterns, trim materials) had to be typed by hand, for
example `NamespacedKey.minecraft("cherry_grove")`, with no compile-time check that the entry exists
or which registry it belongs to.

## Now
- `RegistryKey<T>` identifies a registry: `GAME_EVENT`, `STRUCTURE_TYPE` (built-in), `BIOME`,
  `TRIM_MATERIAL`, `TRIM_PATTERN` (data-driven).
- `TypedKey<T>` is an Adventure `Keyed` value with `key()` and `registryKey()`, created with
  `TypedKey.create(RegistryKey<T>, Key)`.
- Generated constant holders in `io.papermc.paper.registry.keys`: `BiomeKeys`, `GameEventKeys`,
  `StructureTypeKeys`, `TrimMaterialKeys`, `TrimPatternKeys` (for example
  `BiomeKeys.CHERRY_GROVE`, `TrimPatternKeys.SILENCE`).

The constants mirror the vanilla game and may change or disappear on any Minecraft update.

## How to use
In 1.20.2 the Bukkit registries are still looked up by `NamespacedKey`, so convert the key:
```java
TypedKey<TrimPattern> key = TrimPatternKeys.SILENCE;
TrimPattern pattern = Registry.TRIM_PATTERN.get(NamespacedKey.fromString(key.key().asString()));
```
