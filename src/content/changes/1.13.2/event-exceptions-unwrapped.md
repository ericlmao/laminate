---
title: "Listener exceptions are no longer wrapped in EventException"
summary: "Paper's generated event executors rethrow the original exception from a listener instead of wrapping it, so stack traces show the real cause."
version: "1.13.2"
build: 528
date: 2019-02-23
type: changed
breaking: false
areas: [events, plugins]
classes:
  - org.bukkit.plugin.EventExecutor
  - com.destroystokyo.paper.util.SneakyThrow
prs: []
commits: ["17b58d00d8"]
---

## What changed
Paper's method-handle and ASM event executors used to catch everything a listener threw and wrap it in
`EventException`. The commit message calls this "a useless exception wrapper that ends up making stack
traces harder to read as well as the JVM cutting off the important parts". The executors now rethrow
the original `Throwable` unchanged through the new utility `com.destroystokyo.paper.util.SneakyThrow`.

## Before
Logged errors started with `org.bukkit.event.EventException` and the plugin's real exception appeared
as a nested "Caused by", often truncated.

## Now
```java
// com.destroystokyo.paper.util.SneakyThrow
public static void sneaky(Throwable exception);
```
The server still catches and logs listener exceptions; only the wrapping is gone.

## Migration
Code that expected listener failures to arrive as `EventException` now sees the original exception type.
