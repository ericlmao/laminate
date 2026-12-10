---
title: "Mob AI interfaces: SentientNPC targets, RangedEntity attacks and hand-raised state"
summary: "SentientNPC marks every AI-driven mob and gives all of them getTarget/setTarget, RangedEntity lets plugins trigger ranged attacks, and LivingEntity reports the item being used and how long hands have been raised."
version: "1.12.2"
build: 1454
date: 2018-06-16
type: added
breaking: false
areas: [entities]
classes:
  - com.destroystokyo.paper.entity.SentientNPC
  - com.destroystokyo.paper.entity.RangedEntity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Creature
prs: []
commits: ["ed61b2982e", "89aa04f9ed", "2adb879802", "7abf2eeeac", "98555e9b90", "3d1f804a22"]
---

## What changed
- **`com.destroystokyo.paper.entity.SentientNPC`** (`ed61b2982e`, extends `LivingEntity` since
  `89aa04f9ed`): implemented by `Ambient`, `ComplexLivingEntity`, `Creature`, `Flying`, `Slime` and
  `WaterMob`, i.e. every mob with AI. Players and armor stands are not `SentientNPC`.
- **`getTarget()` / `setTarget(LivingEntity)` moved from `Creature` to `SentientNPC`** (`2adb879802`), so
  slimes, ghasts, water mobs and the ender dragon can be given or asked for a target too.
  `Creature` inherits them, so existing calls compile unchanged.
- **`com.destroystokyo.paper.entity.RangedEntity`** (`7abf2eeeac`): implemented by `Illusioner`, `Llama`,
  `Skeleton`, `Snowman`, `Witch` and `Wither`. `rangedAttack(LivingEntity, float charge)` makes the mob
  perform its ranged attack now; `setChargingAttack(boolean)` raises or lowers its arms.
- **`LivingEntity` item-use state** (`98555e9b90`): `getActiveItem()`, `getItemUseRemainingTime()`,
  `getHandRaisedTime()` and `isHandRaised()`. `RangedEntity#isChargingAttack()` is an alias for
  `isHandRaised()`.
- `Vex#getOwner()` returning a `SentientNPC` was added on 1.12.2 as well (`3d1f804a22`).

## Before
Only `Creature` had targeting, and there was no API to make a skeleton shoot or to see whether a
player is drawing a bow or eating.

## Now
```java
// com.destroystokyo.paper.entity.SentientNPC extends LivingEntity
void setTarget(LivingEntity target);
LivingEntity getTarget();

// com.destroystokyo.paper.entity.RangedEntity extends SentientNPC
void rangedAttack(LivingEntity target, float charge); // charge 0..1, how far the bow was drawn
void setChargingAttack(boolean raiseHands);
default boolean isChargingAttack();

// org.bukkit.entity.LivingEntity
ItemStack getActiveItem();      // null if nothing is being used
int getItemUseRemainingTime();
int getHandRaisedTime();
boolean isHandRaised();
```

## How to use
```java
@EventHandler
public void onDamage(EntityDamageByEntityEvent event) {
    if (event.getEntity() instanceof RangedEntity && event.getDamager() instanceof LivingEntity) {
        RangedEntity guard = (RangedEntity) event.getEntity();
        guard.setTarget((LivingEntity) event.getDamager());
        guard.rangedAttack((LivingEntity) event.getDamager(), 1.0f); // shoot back immediately
    }
}
```

## Migration
Bukkit 1.13 added `org.bukkit.entity.Mob`. Paper kept `SentientNPC` as a deprecated sub-interface of
`Mob` on 1.13 and removed it in 1.13.1, where `RangedEntity` extends `Mob` instead. See [Paper 1.13.1](/laminate/releases/1.13.1/).
