---
title: "Sulfur cubes can now swallow items through the API, and potent sulfur launches fire an event"
summary: "SulfurCube#swallow(ItemStack) runs the vanilla swallow logic, getEquipped/setEquipped access the swallowed item directly, EntityPotentSulfurLaunchEvent reports geyser launches, and pushing a sulfur cube now calls EntityCollideWithEntityEvent."
version: "26.3"
build: 24
date: 2026-09-19
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.entity.SulfurCube
  - io.papermc.paper.event.entity.EntityPotentSulfurLaunchEvent
  - io.papermc.paper.event.entity.EntityCollideWithEntityEvent
prs: [14062, 14237, 14157]
commits: ["9838b40808", "1b9bf5c8e9", "a255185980"]
---

## What changed
Sulfur cubes hold a swallowed item in their `BODY` equipment slot. Plugins could set that slot,
but not trigger the vanilla "swallow" behaviour (drop the old item, play the sound). Potent
sulfur geysers launch entities upward with no event, and a player pushing a sulfur cube did not
call the collision event.

## Now
On `SulfurCube`:

- `boolean swallow(ItemStack)`: follows vanilla logic (does not equip baby cubes, drops the
  previously swallowed item, plays the swallow sound). Returns whether the swallowed item
  changed. Calls `EntityEquipmentChangedEvent`, and may call `EntityAddToWorldEvent` for the
  dropped item. Items outside `ItemTypeTagKeys.SULFUR_CUBE_SWALLOWABLE` are not rendered properly
  inside the cube.
- `default void setEquipped(ItemStack)` / `default ItemStack getEquipped()`: shortcuts for the
  `BODY` slot without sound or drops. Use `ItemStack.empty()` to clear.

`io.papermc.paper.event.entity.EntityPotentSulfurLaunchEvent` (an `EntityEvent`, not cancellable):

- `Block getSulfurBlock()`, `Location getSourceLocation()` (where the geyser exits the water column),
  `Vector getLaunchVelocity()` (a copy; changing it has no effect).

`EntityCollideWithEntityEvent` is now also called when a player pushes a sulfur cube (build 26).

## How to use
```java
cube.swallow(ItemStack.of(Material.GOLD_INGOT));

@EventHandler
public void onLaunch(EntityPotentSulfurLaunchEvent event) {
    if (event.getEntity() instanceof Player player) {
        player.sendActionBar(Component.text("Whoosh!"));
    }
}
```
