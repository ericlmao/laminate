---
title: "Open any vanilla menu with MenuType builders; the open* helpers on HumanEntity are deprecated"
summary: "MenuType.Typed gained builder() returning InventoryView builders that can bind a location, a merchant, a title and reachability checks; InventoryView#open() opens the result, and HumanEntity#openAnvil, openWorkbench and friends are deprecated."
version: "1.21.4"
build: 94
date: 2025-01-11
type: added
breaking: true
areas: [inventory]
classes:
  - org.bukkit.inventory.MenuType
  - org.bukkit.inventory.view.builder.InventoryViewBuilder
  - org.bukkit.inventory.view.builder.LocationInventoryViewBuilder
  - org.bukkit.inventory.view.builder.MerchantInventoryViewBuilder
  - org.bukkit.inventory.InventoryView
  - org.bukkit.entity.HumanEntity
  - org.bukkit.Server
prs: [11816, 12013, 12282, 12226]
commits: ["c94922514a", "8eb8e44ac3", "058455e4ca", "a866e366b2"]
---

## What changed
`MenuType` (added in 1.21) let you create a view with `create(player, title)`, but you could not
attach it to a block or a merchant. Each `MenuType.Typed` now has a builder. Location-bound menus
(anvil, crafting table, chest sizes 9x3 and 9x6, furnace, ...) can be tied to a block, merchant
menus to a `Merchant`, and the server can check whether the player is still in reach. The old
one-off helpers on `HumanEntity` are deprecated in favour of this.

## Before
```java
player.openAnvil(location, true);
player.openMerchant(merchant, true);
InventoryView view = MenuType.CRAFTING.create(player, Component.text("Crafting"));
player.openInventory(view);
```

## Now
- `MenuType.Typed<V, B extends InventoryViewBuilder<V>>`: the interface has a second type
  parameter, and `B builder()`.
- `InventoryViewBuilder<V>`: `copy()`, `title(@Nullable Component)`, `V build(HumanEntity player)`.
- `LocationInventoryViewBuilder<V>`: adds `location(Location)` and `checkReachable(boolean)`. Used
  by most block menus (`ANVIL`, `CRAFTING`, `FURNACE`, `GENERIC_9X3`, `GENERIC_9X6`, ...).
- `MerchantInventoryViewBuilder<V>`: adds `merchant(Merchant)` and `checkReachable(boolean)`. Used by
  `MenuType.MERCHANT`.
- `GENERIC_9X1`, `9X2`, `9X4`, `9X5` use the plain `InventoryViewBuilder`.
- `InventoryView#open()` opens the view for its player (#12282, build 217).
- A `null` title now means "use the menu's default title", in builders and in
  `MenuType.Typed#create(HumanEntity, @Nullable Component)`; `create(HumanEntity)` was added
  (#12013, build 164).
- `Server#createMerchant()` / `Bukkit.createMerchant()` create a merchant without a title;
  `createMerchant(Component)` is deprecated because the title now belongs to the view.
- Deprecated on `HumanEntity`: `openWorkbench`, `openEnchanting`, `openMerchant` (both overloads),
  `openAnvil`, `openCartographyTable`, `openGrindstone`, `openLoom`, `openSmithingTable`,
  `openStonecutter`.

From the javadoc: with `checkReachable(true)` and no location the view closes as soon as it opens.
With `checkReachable(false)` and a matching block at the location, the view stays open even if the
block is destroyed.

## How to use
```java
// An anvil menu bound to a real anvil block, closed when the player walks away
MenuType.ANVIL.builder()
    .location(anvilBlock.getLocation())
    .checkReachable(true)
    .title(Component.text("Repair"))
    .build(player)
    .open();

// A trader menu without a villager
Merchant merchant = Bukkit.createMerchant();
MerchantRecipe recipe = new MerchantRecipe(ItemStack.of(Material.DIAMOND), 10);
recipe.addIngredient(ItemStack.of(Material.EMERALD, 5));
merchant.setRecipes(List.of(recipe));
MenuType.MERCHANT.builder()
    .merchant(merchant)
    .title(Component.text("Gem trader"))
    .build(player)
    .open();
```

## Migration
- Code that names the type, such as `MenuType.Typed<AnvilView> type = MenuType.ANVIL;`, no longer
  compiles. Use `var`, or add the builder type:
  `MenuType.Typed<AnvilView, LocationInventoryViewBuilder<AnvilView>>`.
- The `HumanEntity#open*` methods still work but are deprecated; replace them with the matching
  `MenuType` builder.
- The builders are `@ApiStatus.Experimental`.
