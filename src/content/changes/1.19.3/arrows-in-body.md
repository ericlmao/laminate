---
title: "One API for arrows stuck in an entity: getArrowsStuck/setArrowsStuck are deprecated"
summary: "Paper's duplicate getArrowsStuck()/setArrowsStuck(int) are deprecated; use Bukkit's getArrowsInBody() and the new setArrowsInBody(int, boolean fireEvent)."
version: "1.19.3"
build: 387
date: 2023-02-07
type: deprecated
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.LivingEntity
prs: [8829]
commits: ["b9b4c9a314"]
---

## What changed
`LivingEntity` had two APIs for the number of arrows stuck in its body: Paper's `getArrowsStuck` /
`setArrowsStuck` and Bukkit's `getArrowsInBody` / `setArrowsInBody`. Paper deprecated its own pair
and let the Bukkit setter control whether `ArrowBodyCountChangeEvent` fires.

## Now
- `void setArrowsInBody(int count, boolean fireEvent)`: `fireEvent` decides whether
  `ArrowBodyCountChangeEvent` is called.
- `setArrowsInBody(int count)` is now a default method that does **not** fire the event.
- `getArrowsStuck()` is deprecated (use `getArrowsInBody()`).
- `setArrowsStuck(int)` is deprecated (use `setArrowsInBody(int, boolean)`). Its javadoc notes that
  it fired `ArrowBodyCountChangeEvent`, so pass `true` to keep that behaviour.

## Migration
```java
// Before
int arrows = entity.getArrowsStuck();
entity.setArrowsStuck(arrows + 1);

// Now
int arrows = entity.getArrowsInBody();
entity.setArrowsInBody(arrows + 1, true); // true = keep firing ArrowBodyCountChangeEvent
```
