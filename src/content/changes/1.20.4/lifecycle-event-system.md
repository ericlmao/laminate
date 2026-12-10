---
title: "Plugins get a lifecycle event manager (foundation for commands and registry events)"
summary: "Plugin#getLifecycleManager and BootstrapContext#getLifecycleManager return a LifecycleEventManager for registering handlers of lifecycle events; 1.20.4 ships the framework only, without concrete event types yet."
version: "1.20.4"
build: 410
date: 2024-02-09
type: added
breaking: false
areas: [plugins]
classes:
  - io.papermc.paper.plugin.lifecycle.event.LifecycleEventManager
  - io.papermc.paper.plugin.lifecycle.event.LifecycleEvent
  - io.papermc.paper.plugin.lifecycle.event.LifecycleEventOwner
  - io.papermc.paper.plugin.lifecycle.event.handler.LifecycleEventHandler
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEventType
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents
  - io.papermc.paper.plugin.bootstrap.BootstrapContext
  - org.bukkit.plugin.Plugin
prs: [9629]
commits: ["934cd77da8"]
---

## What changed
Some things a plugin wants to hook into happen before the normal Bukkit event system is usable,
for example during server bootstrap or registry loading. Paper adds a separate, experimental
lifecycle event system for these. In 1.20.4 only the framework exists:
`io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents` has no event types yet. The first
type, `LifecycleEvents.COMMANDS` for Brigadier commands, arrived in 1.20.6.

## Now
- `LifecycleEventManager<Plugin> Plugin#getLifecycleManager()` (final in `JavaPlugin`).
- `LifecycleEventManager<BootstrapContext> BootstrapContext#getLifecycleManager()` for Paper
  plugin bootstrappers. Adding this abstract method to `BootstrapContext` is a binary change for
  anyone implementing that interface (only the server does).
- `LifecycleEventManager#registerEventHandler(LifecycleEventType, LifecycleEventHandler)` and
  `registerEventHandler(LifecycleEventHandlerConfiguration)`.
- `LifecycleEventType#newHandler(handler)` returns a configuration; prioritizable types return a
  `PrioritizedLifecycleEventHandlerConfiguration` with `priority(int)` and `monitor()`.
- `LifecycleEventHandler<E>#run(E event)`.
- `RegistrarEvent<R>#registrar()` and `ReloadableRegistrarEvent#cause()` (`INITIAL` or `RELOAD`) are
  the base event shapes for future registration events.

For a `JavaPlugin`, handlers can only be registered while `onEnable()` runs; registration is closed
after it returns. All types are `@ApiStatus.Experimental`.

## How to use
There is nothing to listen to in 1.20.4. The registration pattern (from the javadoc, using a type
that exists from 1.20.6 on) looks like this:
```java
@Override
public void onEnable() {
    LifecycleEventManager<Plugin> manager = this.getLifecycleManager();
    // 1.20.6+: manager.registerEventHandler(LifecycleEvents.COMMANDS, event -> { ... });
}
```
