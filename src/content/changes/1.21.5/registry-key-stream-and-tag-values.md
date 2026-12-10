---
title: "Registries can stream their keys and resolve tags to values in one call"
summary: "Registry#keyStream() streams every registered key without loading values, and Registry#getTagValues(TagKey) resolves a tag to the collection of values it contains."
version: "1.21.5"
build: 36
date: 2025-04-25
type: added
breaking: false
areas: [registry]
classes:
  - org.bukkit.Registry
prs: [12479, 12603]
commits: ["1cfc96bcf7", "7ebc94c2a6"]
---

## What changed
Two shortcuts for common registry lookups.

## Before
```java
List<NamespacedKey> keys = registry.stream().map(Keyed::getKey).toList();
Collection<ItemType> swords = registry.getTag(swordsTag).resolve(registry);
```

## Now
- `Stream<NamespacedKey> Registry#keyStream()` (build 36): all keys registered in the registry.
- `Collection<T> Registry#getTagValues(TagKey<T>)` (build 107, experimental): same as
  `getTag(key).resolve(this)`. Throws `NoSuchElementException` if the tag does not exist and
  `UnsupportedOperationException` if the registry has no tags.

## How to use
```java
Registry<Enchantment> enchantments = RegistryAccess.registryAccess().getRegistry(RegistryKey.ENCHANTMENT);
List<String> suggestions = enchantments.keyStream().map(NamespacedKey::asString).toList();

Collection<Enchantment> curses = enchantments.getTagValues(EnchantmentTagKeys.CURSE);
```
