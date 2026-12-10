---
title: "World clocks can now be read, set, paused and sped up per world"
summary: "Minecraft 26.3's world clocks and timelines are exposed as WorldClock and Timeline registry types, with World methods to get or set a clock's time, pause it and change its rate; ClockTimeSkipEvent now says which clock skipped."
version: "26.3"
build: 253
date: 2026-11-15
type: added
breaking: true
areas: [world, registry, events]
classes:
  - io.papermc.paper.world.WorldClock
  - io.papermc.paper.world.WorldClocks
  - io.papermc.paper.world.Timeline
  - io.papermc.paper.world.Timelines
  - io.papermc.paper.registry.data.WorldClockRegistryEntry
  - io.papermc.paper.registry.data.TimelineRegistryEntry
  - org.bukkit.World
  - org.bukkit.event.world.ClockTimeSkipEvent
  - org.bukkit.event.world.TimeSkipEvent
prs: [14402]
commits: ["63e41db999"]
---

## What changed
Vanilla time is now driven by data-driven world clocks (`minecraft:overworld`,
`minecraft:the_end`) and timelines that hang time markers and environment changes off a clock
(`minecraft:day`, `minecraft:moon`, `minecraft:early_game`, `minecraft:villager_schedule`).
Until this change the API only had `World#getTime()`/`getFullTime()` for the dimension's default
clock, and `ClockTimeSkipEvent` was an experimental placeholder.

## Now
- `io.papermc.paper.world.WorldClock` (`Keyed`) with constants in `WorldClocks`
  (`OVERWORLD`, `THE_END`), registry `RegistryKey.WORLD_CLOCK` and keys in `WorldClockKeys`.
- `io.papermc.paper.world.Timeline` with `WorldClock clock()` and `OptionalInt periodTicks()`,
  constants in `Timelines` (`DAY`, `EARLY_GAME`, `MOON`, `VILLAGER_SCHEDULE`), registry
  `RegistryKey.TIMELINE`, keys in `TimelineKeys` and tags in `TimelineTagKeys`
  (`IN_OVERWORLD`, `IN_NETHER`, `IN_END`, `UNIVERSAL`).
- New `World` methods:
  - `@Nullable WorldClock getDefaultClock()`: the clock used by `getTime()`/`getFullTime()`; `null` for dimensions without one (for example the nether).
  - `long getFullTime(WorldClock)` / `void setFullTime(WorldClock, long)`: total ticks of a clock in this world. Setting calls `ClockTimeSkipEvent` and does nothing if it is cancelled.
  - `boolean isClockPaused(WorldClock)` / `void setClockPaused(WorldClock, boolean)`
  - `float getClockRate(WorldClock)` / `void setClockRate(WorldClock, float)`: clock ticks per game tick; must be positive.
- `ClockTimeSkipEvent#getClock()`; the event is no longer `@ApiStatus.Experimental`.
- Registry builders: `TimelineRegistryEntry.Builder` (`clock(TypedKey<WorldClock>)`,
  `periodTicks(int)`, `clearPeriodTicks()`, `addTimeMarker(Key, int, boolean)`) and an empty
  `WorldClockRegistryEntry.Builder`, with `RegistryEvents.WORLD_CLOCK` and `RegistryEvents.TIMELINE`.

Clocks are per world unless the server is configured to share them between all worlds.

## How to use
```java
World world = Bukkit.getWorld("world");
WorldClock clock = world.getDefaultClock();
if (clock != null) {
    world.setClockRate(clock, 2.0f);           // days pass twice as fast
    long ticks = world.getFullTime(clock);
}

@EventHandler
public void onSkip(ClockTimeSkipEvent event) {
    if (event.getClock().equals(WorldClocks.OVERWORLD)
            && event.getSkipReason() == ClockTimeSkipEvent.SkipReason.NIGHT_SKIP) {
        event.setCancelled(true); // keep nights from being skipped by sleeping
    }
}
```

## Migration
- `ClockTimeSkipEvent(SkipReason, long)` became `ClockTimeSkipEvent(WorldClock, SkipReason, long)`
  and `TimeSkipEvent(World, SkipReason, long)` became
  `TimeSkipEvent(World, WorldClock, SkipReason, long)`. This only matters if you construct them.
- `TimeSkipEvent` no longer declares its own `getHandlerList()`/`getHandlers()`; it uses the
  handler list of `ClockTimeSkipEvent`. Listening to `TimeSkipEvent` still only delivers
  `TimeSkipEvent` instances.
