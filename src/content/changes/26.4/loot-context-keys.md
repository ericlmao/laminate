---
title: "Loot contexts now accept every vanilla loot parameter"
summary: "LootContext is now a typed key/value map (LootContextKeys.TOOL, DAMAGE_SOURCE, BLOCK_DATA, ...) built from a World, and LootTable can report which keys it requires and validate a context before rolling loot."
version: "26.4"
build: 56
date: 2026-12-09
type: changed
breaking: false
areas: [world, items]
classes:
  - org.bukkit.loot.LootContext
  - org.bukkit.loot.LootTable
  - io.papermc.paper.loot.LootContextKey
  - io.papermc.paper.loot.LootContextKeys
prs: [12778]
commits: ["a2acc6350f"]
---

## What changed
Vanilla loot tables read named parameters ("this_entity", "tool", "block_state",
"damage_source", ...). The old Bukkit `LootContext` could only carry a location, a looted
entity, a killer and luck, so many loot tables (block drops, fishing, shearing, entity
interactions) could not be rolled correctly from a plugin. 26.4 replaces the fixed fields with
typed keys.

## Before
```java
LootContext context = new LootContext.Builder(location)
    .lootedEntity(zombie)
    .killer(player)
    .build();
Collection<ItemStack> drops = table.populateLoot(new Random(), context);
```

## Now
- `io.papermc.paper.loot.LootContextKey` is sealed into `LootContextKey.Valued<T>` (carries a
  value) and `LootContextKey.NonValued` (a flag).
- `LootContextKeys` has every vanilla key: `THIS_ENTITY`, `INTERACTING_ENTITY`,
  `TARGET_ENTITY`, `LAST_DAMAGE_PLAYER` (`HumanEntity`), `DAMAGE_SOURCE`, `ATTACKING_ENTITY`,
  `DIRECT_ATTACKING_ENTITY`, `ORIGIN` (`Position`), `BLOCK_DATA` (`BlockData`),
  `BLOCK_ENTITY` (`TileState`), `TOOL` (`ItemStack`), `EXPLOSION_RADIUS` (`Float`),
  `ENCHANTMENT_LEVEL` (`Integer`), `ENCHANTMENT_ACTIVE` (`Boolean`) and the non-valued
  `ADDITIONAL_COST_COMPONENT_ALLOWED`.
- `LootContext.builder(World)` creates a builder; the builder has
  `with(Valued<T>, T)`, `with(NonValued)`, `without(LootContextKey)`, `withRandom(@Nullable Random)`
  and `luck(float)`.
- `LootContext` has `getWorld()`, `getRandom()`, `has(key)`, `get(key)` (nullable),
  `getOrThrow(key)`, `keySet()` and `toBuilder()`.
- `LootTable` has `populateLoot(LootContext)`, `fillInventory(Inventory, LootContext)`,
  `requiredContextKeys()`, `allowedContextKeys()`, `isValidContext(LootContext)` and
  `isValidContext(LootContext.Builder)`. The random now travels inside the context.

A context is valid when it contains all required keys; keys the table does not allow are
ignored. The javadoc notes that some loot tables need internal keys the API cannot supply, and
no context is valid for those.

## How to use
```java
// Roll a block's drops as if it were mined with the player's tool
LootTable table = Bukkit.getLootTable(NamespacedKey.minecraft("blocks/diamond_ore"));
LootContext context = LootContext.builder(block.getWorld())
    .with(LootContextKeys.ORIGIN, block.getLocation().toCenterLocation())
    .with(LootContextKeys.BLOCK_DATA, block.getBlockData())
    .with(LootContextKeys.TOOL, player.getInventory().getItemInMainHand())
    .with(LootContextKeys.THIS_ENTITY, player)
    .build();

if (table != null && table.isValidContext(context)) {
    Collection<ItemStack> drops = table.populateLoot(context);
    drops.forEach(item -> block.getWorld().dropItemNaturally(block.getLocation(), item));
}
```

## Migration
The old methods still work but are deprecated (not for removal):

- `new LootContext.Builder(Location)` → `LootContext.builder(world).with(LootContextKeys.ORIGIN, location)` (the old constructor does exactly this).
- `Builder#lootedEntity(entity)` sets `THIS_ENTITY`, a generic `DAMAGE_SOURCE` and `ORIGIN`.
- `Builder#killer(player)` sets `ATTACKING_ENTITY`, a player-attack `DAMAGE_SOURCE`, `LAST_DAMAGE_PLAYER` and `TOOL` (the player's active item).
- `LootContext#getLocation()` now derives the location from `ORIGIN` or `THIS_ENTITY` and throws `IllegalStateException` if neither is present; `getLootedEntity()` reads `THIS_ENTITY`; `getKiller()` reads `ATTACKING_ENTITY` if it is a `HumanEntity`.
- `LootTable#populateLoot(Random, LootContext)` and `fillInventory(Inventory, Random, LootContext)` are deprecated default methods that copy the random into the context.
- Plugins that implement `LootTable` themselves must implement the new abstract methods.
