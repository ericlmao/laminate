---
title: "ItemStack gains quantity, lore and item flag shortcuts"
summary: "asOne, asQuantity, add, subtract, getLore/setLore and item flag methods work directly on ItemStack without fetching ItemMeta yourself."
version: "1.12.2"
build: 1468
date: 2018-06-23
type: added
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.ItemStack
prs: []
commits: ["ff572760c4", "5659d66915"]
---

## What changed
New methods on `org.bukkit.inventory.ItemStack`:

- `asOne()` / `asQuantity(int)` return a clone with the given amount.
- `add()` / `add(int)` raise the amount on this stack, capped at the max stack size.
- `subtract()` / `subtract(int)` lower it; at 0 or below the item becomes invalid (empty).
  `5659d66915` fixed `subtract(int)`, which added instead of subtracting in build 1468.
- `getLore()` returns `null` when there is no lore; `setLore(List<String>)` (null removes it).
- `addItemFlags(ItemFlag...)`, `removeItemFlags(ItemFlag...)`, `getItemFlags()`,
  `hasItemFlag(ItemFlag)`.

`add` and `subtract` return the same stack, not a copy. The meta helpers call `getItemMeta()` /
`setItemMeta()` internally.

## Before
```java
ItemStack one = stack.clone();
one.setAmount(1);
ItemMeta meta = stack.getItemMeta();
meta.setLore(lore);
stack.setItemMeta(meta);
```

## Now
```java
public ItemStack asOne();
public ItemStack asQuantity(int qty);
public ItemStack add();
public ItemStack add(int qty);
public ItemStack subtract();
public ItemStack subtract(int qty);
@Nullable public List<String> getLore();
public void setLore(List<String> lore);
public void addItemFlags(ItemFlag... itemFlags);
public void removeItemFlags(ItemFlag... itemFlags);
public Set<ItemFlag> getItemFlags();
public boolean hasItemFlag(ItemFlag flag);
```

## How to use
```java
ItemStack hand = player.getInventory().getItemInMainHand();
ItemStack sample = hand.asOne();
hand.subtract(); // consume one from the stack in hand
sample.setLore(Arrays.asList("Sample item"));
sample.addItemFlags(ItemFlag.HIDE_ATTRIBUTES);
```
