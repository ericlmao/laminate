---
title: "New events for dispensing, dragon eggs, bells, elder guardians, pufferfish and blocks entities touch"
summary: "BlockPreDispenseEvent, DragonEggFormEvent, BellRevealRaiderEvent, ElderGuardianAppearanceEvent, PufferFishStateChangeEvent and EntityInsideBlockEvent were added; all are cancellable."
version: "1.16.5"
build: 436
date: 2021-01-19
type: added
breaking: false
areas: [events, blocks, entities]
classes:
  - io.papermc.paper.event.block.BlockPreDispenseEvent
  - io.papermc.paper.event.block.DragonEggFormEvent
  - io.papermc.paper.event.block.BellRevealRaiderEvent
  - io.papermc.paper.event.entity.ElderGuardianAppearanceEvent
  - io.papermc.paper.event.entity.PufferFishStateChangeEvent
  - io.papermc.paper.event.entity.EntityInsideBlockEvent
prs: [5075, 5112, 5729, 5394, 5606, 5596]
commits: ["c5a39ffa2a", "b67081fd72", "302e5101a6", "407ad043cc", "ceb3762fb1", "d9766433ec"]
---

## BlockPreDispenseEvent

Fires when a dispenser has picked the slot to dispense from, before it runs the item's dispense
behaviour. `getItemStack()` is the item and `getSlot()` the inventory slot. Cancelling it makes the
dispenser do nothing for this activation, for every item type. (c5a39ffa2a)

## DragonEggFormEvent

A `BlockFormEvent` fired when the ender dragon is killed and the dragon egg may appear.
`getDragonBattle()` returns the `DragonBattle`. The event may already be cancelled when it fires
(for example when the dragon was killed before), so uncancel it to always place an egg.
(b67081fd72)

## BellRevealRaiderEvent

A bell reveals (applies glowing to) a raider; `getEntity()` returns the `Raider`. Cancelling stops
the glow for that raider but not the bell particles. (302e5101a6)

## ElderGuardianAppearanceEvent

An elder guardian shows its "ghost" curse effect to a player. `getEntity()` returns the
`ElderGuardian`, `getAffectedPlayer()` the player. (407ad043cc)

## PufferFishStateChangeEvent

Fires just before a pufferfish inflates or deflates. `getNewPuffState()`, `isInflating()`,
`isDeflating()`; compare with `PufferFish#getPuffState()` for the current state. (ceb3762fb1)

## EntityInsideBlockEvent

Fires when an entity is inside the hitbox of a block that reacts to entities (bubble columns,
buttons, cacti, campfires, cauldrons and others listed in the javadoc). `getBlock()` returns the
block. Cancelling prevents the block's effect, such as a cauldron extinguishing the entity.
(d9766433ec)

## How to use

```java
@EventHandler
public void onInsideBlock(EntityInsideBlockEvent event) {
    if (event.getBlock().getType() == Material.CACTUS && event.getEntity() instanceof Player) {
        event.setCancelled(true); // cactus doesn't hurt players in the garden world
    }
}

@EventHandler
public void onEgg(DragonEggFormEvent event) {
    event.setCancelled(false); // every dragon kill drops an egg
}
```
