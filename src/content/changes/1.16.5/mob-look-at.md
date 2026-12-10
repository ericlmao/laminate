---
title: "You can now make a mob look at a location or entity"
summary: "Mob#lookAt(...) points a mob's head at a Location, Entity or coordinates, optionally with a head rotation speed and max pitch; getHeadRotationSpeed() and getMaxHeadPitch() return the defaults."
version: "1.16.5"
build: 716
date: 2021-05-23
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Mob
prs: [5633]
commits: ["68c67e6800"]
---

## What changed

Vanilla mobs turn their heads through a look controller. Paper exposes it, which is mainly useful
inside custom goals from the Mob Goal API.

## Now

```java
// org.bukkit.entity.Mob
void lookAt(@NotNull Location location);
void lookAt(@NotNull Location location, float headRotationSpeed, float maxHeadPitch);
void lookAt(@NotNull Entity entity);   // a LivingEntity is looked at at eye height
void lookAt(@NotNull Entity entity, float headRotationSpeed, float maxHeadPitch);
void lookAt(double x, double y, double z);
void lookAt(double x, double y, double z, float headRotationSpeed, float maxHeadPitch);
int getHeadRotationSpeed();
int getMaxHeadPitch();
```

Vanilla's look controller only holds a target briefly, so call it repeatedly (for example from
`Goal#tick()`) to keep the mob looking.

## How to use

```java
@Override
public void tick() { // in a Goal<Villager>
    villager.lookAt(customer);
}
```
