---
title: "Campfire cooking can be paused per slot"
summary: "Campfire#stopCooking/startCooking (all slots or one index) and isCookingDisabled(int) let plugins freeze and resume cooking on a campfire."
version: "1.18.1"
build: 74
date: 2021-12-13
type: added
breaking: false
areas: [blocks, recipes]
classes:
  - org.bukkit.block.Campfire
prs: [5779]
commits: ["7f310957bc"]
---

## What changed
`org.bukkit.block.Campfire` gained methods to disable cooking, either for every slot or for one of
the four slots.

## Before
Items on a campfire always cooked; plugins could only change the cook time per slot
(`setCookTime`/`setCookTimeTotal`) and had to keep resetting it to hold an item.

## Now
```java
void stopCooking();                  // disable cooking in all slots
void startCooking();                 // re-enable cooking in all slots
boolean stopCooking(int index);      // returns whether the slot could cook before
boolean startCooking(int index);     // returns whether the slot could not cook before
boolean isCookingDisabled(int index);
```

## How to use
```java
Block block = location.getBlock();
if (block.getState() instanceof Campfire campfire) {
    campfire.stopCooking(0);   // slot 0 is a display slot
    campfire.update();
}
```
Like other `BlockState` changes, call `update()` to apply them to the world.
