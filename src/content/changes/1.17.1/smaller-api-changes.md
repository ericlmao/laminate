---
title: "Smaller API changes in Paper 1.17.1"
summary: "Bee stingers, cat and horse animation state, left-handed mobs, goat ramming, default entity attributes, spawn eggs, Action click helpers, isCollidable, score reset, smithing NBT copying, TriState permission checks, and many javadoc and nullability fixes."
version: "1.17.1"
build: 89
date: 2021-07-07
type: added
breaking: false
roundup: true
areas: [entities, players, blocks, items, events, world, recipes, scoreboard, commands, text, sound, particles, plugins, misc]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Cat
  - org.bukkit.entity.AbstractHorse
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Goat
  - org.bukkit.entity.Zombie
  - org.bukkit.entity.EntityType
  - org.bukkit.entity.Entity
  - org.bukkit.entity.EnderSignal
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.inventory.SmithingRecipe
  - org.bukkit.event.block.Action
  - org.bukkit.event.block.BlockPhysicsEvent
  - org.bukkit.event.entity.PlayerDeathEvent
  - org.bukkit.event.inventory.FurnaceStartSmeltEvent
  - org.bukkit.Material
  - org.bukkit.block.Block
  - org.bukkit.block.BlockState
  - org.bukkit.scoreboard.Score
  - org.bukkit.World
  - org.bukkit.Server
  - org.bukkit.permissions.Permissible
  - org.bukkit.command.CommandSender
  - com.destroystokyo.paper.ParticleBuilder
  - com.destroystokyo.paper.MaterialTags
  - io.papermc.paper.tag.EntityTags
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - co.aikar.timings.TimingsManager
prs: [5962, 6300, 6200, 6406, 6444, 6461, 6460, 6481, 6491, 5744, 6517, 6518, 6524, 6516, 6588, 6625, 6519, 6578, 6378, 6634, 6679, 6651, 6671, 6687, 5617, 6743, 6619, 6449, 6775, 6772, 5599, 6836, 6851, 6859, 6831, 6855, 6870, 6336, 6890, 6873, 6115, 6256, 5778, 6264, 6142, 5663, 6365, 6297]
commits: ["a67959e131", "112b6a508a", "9a125eecb8", "aae9a2351b", "18d1602724", "cf037fbd3e", "b37fbbca3d", "ba80255df9", "08f746f5f0", "159112ef41", "785bee00eb", "ba1773373c", "4597516406", "f99119eb81", "d060913a61", "0d19cd7241", "f7e397621a", "f75636b55f", "6084ac368f", "caa4780282", "9460497d71", "397349e0aa", "3e8fb21553", "2b404b0cfa", "fce79051cc", "826acafb66", "e155002b31", "6dfc0f5cad", "5344798579", "589bf2f1bf", "0a6103597b", "e5f9241d15", "9d570042ed", "55ca459515", "f47aeafe00", "eeb3dea61b", "0c351f6793", "29bb5a90ed", "124d079dd0", "22b02387c3", "5af80b0ab8", "3f17694803", "f8992ee9b5", "51b7b609f1", "351a2c38b5", "f25facb302", "2f1f1b7f0c", "7480b94720", "e4ecf6ce87", "0e978ea45e", "9b4a46f704", "37df95b189", "8c2adf8e9e", "0aa3cc7228", "6625db387e"]
---

## Entities

