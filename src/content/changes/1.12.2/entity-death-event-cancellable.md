---
title: "EntityDeathEvent is now cancellable and controls the death sound"
summary: "Cancelling EntityDeathEvent revives the entity with a configurable health, and the death sound, category, volume and pitch can be changed or muted."
version: "1.12.2"
build: 1556
date: 2018-09-08
type: changed
breaking: false
areas: [entities, events, sound]
classes:
  - org.bukkit.event.entity.EntityDeathEvent
prs: [1362]
commits: ["4e30b91d4e", "69c8e71723"]
---

## What changed
`EntityDeathEvent` (and so `PlayerDeathEvent`) implements `Cancellable`. When cancelled, the entity
does not die and is revived with `getReviveHealth()`, which defaults to its max health. The event also
exposes the death sound so plugins can change or silence it.

`69c8e71723` allows a revive health of `0` when the entity's max health is `0`.

## Before
To prevent a death, plugins had to catch the fatal `EntityDamageEvent` and work out whether the damage
would kill.

## Now
```java
public boolean isCancelled();
public void setCancelled(boolean cancel);
public double getReviveHealth();
public void setReviveHealth(double reviveHealth); // 0 < health <= max health, else IllegalArgumentException
public boolean shouldPlayDeathSound();            // false if the entity is silent
public void setShouldPlayDeathSound(boolean playDeathSound);
public Sound getDeathSound();
public void setDeathSound(Sound sound);
public SoundCategory getDeathSoundCategory();
public void setDeathSoundCategory(SoundCategory soundCategory);
public float getDeathSoundVolume();
public void setDeathSoundVolume(float volume);
public float getDeathSoundPitch();
public void setDeathSoundPitch(float pitch);
```
A cancelled event does not play the death sound.

## How to use
```java
@EventHandler
public void onDeath(EntityDeathEvent event) {
    if (event.getEntity() instanceof Player && hasTotemPerk((Player) event.getEntity())) {
        event.setCancelled(true);
        event.setReviveHealth(4.0);
    }
}
```

## Migration
Listeners that assume a death always happens after `EntityDeathEvent` should check `isCancelled()`
(or use `ignoreCancelled = true`).
