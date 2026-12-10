---
title: "You can now intercept an entity landing after a fall"
summary: "EntityLandEvent fires when an entity lands on a block, before fall damage and block interactions; it is cancellable and its fall distance can be changed."
version: "26.3"
build: 235
date: 2026-10-31
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityLandEvent
prs: [14204]
commits: ["bb10cf0d5b"]
---

## What changed
Landing triggers several things at once: fall damage, farmland trampling, turtle egg breaking,
the powder snow landing sound. Before 26.3 a plugin had to catch each consequence separately
(`EntityDamageEvent` with `FALL`, `EntityChangeBlockEvent`, `PlayerInteractEvent` with
`PHYSICAL`, ...). `io.papermc.paper.event.entity.EntityLandEvent` fires once, before
`EntityDamageEvent`, `EntityChangeBlockEvent`, `PlayerInteractEvent` and `EntityInteractEvent`.

## Now
- `Block getBlock()`: the block landed on.
- `double getFallDistance()` / `void setFallDistance(double)`: the value used for fall damage,
  the farmland-to-dirt chance and the powder snow fall sound. Must be finite and non-negative,
  otherwise `IllegalArgumentException`.
- Cancelling prevents fall damage and the interaction with the block (for example breaking a
  turtle egg).

## How to use
```java
@EventHandler
public void onLand(EntityLandEvent event) {
    if (event.getBlock().getType() == Material.HAY_BLOCK) {
        event.setFallDistance(event.getFallDistance() * 0.2);
    }
    if (event.getEntity() instanceof Player player && player.hasPermission("myplugin.nofall")) {
        event.setCancelled(true);
    }
}
```
