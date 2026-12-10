---
title: "PlayerAttemptPickupItemEvent is now cancellable and reports the leftover amount"
summary: "Plugins can cancel a pickup attempt, read how many items would stay on the ground, and stop the item from flying to the player."
version: "1.12.2"
build: 1252
date: 2017-11-11
type: changed
breaking: false
areas: [players, items, events]
classes:
  - org.bukkit.event.player.PlayerAttemptPickupItemEvent
prs: []
commits: ["d7039347b0"]
---

## What changed
The [1.12 PlayerAttemptPickupItemEvent](/laminate/changes/1.12/item-pickup-control/) now implements
`Cancellable`, exposes `getRemaining()` (the amount that will remain on the ground, if any) and has the
same `setFlyAtPlayer(boolean)` / `getFlyAtPlayer()` pair as `PlayerPickupItemEvent`. Cancelling sets
"fly at player" to `false`.

## Before
The event was informational only; to stop a pickup you had to cancel Bukkit's `PlayerPickupItemEvent`.

## Now
```java
public PlayerAttemptPickupItemEvent(Player player, Item item, int remaining);
public int getRemaining();
public void setFlyAtPlayer(boolean flyAtPlayer);
public boolean getFlyAtPlayer();
public boolean isCancelled();
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onAttempt(PlayerAttemptPickupItemEvent event) {
    if (event.getPlayer().getGameMode() == GameMode.SPECTATOR) {
        event.setCancelled(true);
    }
}
```

## Migration
The old `PlayerAttemptPickupItemEvent(Player, Item)` constructor is deprecated ("Remove in 1.13") and
passes `0` as the remaining amount. Only code that constructs the event is affected.
