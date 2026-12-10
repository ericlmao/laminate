---
title: "Many VanillaGoal constants were renamed with an entity prefix"
summary: "VanillaGoal is now generated with keys prefixed by the owning mob (for example SWELL became CREEPER_SWELL and BEG became WOLF_BEG); the old constants were removed and GHAST_LOOK and RANDOM_FLOAT_AROUND now apply to Mob."
version: "1.21.6"
build: 1
date: 2025-05-28
type: changed
breaking: true
areas: [entities]
classes:
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - com.destroystokyo.paper.entity.ai.GoalKey
commits: ["a24f9b204c"]
---

## What changed
The Paper mob goal API identifies vanilla goals with `GoalKey` constants in `VanillaGoal`. Their
names (and the underlying `NamespacedKey`s) are now derived from the goal class name including
the owning mob, so several constants were renamed. The old names were removed without a deprecation period.

## Now
| Removed | Replacement |
| --- | --- |
| `ABSTRACT_SKELETON_MELEE` | `SKELETON_MELEE` |
| `BEG` | `WOLF_BEG` |
| `DEFEND_TRUSTED`, `FACEPLANT`, `PERCH_AND_SEARCH`, `SEEK_SHELTER`, `SLEEP`, `STALK_PREY` | `FOX_DEFEND_TRUSTED`, `FOX_FACEPLANT`, `FOX_PERCH_AND_SEARCH`, `FOX_SEEK_SHELTER`, `FOX_SLEEP`, `FOX_STALK_PREY` |
| `DEFEND_VILLAGE`, `OFFER_FLOWER` | `IRON_GOLEM_DEFEND_VILLAGE`, `IRON_GOLEM_OFFER_FLOWER` |
| `FOLLOW_FLOCK_LEADER` | `SCHOOLABLE_FISH_FOLLOW_FLOCK_LEADER` |
| `HOLD_GROUND_ATTACK` | `ILLAGER_HOLD_GROUND_ATTACK` |
| `LAND_ON_OWNERS_SHOULDER` | `PARROT_LAND_ON_OWNERS_SHOULDER` |
| `LONG_DISTANCE_PATROL`, `NEAREST_ATTACKABLE_WITCH`, `NEAREST_HEALABLE_RAIDER`, `OBTAIN_RAID_LEADER_BANNER`, `PATHFIND_TO_RAID` | `RAIDER_` + old name |
| `LOOK_AT_TRADING_PLAYER`, `TRADE_WITH_PLAYER` | `VILLAGER_LOOK_AT_TRADING_PLAYER`, `VILLAGER_TRADE_WITH_PLAYER` |
| `PLAY_WITH_ITEMS` | `DOLPHIN_PLAY_WITH_ITEMS` |
| `RAID_GARDEN` | `RABBIT_RAID_GARDEN` |
| `RANDOM_STAND`, `RUN_AROUND_LIKE_CRAZY` | `HORSE_RANDOM_STAND`, `HORSE_RUN_AROUND_LIKE_CRAZY` |
| `SKELETON_TRAP` | `SKELETON_HORSE_SKELETON_TRAP` |
| `SWELL` | `CREEPER_SWELL` |
| `VALIDATE_FLOWER`, `VALIDATE_HIVE` | `BEE_VALIDATE_FLOWER`, `BEE_VALIDATE_HIVE` |
| `WANDER_TO_POSITION` | `WANDERING_TRADER_WANDER_TO_POSITION` |

`GHAST_LOOK` and `RANDOM_FLOAT_AROUND` are now `GoalKey<Mob>` instead of `GoalKey<Ghast>` (the
happy ghast uses them too). New keys include `HAPPY_GHAST_FLOAT` and `TEMPT_FOR_NON_PATHFINDERS`.
`GoalKey`'s constructor and `of(...)` parameters were renamed to `type` and `key` (no signature change).

## How to use
```java
Bukkit.getMobGoals().removeGoal(creeper, VanillaGoal.CREEPER_SWELL); // creeper never explodes
```

## Migration
Rename the constants as in the table. If you store goal keys as strings, the `NamespacedKey`
values changed the same way (for example `minecraft:swell` became `minecraft:creeper_swell`).
