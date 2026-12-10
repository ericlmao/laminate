---
title: "Game rules are now a registry, with new names in the GameRules class"
summary: "Minecraft 1.21.11 renamed every game rule to a namespaced snake_case key. GameRule is now an abstract Keyed registry type, the constants moved to the new GameRules class (many renamed), and the old GameRule constants, getName, getByName and values are deprecated for removal."
version: "1.21.11"
build: 1
date: 2025-11-26
type: changed
breaking: true
areas: [world, registry]
classes:
  - org.bukkit.GameRule
  - org.bukkit.GameRules
  - org.bukkit.Registry
  - io.papermc.paper.registry.keys.GameRuleKeys
  - org.bukkit.World
prs: [13194]
commits: ["a2c9f58a8a"]
---

## What changed
Vanilla 1.21.11 turned game rules into a registry: each rule has a key such as
`minecraft:keep_inventory` instead of the camelCase name `keepInventory`, and several rules were
renamed, inverted or changed type. Paper followed:
- `GameRule<T>` is now an `abstract` class implementing `Keyed`. Instances come from
  `Registry.GAME_RULE` (`RegistryKey.GAME_RULE`); `GameRuleKeys` has typed keys for all of them.
- The new final class `org.bukkit.GameRules` holds a constant for every vanilla rule, using the
  new names.
- Every constant on `GameRule` is `@Deprecated(forRemoval = true, since = "1.21.11")` and simply
  points at the matching `GameRules` constant (or a converting wrapper, see below).
- `GameRule#getName()`, `GameRule.getByName(String)` and `GameRule.values()` are deprecated for
  removal. `getName()` now returns the namespaced key (`"minecraft:keep_inventory"`), and
  `getByName` parses its argument as a `NamespacedKey`, so old camelCase names return `null`.
- `World#getGameRuleValue(String)` is now deprecated for removal (was deprecated since 1.13) and
  throws `IllegalArgumentException("Unknown gamerule: ...")` for names that do not resolve.

## Before
```java
world.setGameRule(GameRule.DO_DAYLIGHT_CYCLE, false);
world.setGameRule(GameRule.DO_FIRE_TICK, false);
GameRule<?> rule = GameRule.getByName("keepInventory");
```

## Now
```java
world.setGameRule(GameRules.ADVANCE_TIME, false);
world.setGameRule(GameRules.FIRE_SPREAD_RADIUS_AROUND_PLAYER, 0);
GameRule<?> rule = Registry.GAME_RULE.get(NamespacedKey.minecraft("keep_inventory"));
```

### Renamed rules
| Deprecated `GameRule` constant | `GameRules` constant |
| --- | --- |
| `ANNOUNCE_ADVANCEMENTS` | `SHOW_ADVANCEMENT_MESSAGES` |
| `DO_DAYLIGHT_CYCLE` | `ADVANCE_TIME` |
| `DO_WEATHER_CYCLE` | `ADVANCE_WEATHER` |
| `DO_ENTITY_DROPS` | `ENTITY_DROPS` |
| `DO_TILE_DROPS` | `BLOCK_DROPS` |
| `DO_MOB_LOOT` | `MOB_DROPS` |
| `DO_MOB_SPAWNING` | `SPAWN_MOBS` |
| `DO_LIMITED_CRAFTING` | `LIMITED_CRAFTING` |
| `DO_INSOMNIA` | `SPAWN_PHANTOMS` |
| `DO_IMMEDIATE_RESPAWN` | `IMMEDIATE_RESPAWN` |
| `DO_PATROL_SPAWNING` | `SPAWN_PATROLS` |
| `DO_TRADER_SPAWNING` | `SPAWN_WANDERING_TRADERS` |
| `DO_WARDEN_SPAWNING` | `SPAWN_WARDENS` |
| `DO_VINES_SPREAD` | `SPREAD_VINES` |
| `NATURAL_REGENERATION` | `NATURAL_HEALTH_REGENERATION` |
| `COMMAND_BLOCKS_ENABLED` | `COMMAND_BLOCKS_WORK` |
| `SPAWNER_BLOCKS_ENABLED` | `SPAWNER_BLOCKS_WORK` |
| `SPAWN_RADIUS` | `RESPAWN_RADIUS` |
| `MAX_COMMAND_CHAIN_LENGTH` | `MAX_COMMAND_SEQUENCE_LENGTH` |
| `MAX_COMMAND_FORK_COUNT` | `MAX_COMMAND_FORKS` |
| `COMMAND_MODIFICATION_BLOCK_LIMIT` | `MAX_BLOCK_MODIFICATIONS` |
| `SNOW_ACCUMULATION_HEIGHT` | `MAX_SNOW_ACCUMULATION_HEIGHT` |
| `MINECART_MAX_SPEED` | `MAX_MINECART_SPEED` |

All other rules keep their constant name (`KEEP_INVENTORY`, `MOB_GRIEFING`, `PVP`,
`RANDOM_TICK_SPEED`, `LOCATOR_BAR`, ...), only moved to `GameRules`.

### Rules whose meaning changed
| Deprecated constant | New rule | Conversion done by the deprecated constant |
| --- | --- | --- |
| `DISABLE_RAIDS` | `RAIDS` | inverted |
| `DISABLE_PLAYER_MOVEMENT_CHECK` | `PLAYER_MOVEMENT_CHECK` | inverted |
| `DISABLE_ELYTRA_MOVEMENT_CHECK` | `ELYTRA_MOVEMENT_CHECK` | inverted |
| `DO_FIRE_TICK` (Boolean) | `FIRE_SPREAD_RADIUS_AROUND_PLAYER` (Integer) | `true` maps to 128, `false` to 0 |
| `ALLOW_FIRE_TICKS_AWAY_FROM_PLAYER` (Boolean) | `FIRE_SPREAD_RADIUS_AROUND_PLAYER` | `true` maps to -1 (everywhere), `false` to 128 |

The deprecated constants keep old plugins working through these conversions, but new code should
use the `GameRules` constant and its real type.

## How to use
```java
// Iterate every rule, including ones added by future versions
for (GameRule<?> rule : Registry.GAME_RULE) {
    getLogger().info(rule.getKey() + " = " + world.getGameRuleValue(rule));
}

// Read and write typed rules
int radius = world.getGameRuleValue(GameRules.FIRE_SPREAD_RADIUS_AROUND_PLAYER);
world.setGameRule(GameRules.RAIDS, false);
```

## Migration
- Replace `GameRule.X` with `GameRules.Y` using the tables above. Watch the inverted rules: a
  `DISABLE_RAIDS = true` becomes `RAIDS = false`.
- Replace `GameRule.getByName("camelCase")` and string-based `World#getGameRuleValue(String)` /
  `setGameRuleValue(String, String)` with registry lookups by key.
- If you stored rule names in configs, migrate them to the new keys (`keep_inventory`,
  `advance_time`, ...).
- `WorldGameRuleChangeEvent` still reports the `GameRule<?>`; compare it against `GameRules`
  constants.
