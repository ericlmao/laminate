---
title: "UnsafeValues lost its internal bridge methods"
summary: "About 30 methods that Paper used internally (serializers, translation keys, item serialization, default attributes, biome keys, spawn egg colours) were removed from UnsafeValues, and nextEntityId() now takes a World."
version: "26.2"
date: 2026-06-28
type: removed
breaking: true
areas: [plugins, misc]
classes:
  - org.bukkit.UnsafeValues
  - io.papermc.paper.InternalAPIBridge
prs: [14001]
commits: ["0ae1b4239e"]
---

## What changed
`Bukkit.getUnsafe()` had become a bridge for many API methods to reach server internals. In 26.2
those methods moved to the internal `InternalAPIBridge` or into the implementation classes, and
were removed from `UnsafeValues`. The public API that used them (`ItemStack`, `EntityType`,
`PaperComponents`, `DamageSource.builder`, ...) behaves the same.

## Now
Removed from `UnsafeValues` (use the public API in the right column):

| Removed | Use instead |
| --- | --- |
| `componentFlattener()`, `plainComponentSerializer()`, `plainTextSerializer()`, `gsonComponentSerializer()`, `colorDownsamplingGsonComponentSerializer()`, `legacyComponentSerializer()` | `PaperComponents` or Adventure's serializers directly |
| `resolveWithContext(...)` | `PaperComponents.resolveWithContext(...)` |
| `serializeItem(ItemStack)`, `deserializeItem(byte[])`, `serializeStack(ItemStack)` | `ItemStack#serializeAsBytes()`, `ItemStack.deserializeBytes(byte[])`, `ItemStack#serialize()` |
| `getTranslationKey(ItemStack)`, `getTranslationKey(EntityType)`, `getTranslationKey(Attribute)`, `getBlockTranslationKey(Material)`, `getItemTranslationKey(Material)` | `translationKey()` / `getTranslationKey()` on the object |
| `createEmptyStack()` | `ItemStack.empty()` |
| `isValidRepairItemStack(ItemStack, ItemStack)` | `ItemStack#isRepairableBy(ItemStack)` |
| `hasDefaultEntityAttributes(NamespacedKey)`, `getDefaultEntityAttributes(NamespacedKey)` | `EntityType#hasDefaultAttributes()`, `EntityType#getDefaultAttributes()` |
| `createDamageSourceBuilder(DamageType)` | `DamageSource.builder(DamageType)` |
| `computeTooltipLines(...)` | `ItemStack#computeTooltipLines(TooltipContext, Player)` |
| `getDefaultAttributeModifiers(Material, EquipmentSlot)`, `getCreativeCategory(Material)` | `ItemType` methods |
| `getBiomeKey(...)`, `setBiomeKey(...)` | `RegionAccessor#getBiome` / `setBiome` (custom biomes are supported) |
| `getSpawnEggLayerColor(EntityType, int)` | none (the server no longer knows spawn egg colours) |
| `getStatisticCriteriaKey(Statistic)`, `getVersionFetcher()`, `createPluginLifecycleEventManager(...)` | internal |

Also changed: `int nextEntityId()` became `int nextEntityId(World world)`.

## Migration
These were mostly `@Deprecated` or `@ApiStatus.Internal`. Plugins that called them through
`Bukkit.getUnsafe()` must switch to the public methods above; compiled plugins fail with
`NoSuchMethodError`. Code that allocates entity ids for packet-based fake entities must pass a
world to `nextEntityId(World)`.
