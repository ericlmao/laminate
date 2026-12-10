---
title: "Smaller API changes in 1.16.5"
summary: "Wither, wandering trader, witch, phantom and skeleton API, entity tags from vanilla, drop chances, attribute registration, tracked players, repair checks, default item attributes, cook event recipes, Inventory#close, lidded blocks, line of sight helpers, extra plugin jars and many fixes."
version: "1.16.5"
build: 431
date: 2021-01-17
type: added
breaking: false
areas: [entities, players, items, inventory, blocks, events, world, plugins, network, enchantments, misc]
classes:
  - org.bukkit.Tag
  - org.bukkit.entity.Wither
  - org.bukkit.entity.WanderingTrader
  - org.bukkit.entity.Witch
  - org.bukkit.entity.Phantom
  - org.bukkit.entity.Skeleton
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Player
  - org.bukkit.attribute.Attributable
  - org.bukkit.inventory.EntityEquipment
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.Inventory
  - org.bukkit.Material
  - org.bukkit.block.Block
  - org.bukkit.block.Lidded
  - org.bukkit.block.EnderChest
  - org.bukkit.block.EntityBlockStorage
  - org.bukkit.World
  - org.bukkit.Effect
  - org.bukkit.UnsafeValues
  - org.bukkit.event.entity.EntityUnleashEvent
  - org.bukkit.event.block.BlockDropItemEvent
  - org.bukkit.event.block.BlockCookEvent
  - org.bukkit.event.inventory.FurnaceBurnEvent
  - org.bukkit.event.player.PlayerAdvancementDoneEvent
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
  - org.bukkit.event.player.PlayerEditBookEvent
  - com.destroystokyo.paper.event.player.PlayerHandshakeEvent
  - io.papermc.paper.tag.BaseTag
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.plugin.UnknownDependencyException
prs: [5095, 5130, 5093, 4723, 5294, 5285, 5244, 5350, 5463, 5471, 5416, 5532, 5528, 5376, 5020, 5598, 5030, 5614, 5610, 5597, 5608, 5665, 5651, 5673, 5701, 5593, 5707, 5752, 5749, 5542]
commits: ["97d0c571b4", "2eda45c34f", "732b2f6b5a", "e9a87b72be", "01082503ec", "3eefafbafd", "313b5020b2", "0514fc4e2d", "002f65b8b8", "6fab1ee3aa", "5d779a6212", "45bc531dd3", "616b1f3cd0", "7bb92e750c", "2e70796c7f", "20e709c1d6", "c229f90c1a", "0e06e912ec", "7259c32bac", "dc529c7a93", "d8e384a164", "8756d232c6", "33fb8cf63c", "86d684ad19", "ba8eb3d4b7", "840e72091f", "48aa061063", "b3cc88799f", "c5fa3f0d4c", "ad45f316cd", "239935d183", "53d71b7179", "cd6ae8816e", "1514576281", "c0cb5c129c", "aae1c54a98", "dab6ec6cdf", "f3e541ca1b", "2d34898b55", "507cf19b3a", "b7976b9568", "86ffde0384", "0daded2f25", "db464b099e"]
roundup: true
---

## Entities

- `Wither#isCharged()`, `getInvulnerableTicks()` / `setInvulnerableTicks(int)` and
  `canTravelThroughPortals()` / `setCanTravelThroughPortals(boolean)`. (2eda45c34f)
- `WanderingTrader#canDrinkPotion()` / `setCanDrinkPotion(boolean)` and `canDrinkMilk()` /
  `setCanDrinkMilk(boolean)` control the invisibility potion at dusk and milk at dawn. (48aa061063)
- `Witch#setPotionUseTimeLeft(int ticks)` complements the existing getter. (53d71b7179)
- `Phantom` and `Skeleton` gained `shouldBurnInDay()` / `setShouldBurnInDay(boolean)`. (cd6ae8816e)
- `LivingEntity#getHandRaised()` returns `EquipmentSlot.HAND` or `OFF_HAND` for the hand that is
  using an item. (86ffde0384)
- `LivingEntity#hasLineOfSight(Location)` and `World#lineOfSightExists(Location, Location)` check
  block line of sight to a point, using the algorithm hostile mobs use. (0daded2f25)
- `Attributable#registerAttribute(Attribute)` adds an attribute an entity does not have by default
  (for example `GENERIC_ATTACK_DAMAGE` on a passive mob), so `getAttribute` no longer returns
  `null` for it. (002f65b8b8)
- `EntityEquipment#getDropChance(EquipmentSlot)` / `setDropChance(EquipmentSlot, float)` work for
  any slot instead of one method pair per slot. (86d684ad19)
- `org.bukkit.Tag` gained the `REGISTRY_ENTITIES` registry name (`"entities"`) and vanilla entity
  type tags `ARROWS`, `BEEHIVE_INHABITORS`, `IMPACT_PROJECTILES`, `RAIDERS` and `SKELETONS`.
  (97d0c571b4)
- `io.papermc.paper.tag.BaseTag`'s collection constructor ignored the values passed in; it now adds
  them. (e9a87b72be)

## Players

- `Player#getTrackedPlayers()` returns the players within this player's tracking range, which the
  client can see. (6fab1ee3aa)
