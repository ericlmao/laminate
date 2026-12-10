---
title: "Shelves have block state, block data and inventory API"
summary: "The new wooden shelf blocks get a Shelf tile state with a 3-slot ShelfInventory, Shelf block data with the new SideChaining interface, and InventoryType.SHELF."
version: "1.21.9"
build: 44
date: 2025-10-02
type: added
breaking: false
areas: [blocks, inventory]
classes:
  - org.bukkit.block.Shelf
  - org.bukkit.inventory.ShelfInventory
  - org.bukkit.block.data.type.Shelf
  - org.bukkit.block.data.SideChaining
  - org.bukkit.event.inventory.InventoryType
prs: []
commits: ["7e706369b4", "2d7f5ea8a3"]
---

## What changed
Minecraft 1.21.9 added wooden shelves (`OAK_SHELF`, `SPRUCE_SHELF`, ... `PALE_OAK_SHELF`,
`CRIMSON_SHELF`, `WARPED_SHELF`) that hold three items and can connect sideways to neighbouring
shelves.

## Now
- `org.bukkit.block.Shelf` (tile state, `TileStateInventoryHolder`): `ShelfInventory getInventory()`
  and `getSnapshotInventory()`.
- `org.bukkit.inventory.ShelfInventory extends Inventory`: `Shelf getHolder()`.
- `InventoryType.SHELF`: 3 slots (added in build 44).
- `org.bukkit.block.data.type.Shelf`: `Directional`, `Waterlogged`, `Powerable` and the new
  `org.bukkit.block.data.SideChaining`, which has `getSideChain()` / `setSideChain(ChainPart)`
  with `ChainPart` values `UNCONNECTED`, `LEFT`, `CENTER`, `RIGHT`.

Paper also fires `BlockRedstoneEvent` when a shelf's power state changes.

## How to use
```java
if (block.getState() instanceof Shelf shelf) {
    ShelfInventory inv = shelf.getInventory();
    inv.setItem(1, ItemStack.of(Material.DIAMOND));
}
if (block.getBlockData() instanceof org.bukkit.block.data.type.Shelf data) {
    getLogger().info("Shelf chain part: " + data.getSideChain());
}
```
