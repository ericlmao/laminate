---
title: "Smaller API changes in Paper 1.12"
summary: "Shoulder entity release, mob spawner origin flag, client-side item names, horse inventory split, tab-completion and command alias tweaks, plus the 1.12 update housekeeping."
version: "1.12"
build: 1105
date: 2017-06-08
type: added
breaking: false
roundup: true
areas: [entities, players, items, inventory, commands, enchantments, network, plugins, misc]
classes:
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.Entity
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.event.server.ServerListPingEvent
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.inventory.HorseInventory
  - org.bukkit.inventory.ArmoredHorseInventory
  - org.bukkit.inventory.SaddledHorseInventory
  - org.bukkit.Server
  - org.bukkit.command.SimpleCommandMap
prs: []
commits: ["68e8778890", "b3d6ec2d26", "e0e23db485", "c86f61f8af", "9a7cdcec39", "8e78124e46", "4a35e438e9", "90b2d02091", "a96a996213", "2670d1f8eb", "5e40806ee2", "3c9f2a0a20", "adab11a1f7", "7611b62cf0", "c1d0b4b4c6", "6e2332a592", "828d600143", "1df56f4369", "fe4678c414", "b1d34f6180", "18c16a6111", "18be9d24e4"]
---

## Entities and players

- **`HumanEntity#releaseLeftShoulderEntity()` / `releaseRightShoulderEntity()`** (`68e8778890`): drops
  the parrot (or other entity) sitting on that shoulder back into the world and returns it, or `null`
  if nothing was released.
- **`Entity#fromMobSpawner()`** (`e0e23db485`): `true` if the entity was spawned by a mob spawner.

## Items and inventories

- **`ItemStack#getI18NDisplayName()`** and `ItemFactory#getI18NDisplayName(ItemStack)` (`9a7cdcec39`):
  the item name as the client shows it. The server only ships English, so this is the English name
  unless the language file in the server jar is replaced.
- **`ItemStack#ensureServerConversions()`** and `ItemFactory#ensureServerConversions(ItemStack)`
  (`8e78124e46`): runs the server's data conversions on an item and returns a new stack. `ItemStack.deserialize`
  now applies it, so items loaded from config come back in the current format.
- **Horse inventories** (`4a35e438e9`): new `ArmoredHorseInventory` (`getArmor()` / `setArmor(ItemStack)`)
  and `SaddledHorseInventory` (`getSaddle()` / `setSaddle(ItemStack)`); `HorseInventory` extends both,
  so code can check for the capability instead of the concrete horse type.

## Enchantments

- **`Enchantment.getByName("SWEEPING")`** (`b3d6ec2d26`, SPIGOT-3381) now returns `SWEEPING_EDGE` instead
  of `null`.

## Server list

- **`ServerListPingEvent#setSampleText(List<String>)` / `getSampleText()`** (`c86f61f8af`): replace the
  hover list of player names in the multiplayer menu with arbitrary lines. Deprecated in 1.12.2 in favour
  of [PaperServerListPingEvent](/laminate/changes/1.12.2/paper-server-list-ping-event/).

## Commands and plugins

- **`Server#suggestPlayerNamesWhenNullTabCompletions()`** and the static `Bukkit` variant (`90b2d02091`):
  reflects a new Paper config option. When it is off, a plugin command whose tab completer returns `null`
  gets no completions instead of the online player list.
- **Vanilla commands no longer take over plugin labels** (`a96a996213`): when a vanilla command (fallback
  prefix `minecraft`) is registered under a label that is already taken, it is handled like an alias
  and skipped, so a plugin command or alias with that name keeps it. The vanilla command stays
  reachable as `/minecraft:<name>`.
- **`/plugins` is sorted alphabetically** (`2670d1f8eb`), case-insensitive.

## Housekeeping (no API surface change)

- 1.12 update and prerelease plumbing: `828d600143`, `6e2332a592`, `c1d0b4b4c6`, `adab11a1f7`,
  `3c9f2a0a20`, `5e40806ee2` (POM versions and the temporary prerelease warning in `/version`, which
  `5e40806ee2` removes again).
- Javadoc and build: `7611b62cf0`, `1df56f4369`, `fe4678c414` (doclint settings and javadoc fixes),
  `18c16a6111` (javadoc warnings).
- Timings: `b1d34f6180` skips `null` entities and tile entities when building a Timings report
  instead of failing.
- Upstream rebases that only touched Paper patch context: `18be9d24e4`.
