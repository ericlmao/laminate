---
title: "You can now detect and cancel players shearing blocks"
summary: "PlayerShearBlockEvent fires when a player uses shears on a block to get drops or change its state, such as carving a pumpkin or harvesting honeycomb from a beehive."
version: "1.16.4"
build: 310
date: 2020-12-02
type: added
breaking: false
areas: [events, blocks, players]
classes:
  - io.papermc.paper.event.block.PlayerShearBlockEvent
commits: ["6859765e44"]
---

## What changed

`PlayerShearEntityEvent` covered sheep and other entities, but using shears on blocks (pumpkins,
beehives and bee nests) fired only a generic `PlayerInteractEvent`. The new event is specific and
exposes the drops. It does not fire when shears are used to break a block.

## Now

```java
// io.papermc.paper.event.block.PlayerShearBlockEvent extends PlayerEvent implements Cancellable
@NotNull Block getBlock();
@NotNull ItemStack getItem();        // the shears
@NotNull EquipmentSlot getHand();
@NotNull List<ItemStack> getDrops(); // mutable
```

## How to use

```java
@EventHandler
public void onShear(PlayerShearBlockEvent event) {
    if (event.getBlock().getType() == Material.BEEHIVE) {
        event.getDrops().add(new ItemStack(Material.HONEYCOMB)); // bonus comb
    }
}
```
