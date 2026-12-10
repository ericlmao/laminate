---
title: "You can now react when a merchant's trade result is recalculated"
summary: "TradeResultUpdateEvent fires whenever a merchant inventory recomputes its result slot, with the matched MerchantRecipe and a copy of the result."
version: "26.4"
build: 55
date: 2026-12-09
type: added
breaking: false
areas: [events, inventory]
classes:
  - io.papermc.paper.event.inventory.TradeResultUpdateEvent
prs: [14527]
commits: ["2ce32de6d0"]
---

## What changed
There was no event for the moment a villager or wandering trader (or a custom `Merchant`)
matches the payment items against its offers and fills the result slot. The new
`io.papermc.paper.event.inventory.TradeResultUpdateEvent` (an `InventoryEvent`) is called each
time that happens, including when the payment slots are emptied. It can fire several times for
one click and is not cancellable; it reports the outcome.

## Now
- `@Nullable MerchantRecipe getRecipe()`: the recipe matching the payment items. It can be an
  out-of-stock recipe, in which case the result is `null`.
- `@Nullable ItemStack getResult()`: a copy of the calculated result.
- `Merchant getMerchant()`, `MerchantInventory getInventory()`, `MerchantView getView()`.

## How to use
```java
@EventHandler
public void onTradeResult(TradeResultUpdateEvent event) {
    MerchantRecipe recipe = event.getRecipe();
    if (recipe != null && event.getResult() == null) {
        event.getView().getPlayer().sendActionBar(
            Component.text("This trade is sold out", NamedTextColor.RED));
    }
}
```
