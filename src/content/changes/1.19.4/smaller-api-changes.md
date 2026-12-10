---
title: "Smaller API changes in Paper 1.19.4"
summary: "Mob experience reward, wither invulnerability phase, projectile owner UUID, wildcard Component lists, undeprecated map ID methods, fixed ignoreCancelled for direct executors, multi-release plugin jars again, and several deprecations and javadoc fixes."
version: "1.19.4"
build: 458
date: 2023-03-19
type: added
breaking: false
roundup: true
areas: [entities, items, text, events, plugins, world, misc]
classes:
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Wither
  - org.bukkit.entity.Projectile
  - org.bukkit.entity.Player
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.inventory.meta.MapMeta
  - org.bukkit.Server
  - org.bukkit.Bukkit
  - io.papermc.paper.math.BlockPosition
  - io.papermc.paper.entity.LookAnchor
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.plugin.java.JavaPlugin
  - org.bukkit.plugin.java.PluginClassLoader
  - org.bukkit.command.defaults.PluginsCommand
  - com.destroystokyo.paper.event.inventory.PrepareGrindstoneEvent
  - org.bukkit.event.block.NotePlayEvent
  - org.bukkit.event.block.BlockExplodeEvent
  - org.bukkit.event.entity.EntityExplodeEvent
  - org.bukkit.material.Openable
  - org.bukkit.material.Redstone
  - org.bukkit.entity.TextDisplay
prs: [9122, 9124, 9237, 9008, 9185, 9190, 9169, 9099, 9001, 9125, 9098, 9043, 9036, 9158, 9253, 9014, 9093, 8286, 9206, 9113]
commits: ["f4ce997a42", "9daa019d6c", "bacbf86ed2", "ff603cb76d", "57fdc668fa", "1d4c7806ff", "9846d0d89e", "497b91939c", "510082222b", "beed22d336", "dd216c1f09", "6d2121efde", "a0f548f5ec", "b6817605ce", "d8d3bd70b0", "e8b82590d0", "641dafd0a8", "06fdc02537", "ab7bc3fb34", "ab72b123ec", "9087a644a3", "23b0ef524a", "c225146bc9"]
---

## Entities

- **`Mob#getPossibleExperienceReward()`** (`f4ce997a42`, #9122): the experience the mob would drop.
  The value is randomized, so repeated calls can differ.
- **`Wither#enterInvulnerabilityPhase()`** (`9daa019d6c`, #9124): makes the wither invulnerable for
  11 seconds and sets its health to a third of max health, as vanilla does right after it spawns.
  Upstream's new `Wither#getInvulnerabilityTicks()` / `setInvulnerabilityTicks(int)` duplicate Paper's
  older `getInvulnerableTicks()` / `setInvulnerableTicks(int)` and are deprecated for removal.
- **`Projectile#getOwnerUniqueId()`** (`bacbf86ed2`, #9237): the UUID of the projectile's owner, or
  `null`.
- **`TextDisplay#text()` / `text(Component)`** (`c225146bc9`, added before the first 1.19.4 build):
  Adventure versions of the new text display's `getText()` / `setText(String)`, which are deprecated.

## Text

- **Wildcard component lists** (`ff603cb76d`, #9008): `Player#sendSignChange(Location, List<? extends Component>, ...)`
  (all four overloads) and `ItemStack#lore(List<? extends Component>)` / `ItemMeta#lore(...)` accept a
  `List<TextComponent>` and other subtypes without casting.
- Adventure updated to 4.13.1 (`ab72b123ec`, #9113).
- **`ItemFactory#hoverContentOf(ItemStack)` is deprecated** (`6d2121efde`, #9043): use
  `ItemStack#asHoverEvent()`.

## Maps and world

- **Map ID methods are no longer deprecated** (`57fdc668fa`, #9185): `Bukkit.getMap(int)`,
  `Server#getMap(int)`, `MapMeta#hasMapId()` and `getMapId()`. A map ID is a real identifier, not a
  magic value. (`MapMeta#setMapId(int)` stays deprecated.)
- **`BlockPosition#offset(double, double, double)` fixed** (`1d4c7806ff`, #9190): it added `z` to the
  x coordinate.

## Events and plugins

- **`ignoreCancelled` works for `PluginManager#registerEvent(..., EventExecutor, Plugin, boolean)`**
  (`497b91939c`, #9099): the flag was dropped when the call was forwarded to Paper's plugin manager,
  so cancelled events still reached such listeners.
- **Multi-release plugin jars work again** (`510082222b`, #9001): classes under
  `META-INF/versions/` are loaded for the running Java version.
- **`JavaPlugin`'s `logger` field is private again** (`beed22d336`, #9125): Paper had made it public
  in 1.19.3; the logger is now passed to a new `init(..., PluginMeta, Logger)` overload.
- **Paper plugin names** (`dd216c1f09`, #9098): server-side fix so the plugin name, data directory
  and log/nag messages use the name consistently. The API patch itself only changed a file index line.
- **`PluginsCommand` is deprecated for removal** (`6d2121efde`, #9043).
- **No deprecation warning for `com.destroystokyo.paper.event.inventory.PrepareGrindstoneEvent`**
  (`a0f548f5ec`, #9036): it stays deprecated in favour of `org.bukkit.event.inventory.PrepareGrindstoneEvent`
  but is marked `@Warning(false)`.
- **Javadoc: `BlockExplodeEvent` and `EntityExplodeEvent`** (`e8b82590d0`, #9014) are documented as not
  firing when the `mobGriefing` game rule is off, since no block interaction happens.
- **Javadoc: `NotePlayEvent#setInstrument`** (`b6817605ce`, #9158): no longer deprecated; it has no
  effect when a player head sits on the note block, because the head's `note_block_sound` takes
  priority. The fix also corrected the note block sound on player heads.
- `9846d0d89e` (#9169) fixed `NullPointerException`s around `EntityCompostItemEvent`; its API part only
  updated the `LookAnchor` / `Player#lookAt` javadoc from `Location` to `Position`.

## Deprecations

- **Legacy `org.bukkit.material.Openable` and `Redstone`** (`d8d3bd70b0`, #9253) are now `@Deprecated`,
  like the rest of the `MaterialData` API.

## Housekeeping (no API surface change)

- Javadoc: name bans in `BanList` are documented as unsupported (`06fdc02537`, #8286); spawn reason
  wording (`641dafd0a8`, #9093); `RecipeChoice` no longer says "only valid for shaped recipes"
  (`ab7bc3fb34`, #9206).
- Annotation clean-up in the Adventure patch and patch rebuilds (`9087a644a3`, `23b0ef524a`).
