---
title: "Smaller API changes in 1.21.7"
summary: "Small additions, fixes and documentation changes in Paper 1.21.7 that do not need their own page."
version: "1.21.7"
build: 2
date: 2025-06-25
type: added
breaking: false
roundup: true
areas: [commands, entities, inventory, world, plugins, misc]
classes:
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - org.bukkit.Location
  - org.bukkit.entity.AreaEffectCloud
  - org.bukkit.event.inventory.InventoryType
  - org.bukkit.event.inventory.InventoryDragEvent
  - org.bukkit.command.SimpleCommandMap
  - org.bukkit.command.defaults.ReloadCommand
prs: [12833, 12799, 12760, 12758, 12773, 12829, 12777, 12821, 12817, 12843, 12797]
commits: ["dda39a0f05", "4045339e4c", "fcfc6c3fe8", "a6e0c08fdf", "e792779dd8", "00e79dfb22", "a939945148", "4cdcf00dca", "40764534a2", "51d28af8fa", "4000fcc3d7", "25d358cf01", "bda84069b4", "f7d5a0a017"]
---

## Commands
- `ArgumentTypes.hexColor()`: an `ArgumentType<TextColor>` that parses a hex colour such as
  `#ff8800` (build 23, PR 12833).
- `/reload` is only registered as `/bukkit:reload` and `/bukkit:rl`; the unnamespaced `/reload` and
  `/rl` aliases are gone, and the confirmation message says the command "will be removed soon"
  (build 5, PR 12773).

## Entities and world
- `Location#getRotation()` returns a new `io.papermc.paper.math.Rotation` with the location's yaw
  and pitch (build 31, PR 12799).
- `AreaEffectCloud#setColor(@Nullable Color)`: `null` resets the cloud to its default colour
  (build 32, PR 12760).

## Inventories
- `InventoryType.PLAYER` now reports a size of 43 instead of 41, counting the body and saddle
  slots (never visible) in addition to 36 storage, 4 armour and the offhand slot (build 6, PR 12758).
- `InventoryDragEvent#getRawSlots()` returns an unmodifiable set (build 18).

## Plugins
- API service lookups (`ServiceLoader.load` for the bridges behind data components, registries,
  lifecycle events and Brigadier arguments) now pass the API's own class loader instead of relying
  on the thread context class loader (build 20, PR 12829).

## Minecraft 1.21.7 constants
- `Material.MUSIC_DISC_LAVA_CHICKEN` / `ItemType.MUSIC_DISC_LAVA_CHICKEN`, `JukeboxSong.LAVA_CHICKEN`,
  `Sound.MUSIC_DISC_LAVA_CHICKEN` and the painting `Art.DENNIS` (from the 1.21.7-rc2 and 1.21.7
  update commits; generated constants were also refreshed).

## Documentation and build
- Javadoc typo fixes in `CartographyInventory` (PR 12777), `PluginBootstrap` (PR 12821),
  `Conversation#getState` (PR 12817) and `AttributeInstance` (PR 12843).
- Gradle remote build cache configuration through properties (PR 12797, build only).
