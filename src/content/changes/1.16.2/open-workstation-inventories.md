---
title: "You can now open anvil, grindstone, loom, smithing, stonecutter and cartography table GUIs"
summary: "HumanEntity gained openAnvil, openCartographyTable, openGrindstone, openLoom, openSmithingTable and openStonecutter, each taking a Location and a force flag like openWorkbench."
version: "1.16.2"
build: 188
date: 2020-09-10
type: added
breaking: false
areas: [inventory, players]
classes:
  - org.bukkit.entity.HumanEntity
commits: ["794e6baf14"]
---

## What changed

Bukkit only had `openWorkbench(Location, boolean)` and `openEnchanting(Location, boolean)` for
opening a working station GUI. `Bukkit.createInventory(holder, InventoryType.ANVIL)` creates a
custom inventory rather than the block's own container. Paper adds openers for the remaining
stations, matching the existing `openWorkbench`/`openEnchanting` pattern.

## Now

```java
// org.bukkit.entity.HumanEntity
@Nullable InventoryView openAnvil(@Nullable Location location, boolean force);
@Nullable InventoryView openCartographyTable(@Nullable Location location, boolean force);
@Nullable InventoryView openGrindstone(@Nullable Location location, boolean force);
@Nullable InventoryView openLoom(@Nullable Location location, boolean force);
@Nullable InventoryView openSmithingTable(@Nullable Location location, boolean force);
@Nullable InventoryView openStonecutter(@Nullable Location location, boolean force);
```

`location` is where the GUI is "attached" (defaults to the player's location when `null`). With
`force = false`, nothing opens unless the matching block is at that location and the method
returns `null`; with `force = true` the GUI opens anyway.

## How to use

```java
getCommand("anvil").setExecutor((sender, command, label, args) -> {
    if (sender instanceof Player) {
        ((Player) sender).openAnvil(null, true); // portable anvil
    }
    return true;
});
```
