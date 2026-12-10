---
title: "Control fish schools: make fish follow a leader and read school size"
summary: "Cod, Salmon and TropicalFish now implement SchoolableFish with startFollowing, stopFollowing, getSchoolSize, getMaxSchoolSize and getSchoolLeader."
version: "1.19.2"
build: 294
date: 2022-11-26
type: added
breaking: false
areas: [entities]
classes:
  - io.papermc.paper.entity.SchoolableFish
  - org.bukkit.entity.Cod
  - org.bukkit.entity.Salmon
  - org.bukkit.entity.TropicalFish
  - com.destroystokyo.paper.entity.ai.VanillaGoal
prs: [7089]
commits: ["f59c802697"]
---

## What changed
Vanilla cod, salmon and tropical fish swim in schools that follow a leader. Paper exposes that
behaviour through a new interface, `io.papermc.paper.entity.SchoolableFish extends Fish`, which
`Cod`, `Salmon` and `TropicalFish` now extend.

## Now
- `void startFollowing(SchoolableFish leader)`
- `void stopFollowing()`
- `int getSchoolSize()`: how many fish follow this one
- `int getMaxSchoolSize()`: how many fish can follow it naturally
- `SchoolableFish getSchoolLeader()`: the fish this one follows, or `null`

`VanillaGoal.FOLLOW_FLOCK_LEADER` is now typed `GoalKey<SchoolableFish>` (was `GoalKey<Fish>`).

## How to use
```java
// Make all nearby cod follow one leader.
Cod leader = world.spawn(location, Cod.class);
for (Cod cod : location.getNearbyEntitiesByType(Cod.class, 8)) {
    if (cod != leader) cod.startFollowing(leader);
}
```

## Migration
Code that stored `VanillaGoal.FOLLOW_FLOCK_LEADER` in a `GoalKey<Fish>` variable must use
`GoalKey<SchoolableFish>`. The API diff marks `Cod`, `Salmon` and `TropicalFish` as breaking only
because they gained abstract methods; that matters to code implementing those interfaces.
