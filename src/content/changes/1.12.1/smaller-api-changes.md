---
title: "Smaller API changes in Paper 1.12.1"
summary: "Lootable containers now extend Bukkit's Container, generated event executors are cached per method, and the 1.12.1 update housekeeping."
version: "1.12.1"
build: 1170
date: 2017-08-03
type: changed
breaking: false
roundup: true
areas: [blocks, inventory, events, plugins, misc]
classes:
  - org.bukkit.block.Chest
  - org.bukkit.block.Dispenser
  - org.bukkit.block.Hopper
  - org.bukkit.block.ShulkerBox
  - org.bukkit.plugin.EventExecutor
  - com.destroystokyo.paper.event.executor.asm.SafeClassDefiner
prs: []
commits: ["bec1253aa9", "9c79dd3214", "6879328bf6", "a8508dc5df", "d77731eee2", "4368f412c6", "2104c3a683"]
---

## Blocks and inventories

- **Lootable block states extend `Container`** (`bec1253aa9`): after the upstream update, Paper's loot
  table patch declares `Chest`, `Dispenser`, `Hopper` and `ShulkerBox` as
  `extends Container, Nameable, LootableInventory`. Before, they listed `BlockState, InventoryHolder,
  Lockable` directly, which upstream's new `Container` interface now groups.

## Events

- **Generated event executors are cached** (`9c79dd3214`, fixes #786): in `EventExecutor.create`, the ASM
  executor class generated for a listener method is now stored per `Method` and reused, instead of defining a new class every
  time the same listener is registered. The map of generated class loaders now uses weak keys. This matters for plugins that register and unregister listeners often.

## Housekeeping (no API surface change)

- 1.12.1 update and upstream rebases: `6879328bf6` (POM and repository changes), `a8508dc5df`,
  `d77731eee2`, `4368f412c6` (patch context only).
- Javadoc: `2104c3a683` drops a Paper javadoc fix that upstream now carries.
