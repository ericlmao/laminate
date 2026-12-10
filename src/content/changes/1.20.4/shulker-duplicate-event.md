---
title: "You can now cancel shulkers duplicating"
summary: "ShulkerDuplicateEvent fires before a shulker hit by a shulker bullet spawns a copy of itself, with the new shulker and its parent, and can be cancelled."
version: "1.20.4"
build: 402
date: 2024-01-27
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.ShulkerDuplicateEvent
prs: [10135]
commits: ["4643b0d959"]
---

## What changed
Since 1.17 a shulker hit by a shulker bullet can clone itself. Paper fires an event before the new
shulker is added to the world.

## Before
The clone only appeared as a regular spawn, with no link to the parent and no clean way to stop it
in shulker farms or boss arenas.

## Now
`io.papermc.paper.event.entity.ShulkerDuplicateEvent` (cancellable):
- `Shulker getEntity()`: the new shulker. It is not in the world yet.
- `Shulker getParent()`: the shulker that duplicated.

## How to use
```java
@EventHandler
public void onDuplicate(ShulkerDuplicateEvent event) {
    if (arena.contains(event.getParent().getLocation())) {
        event.setCancelled(true);
    }
}
```
