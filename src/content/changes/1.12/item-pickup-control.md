---
title: "Plugins can now control how players and mobs pick up dropped items"
summary: "PlayerAttemptPickupItemEvent fires when a player attempts to pick up an item, PlayerPickupItemEvent can stop the item from flying to the player, and Item#setCanMobPickup blocks mobs from taking an item."
version: "1.12"
build: 1116
date: 2017-06-12
type: added
breaking: false
areas: [items, events, entities, players]
classes:
  - org.bukkit.event.player.PlayerAttemptPickupItemEvent
  - org.bukkit.event.player.PlayerPickupItemEvent
  - org.bukkit.entity.Item
prs: [680, 683, 732, 679]
commits: ["1ca53dcefe", "cb887bb4f4", "fed4815fff", "d6358a6ac1", "209b70caab", "8ad4216e18"]
---

## What changed
Three pickup additions landed together right after the 1.12 update:

- `PlayerAttemptPickupItemEvent` (package `org.bukkit.event.player`) is "thrown when a player
  attempts to pick an item up from the ground". On 1.12 it only carries the `Item` and is not
  cancellable. Cancellation and more data came in
  [1.12.2](/laminate/changes/1.12.2/player-attempt-pickup-item-cancellable/).
- `PlayerPickupItemEvent#setFlyAtPlayer(boolean)` / `getFlyAtPlayer()` decide whether the item plays
  the "fly to the player" animation. Cancelling the event sets it to `false`.
- `Item#canMobPickup()` / `Item#setCanMobPickup(boolean)` stop non-player entities from picking up a specific
  item entity.

Paper also had its own `EntityPickupItemEvent` patch for a few builds. It was dropped in the
"Update B/CB" commit `fed4815fff` (build 1167), when the upstream Bukkit API of that update provided the
class under the same name in `org.bukkit.event.entity`.

## Before
Plugins only had Bukkit's `PlayerPickupItemEvent`, and there was no per-item switch to keep mobs from
grabbing a specific dropped item.

## Now
```java
// org.bukkit.event.player.PlayerAttemptPickupItemEvent (1.12)
public Item getItem();

// org.bukkit.event.player.PlayerPickupItemEvent
public void setFlyAtPlayer(boolean flyAtPlayer);
public boolean getFlyAtPlayer();

// org.bukkit.entity.Item
boolean canMobPickup();
void setCanMobPickup(boolean canMobPickup);
```

## How to use
```java
@EventHandler
public void onDrop(PlayerDropItemEvent event) {
    // Items dropped by players can only be picked up by players
    event.getItemDrop().setCanMobPickup(false);
}

@EventHandler
public void onAttempt(PlayerAttemptPickupItemEvent event) {
    getLogger().info(event.getPlayer().getName() + " touched " + event.getItem().getItemStack().getType());
}
```
