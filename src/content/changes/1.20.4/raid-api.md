---
title: "Raids have ids, boss bars and persistent data"
summary: "Raid#getId, getBossBar and PersistentDataHolder support, plus World#getRaid(int), let plugins identify a raid, edit its boss bar and store data on it."
version: "1.20.4"
build: 493
date: 2024-04-20
type: added
breaking: true
areas: [world, persistence]
classes:
  - org.bukkit.Raid
  - org.bukkit.World
prs: [7537]
commits: ["a6b6ecdd22"]
---

## What changed
Raids are saved by the game with a numeric id. Paper exposes the id, the raid's boss bar, and a
persistent data container on the raid.

## Before
A `Raid` could only be found with `World#locateNearestRaid` or from raid events, and there was no
place to store plugin data that survives a restart.

## Now
- `int Raid#getId()`.
- `BossBar Raid#getBossBar()`: the raid's boss bar, as a Bukkit `BossBar`.
- `Raid extends PersistentDataHolder`: `getPersistentDataContainer()` is saved with the raid.
- `Raid World#getRaid(int id)`: look a raid up by id, or null.

`Raid` is an interface the server implements, so adding abstract methods is reported as a binary
break; it only affects code that implements `Raid` itself.

## How to use
```java
@EventHandler
public void onTrigger(RaidTriggerEvent event) {
    Raid raid = event.getRaid();
    raid.getBossBar().setTitle("Village under attack!");
    raid.getPersistentDataContainer().set(new NamespacedKey(plugin, "started_by"),
            PersistentDataType.STRING, event.getPlayer().getUniqueId().toString());
}
```