- `AsyncPlayerPreLoginEvent#getRawAddress()` returns the address of the actual network connection;
  `getAddress()` can differ when a proxy forwards the player's IP. A new constructor takes both;
  the old one is deprecated. (ad45f316cd)
- `PlayerHandshakeEvent#getOriginalSocketAddressHostname()` returns the connecting socket's
  hostname (without port); the constructor `PlayerHandshakeEvent(String, boolean)` is deprecated
  in favour of `PlayerHandshakeEvent(String, String, boolean)`. (5d779a6212)
- `PlayerAdvancementDoneEvent#message()` / `message(Component)` read or replace the chat
  announcement; `null` means no message. (c5fa3f0d4c)

## Items and inventory

- `ItemStack#isRepairableBy(ItemStack)` and `ItemStack#canRepair(ItemStack)` check anvil repair
  material compatibility (`UnsafeValues#isValidRepairItemStack`). (c0cb5c129c)
- `Material#getItemAttributes(EquipmentSlot)` returns the default attribute modifiers of an item
  material (for example a diamond sword's attack damage) as an immutable `Multimap`; the material
  must be an item. (2d34898b55)
- `Inventory#close()` closes the inventory for all viewers and returns how many were affected.
  (239935d183)
- `Inventory#getContents()` is annotated as a non-null array with nullable elements, using Checker
  Framework type annotations. (0e06e912ec, 6caa330c61 in the Adventure entry)
- `Material#getTranslationKey()` returned the wrong key for some block materials; fixed, and
  `Material#isBlock()` is now cached. (45bc531dd3)

## Blocks

- `Block#isValidTool(ItemStack)` checks whether an item is the preferred tool to get drops from the
  block. (c229f90c1a)
- `Block#getDestroySpeed(ItemStack, boolean considerEnchants)` can include Efficiency; the old
  single-argument method is now a default method passing `false`. (616b1f3cd0)
- `Lidded#isOpen()` reports the lid animation state, and `EnderChest` now implements `Lidded`.
  (b7976b9568)
- `EntityBlockStorage#clearEntities()` removes all stored entities, for example the bees in a
  beehive. (b3cc88799f)
- `org.bukkit.Effect` gained `WITHER_SPAWNED`, `ENDER_DRAGON_DEATH`,
  `END_PORTAL_CREATED_IN_OVERWORLD`, `PHANTOM_BITES`, `ZOMBIE_CONVERTS_TO_DROWNED`,
  `HUSK_CONVERTS_TO_ZOMBIE`, `GRINDSTONE_USED`, `BOOK_PAGE_TURNED`, `COMPOSTER_COMPOSTS`,
  `LAVA_CONVERTS_BLOCK`, `REDSTONE_TORCH_BURNS_OUT`, `ENDER_EYE_PLACED`,
  `ENDER_DRAGON_DESTROYS_BLOCK` and `WET_SPONGE_VAPORIZES_IN_NETHER`. (0514fc4e2d)

## Events

- `EntityUnleashEvent#isDropLeash()` / `setDropLeash(boolean)` decide whether a lead item drops;
  `EntityUnleashEvent` and `PlayerUnleashEntityEvent` got constructors with a `dropLeash` flag.
  (01082503ec, javadoc fix 3eefafbafd)
- `BlockDropItemEvent#getItems()` may now be added to, not only removed from. (313b5020b2)
- `BlockCookEvent#getRecipe()` returns the `CookingRecipe` used (nullable); `BlockCookEvent` and
  `FurnaceSmeltEvent` have new constructors taking it. (20e709c1d6)
- `FurnaceBurnEvent#willConsumeFuel()` / `setConsumeFuel(boolean)` let fuel burn without being used
  up. (33fb8cf63c)
- `PlayerEditBookEvent` accepted slot 40 (off hand) for a few builds and the change was then
  dropped again. (dc529c7a93, d8e384a164)

## Plugins

- New server start option `--add-plugin <file>` (alias `--add-extra-plugin-jar`), repeatable,
  loads plugin jars from outside the `plugins` folder. `SimplePluginManager#loadPlugins(File,
  List<File>)` was added for it. (aae1c54a98)
- When hard dependencies are missing, the error now lists all of them instead of only the first;
  `UnknownDependencyException(Collection<String>, String pluginName)` was added. (dab6ec6cdf,
  f3e541ca1b)

## Misc

- `UnsafeValues#getProtocolVersion()` returns the server's network protocol version. (8756d232c6)
- Timings `Counter#decrement` called itself recursively and overflowed the stack; fixed.
  (1514576281)
- Javadoc: links from `org.bukkit.Tag` to Paper's tag classes (7bb92e750c),
  `PreCreatureSpawnEvent` (2e70796c7f), `MaterialTags.COLORABLE` (ba8eb3d4b7).
- Automatic patch rebuilds without API changes: 732b2f6b5a, 7259c32bac, 840e72091f, 507cf19b3a.

## Paper-MojangAPI and build

- `io.papermc.paper.brigadier.PaperBrigadier` (Paper-MojangAPI) converts between Adventure and Brigadier text. `PaperBrigadier.message(ComponentLike)` returns a Brigadier `Message`, mainly for rich suggestion tooltips; `PaperBrigadier.componentFromMessage(Message)` turns a `Message` back into a `Component`, or into a plain `TextComponent` of `Message#getString()` when it was not created from a component. (#5542, `db464b099e`)
