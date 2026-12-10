---
title: "Riptide launches can be cancelled, and trident spin attacks have their own event"
summary: "PlayerRiptideEvent is now cancellable, and the new EntityAttemptSpinAttackEvent fires when a riptiding entity is about to hit another entity, so the hit can be cancelled."
version: "1.21.8"
build: 49
date: 2025-08-23
type: added
breaking: false
areas: [players, entities, events]
classes:
  - org.bukkit.event.player.PlayerRiptideEvent
  - io.papermc.paper.event.entity.EntityAttemptSpinAttackEvent
prs: [12996]
commits: ["614e9acfca"]
---

## What changed
`PlayerRiptideEvent` was informational only: a plugin could see a player launch with a riptide
trident but not stop it. The automatic spin attack that hits entities along the way had no event.

## Now
- `PlayerRiptideEvent implements Cancellable`. Cancelling it stops the riptide launch.
- `io.papermc.paper.event.entity.EntityAttemptSpinAttackEvent` (cancellable): `getEntity()` is
  the spinning `LivingEntity`, `getTarget()` the entity about to be hit. Cancelling prevents the
  attack on the server. The client runs its own collision check, so the attacker still bounces
  off the target on their screen.

## How to use
```java
@EventHandler
public void onRiptide(PlayerRiptideEvent event) {
    if (event.getPlayer().getWorld().getName().equals("lobby")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onSpin(EntityAttemptSpinAttackEvent event) {
    if (event.getTarget() instanceof Player && !pvpEnabled) {
        event.setCancelled(true);
    }
}
```
