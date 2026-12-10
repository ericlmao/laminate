---
title: "Trades in plugin-made merchant GUIs now fire PlayerPurchaseEvent"
summary: "PlayerPurchaseEvent fires for any merchant trade, including standalone Merchant inventories created with Bukkit.createMerchant; PlayerTradeEvent now extends it for villager trades."
version: "1.16.5"
build: 727
date: 2021-05-24
type: added
breaking: true
areas: [events, inventory, players]
classes:
  - io.papermc.paper.event.player.PlayerPurchaseEvent
  - io.papermc.paper.event.player.PlayerTradeEvent
prs: [5583]
commits: ["afe0785bfe"]
---

## What changed

`PlayerTradeEvent` (1.16.4) only fired for villagers and wandering traders, because it requires an
`AbstractVillager`. Shops built with `Bukkit.createMerchant(...)` had no trade event. The shared
parts moved into a new parent event.

## Now

```java
// io.papermc.paper.event.player.PlayerPurchaseEvent extends PlayerEvent implements Cancellable
public PlayerPurchaseEvent(Player player, MerchantRecipe trade, boolean rewardExp, boolean increaseTradeUses);
@NotNull MerchantRecipe getTrade();
void setTrade(@NotNull MerchantRecipe trade);   // null is no longer accepted
boolean isRewardingExp();          void setRewardExp(boolean rewardExp);
boolean willIncreaseTradeUses();   void setIncreaseTradeUses(boolean increaseTradeUses);

// io.papermc.paper.event.player.PlayerTradeEvent extends PlayerPurchaseEvent
@NotNull AbstractVillager getVillager();
```

## How to use

```java
@EventHandler
public void onPurchase(PlayerPurchaseEvent event) {
    if (event instanceof PlayerTradeEvent) return; // villagers handled elsewhere
    economy.logPurchase(event.getPlayer(), event.getTrade().getResult());
}
```

## Migration

`PlayerTradeEvent#setTrade` used to accept `null`; it now throws a `NullPointerException` for
`null`. Cancel the event instead of clearing the trade.
