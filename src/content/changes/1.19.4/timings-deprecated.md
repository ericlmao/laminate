---
title: "Timings is deprecated for removal; the server recommends spark"
summary: "All public co.aikar.timings and co.aikar.util classes are deprecated for removal, the server warns when Timings is enabled or a plugin creates its own Timing, and Timings.deprecationMessage() returns that warning as a Component."
version: "1.19.4"
build: 476
date: 2023-03-28
type: deprecated
breaking: false
areas: [plugins, misc]
classes:
  - co.aikar.timings.Timings
  - co.aikar.timings.Timing
  - co.aikar.timings.TimingsManager
  - co.aikar.timings.TimedEventExecutor
  - co.aikar.timings.TimingHistory
  - co.aikar.timings.TimingsCommand
  - co.aikar.timings.TimingsReportListener
  - co.aikar.timings.FullServerTickHandler
  - co.aikar.timings.NullTimingHandler
  - co.aikar.util.Counter
  - co.aikar.util.JSONUtil
  - co.aikar.util.LoadingIntMap
  - co.aikar.util.LoadingMap
  - co.aikar.util.MRUMapCache
prs: [8949]
commits: ["9940019ff8", "32875b429a", "a13759afcc", "cbcdfd03e7"]
---

## What changed
Paper announced that the Timings profiler will be removed and that the
[spark](https://spark.lucko.me/) profiler is the replacement (issue #8948). In 1.19.4 the API side
of that started.

## Now
- Every public class in `co.aikar.timings` and `co.aikar.util` is `@Deprecated(forRemoval = true)`,
  with the note "Timings will likely be replaced with Spark in the future". That is 14 classes,
  including `Timings`, `Timing`, `TimingsManager` and `TimedEventExecutor`.
- When Timings is enabled the server logs, once: "The timings profiler has been enabled but has
  been scheduled for removal from Paper in the future. We recommend installing the spark profiler
  as a replacement" (`32875b429a`).
- When a plugin creates a `Timing` (for example with `Timings.of(plugin, name)`), the server logs a
  warning naming the plugin and asking to report it to the authors.
- `static Component Timings.deprecationMessage()` (`a13759afcc`, links made clickable in
  `cbcdfd03e7`) returns the warning as a component.

## Migration
Remove your own `Timing` usage (`Timings.of(...)`, `startTiming()` / `stopTiming()`); it now
produces a console warning. Use spark for profiling. Plugins that never touch `co.aikar.timings`
need no changes.
