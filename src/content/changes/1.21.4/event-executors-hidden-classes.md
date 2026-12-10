---
title: "Event handlers are now invoked through hidden classes; the ASM executor classes were removed"
summary: "EventExecutor.create now builds a JVM hidden class around a MethodHandle for each @EventHandler. The internal com.destroystokyo.paper.event.executor classes (ASM generator, ClassDefiner, MethodHandleEventExecutor, ...) and EventExecutor.eventExecutorMap were removed."
version: "1.21.4"
build: 65
date: 2024-12-28
type: removed
breaking: true
areas: [events, plugins]
classes:
  - org.bukkit.plugin.EventExecutor
  - io.papermc.paper.event.executor.EventExecutorFactory
  - com.destroystokyo.paper.event.executor.MethodHandleEventExecutor
  - com.destroystokyo.paper.event.executor.StaticMethodHandleEventExecutor
  - com.destroystokyo.paper.event.executor.asm.ASMEventExecutorGenerator
  - com.destroystokyo.paper.event.executor.asm.ClassDefiner
  - com.destroystokyo.paper.event.executor.asm.SafeClassDefiner
prs: [11848]
commits: ["287eb52fa4", "887f3f74d1"]
---

## What changed
For each `@EventHandler` method, Paper creates an `EventExecutor`. It used to generate a class with
ASM for public methods and fall back to method handles for static or non-public ones, caching the
generated classes per method in `EventExecutor.eventExecutorMap`. Now every executor is a JVM hidden
class defined from a template and bound to a `MethodHandle` for the handler. Hidden classes can be
unloaded with their plugin without extra bookkeeping, and the static method handle lets the JVM
optimise the call. ASM is no longer a dependency of `paper-api`.

## Before
Internal classes in `com.destroystokyo.paper.event.executor` (`MethodHandleEventExecutor`,
`StaticMethodHandleEventExecutor`) and `...executor.asm` (`ASMEventExecutorGenerator`,
`ClassDefiner`, `SafeClassDefiner`), all marked `@ApiStatus.Internal`, plus the public field
`EventExecutor.eventExecutorMap`.

## Now
- `EventExecutor.create(Method, Class<? extends Event>)` is unchanged for callers and delegates to
  the internal `io.papermc.paper.event.executor.EventExecutorFactory`.
- The classes and the field listed above are gone.
- If the handler method cannot be made accessible (`Method#trySetAccessible()` fails),
  `create` throws an `AssertionError` naming the plugin. Handlers returning a non-void type still
  only log a warning.
- A new hidden class is defined each time a method is registered, rather than one per method.

## Migration
Plugins that register listeners normally, or call `EventExecutor.create`, need no changes. Plugins
or libraries that referenced the removed internal classes or `eventExecutorMap` must stop doing so.
