---
title: "You can now intercept and change villager trades as they happen"
summary: "PlayerTradeEvent fires when a player completes a trade with a villager or wandering trader; it can be cancelled and lets you change the trade, the experience reward and whether the trade counts as a use."
version: "1.16.4"
build: 349
date: 2020-12-28
type: added
breaking: false
areas: [events, entities, players]
classes:
  - io.papermc.paper.event.player.PlayerTradeEvent
commits: ["fb7503399a"]
---

## What changed

Bukkit has events for villagers acquiring trades (`VillagerAcquireTradeEvent`) and replenishing
them, but nothing for the moment a player takes the result of a trade. Paper adds it.

## Before

Plugins listened to `InventoryClickEvent` on the merchant result slot and reconstructed which
recipe was used, which breaks with shift-clicks and the trade-selection button.

## Now

```java
// io.papermc.paper.event.player.PlayerTradeEvent extends PlayerEvent implements Cancellable
public PlayerTradeEvent(Player player, AbstractVillager villager, MerchantRecipe trade,
                        boolean rewardExp, boolean increaseTradeUses);
@NotNull AbstractVillager getVillager();
@NotNull MerchantRecipe getTrade();
void setTrade(@Nullable MerchantRecipe trade);    // used to determine the next prices
boolean isRewardingExp();          void setRewardExp(boolean rewardExp);
boolean willIncreaseTradeUses();   void setIncreaseTradeUses(boolean increaseTradeUses);
```

In 1.16.5 the event was split: `PlayerPurchaseEvent` became the parent (for any merchant,
including plugin-made `Merchant` GUIs) and `PlayerTradeEvent` extends it for villagers.

## How to use

```java
@EventHandler
public void onTrade(PlayerTradeEvent event) {
    if (event.getVillager() instanceof WanderingTrader) {
        event.setIncreaseTradeUses(false); // wandering traders never run out
    }
    if (isNewbie(event.getPlayer())) {
        event.setRewardExp(false); // no villager XP farming on newbie accounts
    }
}
```
