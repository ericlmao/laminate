---
title: "You can now cancel players locking a baby mob's age with a golden dandelion"
summary: "PlayerToggleEntityAgeLockEvent fires when a player uses the new golden dandelion to lock or unlock a baby mob's growth, and Ageable#setAgeLock / getAgeLock are no longer deprecated."
version: "26.1.1"
build: 24
date: 2026-04-05
type: added
breaking: false
areas: [entities, events, players]
classes:
  - io.papermc.paper.event.player.PlayerToggleEntityAgeLockEvent
  - org.bukkit.entity.Ageable
  - org.bukkit.entity.Breedable
  - org.bukkit.entity.Tadpole
prs: [13742]
commits: ["c53ac8a198", "5908171947", "6a99268219", "28f8027abb"]
---

## What changed
Minecraft 26.1 lets players use a golden dandelion on a baby mob (and on tadpoles) to stop it from
growing up, and use it again to let it grow. Paper adds an event for this interaction, and moves the
age lock methods to `Ageable` so they work on every ageable creature.

## Before
There was no event for a player changing a mob's age lock. `Ageable#setAgeLock(boolean)` and
`Ageable#getAgeLock()` were deprecated in favour of the copies on `Breedable`.

## Now
`io.papermc.paper.event.player.PlayerToggleEntityAgeLockEvent` (a cancellable `PlayerEvent`):

- `LivingEntity getEntity()`: the mob whose age lock is toggled.
- `ItemStack getItem()`: a copy of the item used (the golden dandelion).
- `EquipmentSlot getHand()`: the hand holding the item.
- `boolean isAgeLocked()`: `true` if the mob is about to be locked, `false` if it is about to be unlocked.

Cancelling the event leaves the lock state unchanged and resyncs the entity and held item with the
client.

`Ageable#setAgeLock(boolean)` and `Ageable#getAgeLock()` are no longer deprecated. The duplicate
declarations on `Breedable` were removed; since `Breedable` extends `Ageable`, calls through a
`Breedable` reference still compile. The javadoc now notes that plugins can still change the age
manually while it is locked.

Related Minecraft additions in the same release: the entity tag `EntityTypeTagKeys.CANNOT_BE_AGE_LOCKED`
(`Tag.ENTITY_TYPES_CANNOT_BE_AGE_LOCKED`), the particles `Particle.PAUSE_MOB_GROWTH` and
`Particle.RESET_MOB_GROWTH`, and the sounds `ITEM_GOLDEN_DANDELION_USE` / `ITEM_GOLDEN_DANDELION_UNUSE`.

## How to use
```java
@EventHandler
public void onAgeLock(PlayerToggleEntityAgeLockEvent event) {
    if (event.isAgeLocked() && !event.getPlayer().hasPermission("myplugin.agelock")) {
        event.setCancelled(true);
        event.getPlayer().sendActionBar(Component.text("You cannot keep mobs small here."));
    }
}
```
