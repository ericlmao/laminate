---
title: "LivingEntity#getActiveItem never returns null; HumanEntity#getItemInUse is deprecated"
summary: "getActiveItem() is now @NotNull (an empty stack when nothing is used), and the Bukkit duplicate HumanEntity#getItemInUse() is deprecated in its favour."
version: "1.19"
build: 36
date: 2022-06-24
type: changed
breaking: false
areas: [entities, items]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.HumanEntity
prs: [7995]
commits: ["5593f4edd3"]
---

## What changed
Paper's "hand raised / item use" API on `LivingEntity` was cleaned up after Bukkit added
`HumanEntity#getItemInUse()`, which overlaps with Paper's `LivingEntity#getActiveItem()`.

## Before
`LivingEntity#getActiveItem()` was annotated `@Nullable` and returned `null` when the entity was not
using an item. Players had two ways to ask the same question.

## Now
- `@NotNull ItemStack LivingEntity#getActiveItem()`: the item being used (eaten, drawn, blocked with),
  or an empty stack when there is none.
- `HumanEntity#getItemInUse()` is `@Deprecated` with the note "Deprecated in favor of
  `LivingEntity#getActiveItem()`".

Related methods on `LivingEntity` are unchanged: `getItemUseRemainingTime()`, `getHandRaisedTime()`,
`isHandRaised()`, `getHandRaised()`, `clearActiveItem()`.

## How to use
```java
ItemStack using = player.getActiveItem();
if (!using.getType().isAir() && using.getType() == Material.BOW) {
    player.sendMessage("Drawing for " + player.getHandRaisedTime() + " ticks");
}
```

## Migration
Replace `getItemInUse()` with `getActiveItem()` and replace `== null` checks with
`getType().isAir()`.
