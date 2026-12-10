---
title: "More mob animation and behaviour states are exposed"
summary: "Endermen, polar bears, raiders, tridents, turtles, bees, piglins, vexes, wolves and ghasts gained getters and setters for states such as screaming, standing, celebrating, rolling, charging and limited lifetime."
version: "1.18.2"
build: 234
date: 2022-03-06
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Enderman
  - org.bukkit.entity.PolarBear
  - org.bukkit.entity.Raider
  - org.bukkit.entity.Trident
  - org.bukkit.entity.Turtle
  - org.bukkit.entity.Bee
  - org.bukkit.entity.Piglin
  - org.bukkit.entity.Vex
  - org.bukkit.entity.Wolf
  - org.bukkit.entity.Ghast
prs: [7554, 7564, 7592]
commits: ["c34fb0942a", "d714682f8f", "a686ff5670"]
---

## What changed
Three PRs exposed mob state that previously needed NMS:

**Ghast** (#7554)
```java
boolean isCharging();            void setCharging(boolean charging);   // client charging animation
int getExplosionPower();         void setExplosionPower(int power);   // 0..127, fireball power
```

**#7564**
```java
// Enderman
boolean isScreaming();           void setScreaming(boolean screaming);
boolean hasBeenStaredAt();       void setHasBeenStaredAt(boolean staredAt); // players hear the ambient sound
// PolarBear
boolean isStanding();            void setStanding(boolean standing);
// Raider
boolean isCelebrating();         void setCelebrating(boolean celebrating);  // raid victory animation
// Trident (independent of the item's enchantments)
boolean hasGlint();              void setGlint(boolean glint);
int getLoyaltyLevel();           void setLoyaltyLevel(int level);           // 0..127
// Turtle
boolean isLayingEgg();
```

**#7592**
```java
// Bee
void setRollingOverride(TriState rolling); TriState getRollingOverride(); boolean isRolling();
// Piglin (works with any held item)
void setChargingCrossbow(boolean charging); boolean isChargingCrossbow();
// Vex
boolean hasLimitedLifetime();    void setLimitedLifetime(boolean limited);
int getLimitedLifetimeTicks();   void setLimitedLifetimeTicks(int ticks);
// Wolf
void setInterested(boolean interested); boolean isInterested();
```
For vexes, "limited lifetime" means the vex starts taking damage once its remaining ticks reach 0.

## Before
Each of these required reflection or NMS.

## How to use
```java
// A summoned vex that never expires
Vex vex = world.spawn(location, Vex.class);
vex.setLimitedLifetime(false);

// A ghast boss with stronger fireballs
ghast.setExplosionPower(4);

// Make a trident look enchanted and return to its thrower
trident.setGlint(true);
trident.setLoyaltyLevel(3);
```
