---
title: "New Leashable interface covers every leashable entity, including boats"
summary: "io.papermc.paper.entity.Leashable (isLeashed, getLeashHolder, setLeashHolder) is implemented by mobs and boats, so leash code no longer needs LivingEntity."
version: "1.21.1"
build: 31
date: 2024-08-17
type: added
breaking: false
areas: [entities]
classes:
  - io.papermc.paper.entity.Leashable
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Boat
  - org.bukkit.entity.LivingEntity
prs: [10961]
commits: ["57dd822393"]
---

## What changed
Since Minecraft 1.21 boats can be leashed too, but the leash methods lived on `LivingEntity`.
Paper added a dedicated interface so all leashable entities share one API.

## Before
`LivingEntity#isLeashed()`, `getLeashHolder()` and `setLeashHolder(Entity)`; there was no way to
leash a boat.

## Now
`io.papermc.paper.entity.Leashable extends Entity`:
- `boolean isLeashed()`
- `Entity getLeashHolder()` (throws `IllegalStateException` if not leashed)
- `boolean setLeashHolder(@Nullable Entity holder)` (`null` removes the leash)

`Mob` and `Boat` implement it.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEntityEvent event) {
    if (event.getRightClicked() instanceof Leashable leashable && !leashable.isLeashed()) {
        leashable.setLeashHolder(event.getPlayer());
    }
}
```
