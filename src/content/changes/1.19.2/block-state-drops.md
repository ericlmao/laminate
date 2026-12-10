---
title: "Get the drops of a block state, and check whether a tool is preferred for a block"
summary: "BlockState#getDrops() returns what a captured block state would drop (optionally for a tool and entity), and BlockData#isPreferredTool(ItemStack) tells whether a tool is the right one to break the block."
version: "1.19.2"
build: 188
date: 2022-10-01
type: added
breaking: false
areas: [blocks, items]
classes:
  - org.bukkit.block.BlockState
  - org.bukkit.block.data.BlockData
prs: [8284, 8440]
commits: ["6d1409316e", "77a50b95da"]
---

## What changed
`Block#getDrops(...)` only works for a block that is placed in the world right now. Paper adds the
same calculation for `BlockState`, which also covers snapshots you captured earlier, and a tool
check on `BlockData`.

## Now
On `BlockState` (all return an unmodifiable collection):
- `Collection<ItemStack> getDrops()`
- `Collection<ItemStack> getDrops(@Nullable ItemStack tool)`
- `Collection<ItemStack> getDrops(ItemStack tool, @Nullable Entity entity)`

On `BlockData`:
- `boolean isPreferredTool(ItemStack tool)`: whether the item is a correct tool for this block. In
  some cases this decides whether the block drops anything.

`77a50b95da` (build 199) added `@Unmodifiable` to the `getDrops` return types.

## How to use
```java
@EventHandler
public void onBreak(BlockBreakEvent event) {
    ItemStack tool = event.getPlayer().getInventory().getItemInMainHand();
    BlockState state = event.getBlock().getState();
    if (!state.getBlockData().isPreferredTool(tool)) {
        event.getPlayer().sendActionBar(Component.text("Wrong tool, nothing will drop"));
    }
    getLogger().info("Drops: " + state.getDrops(tool, event.getPlayer()));
}
```
