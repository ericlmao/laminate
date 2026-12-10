---
title: "Potion effect types expose their category, attribute modifiers and a registry"
summary: "PotionEffectType gained getEffectCategory() (beneficial, harmful, neutral), getEffectAttributes() and getAttributeModifierAmount(), implements Translatable, and is available as Registry.POTION_EFFECT_TYPE."
version: "1.18.1"
build: 174
date: 2022-01-23
type: added
breaking: false
areas: [potions, registry, text]
classes:
  - org.bukkit.potion.PotionEffectType
  - org.bukkit.potion.PotionEffectType.Category
  - org.bukkit.potion.PotionEffectTypeWrapper
  - org.bukkit.Registry
prs: [5737]
commits: ["7978121c7c"]
---

## What changed
`org.bukkit.potion.PotionEffectType` gained the data vanilla keeps for each effect:

```java
public abstract Map<Attribute, AttributeModifier> getEffectAttributes();   // immutable
public abstract double getAttributeModifierAmount(Attribute attribute, int effectAmplifier);
public abstract PotionEffectType.Category getEffectCategory();
public String translationKey();   // implements Adventure Translatable

public enum Category {
    BENEFICIAL, HARMFUL, NEUTRAL;
    public TextColor getColor();  // blue for BENEFICIAL and NEUTRAL, red for HARMFUL
}
```
`getAttributeModifierAmount` takes a 0-based amplifier and throws `IllegalArgumentException` if the
attribute is not in `getEffectAttributes()`. `PotionEffectTypeWrapper` forwards all of them.

`Registry.POTION_EFFECT_TYPE` was added, backed by `PotionEffectType.getByKey` and `values()`.

## Before
Telling good effects from bad ones meant hard-coding a list.

## How to use
```java
// Clear only harmful effects
for (PotionEffect effect : player.getActivePotionEffects()) {
    if (effect.getType().getEffectCategory() == PotionEffectType.Category.HARMFUL) {
        player.removePotionEffect(effect.getType());
    }
}

// How much speed does Speed II add?
double amount = PotionEffectType.SPEED.getAttributeModifierAmount(Attribute.GENERIC_MOVEMENT_SPEED, 1);
```
