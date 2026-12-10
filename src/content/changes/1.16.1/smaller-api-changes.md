---
title: "Smaller API changes in 1.16.1"
summary: "New target reasons for 1.16 mobs, BaseComponent action bars sent via the title packet, BlockDestroyEvent plays effects by default, GoalType.UNKNOWN_BEHAVIOR, explosion location and /plugins fixes."
version: "1.16.1"
build: 13
date: 2020-06-28
type: added
breaking: false
areas: [events, entities, players, text, commands, world]
classes:
  - org.bukkit.event.entity.EntityTargetEvent
  - org.bukkit.entity.Player
  - com.destroystokyo.paper.event.block.BlockDestroyEvent
  - com.destroystokyo.paper.entity.ai.GoalType
  - org.bukkit.Location
  - org.bukkit.command.Command
  - org.bukkit.command.defaults.PluginsCommand
prs: [3670, 3790, 3782, 3826, 3959, 3998]
commits: ["e928b165ce", "4faf9703be", "b49104db64", "166e52b574", "97f920bf19", "409b47742f", "0901ffd046", "eb510c404d"]
roundup: true
---

## Entities

- `EntityTargetEvent.TargetReason` gained `TARGET_OTHER_LEVEL` (the target is in a different
  dimension) and `TARGET_INVALID` (the target is in creative or spectator mode, the difficulty is
  peaceful, or similar). The new 1.16 mobs (piglins, hoglins, zoglins) fire
  `EntityTargetLivingEntityEvent` with these reasons when they forget a target. (b49104db64)
- `GoalType.UNKNOWN_BEHAVIOR` was added so `MobGoals#getAllGoals` also returns vanilla goals that
  claim no control flag (same fix as 3fc9899921 on 1.15.2). (e928b165ce)

## Players and text

- `Player#sendActionBar(BaseComponent... message)` was added, and all `sendActionBar` methods now
  send the title packet's action bar action instead of a chat packet of type `GAME_INFO`.
  (0901ffd046)

## Events

- `BlockDestroyEvent#playEffect()` now defaults to `true`, so blocks destroyed while a plugin
  listens to the event still show particles and play the break sound. Before, any listener caused
  the effects to disappear. (eb510c404d)

## World

- `Location#createExplosion(Entity, float, boolean, boolean)` explodes at the `Location` again
  instead of the source entity's location (the 1.15.2 fix be4d74d933, ported to 1.16). (409b47742f)

## Commands

- `/plugins` is sorted alphabetically (case-insensitive) for players as well as the console.
  (4faf9703be)
- `suggest-player-names-when-null-tab-completions: false` works again. The check moved from
  `PluginCommand#tabComplete` (which upstream changes had bypassed) into `Command#tabComplete`, the
  default method that suggests online player names, so it now returns an empty list there when the
  setting is off. (97f920bf19)

## Misc

- Automatic patch rebuild with no API change. (166e52b574)
