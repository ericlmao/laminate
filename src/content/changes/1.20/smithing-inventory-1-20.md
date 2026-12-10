---
title: "Smithing inventories use the 1.20 three-input layout"
summary: "The experimental SMITHING_NEW inventory type is deprecated for removal because every smithing table now uses the template + equipment + mineral layout, and SmithingInventory's slot helpers point at the right slots."
version: "1.20"
build: 3
date: 2023-06-09
type: changed
breaking: true
areas: [inventory, recipes]
classes:
  - org.bukkit.event.inventory.InventoryType
  - org.bukkit.inventory.SmithingInventory
prs: [9290, 9325]
commits: ["dc30ee591d", "f8cfdd4ba9"]
---

## What changed
In 1.19.4 the new smithing table (with a template slot) was an experimental feature and the API
had a separate `InventoryType.SMITHING_NEW` for it. In 1.20 it is the only smithing table, so
Paper reports every smithing table as `InventoryType.SMITHING` and the helper methods on
`SmithingInventory` were renumbered to match the three input slots.

## Before
- Smithing tables opened with the 1.20 layout were reported as `InventoryType.SMITHING_NEW`.
- `getInputEquipment()` read slot 0 and `getInputMineral()` read slot 1, which in the new layout
  are the template and the equipment.

## Now
- `InventoryType.SMITHING_NEW` is `@Deprecated(forRemoval = true)`; use `SMITHING`.
- `SmithingInventory` slot helpers:
  - `getInputTemplate()` / `setInputTemplate(ItemStack)`: slot 0 (new).
  - `getInputEquipment()` / `setInputEquipment(ItemStack)`: slot 1.
  - `getInputMineral()` / `setInputMineral(ItemStack)`: slot 2.
- `getResult()`/`setResult(ItemStack)` use the vanilla result slot (3).

## How to use
```java
@EventHandler
public void onPrepare(PrepareSmithingEvent event) {
    SmithingInventory inv = event.getInventory();
    ItemStack template = inv.getInputTemplate();
    ItemStack armor = inv.getInputEquipment();
    if (template != null && template.getType() == Material.NETHERITE_UPGRADE_SMITHING_TEMPLATE) {
        // ...
    }
}
```

## Migration
Code that checked for `SMITHING_NEW` should check for `SMITHING`. Code that relied on the old slot
numbering of `getInputEquipment()`/`getInputMineral()` now gets the item one slot further along,
which is the correct item for the 1.20 table.
