---
title: "You can now read and reset a player's attack cooldown"
summary: "Player#getCooldownPeriod, getCooledAttackStrength(float) and resetCooldown expose the 1.9+ attack charge."
version: "1.13.1"
build: 287
date: 2018-09-23
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [1412]
commits: ["df72ca1321"]
---

## What changed
Three methods on `Player` expose the attack charge meter:

- `getCooldownPeriod()`: how many ticks the current cooldown lasts.
- `getCooledAttackStrength(float adjustTicks)`: the fraction of attack power available (0 to 1), with
  `adjustTicks` added to the counter for the calculation.
- `resetCooldown()`: sets the counter back to 0, starting the cooldown over.

On the 1.13.2 line an upstream update (`0976d52bbd`, March 2019) lost the patch, and
`c5ef31cb0d` restored it four days later (build 573); see [Paper 1.13.2](/laminate/releases/1.13.2/).

## Before
Combat plugins read the attack strength through NMS to scale custom damage or block spam clicking.

## Now
```java
float getCooldownPeriod();
float getCooledAttackStrength(float adjustTicks);
void resetCooldown();
```

## How to use
```java
@EventHandler
public void onHit(EntityDamageByEntityEvent event) {
    if (event.getDamager() instanceof Player) {
        Player player = (Player) event.getDamager();
        float charge = player.getCooledAttackStrength(0f);
        if (charge < 0.9f) {
            event.setCancelled(true); // only fully charged hits count in this arena
        }
    }
}
```
