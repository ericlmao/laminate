---
title: "Smaller API changes in 1.21"
summary: "BasicCommand permissions, a fine-position command argument, Plugin#getDataPath, cancellable portal entry for end gateways, trial spawner API, explosion results, float burn durations, jukebox and shield item meta, and many annotation and deprecation fixes."
version: "1.21"
build: 16
date: 2024-06-20
type: added
breaking: false
roundup: true
areas: [commands, plugins, entities, events, blocks, items, inventory, enchantments, world, misc]
classes:
  - io.papermc.paper.command.brigadier.BasicCommand
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - org.bukkit.plugin.Plugin
  - org.bukkit.event.entity.EntityPortalEnterEvent
  - org.bukkit.event.entity.EntityPortalEvent
  - org.bukkit.PortalType
  - org.bukkit.block.TrialSpawner
  - org.bukkit.event.entity.TrialSpawnerSpawnEvent
  - org.bukkit.ExplosionResult
  - org.bukkit.event.entity.EntityCombustEvent
  - org.bukkit.inventory.meta.components.JukeboxPlayableComponent
  - org.bukkit.inventory.meta.ShieldMeta
  - org.bukkit.inventory.ItemType
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.Creeper
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.event.entity.CreatureSpawnEvent$SpawnReason
  - org.bukkit.event.entity.EntityPotionEffectEvent$Cause
  - io.papermc.paper.tag.EntityTags
prs: [10922, 10914, 10933, 10932, 10958, 10930, 10892, 10960, 10996, 11014, 11047, 11066, 11080, 11049, 10897, 10829, 11154, 11179, 11094]
commits: ["cf60574a2f", "666bc4dbb2", "d64be7e10a", "0409a68f50", "95aa440473", "b2e5587a2e", "897ece48d5", "b99d071a36", "aa8d38d3db", "7eec21e80d", "34a2917dcc", "8b35adca88", "b4f04ff4b3", "05e5865da3", "2cd8c461af", "a6ceda12c5", "66165f712a", "dcbd99de4a", "f82bea6940"]
---

## Commands
- `BasicCommand#permission()` (default `null`) and `BasicCommand#canUse(CommandSender)` (default:
  no permission or the sender has it). Override `permission()` to hide and block a
  `BasicCommand` for senders without the permission. PR 11047.
- `ArgumentTypes.finePosition()` and `finePosition(boolean centerIntegers)` parse a decimal
  position (`~ ~1.5 ~`) into a `FinePositionResolver`, which resolves to a `FinePosition`. PR 11094.
- `/help` no longer throws for a search of `/` and hides help indexes whose topics the sender
  cannot see. PR 11066.

## Registries
- `Registry#get(Key)`, `get(TypedKey)`, `getOrThrow(Key)` and `getOrThrow(TypedKey)` accept
  Adventure keys and Paper's typed keys, and `Registry#getTag(TagKey)` / `hasTag(TagKey)` read
  registry tags (part of the [registry modification API](/laminate/changes/1.21/registry-modification-api/)).

## Plugins
- `Plugin#getDataPath()` returns the data folder as a `java.nio.file.Path`. PR 11080.

## Entities
- `LivingEntity#canUseEquipmentSlot(EquipmentSlot)` tells whether the entity can use a slot (for
  example `BODY` on a wolf). PR 10930.
- `AbstractArrow#setShooter(ProjectileSource, boolean resetPickupStatus)` changes the shooter
  without resetting the pickup status. PR 11154. `AbstractArrow#getWeapon()` is now `@Nullable`
  (PR 10933); `getWeapon()`/`setWeapon(ItemStack)` are new in 1.21, and `get/setKnockbackStrength`
  and `setShotFromCrossbow` are deprecated (upstream).
- `Creeper#getIgniter()` and `Creeper#ignite(Entity)` (upstream).
- `CreatureSpawnEvent.SpawnReason.OMINOUS_ITEM_SPAWNER` (PR 10897), plus upstream `TRIAL_SPAWNER`,
  `ENCHANTMENT` and `POTION_EFFECT`.
