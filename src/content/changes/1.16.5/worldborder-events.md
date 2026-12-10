---
title: "World border changes now fire events"
summary: "WorldBorderBoundsChangeEvent and WorldBorderCenterChangeEvent fire (cancellable) when a world border is resized or moved, and WorldBorderBoundsChangeFinishEvent fires when a timed resize completes."
version: "1.16.5"
build: 525
date: 2021-03-04
type: added
breaking: false
areas: [events, world]
classes:
  - io.papermc.paper.event.world.border.WorldBorderEvent
  - io.papermc.paper.event.world.border.WorldBorderBoundsChangeEvent
  - io.papermc.paper.event.world.border.WorldBorderBoundsChangeFinishEvent
  - io.papermc.paper.event.world.border.WorldBorderCenterChangeEvent
commits: ["ff9c82444e"]
---

## What changed

Changes made with `/worldborder` or `WorldBorder#setSize`/`setCenter` were invisible to plugins.
Paper adds three events under `io.papermc.paper.event.world.border`, all extending
`WorldBorderEvent` (a `WorldEvent` with `getWorldBorder()`).

## Now

```java
// WorldBorderBoundsChangeEvent (cancellable): size change, instant or over time
@NotNull Type getType();          // STARTED_MOVE or INSTANT_MOVE
double getOldSize();
double getNewSize();     void setNewSize(double newSize);     // clamped to 1 .. 6.0E7
long getDuration();      void setDuration(long duration);     // milliseconds; 0 if instant

// WorldBorderBoundsChangeFinishEvent: a timed resize reached its target
double getOldSize();  double getNewSize();  double getDuration();

// WorldBorderCenterChangeEvent (cancellable)
@NotNull Location getOldCenter();
@NotNull Location getNewCenter();  void setNewCenter(@NotNull Location newCenter);
```

Setting a duration on an `INSTANT_MOVE` change turns it into a `STARTED_MOVE`.

## How to use

```java
@EventHandler
public void onBorder(WorldBorderBoundsChangeEvent event) {
    if (event.getNewSize() < 500 && event.getWorld().getName().equals("world")) {
        event.setNewSize(500); // never shrink the main world below 500 blocks
    }
}
```
