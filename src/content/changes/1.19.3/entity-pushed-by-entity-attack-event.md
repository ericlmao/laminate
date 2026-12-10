---
title: "Knockback events now cover non-living entities: EntityPushedByEntityAttackEvent"
summary: "A new EntityPushedByEntityAttackEvent fires when any entity is pushed by another entity's attack; EntityKnockbackByEntityEvent now extends it and inherits its handler list."
version: "1.19.3"
build: 357
date: 2022-12-23
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityPushedByEntityAttackEvent
  - com.destroystokyo.paper.event.entity.EntityKnockbackByEntityEvent
prs: [7704]
commits: ["47abd1c50c"]
---

## What changed
`EntityKnockbackByEntityEvent` requires a `LivingEntity`, so pushes applied to other entities by an
attack had no event (issue #5886). Paper adds a more general event and makes the knockback event a
subclass of it.

## Now
`io.papermc.paper.event.entity.EntityPushedByEntityAttackEvent extends EntityEvent implements Cancellable`:
- `Entity getPushedBy()`
- `Vector getAcceleration()`: the push that will be applied; the javadoc says the vector can be
  modified
- Cancelling stops the push. Some entities may fire it more than once for the same attack.

`EntityKnockbackByEntityEvent` now `extends EntityPushedByEntityAttackEvent` and keeps
`LivingEntity getEntity()`, `float getKnockbackStrength()` and `Entity getHitBy()` (same as
`getPushedBy()`).

## How to use
```java
@EventHandler
public void onPushed(EntityPushedByEntityAttackEvent event) {
    if (event.getEntity() instanceof Minecart) {
        event.getAcceleration().multiply(2); // carts fly further when hit
    }
}
```

## Migration
`EntityKnockbackByEntityEvent` no longer declares its own `getHandlerList()`, `getHandlers()`,
`isCancelled()`, `setCancelled()` and `getAcceleration()`; they are inherited. The API diff reports
this as a removal, but listeners for `EntityKnockbackByEntityEvent` keep working: they are registered
in the parent's handler list and only receive knockback events. A listener for
`EntityPushedByEntityAttackEvent` also receives every `EntityKnockbackByEntityEvent`.
