---
title: "Folia's region, entity, global and async schedulers are available on Paper"
summary: "Bukkit#getRegionScheduler, getGlobalRegionScheduler, getAsyncScheduler, Entity#getScheduler and Bukkit#isOwnedByCurrentRegion were moved from Folia into Paper, so one plugin jar can schedule work correctly on both servers."
version: "1.20.1"
build: 42
date: 2023-06-18
type: added
breaking: false
areas: [scheduler, plugins, entities, world]
classes:
  - io.papermc.paper.threadedregions.scheduler.RegionScheduler
  - io.papermc.paper.threadedregions.scheduler.GlobalRegionScheduler
  - io.papermc.paper.threadedregions.scheduler.AsyncScheduler
  - io.papermc.paper.threadedregions.scheduler.EntityScheduler
  - io.papermc.paper.threadedregions.scheduler.ScheduledTask
  - org.bukkit.Bukkit
  - org.bukkit.entity.Entity
prs: [9360]
commits: ["d6d4c78e7d", "b1fe756b73", "1f5bec71f3"]
---

## What changed
Folia runs the world on several threads, one per region, and does not support `BukkitScheduler`
for world access. Its replacement scheduler API now lives in Paper too. On Paper all regions share
the main thread, so the region and entity schedulers run their tasks on the main thread, but the same
code works unchanged on Folia. The first attempt (#9360) was reverted the same day and re-applied
("Pull Folia API take two"); the result is the API below.

## Before
A plugin that wanted Folia support had to compile against Folia's API or use reflection, and keep a
second code path that used `BukkitScheduler` on Paper.

## Now
- `Bukkit.getRegionScheduler()`: `RegionScheduler` runs tasks on the thread that owns a location
  (`execute`, `run`, `runDelayed`, `runAtFixedRate`, each with `(Plugin, World, chunkX, chunkZ, ...)`
  or `(Plugin, Location, ...)`).
- `Bukkit.getGlobalRegionScheduler()`: `GlobalRegionScheduler` for work that is not tied to a place
  (weather, time, console commands): `execute`, `run`, `runDelayed`, `runAtFixedRate`,
  `cancelTasks(Plugin)`.
- `Bukkit.getAsyncScheduler()`: `AsyncScheduler` with `runNow`, `runDelayed(..., long, TimeUnit)`,
  `runAtFixedRate(..., long, long, TimeUnit)` and `cancelTasks(Plugin)`. Delays are wall-clock time,
  not ticks.
- `Entity#getScheduler()`: `EntityScheduler` follows the entity across regions. `run`,
  `runDelayed` and `runAtFixedRate` take an extra `Runnable retired` that is called instead if the
  entity is removed before the task runs; they return `null` if the entity is already retired.
- `ScheduledTask`: `getOwningPlugin()`, `isRepeatingTask()`, `cancel()` (returns a
  `CancelledState`), `getExecutionState()`, `isCancelled()`.
- `Bukkit.isOwnedByCurrentRegion(...)` overloads for `Location`, `Block`, `Entity`, a world plus chunk
  coordinates, or a world plus `Position`, optionally with a square radius in chunks.

Task callbacks are `Consumer<ScheduledTask>`, so a repeating task can cancel itself.

## How to use
```java
// Runs on the entity's owning thread; on Paper that is the main thread.
player.getScheduler().runAtFixedRate(plugin, task -> {
    if (!player.isOnline()) {
        task.cancel();
        return;
    }
    player.sendActionBar(Component.text("Health: " + (int) player.getHealth()));
}, () -> getLogger().info("player left"), 1L, 20L);

// Place a block near a location, on the thread that owns that location.
Bukkit.getRegionScheduler().run(plugin, location, task ->
    location.getBlock().setType(Material.GLOWSTONE));

// Off-thread I/O with a real-time delay.
Bukkit.getAsyncScheduler().runDelayed(plugin, task -> saveStats(), 5, TimeUnit.SECONDS);
```

To declare Folia support, add `folia-supported: true` to `plugin.yml`.
