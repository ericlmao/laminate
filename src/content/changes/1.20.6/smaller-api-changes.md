---
title: "Smaller API changes in 1.20.6"
summary: "Entity heal API, experience orb counts, more fishing control, chest blocked checks, anvil cost, proxy address, death event damage sources, default item attributes, ItemType/BlockType groundwork and many fixes."
version: "1.20.6"
build: 23
date: 2024-04-29
type: added
breaking: false
roundup: true
areas: [entities, players, items, blocks, inventory, events, enchantments, potions, particles, world, misc]
classes:
  - org.bukkit.entity.Damageable
  - org.bukkit.entity.ExperienceOrb
  - org.bukkit.entity.FishHook
  - org.bukkit.event.player.PlayerFishEvent$State
  - org.bukkit.block.Chest
  - org.bukkit.block.EnderChest
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.entity.Player
  - org.bukkit.GameMode
  - org.bukkit.inventory.EquipmentSlot
  - org.bukkit.inventory.EquipmentSlotGroup
  - org.bukkit.inventory.meta.LeatherArmorMeta
  - org.bukkit.Material
  - org.bukkit.inventory.ItemType
  - org.bukkit.block.BlockType
  - org.bukkit.event.entity.EntityDeathEvent
  - com.destroystokyo.paper.entity.Pathfinder$PathResult
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.Fireball
prs: [10623, 10636, 10633, 10632, 10638, 10653, 10400, 10652, 10635, 10647, 10680, 10730, 10772, 10767, 10765, 10764, 10782, 10778, 10740, 10682, 10100, 10822, 10814, 9242, 10634, 10784, 10267, 10839, 10848, 10844, 10808, 10885, 11013]
commits: ["44ee092878", "4cfd9e25fa", "faa7aa266a", "18c201b838", "544ce20e01", "59fe7ccc3b", "b13c7dbe36", "0e43d3c103", "816ea9ecd5", "2a6a5fef59", "ac3a5471c8", "5729b294ee", "7f1a154d15", "591521e697", "a9201d4a7d", "3de408ee3e", "6de7a1f052", "2a90732677", "dff591d292", "4fd3ac00b4", "535dca56c2", "f0bd0cca8f", "9774a52d11", "672c07728f", "d9e659a618", "a31dc90741", "27d2ed84f4", "0fcf3e347f", "3181470ad7", "54fbd0cf0c", "79c1ce1844", "88d76d9fe5", "bd5867a96f", "5914f600f4", "20f51650a9", "ac554ad46d"]
---

## Entities
- `Damageable#heal(double)` and `heal(double, EntityRegainHealthEvent.RegainReason)` heal an
  entity and fire `EntityRegainHealthEvent` (the one-argument version uses `CUSTOM`). PR 10267.
- `ExperienceOrb#getCount()` / `setCount(int)` read and change how many orbs are merged into one
  orb entity, with fixes to orb merging. PR 9242.
- `FishHook#getTimeUntilBite()`, `setTimeUntilBite(int)` and `resetFishingState()`, plus the new
  `PlayerFishEvent.State.LURED`, fired when a fish starts swimming towards the bobber. PR 10634.
- `Pathfinder.PathResult#canReachFinalPoint()` tells whether a computed path reaches its target.
  PR 10636.
- `LivingEntity#canUseEquipmentSlot(EquipmentSlot)` (backported in build 148, PR 11013) and
  `EquipmentSlotGroup.BODY` (PR 10767). `EntityEquipment` methods throw
  `IllegalArgumentException` when given the `BODY` slot on entities that cannot use it (PR 10822).
- `Bogged` now implements Paper's `Shearable` (PR 10844).
- `AbstractArrow#setItemStack(ItemStack)` sets the item picked up from the arrow; `getItemStack()`
  implementations were updated for 1.20.6 (PR 10885).
- `Fireball`: Paper's own `setVelocity` override was removed (PR 10764); upstream now lets
  `setVelocity` change the speed and added `getAcceleration()`/`setAcceleration(Vector)`, deprecating
  `getDirection()`, `getPower()` and `setPower(Vector)`.
- `Entity#getEntityId()` javadoc now states it is the network protocol ID, not a stable identifier
  (PR 10839).
- `Mob#setLootTable(LootTable, long seed)` and `Crafter` now use Paper's lootable block API (PR 10100).

