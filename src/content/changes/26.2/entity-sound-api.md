---
title: "Entities now expose their sound category, volume, pitch and hurt sound"
summary: "Entity#getSoundCategory(), LivingEntity#getSoundVolume(), getSoundPitch() and getHurtSound(DamageSource) let plugins play sounds the way the entity itself would, and Entity is now an Adventure Sound.Source.Provider."
version: "26.2"
build: 46
date: 2026-07-03
type: added
breaking: false
areas: [entities, sound]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.LivingEntity
prs: [13914]
commits: ["76d2669d8d"]
---

## What changed
To replay or imitate an entity's sounds (for example a custom hurt effect) a plugin needs the
category, volume and pitch vanilla would use. These are now exposed.

## Before
Only `LivingEntity#getHurtSound()`, `getDeathSound()` and similar getters existed; volume, pitch
and category had to be guessed.

## Now
- `SoundCategory Entity#getSoundCategory()`: the category the entity plays its sounds in.
- `Entity` also implements Adventure's `Sound.Source.Provider`, so an entity can be passed where
  Adventure expects a sound source.
- `float LivingEntity#getSoundVolume()` and `float LivingEntity#getSoundPitch()`. The javadoc warns
  that the pitch might not be constant across calls.
- `@Nullable Sound LivingEntity#getHurtSound(DamageSource damageSource)`: the sound the entity makes
  when damaged by that damage source, or `null` if it makes none. The existing no-argument
  `getHurtSound()` remains.

## How to use
```java
@EventHandler
public void onDamage(EntityDamageEvent event) {
    if (!(event.getEntity() instanceof LivingEntity living)) {
        return;
    }
    Sound hurt = living.getHurtSound(event.getDamageSource());
    if (hurt != null) {
        // Echo the hurt sound to a spectator
        spectator.playSound(living.getLocation(), hurt, living.getSoundCategory(),
            living.getSoundVolume(), living.getSoundPitch());
    }
}
```
