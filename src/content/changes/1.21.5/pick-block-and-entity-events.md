---
title: "Pick-block now fires separate events for blocks and entities, with the clicked target"
summary: "PlayerPickItemEvent became abstract with two subclasses, PlayerPickBlockEvent and PlayerPickEntityEvent, that expose the picked block or entity and whether the player asked for its data; Entity#getPickItemStack returns the item pick-block would give."
version: "1.21.5"
build: 64
date: 2025-05-02
type: changed
breaking: true
areas: [events, players, items]
classes:
  - io.papermc.paper.event.player.PlayerPickItemEvent
  - io.papermc.paper.event.player.PlayerPickBlockEvent
  - io.papermc.paper.event.player.PlayerPickEntityEvent
  - org.bukkit.entity.Entity
prs: [12425, 12552]
commits: ["825685f82f", "6f73e62ecd"]
---

## What changed
Since 1.21.4 the server, not the client, decides what pick-block (middle click) gives. Paper's
`PlayerPickItemEvent` told you the slots involved but not what was clicked. It is now an
abstract base class with one subclass per target.

## Before
```java
@EventHandler
public void onPick(PlayerPickItemEvent event) {
    // no way to know which block or entity was picked
}
```

## Now
- `PlayerPickBlockEvent#getBlock()` and `PlayerPickEntityEvent#getEntity()`.
- `PlayerPickItemEvent#isIncludeData()`: `true` when the player held the "include data" modifier
  (Ctrl in creative), which copies block entity or entity data into the item.
- Listening to `PlayerPickItemEvent` still receives both kinds.
- `Entity#getPickItemStack()` (build 85) returns the item a player would get from pick-block on
  that entity, or an empty stack.

## How to use
```java
@EventHandler
public void onPickBlock(PlayerPickBlockEvent event) {
    if (event.getBlock().getType() == Material.SPAWNER && !event.getPlayer().hasPermission("myplugin.pickspawner")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onPickEntity(PlayerPickEntityEvent event) {
    ItemStack wouldGet = event.getEntity().getPickItemStack();
    event.getPlayer().sendActionBar(Component.text("Picked " + wouldGet.getType()));
}
```

## Migration
Code that called `new PlayerPickItemEvent(player, targetSlot, sourceSlot)` no longer compiles:
the class is abstract and its constructor is `protected (Player, boolean includeData, int, int)`.
Listeners are unaffected.
