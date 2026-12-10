---
title: "You can now control which containers copper golems use"
summary: "ItemTransportingEntityValidateTargetEvent fires when a copper golem looks for or re-checks a container to take items from or put items into, and lets you reject that block."
version: "1.21.9"
build: 42
date: 2025-10-02
type: added
breaking: false
areas: [entities, events, inventory]
classes:
  - io.papermc.paper.event.entity.ItemTransportingEntityValidateTargetEvent
prs: [13115]
commits: ["ec686f7a39"]
---

## What changed
Copper golems move items between copper chests and other containers on their own. Protection
plugins had no way to stop a golem from emptying a locked chest. The new event (PR 13115,
closing issue 13114) is called whenever an item-transporting entity, normally a copper golem,
searches for or validates its target container.

## Now
`io.papermc.paper.event.entity.ItemTransportingEntityValidateTargetEvent extends EntityEvent`:
- `Block getBlock()`: the container block being considered.
- `boolean isAllowed()` / `void setAllowed(boolean)`: default `true`; set `false` to make the
  entity ignore this block.

It is not `Cancellable`; use `setAllowed(false)`. The event can fire several times per entity
per tick, so keep listeners cheap.

## How to use
```java
@EventHandler
public void onGolemTarget(ItemTransportingEntityValidateTargetEvent event) {
    if (lockedChests.contains(event.getBlock().getLocation())) {
        event.setAllowed(false);
    }
}
```
