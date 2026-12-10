---
title: "New EntityKnockbackEvent covers every kind of knockback, with a cause"
summary: "EntityKnockbackEvent fires for knockback from damage, attacks, explosions, shield blocks, sweep attacks and pushes, exposes the final knockback vector and a Cause, and is now the parent of the existing knockback events."
version: "1.20.6"
build: 127
date: 2024-05-30
type: added
breaking: true
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityKnockbackEvent
  - io.papermc.paper.event.entity.EntityPushedByEntityAttackEvent
  - com.destroystokyo.paper.event.entity.EntityKnockbackByEntityEvent
prs: [10831]
commits: ["a47e11d464"]
---

## What changed
Knockback events were reworked. A new base event,
`io.papermc.paper.event.entity.EntityKnockbackEvent`, is fired whenever an entity receives
knockback, and the two existing events now extend it:

```
EntityKnockbackEvent                     (new, any knockback)
 └─ EntityPushedByEntityAttackEvent      (knockback caused by another entity)
     └─ EntityKnockbackByEntityEvent     (a living entity hit by another entity)
```

## Before
Only knockback caused by an entity hit could be observed, through `EntityKnockbackByEntityEvent`
and `EntityPushedByEntityAttackEvent`, using a mutable "acceleration" vector. Knockback from
explosions or plain damage could not be intercepted.

## Now
`EntityKnockbackEvent` (cancellable):
- `Cause getCause()`: `DAMAGE`, `ENTITY_ATTACK`, `EXPLOSION`, `SHIELD_BLOCK`, `SWEEP_ATTACK`,
  `PUSH` or `UNKNOWN`.
- `Vector getKnockback()` (a copy; changing it has no effect) and `setKnockback(Vector)`.

`EntityPushedByEntityAttackEvent#getAcceleration()` / `setAcceleration(Vector)` are deprecated
for removal; use `getKnockback()` / `setKnockback(Vector)`. Cancelling an explosion's knockback
event now prevents the knockback.

## How to use
```java
@EventHandler
public void onKnockback(EntityKnockbackEvent event) {
    if (event.getCause() == EntityKnockbackEvent.Cause.EXPLOSION
            && event.getEntity() instanceof Player) {
        event.setKnockback(event.getKnockback().multiply(0.5)); // halve explosion knockback on players
    }
}
```

## Migration
Listeners keep working. Code that constructs these events (tests, custom plugins firing them)
must pass the new `EntityKnockbackEvent.Cause` argument: the constructors are now
`EntityPushedByEntityAttackEvent(Entity, Cause, Entity, Vector)` and
`EntityKnockbackByEntityEvent(LivingEntity, Entity, Cause, float, Vector)`.
