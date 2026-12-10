---
title: "Smaller API changes in 1.21.9"
summary: "Profile lookup event cleanup, player-head object component support, a gamemode switcher cause, shield delay and lantern tag deprecations, tag-based EnchantmentTarget, abstract methods turned into defaults, and other small changes."
version: "1.21.9"
date: 2025-09-17
type: added
breaking: false
roundup: true
areas: [players, events, entities, items, enchantments, text, misc, world, commands]
classes:
  - com.destroystokyo.paper.event.profile.LookupProfileEvent
  - com.destroystokyo.paper.event.profile.PreLookupProfileEvent
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.OfflinePlayer
  - com.destroystokyo.paper.ClientOption
  - com.destroystokyo.paper.MaterialTags
  - org.bukkit.event.player.PlayerGameModeChangeEvent
  - org.bukkit.entity.LivingEntity
  - org.bukkit.enchantments.EnchantmentTarget
  - io.papermc.paper.event.entity.EntityPushedByEntityAttackEvent
  - org.bukkit.event.entity.EntityShootBowEvent
  - org.bukkit.World
  - org.bukkit.Server
  - org.bukkit.entity.Player
  - org.bukkit.Chunk
  - org.bukkit.inventory.EquipmentSlot
  - io.papermc.paper.annotation.GeneratedClass
prs: [13097, 13125]
commits: ["cb9fc05d6d", "60cb0dfc7f", "cf78f2a288", "2779a538bb", "388e6936ea", "1f79388ddd", "1d6ee7dbcc", "5613a35972", "922c85fe9d", "c1013989b4", "ce3fe65457", "36e0c0ab4e", "b4b1f11f40", "7e706369b4", "03eb18bb32", "b3d215831a"]
---

## Players and profiles
- `LookupProfileEvent#getName()` and `#getId()` added. `LookupProfileEvent#getPlayerProfile()` is
  deprecated for removal: the event only fires after UUID lookups and properties set on the
  profile are ignored. Use `FillProfileEvent` to set properties.
- `PreLookupProfileEvent#getProfileProperties()`, `setProfileProperties(Set)` and
  `addProfileProperties(Set)` are deprecated for removal for the same reason; use
  `PreFillProfileEvent`.
- `com.destroystokyo.paper.profile.PlayerProfile`, `OfflinePlayer` and `ResolvableProfile` now
  implement Adventure's `PlayerHeadObjectContents.SkinSource` (Adventure 4.25 object components,
  which render a player head inside chat text). Each provides
  `applySkinToPlayerHeadContents(PlayerHeadObjectContents.Builder)`, so you can pass a player or
  profile wherever Adventure asks for a skin source. Adventure was updated to 4.25.0 (final release
  in 1.21.10).
- `ClientOption.ChatVisibility` and `ClientOption.ParticleVisibility` constants are now generated
  from vanilla; their `translationKey()` values are unchanged and `NAMES` still maps lowercase
  names such as `"full"`.

## Events
- `PlayerGameModeChangeEvent.Cause.GAMEMODE_SWITCHER`: the player used the F3+F4 gamemode switcher
  or the F3+N spectator hotkey (PR 13097). `cancelMessage()` is only used for the `/gamemode`
  command and the switcher, and is `null` by default.
- `EntityPushedByEntityAttackEvent` no longer re-declares `implements Cancellable` and its own
  `isCancelled`/`setCancelled` overrides; it still inherits both from `EntityKnockbackEvent`, so
  listeners are unaffected.
- `EntityShootBowEvent#getArrowItem()`, `getConsumeArrow()` and `setConsumeArrow(boolean)` now
  document their replacements (`getConsumable()`, `shouldConsumeItem()`); `setConsumeArrow` is
  documented as not functional.
- `BrewingStartEvent` and `CampfireStartEvent` constructor parameters were renamed (no signature change).

## Entities and items
- `LivingEntity#getShieldBlockingDelay()` / `setShieldBlockingDelay(int)` are deprecated and now
  default methods (getter returns 5, setter does nothing). The delay is defined by the
  `blocks_attacks` data component on the shield.
- `EnchantmentTarget` constants now test vanilla item tags (`Tag.ITEMS_ENCHANTABLE_ARMOR`,
  `ITEMS_ENCHANTABLE_SWORD`, `ITEMS_ENCHANTABLE_MINING_LOOT`, `ITEMS_ENCHANTABLE_DURABILITY`,
  `ITEMS_ENCHANTABLE_EQUIPPABLE`, ...) instead of hard-coded material lists, so they include
  copper tools and armor. `BREAKABLE` no longer uses "max durability > 0 and stack size 1".
- `MaterialTags.COPPER_TORCH` (copper torch and wall torch) and `MaterialTags.COPPER_TOOLS` added;
  `MaterialTags.TORCHES` now includes copper torches.
- `MaterialTags.LANTERNS` is deprecated in favour of the vanilla `Tag.LANTERNS`, which now
  includes the copper lanterns.
- `EquipmentSlot.SADDLE` documentation now lists copper golems.
- `PlayerArmorChangeEvent.SlotType` (deprecated) includes copper armor.

## Interfaces turned into default methods
Many overloads on `World`, `Server`, `Player`, `HumanEntity`, `LivingEntity`, `Chunk`,
`RegionAccessor` and `ProjectileSource` (`spawnParticle`, `playSound`, `createExplosion`,
`rayTraceBlocks`, `getChunkSnapshot()`, `addRecipe(Recipe)`, the deprecated spawn-limit getters
and others) changed from abstract methods to default methods that call the most specific
overload. Callers see no difference; only classes implementing these interfaces (mocks, test
servers) can drop their own implementations.

## Internals and docs
- The internal annotation `io.papermc.paper.generated.GeneratedFrom` was replaced by
  `io.papermc.paper.annotation.GeneratedClass` (both `@ApiStatus.Internal`).
- Internal `com.destroystokyo.paper.utils.CachedSizeConcurrentLinkedQueue` was removed, and
  several internal classes are now hidden from javadoc.
- `MerchantInventoryViewBuilder#merchant` javadoc now refers to the no-argument
  `Server#createMerchant()` for virtual merchants instead of the `createMerchant(Component)` overload (PR 13125).

## Build and docs (no API effect)

- Removed an unused import from `JavaPlugin`. No API change. (`03eb18bb32`)
- Javadoc build: links to javadoc.io disabled. (`b3d215831a`)
