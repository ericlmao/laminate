---
title: "Paper's string-based Lootable is removed in favour of Bukkit's Lootable"
summary: "com.destroystokyo.paper.loottable.Lootable and its name/seed string methods are gone; Paper's LootableInventory now builds on org.bukkit.loot.Lootable and LootTable objects."
version: "1.13.1"
build: 174
date: 2018-08-27
type: removed
breaking: true
areas: [inventory, blocks, entities]
classes:
  - com.destroystokyo.paper.loottable.LootableInventory
  - com.destroystokyo.paper.loottable.LootableBlockInventory
  - com.destroystokyo.paper.loottable.LootableEntityInventory
  - org.bukkit.loot.Lootable
prs: []
commits: ["835bc39b03"]
---

## What changed
Upstream Bukkit now provides `org.bukkit.loot.Lootable` and `LootTable`. In the update commit `835bc39b03` Paper
removed its own deprecated `com.destroystokyo.paper.loottable.Lootable` and its string-based methods.
`LootableInventory` (and `LootableBlockInventory` / `LootableEntityInventory`) now extend Bukkit's
`Lootable`. Paper also adds default helpers to `org.bukkit.loot.Lootable`.

Removed:

- `getLootTableName()`, `setLootTable(String)`, `setLootTable(String, long)`, `getLootTableSeed()`,
  `setLootTableSeed(long)` (all from `com.destroystokyo.paper.loottable.Lootable`).

Paper's per-player loot tracking (`hasPlayerLooted`, `getLastLooted`, `setHasPlayerLooted`, refill
timing) stays on `LootableInventory`. `Chest`, `Dispenser`, `Dropper`, `Hopper`, `ShulkerBox`,
`StorageMinecart` and `HopperMinecart` implement it.

## Before
```java
chest.setLootTable("chests/simple_dungeon", 0L);
```

## Now
```java
// org.bukkit.loot.Lootable (Paper defaults)
default void setLootTable(LootTable table, long seed);
default boolean hasLootTable();
default void clearLootTable();
```

## How to use
```java
LootTable table = Bukkit.getLootTable(NamespacedKey.minecraft("chests/simple_dungeon"));
chest.setLootTable(table, ThreadLocalRandom.current().nextLong());
chest.update();
```

## Migration
Look up a `LootTable` with `Bukkit.getLootTable(NamespacedKey)` and use `setLootTable(LootTable)`,
`setSeed(long)`, `getLootTable()` and `getSeed()` from `org.bukkit.loot.Lootable`.
