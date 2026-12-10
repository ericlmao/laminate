---
title: "Smaller API changes in 1.14"
summary: "Fixes carried over from the 1.13 API during the 1.14 update: EntityShootBowEvent accepts non-projectile entities, api-version 1.14 plugins are no longer flagged as legacy, and timings export fixes."
version: "1.14"
build: 3
date: 2019-05-07
type: fixed
breaking: false
areas: [events, plugins, misc]
classes:
  - org.bukkit.event.entity.EntityShootBowEvent
  - org.bukkit.UnsafeValues
  - org.bukkit.command.defaults.VersionCommand
  - co.aikar.timings.TimingsExport
commits: ["521276836f", "389c72c62e", "427078900e", "240098ffc9", "e0d8e0dde5"]
roundup: true
---

## What changed

The first 1.14 builds contain no new Paper API. These commits fix API code that broke while moving
from 1.13 to 1.14.

## Events

- `EntityShootBowEvent`: the Paper constructor that takes the arrow item is now
  `EntityShootBowEvent(LivingEntity shooter, ItemStack bow, ItemStack arrowItem, Entity projectile, float force)`.
  The `projectile` parameter was `Projectile` and is now `Entity`, because crossbows can fire
  firework rockets, which are not `Projectile`s. Before this fix, shooting fireworks from a crossbow
  threw a `ClassCastException`. (427078900e)

## Plugins

- Plugins whose `plugin.yml` declares `api-version: 1.14` are no longer shown with the legacy
  asterisk in `/plugins`. The check in `UnsafeValues` only knew about `1.13`. (240098ffc9, e0d8e0dde5)

## Misc

- `/version` checks the Paper 1.14 build feed and the `ver/1.14` branch instead of the 1.13 ones,
  so update notifications are correct for 1.14 servers. (521276836f)
- The timings report no longer throws an `IllegalArgumentException` when exporting tile entity
  types; it used a legacy id lookup that 1.14 removed. (389c72c62e)
