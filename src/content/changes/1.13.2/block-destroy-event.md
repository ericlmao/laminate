---
title: "BlockDestroyEvent fires when the game destroys a block"
summary: "A cancellable event for blocks destroyed by physics, pistons, entities or commands, with the new state, whether it drops, and control over the break effect."
version: "1.13.2"
build: 542
date: 2019-02-26
type: added
breaking: false
areas: [blocks, events]
classes:
  - com.destroystokyo.paper.event.block.BlockDestroyEvent
prs: []
commits: ["32b9e543d9"]
---

## What changed
`com.destroystokyo.paper.event.block.BlockDestroyEvent` is fired whenever the server intends to
"destroy" a block for a direct reason: physics updates, pistons, entities changing blocks, or commands
set to "destroy". It is tied to the game playing the break effect. It does not fire for every block
set to air: leaf decay and blocks moved by retracting pistons, for example, do not trigger it.
Cancelling keeps the block in its previous state.

## Before
There was no single event for blocks the game destroys by itself; plugins combined `BlockPhysicsEvent`,
piston events, `EntityChangeBlockEvent` and others.

## Now
```java
public BlockData getNewState();      // air or a fluid
public boolean willDrop();
public boolean playEffect();
public void setPlayEffect(boolean playEffect);
public boolean isCancelled();
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onDestroy(BlockDestroyEvent event) {
    if (protectedRegion.contains(event.getBlock().getLocation())) {
        event.setCancelled(true);
    }
}
```