- `EntityPotionEffectEvent.Cause.PATROL_CAPTAIN` is deprecated: players now get an ominous
  bottle instead. PR 10958.
- Paper's `EntityTags.UNDEADS` now includes `BOGGED`, `WATER_BASED` includes `TADPOLE` and is
  deprecated. PR 10932.
- Nullability fixes on `Witch`, `ItemDisplay`, `OminousItemSpawner` and `ZombieVillager` getters
  and setters. PR 10960.

## Events
- `EntityPortalEnterEvent` is now cancellable, has `getPortalType()`, and also fires for end
  gateways (new `PortalType.END_GATEWAY`). PR 10892.
- `EntityPortalEvent` gained `getCanCreatePortal()`/`setCanCreatePortal(boolean)` and
  `getCreationRadius()`/`setCreationRadius(int)` now that non-players can create portals (upstream).
- `EntityExplodeEvent` and `BlockExplodeEvent` have `getExplosionResult()` returning
  `ExplosionResult.KEEP`, `DESTROY`, `DESTROY_WITH_DECAY` or `TRIGGER_BLOCK` (upstream).
- `EntityCombustEvent#getDuration()` now returns a `float` number of seconds and has
  `setDuration(float)`; the `int` setter and constructors are deprecated (upstream). This is a
  source and binary change for code that stores the result in an `int`.
- `TrialSpawnerSpawnEvent` (an `EntitySpawnEvent` with `getTrialSpawner()`), and
  `EntityDamageEvent.DamageCause.CAMPFIRE` and `DamageModifier.FREEZING` (upstream).
- `PlayerItemMendEvent`: the constructor taking an `IntUnaryOperator` was replaced by one taking
  the consumed experience as an `int`, and `getDurabilityToXpOperation()` /
  `setDurabilityToXpOperation(...)` are deprecated for removal.

## Blocks and spawners
- `TrialSpawner` block state API: normal and ominous `TrialSpawnerConfiguration`s, cooldown,
  required player range, and tracked players/entities. Shared spawner methods moved to the new
  `org.bukkit.spawner.BaseSpawner` and `Spawner` interfaces, which `CreatureSpawner` extends
  (upstream).
- `GameEvent#getRange()` and `getVibrationLevel()` (upstream).

## Items
- `ItemMeta#getJukeboxPlayable()`/`setJukeboxPlayable(JukeboxPlayableComponent)` with
  `JukeboxSong` and `Registry.JUKEBOX_SONG`; the component is now applied correctly and
  `JukeboxSong#getTranslationKey()` is deprecated for removal in favour of Adventure's
  `translationKey()`. PR 10922.
- `ShieldMeta#getBaseColor()`/`setBaseColor(DyeColor)` (upstream).
- `FoodComponent#getUsingConvertsTo()`/`setUsingConvertsTo(ItemStack)`, `Damageable#hasDamageValue()`
  and `resetDamage()`, `ItemStack#getMaxItemUseDuration(LivingEntity)` (upstream).
- `ItemType#getItemRarity()` returns the default rarity of an item type. PR 11049.
- `ItemMeta#setAttributeModifiers` javadoc now distinguishes `null` (use the item's default
  modifiers) from an empty map (no modifiers at all). PR 10829.
- `Enchantment#getActiveSlotGroups()` replaces `getActiveSlots()` (deprecated for removal);
  `isTreasure()` and `getDamageIncrease(...)` are deprecated because enchantments are data-driven
  (upstream).

## Annotations and deprecations
- Experimental annotations were removed from 1.21 content that is now stable (`Crafter`,
  `TrialSpawner`, `Vault`, `Bogged`, `Breeze`, wind charges, ...). PR 10914.
- Legacy `MaterialData` classes, `SkullType`, `TreeSpecies` and similar now carry
  `forRemoval = true`. PR 10996.
- Javadoc fixes and links for `adventure-key` (PR 11014) and typo fixes (PR 11179).
