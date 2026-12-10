---
title: "HumanEntity#fireworkBoost() boosts a gliding entity without a firework item"
summary: "A new no-argument fireworkBoost() boosts with default flight duration, fireworkBoost(ItemStack) accepts any item with a FIREWORKS component, and Player#boostElytra(ItemStack) is now formally deprecated."
version: "26.1.2"
build: 62
date: 2026-05-10
type: added
breaking: false
areas: [players, entities, items]
classes:
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.Player
prs: [13088]
commits: ["687ba1e391"]
---

## What changed
Boosting a gliding player through the API no longer needs a firework rocket item, and the javadoc
now describes the data component based behaviour.

## Before
- `Firework HumanEntity#fireworkBoost(ItemStack fireworkItemStack)` threw
  `IllegalArgumentException` if the item was not a firework rocket, and required an elytra.
- `Player#boostElytra(ItemStack)` was a Paper duplicate without a deprecation annotation.

## Now
- `@Nullable Firework HumanEntity#fireworkBoost(ItemStack boosterItem)`: works while
  `isGliding()` is true with any item that has the `GLIDER` data component equipped. The boost
  power follows `Fireworks#flightDuration()` of the item's `FIREWORKS` component. Does not fire
  `PlayerElytraBoostEvent`.
- `@Nullable default Firework HumanEntity#fireworkBoost()`: same, using `ItemStack.empty()` as the
  booster item.
- `Player#boostElytra(ItemStack)` is `@Deprecated(since = "1.20.5")` and still throws
  `IllegalStateException` if the player is not gliding.

## How to use
```java
@EventHandler
public void onSneak(PlayerToggleSneakEvent event) {
    Player player = event.getPlayer();
    if (event.isSneaking() && player.isGliding() && player.hasPermission("glide.boost")) {
        player.fireworkBoost();
    }
}
```

## Migration
Replace `player.boostElytra(item)` with `player.fireworkBoost(item)` (check `isGliding()` first if
you relied on the exception).
