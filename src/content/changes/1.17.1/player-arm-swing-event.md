---
title: "You can now tell which hand a player swung"
summary: "PlayerArmSwingEvent, a subclass of PlayerAnimationEvent, is fired for arm swings and exposes the hand through getHand()."
version: "1.17.1"
build: 94
date: 2021-07-09
type: added
breaking: false
areas: [events, players]
classes:
  - io.papermc.paper.event.player.PlayerArmSwingEvent
  - org.bukkit.event.player.PlayerAnimationEvent
prs: [5353]
commits: ["d770f71f41"]
---

## What changed
`PlayerAnimationEvent` only reported `PlayerAnimationType.ARM_SWING`, never which arm. Paper adds
`io.papermc.paper.event.player.PlayerArmSwingEvent`, which extends `PlayerAnimationEvent` and adds the
swinging hand. Because it is a subclass, existing `PlayerAnimationEvent` listeners keep working.

## Before
There was no way to distinguish an off-hand swing from a main-hand swing in the event.

## Now
```java
public class PlayerArmSwingEvent extends PlayerAnimationEvent {
    public PlayerArmSwingEvent(Player player, EquipmentSlot equipmentSlot);
    public EquipmentSlot getHand(); // HAND or OFF_HAND
}
```
`PlayerAnimationEvent` also gained a `PlayerAnimationEvent(Player, PlayerAnimationType)` constructor;
the single-argument constructor is deprecated.

## How to use
```java
@EventHandler
public void onSwing(PlayerArmSwingEvent event) {
    if (event.getHand() == EquipmentSlot.OFF_HAND) {
        event.getPlayer().sendActionBar(Component.text("Off-hand swing"));
    }
}
```
