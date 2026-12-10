---
title: "InventoryView is now an interface with typed views for anvils, enchanting tables and more"
summary: "InventoryView changed from an abstract class to an interface, and new subinterfaces (AnvilView, EnchantmentView, MerchantView, ...) carry menu-specific state; PrepareAnvilEvent, PrepareItemEnchantEvent and TradeSelectEvent now return them."
version: "1.21"
build: 128
date: 2024-08-09
type: changed
breaking: true
areas: [inventory, events]
classes:
  - org.bukkit.inventory.InventoryView
  - org.bukkit.inventory.view.AnvilView
  - org.bukkit.inventory.view.BeaconView
  - org.bukkit.inventory.view.BrewingStandView
  - org.bukkit.inventory.view.CrafterView
  - org.bukkit.inventory.view.EnchantmentView
  - org.bukkit.inventory.view.FurnaceView
  - org.bukkit.inventory.view.LecternView
  - org.bukkit.inventory.view.LoomView
  - org.bukkit.inventory.view.MerchantView
  - org.bukkit.inventory.view.StonecutterView
  - org.bukkit.event.inventory.PrepareAnvilEvent
  - org.bukkit.inventory.AnvilInventory
prs: [11197]
commits: ["77a5779e24", "e1c0033552"]
---

## What changed
Two upstream Bukkit changes landed in Paper 1.21:

1. `org.bukkit.inventory.InventoryView` is an **interface** instead of an abstract class
   (Bukkit PR-1023, in the 1.21 update).
2. Typed subinterfaces in `org.bukkit.inventory.view` expose state that belongs to the open menu
   rather than to the block's inventory (Bukkit PR-1036, build 128): `AnvilView`, `BeaconView`,
   `BrewingStandView`, `CrafterView`, `EnchantmentView`, `FurnaceView`, `LecternView`,
   `LoomView`, `MerchantView`, `StonecutterView`.

Events that are tied to one menu return the typed view: `PrepareAnvilEvent#getView()` returns
`AnvilView`, `PrepareItemEnchantEvent#getView()` returns `EnchantmentView`, and
`TradeSelectEvent#getView()` returns `MerchantView`.

## Before
Anvil costs lived on `AnvilInventory`, even though they belong to the player's open anvil menu:
```java
AnvilInventory anvil = event.getInventory();
anvil.setRepairCost(5);
```

## Now
`AnvilView`: `getRenameText()`, `getRepairCost()`, `setRepairCost(int)`,
`getRepairItemCountCost()`, `setRepairItemCountCost(int)`, `getMaximumRepairCost()`,
`setMaximumRepairCost(int)`. The matching `AnvilInventory` methods are deprecated for removal, as
is `InventoryView.Property` with `HumanEntity#setWindowProperty`.

## How to use
```java
@EventHandler
public void onPrepareAnvil(PrepareAnvilEvent event) {
    AnvilView view = event.getView();
    if (view.getRepairCost() > 30) {
        view.setMaximumRepairCost(100);
        view.setRepairCost(30); // cap the level cost
    }
}
```

## Migration
- Classes that **extended** `InventoryView` (custom views passed to `openInventory`) must now
  implement it; the class no longer has a constructor or shared method bodies.
- Plugins compiled against 1.20.6 that call `InventoryView` methods keep working: the server
  rewrites those calls when it loads the plugin. Recompile against 1.21 when you can.
- Replace `AnvilInventory` cost methods with the `AnvilView` ones.
