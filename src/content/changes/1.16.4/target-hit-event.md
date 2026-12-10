---
title: "You can now control the redstone signal when a projectile hits a target block"
summary: "TargetHitEvent, a cancellable ProjectileHitEvent, fires when a projectile hits a target block and lets you read or change the emitted signal strength."
version: "1.16.4"
build: 352
date: 2020-12-29
type: added
breaking: false
areas: [events, blocks]
classes:
  - io.papermc.paper.event.block.TargetHitEvent
commits: ["8ccb7fd679"]
---

## What changed

The 1.16 target block emits a redstone signal whose strength depends on how close to the center
it was hit. Paper adds a dedicated event with that signal.

## Now

```java
// io.papermc.paper.event.block.TargetHitEvent extends ProjectileHitEvent implements Cancellable
public TargetHitEvent(Projectile projectile, Block block, BlockFace blockFace, int signalStrength);
int getSignalStrength();
void setSignalStrength(int signalStrength); // 0..15, otherwise IllegalArgumentException
```

Cancelling stops the target from emitting a signal and, for player shooters, stops the
advancement criteria from triggering. `getHitBlock()` and `getHitBlockFace()` come from
`ProjectileHitEvent`.

## How to use

```java
@EventHandler
public void onTarget(TargetHitEvent event) {
    if (event.getSignalStrength() == 15 && event.getEntity().getShooter() instanceof Player) {
        Player shooter = (Player) event.getEntity().getShooter();
        shooter.sendMessage("Bullseye!");
    }
}
```