## Players and profiles
- `Player#getHAProxyAddress()` returns the socket address of the player's proxy, or `null` if
  the server does not have Proxy Protocol enabled or the player did not connect through HAProxy.
  PR 10400.
- `PlayerProfile` and `ProfileProperty` now validate input: names longer than 16 characters, more
  than 16 properties, property names over 64 characters, values over 32767 characters and
  signatures over 1024 characters throw `IllegalArgumentException`. PRs 10680, 10730.
- `GameMode#isInvulnerable()` is `true` for `CREATIVE` and `SPECTATOR`. PR 10633.

## Items and inventory
- `EquipmentSlot#getOppositeHand()` returns `OFF_HAND` for `HAND` and vice versa, and throws for
  other slots. PR 10632.
- `LeatherArmorMeta#isDyed()` tells whether a colour was set, instead of comparing with the default
  colour. PR 10638.
- `Enchantment#getAnvilCost()` exposes the enchantment's anvil cost. PR 10682.
- `Material#getDefaultAttributeModifiers()` (and the same on `ItemType`) returns all default
  attribute modifiers of an item; Paper's `Material#getItemAttributes(EquipmentSlot)` is
  deprecated for removal. PR 10765.
- `ItemType` and `BlockType` interfaces were added by upstream Bukkit with `Material#asItemType()`
  and `asBlockType()`. They are annotated `@ApiStatus.Internal` in 1.20.6. Paper added its translation-key methods to both and
  `hasCollision()` to `BlockType`, and routed `Material`'s rarity and collision helpers through
  them (PR 10772).
- `ItemMeta#getAsComponentString()` returns the item's components in command syntax (upstream).
- `BlockStateMeta#setBlockState` javadoc now warns that it resets other item data set earlier;
  mutate the block state first, then the rest of the meta (PR 10647).
- `FireworkEffect.Builder` accepts effects with no colours (PR 10814).
- `InventoryAction.HOTBAR_MOVE_AND_READD` is deprecated; that action no longer happens, all such
  clicks are `HOTBAR_SWAP` (PR 10784).
- Several ItemMeta fixes and missing experimental annotations (`BundleMeta`, `OminousBottleMeta`),
  PR 10740; potion colour javadoc now mentions the alpha channel of `potion_contents` (PR 10808).

## Blocks and world
- `Chest#isBlocked()` (blocked by a block above or a sitting cat) and `EnderChest#isBlocked()`
  (blocked by a block above). PR 10635.
- `Chunk#getPlayersSeeingChunk()` and `World#getPlayersSeeingChunk(...)`,
  `Material#isCompostable()` / `getCompostChance()`, `TreeType.MEGA_PINE`, and a `force` flag on
  `Player#spawnParticle(...)` came from upstream.
- `MapCursor` accepts map decoration types beyond the built-in constants (PR 10782).

## Events
- `EntityDeathEvent#getDamageSource()` and `PlayerDeathEvent` constructors that take a
  `DamageSource` (upstream SPIGOT-7650). The constructors without a `DamageSource` were removed,
  which only matters if you construct these events yourself.
- `EntityDamageByBlockEvent` and `BlockExplodeEvent` constructors were reordered so the damager
  or exploded `BlockState` follows the `Block` argument (upstream).
- `PotionEffectType#getCategory()` returns `PotionEffectTypeCategory.BENEFICIAL`, `HARMFUL` or
  `NEUTRAL` (upstream).

## Misc
- `DamageType.WIND_CHARGE` and further `@MinecraftExperimental` annotations for 1.21 content
  (PR 10653).
- Adventure updated to the 4.17.0 release.
- `PotionData` and `get/setBasePotionData` were restored by upstream as deprecated-for-removal
  shims (see [1.20.5](/laminate/changes/1.20.5/potion-data-removed/)); `Tag.ITEMS_TOOLS` is
  deprecated for removal.
- Javadoc fixes: `Particle` dust colour message (PR 10652), `Player#getListeningPluginChannels`
  (PR 10778); `@Deprecated` annotations now carry `since` values (PR 10848).
- The `save-empty-scoreboard-teams` config option now defaults to the vanilla behaviour (empty
  teams are saved).
- The 1.20.6 update commit (PR 10623) regenerated key classes and updated javadocs.
