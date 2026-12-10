---
title: "New events for egg hatching, attack cooldown resets, recipe book clicks and grindstones"
summary: "ThrownEggHatchEvent, PlayerAttackEntityCooldownResetEvent, PlayerRecipeBookClickEvent and PrepareGrindstoneEvent were added."
version: "1.15.2"
build: 97
date: 2020-02-09
type: added
breaking: false
areas: [events, entities, players, inventory, recipes]
classes:
  - com.destroystokyo.paper.event.entity.ThrownEggHatchEvent
  - com.destroystokyo.paper.event.player.PlayerAttackEntityCooldownResetEvent
  - com.destroystokyo.paper.event.player.PlayerRecipeBookClickEvent
  - com.destroystokyo.paper.event.inventory.PrepareGrindstoneEvent
prs: [1982, 3351]
commits: ["a8984ccb9f", "054e20da8c", "a2064a4135", "e614299517", "70df8f2716"]
---

## What changed

Four new events cover vanilla actions that had no hook before.

## ThrownEggHatchEvent

Fires for every thrown egg that may hatch (thrown by players, dispensers, ...). Not cancellable;
change the outcome instead.

```java
public ThrownEggHatchEvent(Egg egg, boolean hatching, byte numHatches, EntityType hatchingType);
@NotNull Egg getEgg();
boolean isHatching();              void setHatching(boolean hatching);
@NotNull EntityType getHatchingType(); void setHatchingType(EntityType type); // must be spawnable
byte getNumHatches();              void setNumHatches(byte numHatches);
```

Bukkit's `PlayerEggThrowEvent` only fires for eggs thrown by players. (a8984ccb9f, 054e20da8c)

## PlayerAttackEntityCooldownResetEvent

Fires when a player's attack strength cooldown is about to be reset because they attacked an
entity. Cancelling keeps the attack strength at its current value.

```java
float getCooledAttackStrength();   // strength when the attack started
@NotNull Entity getAttackedEntity();
```

(a2064a4135)

## PlayerRecipeBookClickEvent

Fires when a player clicks a recipe in the recipe book. Cancellable.

```java
@NotNull NamespacedKey getRecipe();  void setRecipe(@NotNull NamespacedKey recipe);
boolean isMakeAll();                 void setMakeAll(boolean makeAll); // shift-click
```

(e614299517)

## PrepareGrindstoneEvent

Fires when the grindstone result slot is computed. `getInventory()` returns the
`GrindstoneInventory`; `getResult()` / `setResult(ItemStack)` read and replace the result.
In 1.16.1 this event became a subclass of the new `PrepareResultEvent` and was deprecated.
(70df8f2716)

## How to use

```java
@EventHandler
public void onHatch(ThrownEggHatchEvent event) {
    event.setHatching(true);
    event.setNumHatches((byte) 1);
    event.setHatchingType(EntityType.PARROT); // every egg hatches a parrot
}

@EventHandler
public void onRecipeClick(PlayerRecipeBookClickEvent event) {
    if (lockedRecipes.contains(event.getRecipe())) {
        event.setCancelled(true);
    }
}
```
