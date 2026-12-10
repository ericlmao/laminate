---
title: "Smaller API changes in Paper 1.13.1"
summary: "Inventory#removeItemAnySlot, furnace cook speed, Item owner and thrower, Vex summoner, sun checks, Johnny vindicators, more Witch API, ItemStackRecipeChoice, particle colour fixes, and the removal of Trove from the API classpath."
version: "1.13.1"
build: 174
date: 2018-08-27
type: added
breaking: false
roundup: true
areas: [inventory, blocks, entities, world, recipes, particles, items, plugins, misc]
classes:
  - org.bukkit.inventory.Inventory
  - org.bukkit.block.Furnace
  - org.bukkit.entity.Item
  - org.bukkit.entity.Vex
  - org.bukkit.entity.Mob
  - org.bukkit.World
  - org.bukkit.entity.Vindicator
  - org.bukkit.entity.Witch
  - com.destroystokyo.paper.inventory.ItemStackRecipeChoice
  - org.bukkit.attribute.AttributeModifier
  - com.destroystokyo.paper.ParticleBuilder
  - org.bukkit.event.entity.EntityDeathEvent
  - org.bukkit.permissions.PermissibleBase
prs: [1437, 1545, 1546, 1563, 1564, 1362]
commits: ["f8b40558fd", "03c8b8ec27", "52ae2a1aec", "0ca403459b", "a16ef75bfd", "3b580e8aa9", "8c7f0e79ce", "d7686f129f", "cce969a59d", "dfa6e717fb", "aad2e08482", "4e30b91d4e", "ec1012b5d5", "998bf84e4c", "6793fee387", "50768eb975", "298f2a4cdf", "44406d43b3", "cfc7baeefb", "20515a30ae", "ed9a89e82e"]
---

## Inventories, blocks and recipes

- **`Inventory#removeItemAnySlot(ItemStack...)`** (`f8b40558fd`): like `removeItem`, but searches every
  slot of the inventory, not just the main storage contents (for a player: armor and off hand too). Returns what could
  not be removed.
- **`Furnace#getCookSpeedMultiplier()` / `setCookSpeedMultiplier(double)`** (`03c8b8ec27`, PR #1437):
  cooking speed relative to vanilla, 0 to 200; values outside that range throw
  `IllegalArgumentException`.
- **`ItemStackRecipeChoice`** (`d7686f129f`, `com.destroystokyo.paper.inventory`, deprecated "Draft API"):
  a `RecipeChoice` that matches full item stacks with `isSimilar`, for recipes that require custom items.
  In 1.13.2 Bukkit's `RecipeChoice.ExactChoice` took over this role (see the 1.13.2 roundup).

## Entities

- **`Item#getOwner()` / `setOwner(UUID)` and `getThrower()` / `setThrower(UUID)`** (`52ae2a1aec`): only
  the owner can pick an item up until it is within 10 seconds of despawning.
- **`Vex#getSummoner()` / `setSummoner(Mob)`** (`0ca403459b`, PR #1545).
- **`World#isDayTime()` and `Mob#isInDaylight()`** (`a16ef75bfd`, PR #1546).
- **`Vindicator#isJohnny()` / `setJohnny(boolean)`** (`3b580e8aa9`, PR #1563): the "Johnny" mode where the
  vindicator attacks almost every mob.
- **`Witch#isDrinkingPotion()`, `getPotionUseTimeLeft()`, `getDrinkingPotion()`,
  `setDrinkingPotion(ItemStack)`** (`8c7f0e79ce`, PR #1564).
- **`EntityDeathEvent` is cancellable** (`4e30b91d4e`, PR #1362, with `ec1012b5d5` allowing zero revive
  health when max health is 0): the same change as on 1.12.2, see
  [EntityDeathEvent is now cancellable](/laminate/changes/1.12.2/entity-death-event-cancellable/).

## Attributes and particles

- **`AttributeModifier` names may be empty or `null`** (`cce969a59d`): the "Name cannot be empty" check is
  gone and `null` becomes `""`.
- **Particle colours follow 1.13 `DustOptions`** (`dfa6e717fb`): `ParticleBuilder#color(Color)` and
  `color(int, int, int)` now only work for `REDSTONE` and set `Particle.DustOptions` (size 1); new
  `color(Color, float size)`. Paper's earlier remapping of `SPELL_MOB` and `SPELL_MOB_AMBIENT` to
  `DustOptions` data is removed.

## Plugins and server

- **Trove is no longer on the API classpath** (`aad2e08482`): the API's provided `trove4j` and
  `co.aikar:fastutil-lite` dependencies are replaced by `it.unimi.dsi:fastutil` 8.2.2 (provided). Plugins that compiled against Trove through Paper-API must declare it themselves.
- **Permissions** (`998bf84e4c`): the `PermissibleBase` performance and synchronization change from
  1.12.2, applied to 1.13.1. `6793fee387` removes tests made obsolete by the async event deadlock fix.

## Housekeeping (no API surface change)

- Timings internals: `50768eb975`, `cfc7baeefb` (Java 11 support in the deprecated `CustomTimingsHandler`),
  `ed9a89e82e`.
- Version checks and build: `298f2a4cdf` (version checker branch), `44406d43b3` (Maven repositories).
- `20515a30ae` touched patch context only.
