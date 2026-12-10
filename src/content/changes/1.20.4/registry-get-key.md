---
title: "Look up a value's key through its Registry; Keyed#getKey is deprecated on data-driven types"
summary: "Registry#getKey and getKeyOrThrow return the key of a value in that registry. getKey() on TrimMaterial, TrimPattern, MusicInstrument, PatternType and Structure is deprecated because such values can exist without a key."
version: "1.20.4"
build: 342
date: 2023-12-23
type: deprecated
breaking: false
areas: [registry, items]
classes:
  - org.bukkit.Registry
  - org.bukkit.inventory.meta.trim.TrimMaterial
  - org.bukkit.inventory.meta.trim.TrimPattern
  - org.bukkit.MusicInstrument
  - org.bukkit.block.banner.PatternType
  - org.bukkit.generator.structure.Structure
prs: [10066, 10357]
commits: ["49f9f6f2cd", "5436d44bf2"]
---

## What changed
Data-driven values (trim patterns, trim materials, instruments, banner patterns, structures) can be
defined inline instead of being registered, and then have no key. Paper prepares for that by
moving key lookup to the registry.

## Before
```java
NamespacedKey key = trim.getPattern().getKey();
```

## Now
- `NamespacedKey Registry#getKey(T value)`: the key of the value in this registry, or null.
- `NamespacedKey Registry#getKeyOrThrow(T value)`: throws `NoSuchElementException` if the value has
  no key in this registry.
- `TrimMaterial#getKey()` and `TrimPattern#getKey()` are `@Deprecated(forRemoval = true, since =
  "1.20.4")` (#10066).
- `MusicInstrument#getKey()`, `PatternType#getKey()` and `Structure#getKey()` are deprecated
  (#10357).

## How to use
```java
ArmorTrim trim = ((ArmorMeta) item.getItemMeta()).getTrim();
if (trim != null) {
    NamespacedKey patternKey = Registry.TRIM_PATTERN.getKey(trim.getPattern());
    NamespacedKey materialKey = Registry.TRIM_MATERIAL.getKeyOrThrow(trim.getMaterial());
}
```

## Migration
Replace `value.getKey()` with `Registry.<TYPE>.getKey(value)` for these types. The deprecated
methods still work for registered values.
