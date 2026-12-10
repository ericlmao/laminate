---
title: "Menus opened with InventoryViewBuilder can now close themselves through a validator"
summary: "InventoryViewBuilder#validator(Predicate<? super HumanEntity>) adds a check that runs every tick and before each click; when it fails, the view closes with InventoryCloseEvent.Reason.CANT_USE."
version: "26.4"
build: 54
date: 2026-12-09
type: added
breaking: false
areas: [inventory]
classes:
  - org.bukkit.inventory.view.builder.InventoryViewBuilder
  - org.bukkit.inventory.view.builder.LocationInventoryViewBuilder
  - org.bukkit.inventory.view.builder.MerchantInventoryViewBuilder
prs: [14526]
commits: ["b17adf1595"]
---

## What changed
Menus built from `MenuType` only had the built-in validity checks (for example
`LocationInventoryViewBuilder#checkReachable(boolean)`). Plugins that wanted to close a GUI
when some condition stopped holding (the player left a region, lost a permission, the backing
object was deleted) had to run their own repeating task. Now the builder accepts a predicate.

## Before
```java
InventoryView view = MenuType.GENERIC_9X3.builder().title(title).build(player);
player.openInventory(view);
// plus a BukkitRunnable that checks the condition and calls player.closeInventory()
```

## Now
```java
InventoryViewBuilder<V> validator(@Nullable Predicate<? super HumanEntity> validator);
```

`LocationInventoryViewBuilder` and `MerchantInventoryViewBuilder` override it with their own
return types. The validator is tested with the viewer at least once per tick and before the
viewer's actions are handled, in addition to the menu's own checks, so it should be cheap. When
it returns `false`, the viewer's actions are ignored and the view is closed with
`InventoryCloseEvent.Reason.CANT_USE`. Calling it again replaces the previous validator;
`null` removes it.

## How to use
```java
InventoryView view = MenuType.GENERIC_9X3.builder()
    .title(Component.text("Shop"))
    .validator(viewer -> viewer.hasPermission("myshop.use") && viewer.getWorld().equals(shopWorld))
    .build(player);
player.openInventory(view);
```
