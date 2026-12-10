---
title: "You can now get translation keys for materials, blocks and entity types"
summary: "Material#getTranslationKey() and Block#getTranslationKey() return the vanilla language keys, so names can be sent as translatable components in the player's own language. The EntityType variant stayed package-private until 1.17.1."
version: "1.16.2"
build: 171
date: 2020-08-31
type: added
breaking: false
areas: [text, items, blocks, entities]
classes:
  - org.bukkit.Material
  - org.bukkit.block.Block
  - org.bukkit.entity.EntityType
  - org.bukkit.UnsafeValues
commits: ["da33f8bbe1"]
---

## What changed

The client translates names such as `block.minecraft.oak_planks` or `entity.minecraft.creeper`
into its own language. Paper exposes those keys so plugins can show item, block and mob names
localised for every player without shipping language files.

## Before

Plugins built keys by hand (`"block.minecraft." + material.getKey().getKey()`), which is wrong for
items versus blocks and for several special cases, or used NMS.

## Now

```java
// org.bukkit.Material
@NotNull public String getTranslationKey();

// org.bukkit.block.Block
@NotNull String getTranslationKey();

// org.bukkit.entity.EntityType (package-private until 1.17.1)
@Nullable String getTranslationKey(); // null for entity types unknown to the server
```

`UnsafeValues` gained the matching `getTranslationKey(Material)`, `getTranslationKey(Block)` and
`getTranslationKey(EntityType)` implementation hooks.

`EntityType#getTranslationKey()` was declared without `public` in this commit, so plugins cannot
call it on 1.16.2 to 1.17. It was made public in 1.17.1 (`fdef125b19`). Until then the only way to
get an entity key through the API is `Bukkit.getUnsafe().getTranslationKey(EntityType)`.

## How to use

```java
@EventHandler
public void onBreak(BlockBreakEvent event) {
    TranslatableComponent block = new TranslatableComponent(event.getBlock().getTranslationKey());
    event.getPlayer().spigot().sendMessage(new TextComponent("You broke "), block);
}
```

## Migration

`Material#getTranslationKey()` had a bug for block materials that was fixed in 1.16.5
(45bc531dd3).
