---
title: "Zombies can now be drowned, have their arms raised and burn control toggled"
summary: "Zombie#isDrowning, startDrowning, stopDrowning, setArmsRaised and setShouldBurnInDay expose drowned conversion and daylight burning."
version: "1.13.2"
build: 463
date: 2018-11-25
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Zombie
prs: [1547]
commits: ["3aa59b3c99"]
---

## What changed
New `Zombie` methods:

- `isDrowning()`: `true` once the drowned conversion has begun.
- `startDrowning(int drownedConversionTime)` / `stopDrowning()`: start or stop the conversion into a drowned.
- `setArmsRaised(boolean)` / `isArmsRaised()`.
- `shouldBurnInDay()` / `setShouldBurnInDay(boolean)`.

## Before
Sun-proof zombies needed a helmet or NMS; drowned conversion could not be triggered or stopped.

## Now
```java
boolean isDrowning();
void startDrowning(int drownedConversionTime);
void stopDrowning();
void setArmsRaised(boolean raised);
boolean isArmsRaised();
boolean shouldBurnInDay();
void setShouldBurnInDay(boolean shouldBurnInDay);
```

## How to use
```java
Zombie guard = world.spawn(location, Zombie.class);
guard.setShouldBurnInDay(false);
guard.setArmsRaised(true);
```
