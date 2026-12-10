---
title: "You can now roll enchanting table offers yourself"
summary: "EnchantmentOffer.rollEnchantmentOffers(ItemStack, seed, bookshelfCount, offerAmount) runs the vanilla enchanting table roll, and EnchantmentOffer now implements equals and hashCode."
version: "26.3"
build: 206
date: 2026-10-19
type: added
breaking: false
areas: [enchantments, inventory]
classes:
  - org.bukkit.enchantments.EnchantmentOffer
prs: [12345]
commits: ["e13b4b3d41"]
---

## What changed
The offers an enchanting table shows are computed from the item, a per-player seed and the number
of bookshelves. Plugins that build custom enchanting GUIs, or that want to preview offers, had to
copy that logic or open a real table. The roll is now available as a static method.

## Now
```java
public static @Nullable EnchantmentOffer[] rollEnchantmentOffers(
    ItemStack targetStack, int seed, int bookshelfCount, int offerAmount)
```

- `seed` mirrors `EnchantmentView#getEnchantmentSeed()`.
- `bookshelfCount` is the number of virtual bookshelves to consider.
- The returned array has `offerAmount` entries; entries can be `null` when no offer is rolled
  for that slot.

`EnchantmentOffer` also gained `equals`/`hashCode` (by enchantment, level and cost), and
`setEnchantmentLevel`/`setCost` now validate with the shared positive-number check (the values
must still be greater than 0).

## How to use
```java
@EventHandler
public void onPrepare(PrepareItemEnchantEvent event) {
    EnchantmentView view = event.getView();
    EnchantmentOffer[] preview = EnchantmentOffer.rollEnchantmentOffers(
        event.getItem(), view.getEnchantmentSeed(), 15, 3);
    // compare with event.getOffers(), log them, show them in a custom menu ...
}
```
