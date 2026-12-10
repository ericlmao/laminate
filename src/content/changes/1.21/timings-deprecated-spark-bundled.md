---
title: "Timings is deprecated for removal and spark is bundled with the server"
summary: "Paper now ships the spark profiler built in and marked the whole co.aikar.timings API and related Bukkit methods as deprecated for removal."
version: "1.21"
build: 100
date: 2024-07-20
type: deprecated
breaking: false
areas: [scheduler, plugins, misc]
classes:
  - co.aikar.timings.Timings
  - co.aikar.timings.Timing
  - org.bukkit.command.Command
  - org.bukkit.UnsafeValues
prs: [11093, 11126]
commits: ["681c01336b", "3a47518b4b"]
---

## What changed
Paper's Timings profiler has been superseded by spark. From build 100 the spark profiler is
bundled with Paper, and from build 106 the Timings API is deprecated for removal: the
`co.aikar.timings` classes are marked `@Deprecated(forRemoval = true)` with the note "Timings will
be removed in the future". In the same release `Command#getTimingName()`, the `Command.timings`
field and `UnsafeValues#reportTimings()` / `getTimingsServerName()` are deprecated for removal.
The Timings startup warning now recommends migrating to spark.

## Before
Plugins wrapped hot code in timings to make it show up in `/timings` reports:
```java
try (Timing timing = Timings.ofStart(plugin, "pathfinding")) {
    recalculatePaths();
}
```

## Now
The calls still work but are deprecated for removal. Profile with spark (`/spark profiler`); it
samples all threads and attributes time to plugins without code changes.

## Migration
Remove Timings calls from your plugin, or keep them only while you still support older servers.
They will stop compiling once the API is deleted.