- **Bee stingers** (`a67959e131`, #5962): `LivingEntity#getBeeStingerCooldown()` /
  `setBeeStingerCooldown(int ticks)` and `getBeeStingersInBody()` / `setBeeStingersInBody(int count)`
  control the stingers stuck in an entity after a bee attack.
- **Cat poses** (`159112ef41`, #5744): `Cat#isLyingDown()` / `setLyingDown(boolean)` and
  `isHeadUp()` / `setHeadUp(boolean)`.
- **Horse animations** (`f47aeafe00`, #5599): `AbstractHorse#isEatingGrass()` / `setEatingGrass(boolean)`,
  `isRearing()` / `setRearing(boolean)`, `isEating()` / `setEating(boolean)`.
- **Left-handed mobs** (`e5f9241d15`, #6775): `Mob#isLeftHanded()` / `setLeftHanded(boolean)`.
- **Goat ram** (`3f17694803`, #6336): `Goat#ram(LivingEntity entity)` makes the goat ram the target.
- **Zombie doors** (`22b02387c3`, #6855): `Zombie#supportsBreakingDoors()` tells whether this zombie
  type can break doors at all. Drowned cannot, so `setCanBreakDoors` has no effect on them.
- **Default attributes** (`0a6103597b`, #6449): `EntityType#hasDefaultAttributes()` and
  `EntityType#getDefaultAttributes()` return the vanilla base attributes of an entity type as an
  `Attributable` (backed by `UnsafeValues#getDefaultEntityAttributes(NamespacedKey)`).
- **Eye of ender target** (`b37fbbca3d`, #6460): `EnderSignal#setTargetLocation(Location, boolean update)`;
  `update = true` also resets `getDropItem()` to a random value and `getDespawnTimer()` to 0;
  `false` changes only the target.
- **Adventure sound emitter** (`f8992ee9b5`, #6890): `Entity` extends Adventure's `Sound.Emitter`, so
  an entity can be passed to `Audience#playSound(Sound, Sound.Emitter)` to play a sound that follows it.
- **`Entity#teamDisplayName()`** and **`CommandSender#name()`** (`caa4780282`, #6578): the name as a
  `Component`; `teamDisplayName()` is the display name formatted with the team prefix/suffix and the
  entity's default hover and click events.
- **Equipment is never null for mobs, players and armor stands** (`6084ac368f`, #6519):
  `Mob`, `HumanEntity` and `ArmorStand` override `getEquipment()` as `@NotNull`.
- **Piglin conversion javadoc** (`124d079dd0`, #6831): `PiglinAbstract#setConversionTime` is documented
  as a counter that converts at 300 and only runs in non-piglin-safe worlds; stop a conversion with
  `setImmuneToZombification(true)`.
- **Mob goal key types** (`9a125eecb8`, #6200): `VanillaGoal.SKELETON_MELEE` is now a
  `GoalKey<AbstractSkeleton>` with key `abstract_skeleton_melee`, and `LONG_DISTANCE_PATROL` a
  `GoalKey<Raider>`.
- **`EntityTags.WATER_BASED`** now includes `AXOLOTL` and `GLOW_SQUID` (`ba80255df9`, #6481).
- **`EntityMoveEvent`** javadoc: does not fire for players; use `PlayerMoveEvent` (`aae9a2351b`, #6406).

## Blocks, items and materials

- **`Block#breakNaturally(boolean triggerEffect)`** (`2b404b0cfa`, #6651): breaks the block like a
  player would, optionally playing the break particles and sound. Nullability of the other overloads
  was fixed at the same time.
- **`isCollidable()`** on `Material`, `Block` and `BlockState` (`5af80b0ab8`, #6870): whether the block
  has a collision shape. `Material#isCollidable()` throws for non-block materials.
- **`BlockPhysicsEvent#getChangedBlockData()`** (`6dfc0f5cad`, #6743): the `BlockData` that changed and
  caused the physics update.
- **`ItemFactory#getSpawnEgg(EntityType)`** (`9d570042ed`, `55ca459515`, #6772): the spawn egg for an
  entity type, or `null` if there is none. It was briefly named `getMonsterEgg`.
- **`SmithingRecipe(NamespacedKey, ItemStack, RecipeChoice, RecipeChoice, boolean copyNbt)`** and
  `willCopyNbt()` (`fce79051cc`, #6671): custom smithing recipes can opt out of copying the base
  item's NBT to the result.
- **`FurnaceStartSmeltEvent`** now receives the actual cook time, including Paper's furnace cook speed
  multiplier (`9460497d71`, #6378). A new constructor takes `int cookingTime`; the old one is deprecated.
- **MaterialTags `RAW_ORES` and `RAW_ORE_BLOCKS`** (`f99119eb81`, #6516).
- **`Enchantment#isCursed()`** is no longer deprecated (`4597516406`, #6524).

## Events

- **`PlayerDeathEvent#getPlayer()`** (`29bb5a90ed`, #6859): same as `getEntity()` but typed `Player`.
- **`EntityPortalExitEvent`** is fired again (`e155002b31`, #5617). Cancelling it does not stop the
  teleport; it only prevents the velocity and location changes made by listeners.
- **`Action#isLeftClick()` / `isRightClick()`** (`785bee00eb`, `ba1773373c`, #6517, #6518): true for the
  two `LEFT_CLICK_*` / `RIGHT_CLICK_*` constants. First added as `isLeftHand()`/`isRightHand()` and
  renamed before release.
- Javadoc: `PlayerGameModeChangeEvent` warns that with cause `DEFAULT_GAMEMODE` the player may not be
  fully online (`cf037fbd3e`, #6461); `PlayerRespawnEvent` points to `PlayerPostRespawnEvent` for state
  changes that must persist (`3e8fb21553`, #6679).

## World, scoreboard and server

- **`World#sendGameEvent(Entity source, GameEvent event, Vector position)`** (`18d1602724`, #6444):
  triggers a vanilla game event (for example to activate sculk sensors).
- **`Score#resetScore()`** (`51b7b609f1`, #6873): resets this single score if a value is set, instead
  of `Scoreboard#resetScores(entry)`, which clears the entry in every objective.
- **`Server#getPluginsFolder()`** / `Bukkit.getPluginsFolder()` (`5344798579`, #6619): the plugins
  directory. Plugins loaded from extra jars (Paper's command-line option for extra plugin jars) now get their data
  folder inside it too (fixes #6347).
- **Team javadocs** no longer claim prefix and suffix are limited to 64 characters (`08f746f5f0`, #6491).
- **`getOfflinePlayers()`** javadoc warns it loads every player data file from disk (`8c2adf8e9e`, #6365).
- **Timings URL** (`2f1f1b7f0c`, #6256): `TimingsManager.url` holds the timings upload URL, which the
  server now reads from its configuration.

## Text and permissions

- **TriState permission checks** (`397349e0aa`, #6634): `Permissible#permissionValue(String)` and
  `permissionValue(Permission)` return Adventure's `TriState` (`TRUE`, `FALSE` or `NOT_SET` when the
  permission is not explicitly set). The same commit updated Adventure to 4.9.1, added
  checker-qual annotations to the API, and changed the deprecation notes of the old `Player` title
  methods to point to `showTitle(Title)` or `sendTitlePart(TitlePart, Object)`.
- Adventure was updated to 4.9.2 (`e4d8c47ebf`, see the permission message entry) and 4.9.3
  (`0c351f6793`, #6851).
- `ParticleBuilder#force()` returns whether the particle is forcefully shown to players (the getter
  for the existing `force(boolean)`) (`112b6a508a`, #6300).

## Commands and plugin loading

- Commands run by console or plugins no longer get empty arguments for repeated spaces; the command
  line is split with `StringUtils.split` (`7480b94720`, #5778).
- `provides:` entries are removed from the lookup when a plugin is loaded, fixing load order with
  plugins that provide another plugin's name (`826acafb66`, #6687).
- `PluginClassLoader` now passes the jar name to the class loader, so log events and stack traces can
  show the source jar (`0e978ea45e`, #6142).

## Housekeeping (no API effect)

Javadoc and deprecation cleanups (`e4ecf6ce87`, `37df95b189`, `d060913a61`, `f75636b55f`), dependency
and build updates (Gson 2.8.8 `589bf2f1bf`; javadoc task `eeb3dea61b`; author fields `f25facb302`;
`.gitignore` `9b4a46f704`), a patch removal with no API change (`351a2c38b5`), and a change to legacy
item deserialization that was reverted within the release (`0d19cd7241`, reverted by `f7e397621a`).

## Paper-MojangAPI and build

- Registering listeners for the Paper-MojangAPI Brigadier events no longer logs deprecation warnings. (#6297, `0aa3cc7228`)
- The Paper-MojangAPI build resolves its dependencies from Paper's own repository instead of third-party repositories. No API change. (`6625db387e`)
