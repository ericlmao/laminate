---
title: "You can now cancel entities pushing each other"
summary: "EntityCollideWithEntityEvent fires when two entities collide and push each other apart (including minecarts and, from build 126, sulfur cubes pushed by players); cancelling it stops the push on the server."
version: "26.2"
build: 109
date: 2026-08-07
type: added
breaking: false
areas: [entities, events]
classes:
  - io.papermc.paper.event.entity.EntityCollideWithEntityEvent
prs: [11906, 14157]
commits: ["9119d1d121", "c646fafccf"]
---

## What changed
Entity cramming and pushing could only be changed globally (game rules, collidable flags, teams).
There is now an event per collision.

## Now
`io.papermc.paper.event.entity.EntityCollideWithEntityEvent` (cancellable, extends `Event`):

- `List<Entity> getEntities()`: the two entities involved.
- Cancelling it means the entities are not pushed away from each other. The client may still
  predict its own collision unless it is disabled with scoreboard team collision rules.

The event is called from the vanilla entity push logic and from minecart pushing, and only when
at least one listener is registered. Build 126 (#14157) also calls it when a player pushes a
sulfur cube.

## How to use
```java
@EventHandler
public void onCollide(EntityCollideWithEntityEvent event) {
    // Let players walk through armor stands used as decorations
    List<Entity> entities = event.getEntities();
    if (entities.stream().anyMatch(e -> e instanceof ArmorStand)
            && entities.stream().anyMatch(e -> e instanceof Player)) {
        event.setCancelled(true);
    }
}
```
