---
title: "Smaller API changes in 26.3"
summary: "Entity weapon, gravity and air drag getters, critical-hit checks, swing animations, fishing hook distance, MerchantView#updateRecipes, HandlerList#hasListeners, Color as ARGBLike, poplar tree types, deprecations and many nullability fixes."
version: "26.3"
build: 1
date: 2026-09-15
type: added
breaking: false
roundup: true
areas: [entities, players, blocks, inventory, items, events, potions, commands, text, world, misc]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.FishHook
  - org.bukkit.entity.Mob
  - org.bukkit.block.BlockType
  - org.bukkit.block.data.AttachableDirectional
  - org.bukkit.inventory.Inventory
  - org.bukkit.inventory.MerchantRecipe
  - org.bukkit.inventory.view.MerchantView
  - org.bukkit.event.HandlerList
  - org.bukkit.Warning
  - org.bukkit.Color
  - org.bukkit.TreeType
  - org.bukkit.potion.PotionEffectType
  - org.bukkit.potion.PotionEffectTypeCategory
  - org.bukkit.event.player.PlayerAnimationEvent
  - org.bukkit.event.player.PlayerMoveEvent
  - org.bukkit.event.inventory.ClickType
  - com.destroystokyo.paper.MaterialTags
  - io.papermc.paper.chat.ChatRenderer
  - com.destroystokyo.paper.event.brigadier.AsyncPlayerSendSuggestionsEvent
prs: [14294, 14251, 13868, 14364, 14189, 13949, 14196, 14155, 14384, 14398, 12932, 14407, 13915, 14416, 14349, 14363, 14249, 14438, 14458, 14372, 14504, 14472, 14493, 14524, 14525]
commits: ["2307f8f477", "ace932ed4e", "2d602d68c1", "0fd1cf72ff", "b4c7d1686d", "98e0678512", "beac08f83f", "a15fed9c16", "a091961346", "288d43e108", "371c96aa68", "e8750e1c00", "615e915d6b", "e63aca4337", "21a495c94c", "fbec96a8fa", "c927bd34ab", "b69f87e5ac", "db93f621b3", "a90108f43c", "bc68acd741", "ac9a1b2c72", "2f1ce01e87", "4623163095", "2401035c89", "fd28d653a2", "eb3de3866f", "c7097a987c", "682b09d55d", "26e0e6344f", "73c3ab2e8b", "6ddff51546", "e5fe71723e"]
---

## Entities and players
- `Entity#getWeapon()` (`@Nullable ItemStack`): the item the entity uses as a weapon, usually the
  main hand, but for example the off hand during a riptide trident attack. `AbstractArrow#getWeapon()`
  now overrides it. (PR 13949)
- `Entity#getDefaultGravity()`, `getGravity()` (0 when `hasGravity()` is false) and `getAirDrag()`.
  The javadoc gives gravity as an acceleration in blocks per tick. (PR 14196)
- `HumanEntity#canCriticalAttack(Entity)`: whether the player can land a critical hit on the
  target. Vanilla also requires `getAttackCooldown() > 0.9F`, which this method does not check. (PR 13915)
- `LivingEntity#swingHand(EquipmentSlot)` now uses the held item's `ATTACK_ANIMATION` component
  (default `WHACK`, 6 ticks), and the new `swingHand(EquipmentSlot, SwingAnimation)` plays a given
  animation. (PR 14363)
- `FishHook#getMaxFishHookDistance()` / `setMaxFishHookDistance(float)`: distance in blocks from
  the hook to its owner before the hook despawns (default 32). The client does not render entities
  beyond 64 blocks. (PR 14472)
- `Mob#setDespawnInPeacefulOverride(TriState)` / `getDespawnInPeacefulOverride()` are no longer
  deprecated (the deprecation added in 26.2 was reverted).
- Goals without flags no longer become mutually exclusive with each other in the mob goal API (PR 14372).

## Blocks and items
- `BlockType#getInstrument()`: the note block `Instrument` this block produces when a note block
  is placed above or below it. (PR 14251)
- `org.bukkit.block.data.AttachableDirectional` combines `FaceAttachable` and `Directional` and
  adds `getAttachedBlockFace()` (`DOWN` for floor, `UP` for ceiling, the opposite of the facing
  for walls). `Switch` and `Grindstone` now extend it. (PR 12932)
