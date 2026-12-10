---
title: "You can now detect, cancel and trigger mob jumps"
summary: "EntityJumpEvent fires when a living entity jumps and can be cancelled; LivingEntity#isJumping() and setJumping(boolean) read and set the jump flag."
version: "1.15.2"
build: 100
date: 2020-02-11
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.EntityJumpEvent
  - org.bukkit.entity.LivingEntity
prs: [1587]
commits: ["28d9dcfcf4"]
---

## What changed

Mobs jump when they path over blocks. Paper adds an event for it and exposes the internal
"jumping" flag.

## Before

No event existed for mob jumps; Paper's `PlayerJumpEvent` only covers players.

## Now

```java
// com.destroystokyo.paper.event.entity.EntityJumpEvent extends EntityEvent implements Cancellable
public EntityJumpEvent(@NotNull LivingEntity entity);
@NotNull public LivingEntity getEntity();

// org.bukkit.entity.LivingEntity
boolean isJumping();
void setJumping(boolean jumping);
```

Cancelling the event stops the jump. `setJumping(true)` marks the entity to jump; `false` unmarks
it but does not stop a jump already in progress.

## How to use

```java
@EventHandler
public void onJump(EntityJumpEvent event) {
    if (event.getEntity() instanceof Slime && frozenArena.contains(event.getEntity().getLocation())) {
        event.setCancelled(true);
    }
}
```
