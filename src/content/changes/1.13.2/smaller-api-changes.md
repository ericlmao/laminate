---
title: "Smaller API changes in Paper 1.13.2"
summary: "Whitelist toggle event, entity spawn reasons, spawner controls, exact-item recipe helpers, static block key helpers, configurable permission message, relaxed nullability annotations and more."
version: "1.13.2"
build: 387
date: 2018-10-22
type: added
breaking: false
roundup: true
areas: [players, entities, blocks, recipes, world, events, plugins, network, misc]
classes:
  - com.destroystokyo.paper.event.server.WhitelistToggleEvent
  - org.bukkit.entity.Entity
  - org.bukkit.block.CreatureSpawner
  - org.bukkit.inventory.ShapedRecipe
  - org.bukkit.inventory.ShapelessRecipe
  - org.bukkit.block.Block
  - org.bukkit.Bukkit
  - org.bukkit.Server
  - org.bukkit.entity.Player
  - org.bukkit.plugin.messaging.StandardMessenger
  - com.destroystokyo.paper.event.entity.EntityZapEvent
  - org.bukkit.Location
  - org.bukkit.inventory.ItemStack
  - org.bukkit.event.player.PlayerMoveEvent
prs: [1899, 1712, 1610]
commits: ["bf2be652f0", "e58c65bb37", "f6a78c9715", "c83601bcff", "0181fb14b6", "975491cb8b", "fc68e73647", "0c74d4575c", "684bd2adbc", "c5ef31cb0d", "e5f0d0f5dc", "cf772531f4", "182d4f528f", "fee70e2178", "4ae1989c4f", "d4f193e15f", "f28e1455e3", "b1777724a5", "1387cff4e8", "4424130177", "b5184575e6", "f238f3a0f4", "d1b6d22eac", "364a53e37a", "e055103d3d", "4d3f9e2033", "747e70a90d"]
---

## Players and server

- **`WhitelistToggleEvent`** (`bf2be652f0`, PR #1899, `com.destroystokyo.paper.event.server`): fired
  when the whitelist is turned on or off; `isEnabled()` is the new state.
- **`Bukkit.getPermissionMessage()` / `Server#getPermissionMessage()`** (`975491cb8b`): the server's
  configurable default "no permission" message, which `Command` now uses instead of a hard-coded text.
- **`Player#getResourcePackHash()` is deprecated** (`fc68e73647`, fixes #1634): the client no longer sends
  it, so it always returns `null`.
- **Player attack cooldown methods restored** (`c5ef31cb0d`): `getCooldownPeriod()`,
  `getCooledAttackStrength(float)` and `resetCooldown()` from
  [1.13.1](/laminate/changes/1.13.1/player-attack-cooldown/) had been lost in an upstream update.
- **Reserved plugin channels** (`0c74d4575c`, PR #1610): `StandardMessenger` now reserves only
  `minecraft:register` and `minecraft:unregister`, so plugins can register other `minecraft:` channels.

## Entities and blocks

- **`Entity#getEntitySpawnReason()`** (`e58c65bb37`): the `CreatureSpawnEvent.SpawnReason` the entity was
  spawned with.
- **`CreatureSpawner#isActivated()` / `resetTimer()`** (`f6a78c9715`): whether a player is close enough to
  activate the spawner, and reset the spawn delay within its min/max range.
- **`EntityZapEvent` extends Bukkit's `EntityTransformEvent`** (`684bd2adbc`) with reason `LIGHTNING`;
  `getReplacementEntity()` returns `getTransformedEntity()`.
- **Static block key helpers** (`0181fb14b6`, PR #1712): `Block.getBlockKey(int x, int y, int z)`,
  `Block.getBlockKeyX(long)`, `getBlockKeyY(long)`, `getBlockKeyZ(long)` encode and decode the
  [block key](/laminate/changes/1.12.2/block-and-chunk-keys/) without a `Block` instance.
- **Async chunk `Location` overloads fixed** (`e5f0d0f5dc`): they floor the X coordinate instead of
  truncating it, so negative coordinates map to the right chunk.

## Recipes

- **Exact-item ingredients** (`c83601bcff`): `ShapedRecipe#setIngredient(char, ItemStack)`,
  `ShapelessRecipe#addIngredient(ItemStack)`, `addIngredient(int, ItemStack)`,
  `removeIngredient(ItemStack)` and `removeIngredient(int, ItemStack)`, all wrapping the item in
  `RecipeChoice.ExactChoice`.

## Nullability annotations

Upstream added JetBrains `@NotNull` / `@Nullable` annotations to the API on this line. Paper adjusted
some that were wrong or noisy (`4ae1989c4f`, `d4f193e15f`, `b1777724a5`): `getScoreboardManager()` is
`@NotNull`, while `Location`'s world (constructors and `getWorld()`), `Bukkit/Server#getTag`,
`ItemStack#getItemMeta()` and `ItemFactory#getItemMeta(Material)` are marked `@UndefinedNullability`
so IDEs stop flagging every call. `f28e1455e3` marks `PlayerMoveEvent#setTo` `@NotNull`.

## Plugins and diagnostics

- `cf772531f4`: plugins that fail to enable are cleaned up through `PluginManager#disablePlugin(plugin, true)`
  (the same fix as `ac697484cf` on 1.12.2).
- `fee70e2178`: the "missing generateChunkData" error from `ChunkGenerator` names the generator class.
- `182d4f528f`: `PaperServerListPingEvent#getProtocolVersion()` is documented to return `-1` while the
  server is still starting.

## Housekeeping (no API surface change)

- `1387cff4e8` (1.13.2 update), `4424130177` (javadoc), `b5184575e6` and `f238f3a0f4` (patch context only).
- Timings internals: `d1b6d22eac`, `364a53e37a`, `e055103d3d`, `4d3f9e2033`, `747e70a90d` (thread safety
  and timing stack handling; event and command timings now close with try-with-resources).
