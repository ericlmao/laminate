---
title: "MenuType lets plugins open any vanilla menu, such as an anvil or smithing table, with a title"
summary: "The new MenuType registry (Registry.MENU) creates typed InventoryViews for every vanilla menu, which can be opened for a player with a Component title."
version: "1.21.1"
build: 78
date: 2024-09-15
type: added
breaking: false
areas: [inventory]
classes:
  - org.bukkit.inventory.MenuType
  - org.bukkit.inventory.MenuType$Typed
  - org.bukkit.Registry
prs: [11405]
commits: ["d1a72eac31", "acdd6d35ad", "9b1ee0d87d"]
---

## What changed
Upstream Bukkit (PR-1049) added `org.bukkit.inventory.MenuType`, one constant per vanilla menu
(`GENERIC_9X3`, `ANVIL`, `SMITHING`, `CRAFTER_3X3`, ...). Each typed constant creates the matching
`InventoryView` subtype, so plugins can open real vanilla menus, including ones that have no
`InventoryType` equivalent, and give them a title. Paper made `MenuType` a `FeatureDependant`
and added `RegistryKey.MENU` and the generated `MenuTypeKeys`.

## Before
Menus were opened with `Bukkit.createInventory(...)` and `player.openInventory(inventory)`, which
only supports some `InventoryType`s and does not create the typed views introduced in 1.21.

## Now
- `MenuType.Typed<V extends InventoryView>#create(HumanEntity player, Component title)` returns a
  view of type `V`; a `String` title overload exists as well.
- `MenuType#getInventoryViewClass()`
- `Registry.MENU`

`MenuType` is marked `@ApiStatus.Experimental`.

## How to use
```java
AnvilView view = MenuType.ANVIL.create(player, Component.text("Rename your pet"));
view.setMaximumRepairCost(0);
player.openInventory(view);
```
