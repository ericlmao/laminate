---
title: "ItemStack#isEmpty and ItemStack.empty() for checking and creating empty stacks"
summary: "ItemStack#isEmpty returns true for air or a stack size of 0, ItemStack.empty() creates an empty stack, and the cursor getters are now @NotNull because they return an empty stack instead of null."
version: "1.20.1"
build: 185
date: 2023-09-16
type: added
breaking: false
areas: [items, inventory]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.InventoryView
  - org.bukkit.event.inventory.InventoryClickEvent
prs: [9664]
commits: ["deb92c2129"]
---

## What changed
Inventory code is full of `item == null || item.getType().isAir() || item.getAmount() <= 0` checks.
Paper adds one method for it and a factory for an empty stack.

## Before
```java
ItemStack cursor = event.getCursor();
if (cursor == null || cursor.getType().isAir()) {
    return;
}
```

## Now
- `boolean ItemStack#isEmpty()`: true if the type is air or the amount is 0 or less.
- `static ItemStack ItemStack.empty()`: a new stack of air with amount 0.
- `InventoryClickEvent#getCursor()` and `InventoryView#getCursor()` are annotated `@NotNull`; their
  javadoc now says they return an empty stack when the player holds nothing.

## How to use
```java
@EventHandler
public void onClick(InventoryClickEvent event) {
    if (event.getCursor().isEmpty()) {
        return;
    }
    // the player is holding something on the cursor
}
```
