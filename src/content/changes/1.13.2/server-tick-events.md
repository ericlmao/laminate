---
title: "Plugins can now hook the start and end of every server tick"
summary: "ServerTickStartEvent and ServerTickEndEvent fire around each tick, with the tick number, tick duration and remaining time budget, and Bukkit.getCurrentTick() exposes the tick counter."
version: "1.13.2"
build: 590
date: 2019-03-28
type: added
breaking: false
areas: [scheduler, events]
classes:
  - com.destroystokyo.paper.event.server.ServerTickStartEvent
  - com.destroystokyo.paper.event.server.ServerTickEndEvent
  - org.bukkit.Bukkit
  - org.bukkit.Server
prs: []
commits: ["8f25112b93", "e38aa244d4"]
---

## What changed
- `ServerTickStartEvent` (`8f25112b93`): fired at the start of a tick, with `getTickNumber()` (first tick = 1).
- `ServerTickEndEvent`: fired when the server has finished ticking the main loop. `getTickDuration()`
  is how long the tick took in milliseconds; `getTimeRemaining()` is the nanoseconds left before the
  next tick should start, recomputed on every call. A negative value means the tick ran over budget.
- `Bukkit.getCurrentTick()` / `Server#getCurrentTick()` (`e38aa244d4`, build 652) return the internal
  tick counter.

## Before
Plugins scheduled a repeating task with period 1 and measured time themselves, without knowing where in
the tick it ran or how much time was left.

## Now
```java
// ServerTickEndEvent
public int getTickNumber();
public double getTickDuration();   // milliseconds
public long getTimeRemaining();    // nanoseconds, live

// org.bukkit.Bukkit
public static int getCurrentTick();
```

## How to use
```java
@EventHandler
public void onTickEnd(ServerTickEndEvent event) {
    // Spend leftover tick time on queued work, keeping a 5 ms safety margin
    while (!workQueue.isEmpty() && event.getTimeRemaining() > TimeUnit.MILLISECONDS.toNanos(5)) {
        workQueue.poll().run();
    }
}
```
