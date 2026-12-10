---
title: "Smaller API changes in 1.21.11"
summary: "Raid wave count, decorated pot wobble, copper golem state, mannequin poses, merchant access in PlayerPurchaseEvent, entity pathfinding overloads, an ItemStack on FurnaceExtractEvent, item hover deserialization, Material stack sizes from ItemType, and many fixes."
version: "1.21.11"
date: 2025-11-26
type: added
breaking: false
roundup: true
areas: [entities, blocks, events, items, enchantments, world, scoreboard, inventory, text, players, network, misc]
classes:
  - org.bukkit.Raid
  - org.bukkit.block.DecoratedPot
  - org.bukkit.entity.CopperGolem
  - org.bukkit.entity.Mannequin
  - io.papermc.paper.event.player.PlayerPurchaseEvent
  - io.papermc.paper.event.player.PlayerTradeEvent
  - com.destroystokyo.paper.entity.Pathfinder
  - org.bukkit.event.inventory.FurnaceExtractEvent
  - org.bukkit.UnsafeValues
  - org.bukkit.Material
  - org.bukkit.inventory.ItemType
  - org.bukkit.enchantments.EnchantmentTarget
  - org.bukkit.Tag
  - org.bukkit.scoreboard.Team
  - io.papermc.paper.event.player.PlayerServerFullCheckEvent
  - org.bukkit.entity.Player
  - org.bukkit.OfflinePlayer
  - org.bukkit.enchantments.EnchantmentWrapper
  - org.bukkit.potion.PotionEffectTypeWrapper
  - org.bukkit.util.OldEnum
  - org.bukkit.metadata.Metadatable
prs: [13338, 13348, 12994, 13371, 13416, 13067, 12896, 13468, 13502, 13429, 13062, 13508, 13519, 13515, 13518, 13601, 13585, 13621, 13192, 13561, 13591, 13569, 13659, 13596, 13743]
commits: ["f8cf03d68c", "1d09b617f2", "84a789b263", "f08aad23a7", "f76defd390", "8b35361faf", "6aa085b830", "a47cb98c41", "179626d555", "5fa4be9335", "5be5b3876a", "a0f626b552", "0bd2eca070", "3bf1cb81d3", "b5e7257841", "e5718dce6d", "04739de18f", "d10c3129c5", "37e02efd95", "13887c99a2", "47aef92a92", "7e80cef519", "75bbf4fb27", "c58f844300", "a2c9f58a8a", "1fdbce138a"]
---

## Entities
- `Raid#setTotalWaves(int)`: change the number of waves; throws if the value is not positive,
  above 7, or below `getSpawnedGroups()` (PR 12896).
- `CopperGolem#getGolemState()` / `setGolemState(CopperGolem.State)` with states `IDLE`,
  `GETTING_ITEM`, `GETTING_NO_ITEM`, `DROPPING_ITEM`, `DROPPING_NO_ITEM` (PR 13561).
- `Mannequin.validPoses()`: the set of `Pose` values a mannequin accepts (PR 13429).
- `Pathfinder#findPath(Entity)`, `moveTo(Entity)` and `moveTo(Entity, double)`: mobs can now
  path to any entity, not only a `LivingEntity`. The `LivingEntity` overloads delegate (PR 13192).
- `VanillaGoal.HORSE_MOUNT_PANIC` and `SPEAR_USE`; memory keys `ATTACK_TARGET_COOLDOWN`,
  `CHARGE_COOLDOWN_TICKS`, `SPEAR_ENGAGE_TIME`, `SPEAR_FLEEING_TIME`.
- `AreaEffectCloud#getDuration()` / `setDuration(int)` document `PotionEffect.INFINITE_DURATION`
  for clouds that never expire (PR 13621).

## Blocks
- `DecoratedPot#startWobble(DecoratedPot.WobbleStyle)` plays the wobble animation with style
  `POSITIVE` or `NEGATIVE`; throws `IllegalStateException` if the block state is not placed (PR 12994).

## Events
- `PlayerPurchaseEvent#getMerchant()` returns the `Merchant` being traded with, including virtual
  merchants. `PlayerTradeEvent#getMerchant()` narrows it to `AbstractVillager`, and
  `PlayerTradeEvent#getVillager()` is now `@ApiStatus.Obsolete` (PR 13062).
