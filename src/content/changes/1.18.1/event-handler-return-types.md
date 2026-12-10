---
title: "Event handlers that return a value now log a warning"
summary: "Registering an @EventHandler method with a non-void return type logs a warning naming the plugin; Paper's ASM executor also correctly discards long and double return values."
version: "1.18.1"
build: 161
date: 2022-01-18
type: changed
breaking: false
areas: [events, plugins]
classes:
  - org.bukkit.plugin.EventExecutor
  - com.destroystokyo.paper.event.executor.asm.ASMEventExecutorGenerator
prs: [7372, 7317]
commits: ["7c3893c0c4", "feb72b8ae1"]
---

## What changed
Event handler methods are supposed to return `void`. When `EventExecutor.create(Method, Class)` sees a
handler with another return type it now logs:

> @EventHandler method com.example.MyListener#onJoin returns non-void type boolean. This is unsupported
> behavior and will no longer work in a future version of Paper. This should be reported to the
> developers of MyPlugin v1.0 (Author)

(#7372). The PR states the aim is to make clear this is unsupported, and that future issues around it
will be considered invalid.

Separately, Paper's generated ASM executors popped the return value with a single `pop`, which is
wrong for `long` and `double` (two stack slots). They now emit `pop2` for those types (#7317, fixes
#7311).

## Before
```java
@EventHandler
public boolean onJoin(PlayerJoinEvent event) { // compiled and ran silently
    return event.getPlayer().hasPlayedBefore();
}
```

## Now
The handler still runs, with a warning in the console at registration.

## Migration
Make every `@EventHandler` method return `void`.
