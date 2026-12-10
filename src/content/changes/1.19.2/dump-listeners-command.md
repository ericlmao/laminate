---
title: "/paper dumplisteners shows which plugin listens to an event; listeners print readable names"
summary: "A new /paper dumplisteners command lists registered listeners per event (or writes all of them to a file), and RegisteredListener gained getExecutor() and readable toString() output."
version: "1.19.2"
build: 284
date: 2022-11-23
type: added
breaking: false
areas: [events, plugins, commands]
classes:
  - org.bukkit.event.HandlerList
  - org.bukkit.plugin.RegisteredListener
  - co.aikar.timings.TimedEventExecutor
  - com.destroystokyo.paper.event.executor.MethodHandleEventExecutor
  - com.destroystokyo.paper.event.executor.StaticMethodHandleEventExecutor
prs: [8507, 8592]
commits: ["8aff07afb0", "f1583fcd74"]
---

## What changed
Debugging "who cancels this event?" used to require a profiler or reading every plugin. Paper added
an admin command and made the API objects behind it describe themselves.

## Now
- `/paper dumplisteners <event class name>` prints the listeners registered for an event, and
  `/paper dumplisteners tofile` (`f1583fcd74`, build 296) writes every event's listeners to a file.
  Since build 296 each line also shows, on hover, the priority, listener, executor and whether it
  ignores cancelled events.
  To find event types, `HandlerList` now records the class name of every event that creates a handler
  list.
- `EventExecutor RegisteredListener#getExecutor()`: the executor for a registration.
- `RegisteredListener`, `TimedEventExecutor`, `MethodHandleEventExecutor` and
  `StaticMethodHandleEventExecutor` override `toString()`, so the executor and the listener method
  show up in a readable form.

## How to use
```java
for (RegisteredListener registration : PlayerJoinEvent.getHandlerList().getRegisteredListeners()) {
    getLogger().info(registration.getPlugin().getName() + " " + registration.getPriority()
            + " -> " + registration.getExecutor());
}
```
