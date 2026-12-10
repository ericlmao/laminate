---
title: "World border durations are now set in ticks"
summary: "WorldBorder#changeSize(double, long ticks) and get/setWarningTimeTicks replace the second-based setSize and warning time methods, and WorldBorderBoundsChangeEvent gains get/setDurationTicks; the old methods are deprecated for removal."
version: "1.21.11"
build: 1
date: 2025-11-26
type: changed
breaking: false
areas: [world, events]
classes:
  - org.bukkit.WorldBorder
  - io.papermc.paper.event.world.border.WorldBorderBoundsChangeEvent
prs: [13194]
commits: ["a2c9f58a8a"]
---

## What changed
Vanilla 1.21.11 measures world border transitions and warning times in ticks (the
`/worldborder` command accepts tick-based times). Paper switched the API to ticks and kept the
old methods as converting defaults.

## Before
```java
border.setSize(500, 60);                      // seconds
border.setSize(500, TimeUnit.MINUTES, 1);
border.setWarningTime(15);                    // seconds
event.setDuration(30_000);                    // milliseconds, in WorldBorderBoundsChangeEvent
```

## Now
On `WorldBorder`:
- `void changeSize(double newSize, long ticks)`: ticks between 0 and `Integer.MAX_VALUE`;
  throws `IllegalArgumentException` when out of range.
- `int getWarningTimeTicks()` / `void setWarningTimeTicks(int ticks)`.
- Deprecated for removal: `setSize(double, long seconds)`, `setSize(double, TimeUnit, long)`,
  `getWarningTime()`, `setWarningTime(int seconds)`. They convert to ticks and call the new
  methods. `setSize(double)` (instant) is unchanged.

On `WorldBorderBoundsChangeEvent`:
- `long getDurationTicks()` / `void setDurationTicks(long)`. Setting a duration changes the type
  from `INSTANT_MOVE` to `STARTED_MOVE`.
- `getDuration()` / `setDuration(long)` (milliseconds) are deprecated for removal and convert.

## How to use
```java
WorldBorder border = world.getWorldBorder();
border.changeSize(500, 20 * 60);       // shrink to 500 blocks over one minute
border.setWarningTimeTicks(20 * 15);   // warn 15 seconds before it reaches the player
```

## Migration
Multiply second values by 20 (`Tick.tick().fromDuration(Duration)` also works) and switch to the
tick methods. Times that do not fit into an `int` number of ticks now throw.
