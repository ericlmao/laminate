---
title: "Control how much experience Mending consumes in PlayerItemMendEvent"
summary: "PlayerItemMendEvent gained getDurabilityToXpOperation()/setDurabilityToXpOperation(IntUnaryOperator) and getConsumedExperience(), so you can change the durability-to-XP rate of Mending."
version: "1.19.4"
build: 544
date: 2023-05-31
type: added
breaking: false
areas: [events, items, enchantments]
classes:
  - org.bukkit.event.player.PlayerItemMendEvent
prs: [7382]
commits: ["2eda177116"]
---

## What changed
`PlayerItemMendEvent` let you change how much durability an XP orb repairs (`setRepairAmount`), but
the XP taken from the orb was always computed by vanilla's formula. Paper makes that formula part of
the event.

## Now
- `IntUnaryOperator getDurabilityToXpOperation()`: turns the repair amount into the XP consumed from
  the orb. The default is `amount -> amount / 2`.
- `void setDurabilityToXpOperation(IntUnaryOperator)`
- `int getConsumedExperience()`: the operation applied to `getRepairAmount()`
- New internal constructor with the operation; the previous five-argument constructor is deprecated.

## How to use
```java
@EventHandler
public void onMend(PlayerItemMendEvent event) {
    // Expensive mending: every point of durability costs one full XP point.
    event.setDurabilityToXpOperation(amount -> amount);
}
```
