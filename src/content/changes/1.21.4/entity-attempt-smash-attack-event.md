---
title: "Allow or deny mace smash attacks with EntityAttemptSmashAttackEvent"
summary: "EntityAttemptSmashAttackEvent fires when an entity tries a mace smash attack; it exposes the target, a copy of the weapon and the vanilla result, and setResult(ALLOW/DENY/DEFAULT) overrides whether the smash happens."
version: "1.21.4"
build: 155
date: 2025-02-16
type: added
breaking: false
areas: [events, entities, items]
classes:
  - io.papermc.paper.event.entity.EntityAttemptSmashAttackEvent
prs: [12113]
commits: ["b9023b5dc3"]
---

## What changed
The mace's smash attack (bonus damage and area knockback after falling) is decided by the game
when the attack lands. Plugins can now see that decision and change it.

## Before
There was no way to disable smash attacks other than cancelling the whole damage event or removing
fall distance.

## Now
`io.papermc.paper.event.entity.EntityAttemptSmashAttackEvent extends EntityEvent`:
- `LivingEntity getTarget()`
- `ItemStack getWeapon()` (a copy)
- `boolean getOriginalResult()`: whether vanilla logic would allow the smash.
- `Event.Result getResult()` / `setResult(Event.Result)`: `ALLOW` forces success, `DENY` forces
  failure, `DEFAULT` (initial value) uses `getOriginalResult()`.

The event is not `Cancellable`; use `setResult(Event.Result.DENY)`.

## How to use
```java
@EventHandler
public void onSmash(EntityAttemptSmashAttackEvent event) {
    if (event.getTarget() instanceof Player && event.getEntity().getWorld().getName().equals("arena")) {
        event.setResult(Event.Result.DENY); // no mace smash in the PvP arena
    }
}
```
