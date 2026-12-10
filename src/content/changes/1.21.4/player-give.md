---
title: "Player#give hands items to a player like /give, dropping what does not fit"
summary: "Player#give(ItemStack...) and give(Collection, boolean) add items with vanilla logic and return a PlayerGiveResult listing leftovers and the item entities that were dropped."
version: "1.21.4"
build: 127
date: 2025-01-26
type: added
breaking: false
areas: [players, inventory, items]
classes:
  - org.bukkit.entity.Player
  - io.papermc.paper.entity.PlayerGiveResult
prs: [11995]
commits: ["3af5e77132"]
---

## What changed
Giving items to a player and dropping the rest at their feet is one of the most common plugin
tasks. Paper added a method that does this with the same logic the game uses, and tells you what
happened.

## Before
```java
Map<Integer, ItemStack> rest = player.getInventory().addItem(items);
rest.values().forEach(left -> player.getWorld().dropItem(player.getLocation(), left));
```

## Now
On `Player`:
- `default PlayerGiveResult give(ItemStack... items)`
- `default PlayerGiveResult give(Collection<ItemStack> items)` (drops leftovers)
- `PlayerGiveResult give(Collection<ItemStack> items, boolean dropIfFull)`

`io.papermc.paper.entity.PlayerGiveResult`:
- `Collection<ItemStack> leftovers()`: copies of every stack that did not fully fit, with the
  amount that was not added. They may also appear in `drops()`.
- `Collection<Item> drops()`: item entities spawned by this call. Plugins can cancel item spawns,
  so this does not always match `leftovers()`.

## How to use
```java
PlayerGiveResult result = player.give(ItemStack.of(Material.DIAMOND, 64));
if (!result.leftovers().isEmpty()) {
    player.sendMessage(Component.text("Your inventory was full, the rest was dropped."));
}

// Do not drop anything; keep what did not fit to hand out later
List<ItemStack> rewards = List.of(ItemStack.of(Material.EMERALD, 32), ItemStack.of(Material.GOLDEN_APPLE));
PlayerGiveResult kept = player.give(rewards, false);
pendingRewards.computeIfAbsent(player.getUniqueId(), id -> new ArrayList<>()).addAll(kept.leftovers());
```
