---
title: "EntityIgniteEvent covers creepers and sulfur cubes, and lets you change the fuse time"
summary: "A new EntityIgniteEvent with getFuseTime/setFuseTime fires when an entity's fuse starts; CreeperIgniteEvent now extends it, shares its handler list and gained getFuseTime/setFuseTime."
version: "26.2"
date: 2026-06-12
type: added
breaking: true
areas: [entities, events]
classes:
  - io.papermc.paper.event.entity.EntityIgniteEvent
  - com.destroystokyo.paper.event.entity.CreeperIgniteEvent
prs: [14001]
commits: ["0ae1b4239e"]
---

## What changed
Sulfur cubes can be ignited like creepers. Instead of a separate event per mob, Paper added a
general ignition event and made the creeper event a subclass of it.

## Before
`CreeperIgniteEvent` (cancellable, own handler list) had `isIgnited()` / `setIgnited(boolean)`;
changing the fuse length meant calling `Creeper#setMaxFuseTicks` yourself.

## Now
- `io.papermc.paper.event.entity.EntityIgniteEvent` (cancellable, extends `EntityEvent`): called
  when an entity is ignited, often by fire or redstone power.
  - `@Positive int getFuseTime()`: ticks until the entity explodes.
  - `void setFuseTime(@Positive int ticks)`: throws `IllegalArgumentException` for values below 1.
- `CreeperIgniteEvent` now extends `EntityIgniteEvent`. It keeps `isIgnited()` / `setIgnited(boolean)`
  and overrides `getFuseTime()` / `setFuseTime(int)` to read and write the creeper's
  `getMaxFuseTicks()` / `setMaxFuseTicks(int)`.
- `CreeperIgniteEvent` no longer declares its own `HandlerList`. Listeners for it are registered on
  `EntityIgniteEvent`'s handler list (and only called for creepers), and a listener for
  `EntityIgniteEvent` also receives creeper ignitions.

## How to use
```java
@EventHandler
public void onIgnite(EntityIgniteEvent event) {
    // Every fuse in the arena world burns twice as long
    if (event.getEntity().getWorld().getKey().equals(new NamespacedKey(plugin, "arena"))) {
        event.setFuseTime(event.getFuseTime() * 2);
    }
}
```

## Migration
- `CreeperIgniteEvent.getHandlerList()` is no longer declared on the class. Source calling it still
  compiles (the static method is inherited from `EntityIgniteEvent`) but now returns the shared
  list. Code that registers listeners manually through that handler list receives every ignition.