- `TreeType.RED_POPLAR`, `ORANGE_POPLAR`, `YELLOW_POPLAR` for the new poplar trees. A single
  `TreeType.POPLAR` existed in builds 5 to 210 and was replaced by these three (PR 14416).
- `MaterialTags.MUSHROOMS` is deprecated in favour of `Tag.ITEMS_MUSHROOMS`, and
  `MaterialTags.ORES` in favour of `Tag.ORES` (it now equals `Tag.ORES` plus ancient debris).
  `MaterialTags.COLORABLE` now includes wool and concrete slabs and stairs and cushions.
  `MaterialTags.MUSIC_DISCS` gained a size check (PR 14438).

## Inventory and trading
- `Inventory#setMaxStackSize(int)` throws `IllegalArgumentException` for negative sizes. (PR 14407)
- `MerchantView#updateRecipes()` resends a merchant's recipes to a player who already has it open
  and recalculates the result; changes such as `Merchant#setRecipes` or `MerchantRecipe#setUses`
  are not shown to current viewers without it. (PR 14525)
- The `MerchantRecipe(MerchantRecipe)` copy constructor now copies through getters, so it works
  for server-created recipes too. (PR 14524)
- `ClickType.MIDDLE` is now also detected when the client has rebound the middle-click action to
  another key in survival. (PR 14249)

## Events
- `HandlerList#hasListeners()`. `EntityAirChangeEvent` is now only called when the air value
  actually changes and someone listens. (PR 14155)
- `@Warning` gained `propagate()` (default `true`). With `propagate = false`, the "deprecated
  event" warning is only printed for listeners of that exact event, not for subclasses. Paper set
  `propagate = false` on its own deprecated events, and the default warning text now reads "Please
  see the deprecation notice on the event for more info".
- `AsyncPlayerSendSuggestionsEvent` is no longer pre-cancelled when the suggestions are empty;
  empty suggestions are simply not sent. (PR 14294)
- `PlayerMoveEvent`, `PlayerTeleportEvent` and `PlayerPortalEvent` constructors no longer accept
  a `null` destination; the classes are `@NullMarked`. (PR 14398)
- `PlayerAnimationEvent` is deprecated; use `io.papermc.paper.event.player.PlayerArmSwingEvent`.
  The commit message notes that `PlayerArmSwingEvent` is only called for the main hand now.
- `PlayerTrackEntityEvent`/`PlayerUntrackEntityEvent` javadoc: teleporting entities during these
  events gives undefined tracker behaviour. (PR 14189)

## Chat and commands
- `ChatRenderer.defaultRenderer()` now returns a shared instance and no longer caches the first
  rendered message, which fixes the username being duplicated in chat when a plugin set the
  default renderer explicitly. (PR 13868)

## Server
- `Server#getDefaultGameMode()` falls back to the game mode stored in the server's saved data
  instead of `server.properties`. (PR 14504)
- `Color` implements Adventure's `ARGBLike`: new `alpha()`, `red()`, `green()`, `blue()`, and the
  channel parameters are annotated `@Range(from = 0, to = 255)`. (PR 14349)

## Potions
- `PotionEffectType#getCategory()` and the `PotionEffectTypeCategory` enum are deprecated; use
  `PotionEffectType#getEffectCategory()` and `PotionEffectType.Category`.

## Documentation, nullability and build
- Many smaller packages (`com.destroystokyo.paper.*`, `io.papermc.paper.plugin`, `.registry.tag`,
  `.text` and others) received JSpecify nullability annotations; no signatures changed. (PR 14458)
- `HumanEntity#setStarvationRate` javadoc said "Get"; fixed. (PR 14364)
- `Entity` scheduler javadoc no longer advises against the entity scheduler for non-Folia plugins. (PR 14384)
- Build-only changes: Gradle 9.8 and paperweight beta.24, ASM 9.11.1 for tests (PR 14493).

## Carried over

- Paper's build data also lists `e5fe71723e` (#14235, `Bukkit.setSpawnRadius(int)` no longer deprecated) under 26.3. It first shipped in 26.2 build 124; see the [26.2 roundup](/laminate/changes/26.2/smaller-api-changes/).
