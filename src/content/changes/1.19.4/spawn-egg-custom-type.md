---
title: "Spawn eggs can spawn a custom entity type: get/setCustomSpawnedType"
summary: "SpawnEggMeta#getCustomSpawnedType() and setCustomSpawnedType(EntityType) read and set an override entity type on any spawn egg; the old getSpawnedType()/setSpawnedType() are deprecated for removal."
version: "1.19.4"
build: 455
date: 2023-03-18
type: added
breaking: false
areas: [items, entities]
classes:
  - org.bukkit.inventory.meta.SpawnEggMeta
prs: [8907]
commits: ["11f5158eaa"]
---

## What changed
Since 1.13 each mob has its own spawn egg material, and Bukkit deprecated
`SpawnEggMeta#getSpawnedType()` / `setSpawnedType(EntityType)`. Vanilla still supports a custom
entity type stored on the egg's entity data, which lets an egg spawn something other than its default
mob, including entities without their own egg (for example item frames).

## Now
- `EntityType getCustomSpawnedType()`: the override, or `null` if none is set
- `void setCustomSpawnedType(EntityType type)`: set the override, `null` clears it
- `getSpawnedType()` and `setSpawnedType(EntityType)` are now `@Deprecated(forRemoval = true)`

## How to use
```java
ItemStack egg = new ItemStack(Material.PIG_SPAWN_EGG);
egg.editMeta(SpawnEggMeta.class, meta -> {
    meta.setCustomSpawnedType(EntityType.ZOMBIE_HORSE);
    meta.displayName(Component.text("Zombie Horse Egg"));
});
```

## Migration
Replace `getSpawnedType()` / `setSpawnedType(...)` with `getCustomSpawnedType()` /
`setCustomSpawnedType(...)`. To get the default type of an egg, map its `Material`.
