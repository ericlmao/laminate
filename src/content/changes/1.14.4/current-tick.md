---
title: "You can now read the server's internal tick counter"
summary: "Bukkit.getCurrentTick() and Server#getCurrentTick() return the server's internal tick number, which increases by one every tick."
version: "1.14.4"
build: 225
date: 2019-10-30
type: added
breaking: false
areas: [scheduler, misc]
classes:
  - org.bukkit.Bukkit
  - org.bukkit.Server
commits: ["8d036cea01"]
---

## What changed

The server counts ticks internally. Plugins that measure intervals in ticks (cooldowns, rate
limits, "last seen" timestamps) can now use that counter instead of keeping their own.

## Before

Plugins scheduled a repeating task that incremented their own counter every tick, or used
wall-clock time, which drifts from game time when the server lags.

## Now

```java
// org.bukkit.Server
int getCurrentTick();

// org.bukkit.Bukkit
public static int getCurrentTick();
```

## How to use

```java
private final Map<UUID, Integer> lastUse = new HashMap<>();
private static final int COOLDOWN_TICKS = 40; // 2 seconds at 20 TPS

@EventHandler
public void onInteract(PlayerInteractEvent event) {
    int now = Bukkit.getCurrentTick();
    Integer last = lastUse.get(event.getPlayer().getUniqueId());
    if (last != null && now - last < COOLDOWN_TICKS) {
        event.setCancelled(true);
        return;
    }
    lastUse.put(event.getPlayer().getUniqueId(), now);
}
```
