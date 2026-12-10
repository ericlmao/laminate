---
title: "Registry#getTags() and Registry#size(); EFFECT and SOUNDS renamed, ADVANCEMENT and BOSS_BARS deprecated"
summary: "org.bukkit.Registry can list all its tags and report its size. Registry.MOB_EFFECT and SOUND_EVENT replace EFFECT and SOUNDS, BLOCK and ITEM became experimental instead of internal, and the fake ADVANCEMENT and BOSS_BARS registries are deprecated for removal."
version: "1.21.4"
build: 40
date: 2024-12-26
type: added
breaking: true
areas: [registry]
classes:
  - org.bukkit.Registry
  - org.bukkit.Registry$NotARegistry
  - org.bukkit.UnsafeValues
prs: [11795, 12182, 11918]
commits: ["3a479eadd7", "b00875f86d", "ac3aaa248b"]
---

## What changed
`org.bukkit.Registry` was cleaned up when the API moved in-tree. Real registries (backed by a
Minecraft registry) and the few "registries" that only wrap something else are now separated, and
two methods were added.

## Before
You could check a single tag with `hasTag(TagKey)`/`getTag(TagKey)` but not list them, and getting
the number of entries meant iterating.

## Now
- `Collection<Tag<T>> getTags()` (experimental): all tags of the registry. Throws
  `UnsupportedOperationException` for registries without tags.
- `int size()` (#12182, build 180).
- `Registry.MOB_EFFECT` and `Registry.SOUND_EVENT` are the new names of `Registry.EFFECT` and
  `Registry.SOUNDS`. The old fields still exist, marked `@ApiStatus.Obsolete(since = "1.21.4")`.
- `Registry.BLOCK` and `Registry.ITEM` changed from `@ApiStatus.Internal` to
  `@ApiStatus.Experimental`.
- `Registry.ADVANCEMENT` and `Registry.BOSS_BARS` are deprecated for removal. They are now
  `Registry.NotARegistry` instances (a new abstract class whose tag methods always throw). Use
  `Bukkit#getAdvancement(NamespacedKey)` / `Bukkit#advancementIterator()` and
  `Bukkit#getBossBar(NamespacedKey)` / `Bukkit#getBossBars()`. `MEMORY_MODULE_TYPE` is also a
  `NotARegistry`, but not deprecated.
- `getKey(T)`, `hasTag`, `getTag` are now abstract methods, `getOrThrow(NamespacedKey)` became a
  default method. `Registry.SimpleRegistry` now extends `Registry.NotARegistry`.
- `UnsafeValues#get(Registry, NamespacedKey)` became `get(RegistryKey, NamespacedKey)` (#11918),
  so legacy lookups such as `Sound.valueOf` no longer go through the delayed `Registry` fields.

## How to use
```java
Registry<ItemType> items = RegistryAccess.registryAccess().getRegistry(RegistryKey.ITEM);
getLogger().info(items.size() + " item types");
for (Tag<ItemType> tag : items.getTags()) {
    getLogger().info(tag.tagKey().key() + " has " + tag.size() + " entries");
}
```

## Migration
- Replace `Registry.EFFECT` with `Registry.MOB_EFFECT` and `Registry.SOUNDS` with
  `Registry.SOUND_EVENT`.
- Plugins that implement `Registry` themselves must now implement `getKey`, `hasTag`, `getTag`,
  `getTags` and `size`. Extending `Registry.NotARegistry` provides tag-less defaults.
