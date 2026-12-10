---
title: "You can now react to players placing, rotating or removing items in item frames"
summary: "PlayerItemFrameChangeEvent fires when a player puts an item into, rotates or takes an item out of an item frame, and lets you cancel it or replace the item."
version: "1.18"
build: 34
date: 2021-12-04
type: added
breaking: false
areas: [events, players, entities, items]
classes:
  - io.papermc.paper.event.player.PlayerItemFrameChangeEvent
prs: [6897]
commits: ["bae37ad2d8"]
---

## What changed
`io.papermc.paper.event.player.PlayerItemFrameChangeEvent` is called when an `ItemFrame` has an item
added, rotated or removed by a player. It is cancellable, and the item can be swapped.

## Before
Plugins combined `PlayerInteractEntityEvent` (placing and rotating) with
`EntityDamageByEntityEvent` (punching the item out) and had to guess which of the three actions was
happening.

## Now
```java
public class PlayerItemFrameChangeEvent extends PlayerEvent implements Cancellable {
    public ItemFrame getItemFrame();
    public ItemStack getItemStack();                // the item added, rotated or removed
    public void setItemStack(@Nullable ItemStack itemStack); // null = air, frame ends up empty
    public ItemFrameChangeAction getAction();       // PLACE, REMOVE, ROTATE
}
```

## How to use
```java
@EventHandler
public void onFrameChange(PlayerItemFrameChangeEvent event) {
    if (event.getAction() == PlayerItemFrameChangeEvent.ItemFrameChangeAction.REMOVE
            && event.getItemFrame().getScoreboardTags().contains("shop-display")) {
        event.setCancelled(true);
        event.getPlayer().sendMessage(Component.text("This display item is locked."));
    }
}
```
