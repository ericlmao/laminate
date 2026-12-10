---
title: "Smaller API changes in 1.16.3"
summary: "Entity#isTicking(), UnsafeValues#nextEntityId(), RangedEntity for piglins and pillagers, a getEntitySpawnReason javadoc clarification and a /plugins formatting fix."
version: "1.16.3"
build: 207
date: 2020-09-29
type: added
breaking: false
areas: [entities, network, commands]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.UnsafeValues
  - org.bukkit.entity.Piglin
  - org.bukkit.entity.Pillager
  - org.bukkit.command.defaults.PluginsCommand
prs: [4612]
commits: ["6c512a082d", "5234e6e242", "6b22219cd5", "1b64536bbc", "f8eaa58556", "50cbb24ce8"]
roundup: true
---

## Entities

- `Entity#isTicking()` returns whether the entity is inside a ticking chunk. Entities in chunks
  that are loaded but not ticked (for example within the no-tick view distance) return `false`.
  (5234e6e242)
- `Piglin` and `Pillager` now extend `RangedEntity`, so `rangedAttack(LivingEntity, float)` and
  `setChargingAttack(boolean)` work for their crossbow attacks. (f8eaa58556)
- `Entity#getEntitySpawnReason()` javadoc now says it returns the reason the entity was
  *initially* spawned; the value does not change later. (1b64536bbc)

## Network

- `UnsafeValues#nextEntityId()` reserves and returns the next free entity id from the server's
  counter. Use it for fake entities sent with custom packets so their ids never collide with
  real entities. (6c512a082d)

## Commands

- `/plugins` no longer prints a space before the parentheses listing a plugin's `provides`.
  (6b22219cd5)

## Paper-MojangAPI and build

- JUnit update in the Paper-MojangAPI module. No API change. (`50cbb24ce8`)
