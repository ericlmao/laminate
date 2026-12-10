---
title: "PotionEffect exposes the hidden effect that resumes after it ends"
summary: "PotionEffect#getHiddenPotionEffect returns the weaker or shorter effect of the same type that the game keeps underneath a stronger one and restores when it runs out."
version: "1.20.4"
build: 359
date: 2023-12-29
type: added
breaking: false
areas: [potions, entities]
classes:
  - org.bukkit.potion.PotionEffect
  - org.bukkit.entity.LivingEntity
prs: [9910]
commits: ["2951732742"]
---

## What changed
When an entity with Speed I for 8 minutes drinks Speed II for 1 minute, vanilla keeps the Speed I
effect hidden under Speed II and restores it afterwards. The API dropped that hidden effect. Paper
now reads it and keeps it in serialization.

## Before
`LivingEntity#getPotionEffect(type)` only showed the active Speed II. After it ran out, plugins were
surprised by Speed I reappearing.

## Now
- `PotionEffect PotionEffect#getHiddenPotionEffect()`: the effect that becomes active when this one
  ends, or null. It only applies to effects read from living entities.
- The hidden effect is part of `equals`, `hashCode` and `serialize()` (key `hidden_effect`).
- `LivingEntity#addPotionEffect` ignores the hidden effect of the effect you pass in.
- The constructor taking a hidden effect is internal.

## How to use
```java
PotionEffect speed = player.getPotionEffect(PotionEffectType.SPEED);
if (speed != null && speed.getHiddenPotionEffect() != null) {
    PotionEffect after = speed.getHiddenPotionEffect();
    player.sendMessage("Afterwards: Speed " + (after.getAmplifier() + 1) + " for " + after.getDuration() / 20 + "s");
}
```