- `FurnaceExtractEvent#getItemStack()` returns a copy of the extracted stack; `getItemType()` now
  reads from it. The internal constructor takes an `ItemStack` instead of a `Material` (PR 13569).
- `PlayerServerFullCheckEvent#deny(Component)` now also sets the allow flag to `false`; before,
  it only stored the kick message (PR 13601).
- `EntityExhaustionEvent.ExhaustionReason.ENCHANTMENT_EFFECT`: exhaustion applied by an
  enchantment's `apply_exhaustion` effect.
- `AsyncPlayerPreLoginEvent` documents that it fires after Mojang authentication, and still fires
  in offline mode (PR 13519).
- `PlayerConnectionValidateLoginEvent` documents that its connection is a
  `PlayerLoginConnection` or `PlayerConfigurationConnection` depending on the phase (PR 13591).

## Items and enchantments
- `Material#getMaxStackSize()` no longer uses a hard-coded table; it returns
  `ItemType#getMaxStackSize()` (the vanilla default `max_stack_size` component). Block-only
  materials still return 64 and `LEGACY_AIR` 0 (PR 13518).
- `ItemType#isEdible()` / `Material#isEdible()` now require both the `FOOD` and `CONSUMABLE`
  components (PR 13348).
- `Tag.ITEMS_ENCHANTABLE_SWORD` and `ItemTypeTagKeys.ENCHANTABLE_SWORD` were **removed** because
  vanilla removed `#enchantable/sword`. New tags: `ITEMS_ENCHANTABLE_MELEE_WEAPON`,
  `ITEMS_ENCHANTABLE_SWEEPING`, `ITEMS_ENCHANTABLE_LUNGE`, `ITEMS_SPEARS`.
  `EnchantmentTarget.WEAPON` now checks `ITEMS_ENCHANTABLE_MELEE_WEAPON` (swords and spears,
  PR 13508; it briefly used `ENCHANTABLE_SHARP_WEAPON`).
- `MaterialTags.*_TOOLS` include the spears of each material.
- `UnsafeValues#deserializeItemHover(HoverEvent.ShowItem)` turns an Adventure item hover back
  into an `ItemStack` (PR 13067).
- `EnchantmentWrapper` and `PotionEffectTypeWrapper` no longer override methods to delegate to
  themselves, which caused infinite recursion (PR 13659).
- `Material.isTransparent()` includes `LEGACY_BARRIER` (PR 13515).
- `BlocksAttacks#blockDelaySeconds` and `disableCooldownScale` are annotated `@NonNegative`.
- `UseCooldownComponent#setCooldownSeconds` parameter doc fixed (PR 13416).
- A few inverted checks in the skull block state and skull item meta implementations were fixed
  (PR 13502).

## Players, scoreboards and text
- `Player` now overrides `applySkinToPlayerHeadContents` to include the player's hat layer
  setting, and `OfflinePlayer` passes its full profile, so player-head text objects reflect
  profile changes (PR 13585).
- `Team#addPlayer`, `removePlayer` and `hasPlayer(OfflinePlayer)` throw
  `IllegalArgumentException` when the player's name is `null` (PR 13468).
- The Metadata API deprecation message now tells you to keep temporary values in your own `Map`
  and clean them up with `EntityAddToWorldEvent` / `EntityRemoveFromWorldEvent` (PR 13371). See
  [the 1.21.9 deprecation](/laminate/changes/1.21.9/metadata-api-deprecated/).

## Registries and enums
- The registry-backed "old enums" (`Art`, `Fluid`, `Attribute`, `Biome`, `Sound`,
  `Villager.Type`, `Cat.Type`, `MapCursor.Type`, `PotionEffectType`, ...) now check that the
  string passed to `valueOf(String)` is a valid key first; invalid input gives the usual
  "not found" `IllegalArgumentException` (and `Art.getByName` returns `null`) instead of failing
  inside key parsing (PR 13596).
- `World#isNatural()` and `World#isUltraWarm()` are deprecated (replaced by environment
  attributes in vanilla) and `World#isBedWorks()` is obsolete; see
  [bed changes](/laminate/changes/1.21.11/bed-enter-action/).
- `Effect.values()` filtering of deprecated entries was simplified (no behaviour change).

## Docs
- `Server#createWorldBorder()` documents that virtual borders never damage players (PR 13338,
  also in 1.21.10).

## Build and docs (no API effect)

- ASM test dependency bumped. No API change. (#13743, `1fdbce138a`)
