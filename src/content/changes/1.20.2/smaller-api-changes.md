---
title: "Smaller API changes in 1.20.2"
summary: "Enchantment cost values, living entity movement input, attribute modifiers by UUID, panda combined genes, structure checks, potion mix predicates, the fishing hand in more states, deprecations of boostElytra and Material#isInteractable, and annotation cleanups."
version: "1.20.2"
build: 200
date: 2023-09-24
type: added
breaking: false
roundup: true
areas: [enchantments, entities, players, world, potions, items, inventory, events, misc]
classes:
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Panda
  - org.bukkit.entity.Player
  - org.bukkit.attribute.AttributeInstance
  - org.bukkit.World
  - org.bukkit.Material
  - org.bukkit.inventory.ItemStack
  - io.papermc.paper.potion.PotionMix
  - org.bukkit.event.player.PlayerFishEvent
  - org.bukkit.event.player.PlayerSwapHandItemsEvent
  - org.bukkit.event.entity.LingeringPotionSplashEvent
  - org.bukkit.event.inventory.InventoryMoveItemEvent
  - com.destroystokyo.paper.event.player.PlayerAdvancementCriterionGrantEvent
  - com.destroystokyo.paper.MaterialTags
prs: [9758, 9757, 9781, 9763, 9486, 9905, 9899, 9891, 9901, 9888, 9856, 7085, 9042, 9929, 9216, 9944, 9924, 9865, 9956, 9964, 9992, 9979, 9062]
commits: ["3cf03fc31a", "298c47857b", "38376f43a0", "1a4778d260", "2f5bb7e306", "6592fed511", "bffb08c2f9", "43c343228e", "e289accb03", "8cafc07297", "63e77b531d", "dd47ec6fe2", "531ef27e89", "9548629853", "aee3830763", "ce7f068095", "581c7434be", "250388defe", "eda3d537d6", "4d111a32bb", "9993eb9d16", "8bda1f72a5", "8e061ce9c8"]
---

## Entities and players
- `LivingEntity#getSidewaysMovement()`, `getUpwardsMovement()`, `getForwardsMovement()`: the
  entity's current movement input, each from -1 to 1 (positive sideways is left). For players
  these values are only updated while riding another entity, which makes them useful for steering
  custom vehicles (#7085).
- `Panda.Gene Panda#getCombinedGene()`: the gene that decides the panda's look and behaviour, computed
  from its main and hidden genes (#9891).
- `Player#boostElytra(ItemStack)` is deprecated; use `HumanEntity#fireworkBoost(ItemStack)`. Unlike
  `boostElytra`, `fireworkBoost` does not check whether the player is gliding (#9899).
- `AttributeInstance#getModifier(UUID)` and `removeModifier(UUID)`: find or remove a modifier by its
  UUID without iterating `getModifiers()` (#9924).
- The entity teleport API (`TeleportFlag`, `Entity#teleport(Location, TeleportCause, TeleportFlag...)`
  and related methods) is no longer marked `@ApiStatus.Experimental` (#9964).

## World
- `boolean World#hasStructureAt(Position, Structure)`: whether a naturally generated structure of
  that type exists at the position. This can load or generate chunks if the position is not loaded
  (#9062).
- `boolean World#isPositionLoaded(Position)`: whether the chunk at the position is loaded (#9062).

## Enchantments and potions
- `Enchantment#getMinModifiedCost(int level)` and `getMaxModifiedCost(int level)`: the vanilla cost
  range used by the enchanting table for that level. These are not the experience levels shown in
  the table; they are combined with item enchantability (#9856).
- `PotionMix.createPredicateChoice(Predicate<? super ItemStack>)`: a `RecipeChoice` that matches by
  predicate, usable only in custom potion mixes (#9486).
- `LingeringPotionSplashEvent#allowsEmptyCreation()` / `allowsEmptyCreation(boolean)`: whether an
  area effect cloud is created even when it has no effects (#9901).

## Items and inventories
- `ItemStack#isSimilar` no longer compares the legacy durability field separately; damage is part
  of the item meta comparison (#9979).
- `PlayerSwapHandItemsEvent#getMainHandItem()`/`getOffHandItem()` are `@NotNull`; setting null
  stores an empty stack instead of throwing a `NullPointerException` later (#9763).
- `InventoryMoveItemEvent`'s public `calledGetItem`/`calledSetItem` fields were removed; the server
  tracks this in its own event implementation (#9905).
- `MaterialTags.ENCHANTABLE` now includes brushes, carved pumpkins, compasses and mob heads (#9888).
- `Material#isInteractable()` is deprecated: it does not reliably say which blocks are interactable
  (#9216).
- `Block#getDrops(ItemStack, Entity)` and `BlockState#getDrops(ItemStack, Entity)` accept a null
  tool. `Sign#lines()`, whose javadoc already pointed to `getSide(Side).lines()` since 1.20, now also
  carries the `@Deprecated` annotation (#9781).

## Events
- `PlayerFishEvent#getHand()` is now set for every player-caused state (`FISHING`, `CAUGHT_FISH`,
  `CAUGHT_ENTITY`, `IN_GROUND`, `REEL_IN`), not only `FISHING`. It is still null for `BITE` and
  `FAILED_ATTEMPT` (#9929).
- `PlayerAdvancementCriterionGrantEvent#getAdvancementProgress()`: the player's progress for the
  advancement (#9865).

## Annotations, javadoc and build only
- Many legacy "magic value" methods (on `DyeColor`, `GameMode`, `Note`, `Effect`, `EntityEffect` and
  others) are now marked `@ApiStatus.Internal` instead of `@Deprecated`, and `CoalType` and
  `CropState` are deprecated (#9042).
- No behaviour change: wiki link updates (#9758), test fixes for JUnit 5 (#9757), javadoc typo
  (#9944), `PlayerChatEvent` deprecation message (#9956), `EntityEquipment` javadoc (#9992).
