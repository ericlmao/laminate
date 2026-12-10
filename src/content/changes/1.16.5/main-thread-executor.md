---
title: "BukkitScheduler now offers an Executor for the main thread"
summary: "BukkitScheduler#getMainThreadExecutor(Plugin) returns a java.util.concurrent.Executor that runs tasks on the next server tick, for use with CompletableFuture and other executor-based APIs."
version: "1.16.5"
build: 456
date: 2021-01-30
type: added
breaking: false
areas: [scheduler]
classes:
  - org.bukkit.scheduler.BukkitScheduler
commits: ["8f5d9effd5"]
---

## What changed

Async code often ends with "now do this on the main thread". With `CompletableFuture` that needs an
`Executor`, which plugins wrote by hand.

## Before

```java
Executor main = task -> Bukkit.getScheduler().runTask(plugin, task);
```

## Now

```java
// org.bukkit.scheduler.BukkitScheduler
@NotNull Executor getMainThreadExecutor(@NotNull Plugin plugin);
```

Tasks run on the next server tick.

## How to use

```java
Executor main = Bukkit.getScheduler().getMainThreadExecutor(plugin);
CompletableFuture
    .supplyAsync(() -> database.loadHome(player.getUniqueId()))
    .thenAcceptAsync(home -> player.teleport(home), main);
```
