---
title: "Workstation inventories now have named slot getters and setters"
summary: "AnvilInventory, GrindstoneInventory, LecternInventory and StonecutterInventory gained default methods such as getFirstItem(), getUpperItem(), getBook(), getInputItem() and getResult() instead of raw slot numbers."
version: "1.15.2"
build: 246
date: 2020-05-05
type: added
breaking: false
areas: [inventory]
classes:
  - org.bukkit.inventory.AnvilInventory
  - org.bukkit.inventory.GrindstoneInventory
  - org.bukkit.inventory.LecternInventory
  - org.bukkit.inventory.StonecutterInventory
prs: [3221]
commits: ["31d7686d26"]
---

## What changed

These inventories had no typed accessors, so plugins used `getItem(0)`, `getItem(2)` and had to
know the slot layout. Paper adds default methods that wrap `getItem` / `setItem`.

## Now

| Interface | Getter / setter pairs (slot) |
| --- | --- |
| `AnvilInventory` | `getFirstItem`/`setFirstItem` (0), `getSecondItem`/`setSecondItem` (1), `getResult`/`setResult` (2) |
| `GrindstoneInventory` | `getUpperItem`/`setUpperItem` (0), `getLowerItem`/`setLowerItem` (1), `getResult`/`setResult` (2) |
| `LecternInventory` | `getBook`/`setBook` (0) |
| `StonecutterInventory` | `getInputItem`/`setInputItem` (0), `getResult`/`setResult` (1) |

All getters return `@Nullable ItemStack`; all setters accept `@Nullable ItemStack`.
`SmithingInventory` got the same treatment in 1.16.2.

## How to use

```java
@EventHandler
public void onAnvil(PrepareAnvilEvent event) {
    AnvilInventory inv = event.getInventory();
    ItemStack left = inv.getFirstItem();
    ItemStack right = inv.getSecondItem();
    if (left != null && right != null && right.getType() == Material.NETHER_STAR) {
        event.setResult(upgraded(left));
    }
}
```
