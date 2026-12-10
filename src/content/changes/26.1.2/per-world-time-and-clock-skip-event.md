---
title: "Per-world time is back; TimeSkipEvent now extends the new ClockTimeSkipEvent"
summary: "26.1.2 restores separate time per world and per player on top of Minecraft's world clocks, adds ClockTimeSkipEvent for when the time command changes all worlds, and makes TimeSkipEvent a subclass of it (no longer a WorldEvent)."
version: "26.1.2"
build: 44
date: 2026-04-26
type: changed
breaking: true
areas: [world, events, config]
classes:
  - org.bukkit.event.world.TimeSkipEvent
  - org.bukkit.event.world.ClockTimeSkipEvent
  - org.bukkit.World
prs: [13814]
commits: ["a64ea13e8e"]
---

## What changed
Minecraft 26.1 moved the day cycle into "world clocks" stored in a synchronized registry, which in
26.1.1 meant all overworld-type worlds shared one clock. 26.1.2 makes the clock managers per world
again, so each world (and per-player time from `Player#setPlayerTime`) works independently as it did
before 26.1.

For the case where the `/time` command should change every world, there is a new global
configuration option and a new event:

- `paper-global.yml`: `time.affects-all-worlds` (default `false`) replaces the removed
  `commands.time-command-affects-all-worlds`.
- When it is `true`, `/time` fires a `ClockTimeSkipEvent` (no world). When it is `false`, `/time`
  fires a `TimeSkipEvent` for the world of the command source.

## Before
```java
public class TimeSkipEvent extends WorldEvent implements Cancellable {
    public SkipReason getSkipReason();      // TimeSkipEvent.SkipReason
    public long getSkipAmount();
    public void setSkipAmount(long);
}
```
`World#setFullTime(long)` was deprecated in 26.1.1.

## Now
- `org.bukkit.event.world.ClockTimeSkipEvent` (new, `@ApiStatus.Experimental`, cancellable, extends
  `Event`): `getSkipReason()`, `getSkipAmount()`, `setSkipAmount(long)`. The nested enum
  `ClockTimeSkipEvent.SkipReason` has `COMMAND`, `CUSTOM`, `NIGHT_SKIP`.
- `TimeSkipEvent` now extends `ClockTimeSkipEvent` and adds `World getWorld()`. It is no longer a
  `WorldEvent`. The enum `TimeSkipEvent.SkipReason` was removed; the same constants are on
  `ClockTimeSkipEvent.SkipReason`.
- The two events have separate handler lists: a listener for `ClockTimeSkipEvent` is not called for
  `TimeSkipEvent` and vice versa.
- `World#setFullTime(long)` is no longer deprecated.

## How to use
```java
@EventHandler
public void onTimeSkip(TimeSkipEvent event) {
    if (event.getSkipReason() == ClockTimeSkipEvent.SkipReason.NIGHT_SKIP
            && event.getWorld().getKey().equals(NamespacedKey.minecraft("overworld"))) {
        event.setCancelled(true); // keep the night in the main world
    }
}

// Fired by /time when time.affects-all-worlds is true
@EventHandler
public void onGlobalTimeSkip(ClockTimeSkipEvent event) {
    getLogger().info("Global time skip by " + event.getSkipAmount() + " ticks");
}
```

## Migration
- Source that uses `TimeSkipEvent.SkipReason.X` still compiles (the nested type is inherited from
  `ClockTimeSkipEvent`), but plugins compiled against the old class reference
  `TimeSkipEvent$SkipReason` and fail with `NoClassDefFoundError`. Recompile against 26.1.2.
- Code that treats `TimeSkipEvent` as a `WorldEvent` (for example a generic `WorldEvent` handler
  that casts) must call `TimeSkipEvent#getWorld()` instead.
- If your server enables `time.affects-all-worlds`, listen to `ClockTimeSkipEvent` to see `/time`
  changes.
