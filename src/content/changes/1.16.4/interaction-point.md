---
title: "PlayerInteractEvent now tells you exactly where on the block the player clicked"
summary: "PlayerInteractEvent#getInteractionPoint() returns the precise Location of the click on the block, not just the block and face."
version: "1.16.4"
build: 394
date: 2021-01-08
type: added
breaking: false
areas: [events, players, blocks]
classes:
  - org.bukkit.event.player.PlayerInteractEvent
prs: [4995]
commits: ["8ab9dc066a"]
---

## What changed

The client sends the exact hit position when it right-clicks a block. Paper passes it into the
event, which allows things like clickable regions on a sign or map wall.

## Before

Only `getClickedBlock()` and `getBlockFace()` were available; plugins ray-traced from the eye
location to estimate the point.

## Now

```java
// org.bukkit.event.player.PlayerInteractEvent
public PlayerInteractEvent(Player who, Action action, @Nullable ItemStack item,
                           @Nullable Block clickedBlock, BlockFace clickedFace,
                           @Nullable EquipmentSlot hand, @Nullable Location interactionPoint);
@Nullable public Location getInteractionPoint();
```

The value may be `null` (for example for air clicks or when the event is created without it).

## How to use

```java
@EventHandler
public void onClick(PlayerInteractEvent event) {
    Location point = event.getInteractionPoint();
    if (point == null || event.getClickedBlock() == null) return;
    double localY = point.getY() - event.getClickedBlock().getY();
    if (localY > 0.5) {
        event.getPlayer().sendMessage("You clicked the upper half");
    }
}
```
