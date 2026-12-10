---
title: "Smaller API changes in Paper 1.18.2"
summary: "Furnace minecart push, ender dragon podium, falling block expiry, Player#kick(), Team#hasColor, TileState#isSnapshot, Component broadcastCommandMessage, Translatable GameMode and CreativeCategory, block key and Projectile#setBounce deprecations, and nullability and javadoc fixes."
version: "1.18.2"
build: 221
date: 2022-03-04
type: added
breaking: false
roundup: true
areas: [entities, players, blocks, scoreboard, commands, text, world, items, misc]
classes:
  - org.bukkit.entity.minecart.PoweredMinecart
  - org.bukkit.entity.EnderDragon
  - org.bukkit.entity.FallingBlock
  - org.bukkit.entity.Player
  - org.bukkit.entity.Projectile
  - org.bukkit.scoreboard.Team
  - org.bukkit.scoreboard.Scoreboard
  - org.bukkit.block.TileState
  - org.bukkit.command.Command
  - org.bukkit.GameMode
  - org.bukkit.inventory.CreativeCategory
  - org.bukkit.inventory.EntityEquipment
  - org.bukkit.event.enchantment.PrepareItemEnchantEvent
  - org.bukkit.RegionAccessor
  - org.bukkit.WorldCreator
  - org.bukkit.Location
  - org.bukkit.World
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.event.player.PlayerSetSpawnEvent
prs: [7548, 7695, 7037, 6886, 7602, 7325, 7543, 7081, 7587, 7638, 7800, 7681, 7380, 7635, 7851, 7880, 6754, 7837, 7275, 7869, 7538, 7733]
commits: ["f9b05cc3f1", "29144573e6", "f3a8a0b953", "78e6431008", "4dc78ae8b9", "b8c90d2428", "a3ad720749", "2d17a50b8b", "00c6ae8419", "ab666a48ee", "9b492cff36", "443c5062c1", "3f7111d4e1", "b3deb2589e", "3f7fbe316d", "072f54c5f9", "7b9c30fb82", "e564110f9e", "fc1752ff15", "8fc0999b09", "fd069dd5af", "0ee6ddaf33", "42a9c3789d", "e0b3f3f8cb", "a9f252e56a"]
---

## Entities and players

- **Furnace minecart push** (`f9b05cc3f1`, #7548): `PoweredMinecart#getPushX()` / `setPushX(double)` and
  `getPushZ()` / `setPushZ(double)`.
- **Ender dragon podium** (`29144573e6`, #7695): `EnderDragon#getPodium()` and
  `setPodium(@Nullable Location)` choose where the dragon perches.
- **Falling block expiry** (`f3a8a0b953`, #7037): `FallingBlock#doesAutoExpire()` and
  `shouldAutoExpire(boolean)`. By default a falling block is removed after 30 seconds, or after 5
  seconds outside the world; `shouldAutoExpire(false)` disables that.
- **`Player#kick()`** (`78e6431008`, #6886): kicks with the default kick message (like
  `kick(Component)` without having to build one).
- **`Projectile#doesBounce()` / `setBounce(boolean)`** are `@Deprecated(forRemoval = true)`: "Does not
  do anything" (`9b492cff36`, #7800).
- **`EntityEquipment` javadoc and nullability** (`3f7111d4e1`, #7380): the hand and armour getters are
  `@UndefinedNullability`: never null for mobs, possibly null for players. For non-empty player items
  they return live mirrors; for other entities, copies.
- **`PlayerSetSpawnEvent#getLocation()`** javadoc: mutating the returned location changes the spawn
  point; clone it for a copy (`e564110f9e`, #6754).

## Scoreboards

- **`Team#hasColor()`** (`4dc78ae8b9`, #7602). `Team#color()` now documents that it throws
  `IllegalStateException` when the team has no colour, instead of claiming it defaults to `RESET`.
- **Objective names** may be up to 32767 characters (the javadoc previously said 16;
  `7b9c30fb82`).
- Team javadoc no longer lists an incorrect `@throws` (`fd069dd5af`, #7869).

## Blocks, world and items

- **`TileState#isSnapshot()`** (`b8c90d2428`, #7325): whether the state is a snapshot or a live view
  of the block entity (from `Block#getState(false)`). Live states may still need `update()` to refresh
  visuals.
- **`RegionAccessor` gained world methods** (`b3deb2589e`, #7635): `getMoonPhase()`,
  `lineOfSightExists(Location, Location)` and `getKey()` (`RegionAccessor` now extends `Keyed`) moved
  up from `World`, so they also work on `LimitedRegion`.
- **World names and keys** (`3f7fbe316d`, #7851): `new WorldCreator(name)` derives the world key from
  the name. Names equal to the main level name, `<main>_nether` and `<main>_the_end` now map to
  `minecraft:overworld`, `minecraft:the_nether` and `minecraft:the_end`; others to
  `minecraft:<lower-cased name with _ for spaces>`. Backed by the new `UnsafeValues#getMainLevelName()`.
- **Block key deprecations, part 2** (`ab666a48ee`, #7638): `Location#toBlockKey()` and
  `World#getBlockAtKey(long)` are deprecated like the `Block` methods in
  [1.18.1](/laminate/changes/1.18.1/block-key-deprecated/).
- **`MaterialTags.ARMOR`** (`072f54c5f9`, #7880): helmets, chestplates, leggings and boots.
- **`PrepareItemEnchantEvent#getOffers()`** returns `@Nullable EnchantmentOffer @NotNull []`: the
  array can contain `null` entries (`443c5062c1`, #7681).

## Text and commands

- **`Command.broadcastCommandMessage(CommandSender, Component)`** and
  `broadcastCommandMessage(CommandSender, Component, boolean sendToSource)` (`a3ad720749`, #7543): send
  admin feedback as components. The `String` versions now convert with the legacy serializer, and
  Paper's timings and reload commands use components instead of `ChatColor`.
- **`GameMode` implements `Translatable`** (`2d17a50b8b`, #7081): `translationKey()` returns
  `gameMode.<name>`, for example `gameMode.survival`.
- **`CreativeCategory` implements `Translatable`** (`00c6ae8419`, #7587): `translationKey()` returns
  `itemGroup.<id>`, for example `itemGroup.buildingBlocks`.

## Javadoc, nullability and build

`Server` spawn-limit javadoc fixes (`fc1752ff15`, #7837), nullability corrections in `Bukkit`
(`8fc0999b09`, #7275), javadoc links to adventure-text-minimessage (`0ee6ddaf33`, #7538), reordering
the Adventure patch (`42a9c3789d`, no API change) and Adventure 4.10.1 (`e0b3f3f8cb`).

## Paper-MojangAPI and build

- The Paper-MojangAPI build resolves its dependencies from Paper's own repository instead of third-party repositories. No API change. (#7733, `a9f252e56a`)
