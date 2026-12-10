---
title: "Damage events now tell you whether the hit was critical"
summary: "EntityDamageByEntityEvent#isCritical() is true for player critical hits and critical arrows; the old constructors are deprecated in favour of one with a critical flag."
version: "1.17.1"
build: 345
date: 2021-10-20
type: added
breaking: false
areas: [events, entities]
classes:
  - org.bukkit.event.entity.EntityDamageByEntityEvent
prs: [6275]
commits: ["bb397ba74c"]
---

## What changed
`EntityDamageByEntityEvent` gained `isCritical()`. The javadoc says a hit is critical when the
attacking player met vanilla's critical-hit conditions, and arrows can
also produce a critical hit when `AbstractArrow#isCritical()` is true.

## Before
Plugins had to re-implement vanilla's critical-hit checks to guess whether a hit was critical.

## Now
```java
public boolean isCritical();
public EntityDamageByEntityEvent(Entity damager, Entity damagee, DamageCause cause,
        Map<DamageModifier, Double> modifiers, Map<DamageModifier, ? extends com.google.common.base.Function<? super Double, Double>> modifierFunctions,
        boolean critical);
```
The two existing constructors are deprecated; the one with modifiers forwards `critical = false`.

## How to use
```java
@EventHandler
public void onHit(EntityDamageByEntityEvent event) {
    if (event.isCritical() && event.getDamager() instanceof Player player) {
        player.playSound(player.getLocation(), Sound.ENTITY_PLAYER_ATTACK_CRIT, 1f, 1.2f);
    }
}
```

## Migration
Plugins that construct `EntityDamageByEntityEvent` themselves should use the new constructor.
