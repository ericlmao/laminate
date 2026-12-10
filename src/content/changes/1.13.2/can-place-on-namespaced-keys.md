---
title: "CanPlaceOn and CanDestroy now take namespaced keys, including block tags"
summary: "ItemMeta#getPlaceableKeys/setPlaceableKeys and getDestroyableKeys/setDestroyableKeys use the new Namespaced type; the Material-based methods from 1.13.1 are deprecated."
version: "1.13.2"
build: 457
date: 2018-11-22
type: changed
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - com.destroystokyo.paper.Namespaced
  - com.destroystokyo.paper.NamespacedTag
  - org.bukkit.NamespacedKey
prs: []
commits: ["aac051e35b", "e6d31d59dd"]
---

## What changed
Minecraft does not limit `CanPlaceOn` / `CanDestroy` entries to single block types; they can also be
block tags. `aac051e35b` redid the 1.13.1 [CanPlaceOn/CanDestroy API](/laminate/changes/1.13.1/can-place-on-can-destroy/):

- New interface `com.destroystokyo.paper.Namespaced` (`getNamespace()`, `getKey()`), implemented by
  Bukkit's `NamespacedKey` (single block) and Paper's new `com.destroystokyo.paper.NamespacedTag`
  (a tag, shown as `#namespace:key`).
- `ItemMeta#getDestroyableKeys()` / `setDestroyableKeys(Collection<Namespaced>)`,
  `getPlaceableKeys()` / `setPlaceableKeys(Collection<Namespaced>)`, `hasDestroyableKeys()`,
  `hasPlaceableKeys()`.
- `getCanDestroy`, `setCanDestroy`, `getCanPlaceOn`, `setCanPlaceOn` (the `Set<Material>` versions) are
  deprecated: "Minecraft does not limit this to the material enum".

`e6d31d59dd` fixed the javadoc.

## Before
```java
meta.setCanDestroy(EnumSet.of(Material.OAK_LOG, Material.BIRCH_LOG /* ... every log */));
```

## Now
```java
Set<Namespaced> getDestroyableKeys();
void setDestroyableKeys(Collection<Namespaced> canDestroy);
Set<Namespaced> getPlaceableKeys();
void setPlaceableKeys(Collection<Namespaced> canPlaceOn);
boolean hasDestroyableKeys();
boolean hasPlaceableKeys();

// com.destroystokyo.paper.NamespacedTag
public static NamespacedTag minecraft(String key);
public NamespacedTag(Plugin plugin, String key);
```

## How to use
```java
ItemMeta meta = axe.getItemMeta();
meta.setDestroyableKeys(Arrays.asList(
    NamespacedTag.minecraft("logs"),          // #minecraft:logs
    NamespacedKey.minecraft("crafting_table") // a single block
));
axe.setItemMeta(meta);
```

## Migration
Replace `setCanDestroy(Set<Material>)` with `setDestroyableKeys(...)` using `material.getKey()` or a
`NamespacedTag`, and the same for `CanPlaceOn`.
