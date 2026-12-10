---
title: "You can now control anvil wear"
summary: "AnvilDamagedEvent fires when using an anvil damages it, and lets plugins change the resulting damage state or stop it from breaking."
version: "1.13"
build: 62
date: 2018-07-28
type: added
breaking: false
areas: [blocks, inventory, events]
classes:
  - com.destroystokyo.paper.event.block.AnvilDamagedEvent
prs: []
commits: ["8e5db99552"]
---

## What changed
`com.destroystokyo.paper.event.block.AnvilDamagedEvent` (an `InventoryEvent`, cancellable) is called
when an anvil is damaged from being used. The nested `DamageState` enum maps the anvil materials:
`FULL` (`ANVIL`), `CHIPPED` (`CHIPPED_ANVIL`), `DAMAGED` (`DAMAGED_ANVIL`) and `BROKEN` (`AIR`).

## Before
There was no event for anvil wear; plugins had to repair the anvil block after the fact.

## Now
```java
public AnvilInventory getInventory();
public DamageState getDamageState();       // the new state
public void setDamageState(DamageState damageState);
public boolean isBreaking();               // new state is BROKEN
public void setBreaking(boolean breaking);

public enum DamageState { FULL, CHIPPED, DAMAGED, BROKEN;
    public Material getMaterial();
    public static DamageState getState(BlockData blockData);
    public static DamageState getState(Material material);
}
```

## How to use
```java
@EventHandler
public void onAnvilDamage(AnvilDamagedEvent event) {
    if (event.isBreaking()) {
        event.setBreaking(false); // stays DAMAGED instead of disappearing
    }
}
```
