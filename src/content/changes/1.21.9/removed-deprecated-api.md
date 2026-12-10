---
title: "Long-deprecated API was removed, and Material.CHAIN is now IRON_CHAIN"
summary: "1.21.9 deletes the Bukkit DataPackManager, Material/EntityType#isEnabledByFeature, RegistryFreezeEvent and RegistryEventProvider#freeze, and renames the CHAIN block and item to IRON_CHAIN."
version: "1.21.9"
build: 1
date: 2025-09-17
type: removed
breaking: true
areas: [datapacks, registry, blocks, items]
classes:
  - org.bukkit.packs.DataPackManager
  - org.bukkit.packs.DataPack
  - org.bukkit.Server
  - org.bukkit.Material
  - org.bukkit.entity.EntityType
  - io.papermc.paper.registry.event.RegistryFreezeEvent
  - io.papermc.paper.registry.event.RegistryEventProvider
prs: []
commits: ["7e706369b4", "f57fd54176"]
---

## What changed
Several APIs that were deprecated for removal since 1.20 or 1.21.6 were deleted. Plugins
compiled against them fail with `NoSuchMethodError` / `NoClassDefFoundError` at runtime and do
not compile against 1.21.9.

## Removed
| Removed | Use instead |
| --- | --- |
| `org.bukkit.packs.DataPackManager`, `DataPack` (with `Compatibility`, `Source`) | `io.papermc.paper.datapack.DatapackManager` via `Server#getDatapackManager()` |
| `Server#getDataPackManager()`, `Bukkit#getDataPackManager()` | `Server#getDatapackManager()` |
| `Material#isEnabledByFeature(World)`, `EntityType#isEnabledByFeature(World)` | `World#isEnabled(FeatureDependant)` (from `FeatureFlagSetHolder`) |
| `RegistryEventProvider#freeze()`, `RegistryFreezeEvent` | `RegistryEventProvider#compose()`, `RegistryComposeEvent` |
| `WorldCreator#keepSpawnInMemory(...)` | nothing, see [spawn chunks](/laminate/changes/1.21.9/spawn-chunks-removed/) |
| `GameRule.SPAWN_CHUNK_RADIUS` | nothing |

## CHAIN renamed to IRON_CHAIN
Vanilla renamed `minecraft:chain` to `minecraft:iron_chain` when it added copper chains. The
constant `Material.CHAIN`, `BlockType.CHAIN`, `ItemType.CHAIN` and the registry keys
`BlockTypeKeys.CHAIN` / `ItemTypeKeys.CHAIN` were removed and replaced by `IRON_CHAIN`. Code
referencing `Material.CHAIN` no longer compiles; configs storing `"CHAIN"` must be migrated.

## Migration
```java
// before
if (block.getType() == Material.CHAIN) { ... }
plugin.getServer().getDataPackManager();

// after
if (block.getType() == Material.IRON_CHAIN) { ... }
plugin.getServer().getDatapackManager();
```
For registry modifications, register on `RegistryEvents.<REGISTRY>.compose()` instead of
`freeze()`.
