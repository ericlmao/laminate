---
title: "Turtle homes, egg laying and digging are now API"
summary: "Turtle#getHome/setHome, isGoingHome, isDigging, hasEgg/setHasEgg, plus cancellable TurtleGoHomeEvent, TurtleStartDiggingEvent and TurtleLayEggEvent."
version: "1.13.1"
build: 360
date: 2018-10-11
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.entity.Turtle
  - com.destroystokyo.paper.event.entity.TurtleGoHomeEvent
  - com.destroystokyo.paper.event.entity.TurtleStartDiggingEvent
  - com.destroystokyo.paper.event.entity.TurtleLayEggEvent
prs: [1509]
commits: ["fe01fa5641", "dc6dbeb6ad", "69a4a30e47"]
---

## What changed
`fe01fa5641` (PR #1509) added methods on `Turtle` and three cancellable events in
`com.destroystokyo.paper.event.entity`:

- `TurtleGoHomeEvent`: the turtle decides to go home.
- `TurtleStartDiggingEvent`: the turtle starts digging to lay eggs; `getLocation()`.
- `TurtleLayEggEvent`: the turtle lays eggs; `getLocation()`, `getEggCount()` / `setEggCount(int)`.
  Setting a count below 1 cancels the event.

`dc6dbeb6ad` and `69a4a30e47` only renumbered patches.

## Now
```java
// org.bukkit.entity.Turtle
Location getHome();
void setHome(Location location);
boolean isGoingHome();
boolean isDigging();
boolean hasEgg();
void setHasEgg(boolean hasEgg);

// TurtleLayEggEvent
public Location getLocation();
public int getEggCount();
public void setEggCount(int eggCount);
```

## How to use
```java
@EventHandler
public void onLayEgg(TurtleLayEggEvent event) {
    if (isSanctuary(event.getLocation())) {
        event.setEggCount(4);
    }
}
```
