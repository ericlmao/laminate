---
title: "Smaller API changes in 1.21.6"
summary: "Small additions, deprecations, behaviour fixes and documentation changes in Paper 1.21.6 that do not need their own page."
version: "1.21.6"
build: 1
date: 2025-05-28
type: added
breaking: true
roundup: true
areas: [entities, items, data-components, world, plugins, text, sound, misc]
classes:
  - io.papermc.paper.datacomponent.item.Equippable
  - org.bukkit.attribute.Attribute
  - org.bukkit.GameRule
  - org.bukkit.EntityEffect
  - org.bukkit.SoundCategory
  - org.bukkit.World
  - org.bukkit.Location
  - org.bukkit.Art
  - org.bukkit.inventory.PlayerInventory
  - org.bukkit.NamespacedKey
  - org.bukkit.plugin.PluginManager
  - org.bukkit.spawner.BaseSpawner
prs: [12687, 12652, 12690, 12723, 12691, 12693, 12657, 12710]
commits: ["a24f9b204c", "245b5473a0", "29fc853271", "e454fef40e", "bee287927c", "bd79e20c66", "f5534cb7c7", "4781d28b4b", "3750927a06", "6d0821d2b5"]
---

## Items and data components
- `Equippable#canBeSheared()` / `Builder#canBeSheared(boolean)` and `Equippable#shearSound()` /
  `Builder#shearSound(Key)`: whether equipment (such as a saddle or harness) can be sheared off
  an entity, and the sound played when it is.
- `PlayerInventory#setItem(int, ItemStack)` documents indexes 41 (body) and 42 (saddle), which
  are not visible in the inventory menu; indexes up to 42 are valid.

## Entities and world
- `Attribute.CAMERA_DISTANCE`, `WAYPOINT_TRANSMIT_RANGE`, `WAYPOINT_RECEIVE_RANGE`.
- `GameRule.LOCATOR_BAR` and `EntityEffect.RAVAGER_ROARED`.
- `World#generateTree(Location, TreeType)` is deprecated; use
  `generateTree(Location, Random, TreeType)` (also available on `RegionAccessor`).
- `World#getNearbyEntitiesByType` / `Location#getNearbyEntitiesByType` overloads with a predicate
  now take `Class<? extends T>` instead of `Class<? extends Entity>`, and a `null` class now means
  "any entity" through `isInstance`.
- `SpongeAbsorbEvent#getBlocks()` javadoc: the list contains blocks that are cleared, including
  blocks that are only un-waterlogged.
- `Art.create(Consumer)` (an experimental inline painting variant factory) was removed.

## Sound and text
- `SoundCategory.UI` is a new constant. Adventure 4.23.0 (build 36, PR 12690) maps it to
  `Sound.Source.UI`.
- With Adventure 4.23.0, `ClickEvent.callback(...)` no longer runs through a hidden
  `/paper:callback <uuid>` command; Paper sends the new 1.21.6 custom click action with the key
  `paper:click_callback` instead.

## Plugins and keys
- `NamespacedKey` now validates with Adventure's `Key.checkNamespace` / `Key.checkValue`, which
  allows an empty path (for example `new NamespacedKey("myplugin", "")`), and the error message
  names the offending character and index (build 21, PR 12687).
- Plugin main classes (and `PluginBootstrap`/`PluginLoader` classes created by Paper) may have a
  non-public no-argument constructor (build 30, PR 12652).
- `PluginManager#getPlugin(String)` and `isPluginEnabled(String)` javadoc now says the name is
  case-insensitive, matching the behaviour (PR 12723).

## Documentation and generated code
- Generated constants and `@GeneratedFrom` markers updated for 1.21.6 (builds 2 and 12, PR 12691).
- Log4j javadoc links restored (PR 12693), `PermissionManager#clearPermissions()` wording
  (PR 12657), `BaseSpawner` javadoc and nullability cleanup (PR 12710).
