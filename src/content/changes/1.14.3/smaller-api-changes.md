---
title: "Smaller API changes in 1.14.3"
summary: "ServerExceptionEvent is now marked asynchronous when it is fired off the main thread, and a timings export crash was fixed."
version: "1.14.3"
build: 125
date: 2019-07-08
type: fixed
breaking: false
areas: [events, misc]
classes:
  - com.destroystokyo.paper.event.server.ServerExceptionEvent
  - co.aikar.timings.TimingsExport
commits: ["0a8afdacb6", "a41d51f098"]
roundup: true
---

## Events

- `ServerExceptionEvent` now passes `!Bukkit.isPrimaryThread()` to the `Event` constructor, so it
  reports `isAsynchronous() == true` when an exception is reported from another thread. Before,
  firing it from a worker thread tripped the synchronous-event thread check added in 1.14.2.
  Listeners can run on any thread and should check `isAsynchronous()` before touching the world.
  (a41d51f098)

## Misc

- Timings export used the deprecated legacy id `EntityType#getTypeId()` as the key of its entity
  type map; it now uses the enum ordinal, the same fix 1.14 build 4 applied to tile entity types.
  (0a8afdacb6)
