---
title: "Plugins can now stop endermen from teleporting away and make them teleport"
summary: "EndermanEscapeEvent reports why an enderman is escaping and can cancel it, EndermanAttackPlayerEvent controls stare aggression, and Enderman#teleportRandomly() triggers a random teleport."
version: "1.12.2"
build: 1405
date: 2018-04-30
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.EndermanEscapeEvent
  - com.destroystokyo.paper.event.entity.EndermanAttackPlayerEvent
  - org.bukkit.entity.Enderman
prs: []
commits: ["30bc4df0a9", "727f932d05", "d38e9dcf0e", "bd603371bf"]
---

## What changed
- `EndermanEscapeEvent` (cancellable, `30bc4df0a9`) fires when an enderman tries to get away.
  `getReason()` is one of `RUNAWAY` (stopped attacking and ran), `INDIRECT` (teleport after ranged
  damage), `CRITICAL_HIT`, `STARE` (the player stared at it during combat) and, since `727f932d05`,
  `DROWN` (the critical-hit case where the enderman is taking rain damage). Cancelling an escape that would have avoided damage means the
  enderman takes the damage.
- `EndermanAttackPlayerEvent` (cancellable, `bd603371bf`) fires when an enderman determines whether it
  should attack a player. It starts off cancelled if the player wears a pumpkin or is not looking at
  the enderman (the vanilla rules), so plugins can both prevent and force stare aggression.
- `Enderman#teleportRandomly()` (`d38e9dcf0e`) tries to teleport the enderman to a random nearby spot
  and returns whether it succeeded.

## Before
Arena and boss plugins that wanted endermen to stay put had to cancel `EntityTeleportEvent`, which
does not say why the teleport happens.

## Now
```java
// EndermanEscapeEvent
public Enderman getEntity();
public Reason getReason(); // RUNAWAY, INDIRECT, CRITICAL_HIT, STARE, DROWN

// EndermanAttackPlayerEvent
public Enderman getEntity();
public Player getPlayer();

// org.bukkit.entity.Enderman
boolean teleportRandomly();
```

## How to use
```java
@EventHandler
public void onEscape(EndermanEscapeEvent event) {
    if (bossIds.contains(event.getEntity().getUniqueId())
            && event.getReason() == EndermanEscapeEvent.Reason.INDIRECT) {
        event.setCancelled(true); // the boss takes arrow damage instead of dodging
    }
}

@EventHandler
public void onStare(EndermanAttackPlayerEvent event) {
    if (event.getPlayer().hasPermission("myplugin.endermanfriend")) {
        event.setCancelled(true);
    }
}
```
