---
title: "You can now set which player killed a living entity"
summary: "LivingEntity#setKiller(Player) sets the player that LivingEntity#getKiller() reports, so plugins can attribute kills they cause to a player."
version: "1.12.1"
build: 1195
date: 2017-08-24
type: added
breaking: false
areas: [entities, players]
classes:
  - org.bukkit.entity.LivingEntity
prs: []
commits: ["75cb198fd2"]
---

## What changed
Bukkit had `LivingEntity#getKiller()` but no setter. Paper adds `setKiller(@Nullable Player)`, so a
plugin that deals damage on behalf of a player (custom weapons, abilities, traps) can attribute the
kill to that player.

## Before
Bukkit only offered `getKiller()`. To credit a player, plugins had to damage the entity with the player
as the source (`damage(double, Entity)`) or set the last attacker through NMS.

## Now
```java
public void setKiller(@Nullable Player killer);
```
Passing `null` clears the killer.

## How to use
```java
public void smite(Player caster, LivingEntity target) {
    target.setKiller(caster);
    target.damage(1000.0);
}

@EventHandler
public void onDeath(EntityDeathEvent event) {
    Player killer = event.getEntity().getKiller(); // the caster set above
}
```
