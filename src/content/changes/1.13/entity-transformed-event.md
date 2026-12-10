---
title: "You can now cancel entities transforming into other entities"
summary: "EntityTransformedEvent fires when a zombie drowns, a zombie villager is cured, a villager is infected, a mooshroom is sheared or a pig is struck by lightning, and can stop the transformation."
version: "1.13"
date: 2018-07-29
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.EntityTransformedEvent
prs: [1281]
commits: ["4fa289b8ba"]
---

## What changed
`com.destroystokyo.paper.event.entity.EntityTransformedEvent` (cancellable) is fired when an entity
transforms into another entity. If it is cancelled, the entity does not transform. `getEntity()` is the
original entity and `getTransformed()` the entity it becomes.

| `TransformedReason` | When (javadoc) |
| --- | --- |
| `DROWNED` | A zombie drowns |
| `CURED` | A zombie villager is cured |
| `INFECTED` | A villager turns into a zombie villager |
| `SHEARED` | A mooshroom turns into a cow |
| `LIGHTNING` | A pig turns into a zombie pigman |

This commit (`4fa289b8ba`, PR #1281) shipped in the early 1.13 builds but is not listed in Laminate's
build data for 1.13, so no build number is given.

## Before
There was no single event for these conversions (only `PigZapEvent` and Paper's `EntityZapEvent` for
lightning).

## Now
```java
public Entity getTransformed();
public TransformedReason getReason();
public boolean isCancelled();
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onTransform(EntityTransformedEvent event) {
    if (event.getReason() == EntityTransformedEvent.TransformedReason.INFECTED
            && protectedVillagers.contains(event.getEntity().getUniqueId())) {
        event.setCancelled(true);
    }
}
```

## Migration
Upstream Bukkit later added `org.bukkit.event.entity.EntityTransformEvent`; Paper 1.13.2 made
`EntityZapEvent` extend it. Both events exist on 1.13.2.
