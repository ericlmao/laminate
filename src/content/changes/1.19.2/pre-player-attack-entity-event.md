---
title: "You can now cancel a player's attack before any damage logic runs"
summary: "PrePlayerAttackEntityEvent fires when a player tries to attack an entity, before damage, sounds or knockback; cancelling it stops the attack entirely."
version: "1.19.2"
build: 265
date: 2022-11-10
type: added
breaking: false
areas: [events, players, entities]
classes:
  - io.papermc.paper.event.player.PrePlayerAttackEntityEvent
prs: [8369]
commits: ["117579c6bb"]
---

## What changed
`EntityDamageByEntityEvent` fires in the middle of the attack logic, so cancelling it still leaves
attack sounds playing. Paper adds an event that fires at the very start of a player attack, at the
point where vanilla checks whether the target can be attacked at all.

## Now
`io.papermc.paper.event.player.PrePlayerAttackEntityEvent extends PlayerEvent implements Cancellable`:
- `Entity getAttacked()`
- `boolean willAttack()`: `false` for entities that cannot be attacked at all (for example falling
  blocks). For those the event fires already cancelled and `setCancelled(false)` has no effect.

Cancelling the event prevents the attack, including its sounds. Other checks (invulnerability and so
on) can still stop an attack that this event allowed.

## How to use
```java
@EventHandler
public void onPreAttack(PrePlayerAttackEntityEvent event) {
    if (event.getAttacked() instanceof Villager && lobby.contains(event.getPlayer())) {
        event.setCancelled(true); // the attack logic, including sounds, does not run
    }
}
```
