---
title: "Convert between ticks and java.time durations with Tick"
summary: "io.papermc.paper.util.Tick is a TemporalUnit of one server tick (50 ms), so you can build Durations from ticks and count the ticks in a Duration."
version: "1.19.2"
build: 291
date: 2022-11-25
type: added
breaking: false
areas: [scheduler, misc]
classes:
  - io.papermc.paper.util.Tick
prs: [5445]
commits: ["44bb5992ce"]
---

## What changed
Bukkit APIs take ticks as `int`/`long`, while modern Java code and configs use `java.time.Duration`.
Paper adds a `TemporalUnit` for the target tick length.

## Before
Conversions were hand-written: `ticks * 50` milliseconds or `seconds * 20` ticks, scattered through
code.

## Now
`public final class io.papermc.paper.util.Tick implements TemporalUnit`:
- `static Tick tick()`: the instance (50 ms per tick)
- `static Duration of(long ticks)`: same as `Duration.of(ticks, Tick.tick())`
- `int fromDuration(Duration duration)`: whole ticks in the duration (floor), throws
  `ArithmeticException` on overflow

This is the *target* tick length, not a measurement of how long ticks actually take.

## How to use
```java
Duration cooldown = Duration.ofSeconds(30);
int ticks = Tick.tick().fromDuration(cooldown);                 // 600
Bukkit.getScheduler().runTaskLater(plugin, task, ticks);

Duration fromTicks = Tick.of(player.getFireTicks());             // ticks -> Duration
```

## Migration
In 1.19.3 (`39aef524ee`) `Tick#addTo` and `Tick#between` were fixed: they caused a
`StackOverflowError` when used through `Instant#plus(long, TemporalUnit)` or
`Instant#until(Temporal, TemporalUnit)`. Use 1.19.3 or later if you do that.
