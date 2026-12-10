---
title: "ItemType and BlockType are no longer experimental"
summary: "The ItemType and BlockType interfaces and the RegistryKey.ITEM / RegistryKey.BLOCK registries lost their experimental and internal markers and are now supported replacements for Material."
version: "1.21.6"
build: 25
date: 2025-06-21
type: changed
breaking: false
areas: [items, blocks, registry]
classes:
  - org.bukkit.inventory.ItemType
  - org.bukkit.block.BlockType
  - io.papermc.paper.registry.RegistryKey
prs: [12708, 12604]
commits: ["cceffe3d98", "d61a51e81e"]
---

## What changed
`ItemType` and `BlockType` were added in 1.20.6 as the future replacement for the `Material`
enum, but their javadoc said "Do not use this API in plugins" and they were
`@ApiStatus.Experimental` (`RegistryKey.BLOCK` was even `@ApiStatus.Internal`). Those warnings
were removed; the types are now part of the supported API.

## Now
- `BlockType` is documented as "Represents a block type" and is `@NullMarked`.
- `RegistryKey.BLOCK` and `RegistryKey.ITEM` are documented built-in registries.
- `ItemType#getBurnDuration()` (build 20, PR 12604): furnace burn time in ticks, `0` if the item is not fuel.
- `BlockType#getItemType()` notes that the item for a block is not the `ItemType` with the same key.

## How to use
```java
ItemType type = ItemType.COAL_BLOCK;
int ticks = type.getBurnDuration(); // 16000
ItemStack stack = type.createItemStack(4);

Registry<BlockType> blocks = RegistryAccess.registryAccess().getRegistry(RegistryKey.BLOCK);
BlockType stone = blocks.getOrThrow(BlockTypeKeys.STONE);
```
