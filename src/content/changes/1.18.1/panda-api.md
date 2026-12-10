---
title: "Pandas expose sneezing, rolling, sitting, lying on their back and eating"
summary: "Panda gained getters and setters for its animation states and timers, and now implements Sittable; setIsSitting is deprecated for removal."
version: "1.18.1"
build: 156
date: 2022-01-17
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Panda
  - org.bukkit.entity.Sittable
prs: [7061, 7414]
commits: ["6d67504ab5", "2c8d48c555"]
---

## What changed
`org.bukkit.entity.Panda` only exposed its main and hidden genes. #7061 adds its behaviour state:

```java
void setSneezeTicks(int ticks);   int getSneezeTicks();
void setSneezing(boolean sneeze); boolean isSneezing();
void setEatingTicks(int ticks);   int getEatingTicks();
void setUnhappyTicks(int ticks);  int getUnhappyTicks();
void setRolling(boolean rolling); boolean isRolling();
void setIsOnBack(boolean onBack); boolean isOnBack();
void setSitting(boolean sitting); boolean isSitting();
```

#7414 then made `Panda` extend `Sittable`, so code that handles sitting cats, wolves and parrots
through `Sittable` also covers pandas. The original `setIsSitting(boolean)` setter is now a default
method that calls `setSitting` and is `@Deprecated(forRemoval = true)`.

## Before
Making a panda sit or sneeze required NMS.

## How to use
```java
Panda panda = world.spawn(location, Panda.class);
panda.setSitting(true);
panda.setEatingTicks(200);

if (entity instanceof Sittable sittable) {
    sittable.setSitting(false); // works for pandas too
}
```

## Migration
Replace `setIsSitting(boolean)` with `setSitting(boolean)`.
