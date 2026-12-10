---
title: "You can now change the drops when pistons or liquids break blocks"
summary: "BlockBreakBlockEvent fires when a block forces another block to break and drop items (pistons and flowing liquids) and exposes a mutable drop list."
version: "1.17.1"
build: 213
date: 2021-08-25
type: added
breaking: false
areas: [events, blocks]
classes:
  - io.papermc.paper.event.block.BlockBreakBlockEvent
prs: [4989]
commits: ["61a09c5102"]
---

## What changed
`io.papermc.paper.event.block.BlockBreakBlockEvent` is called "when a block forces another block to
break and drop items". The javadoc lists the current callers as pistons and liquid flow.

The event is not cancellable. It gives access to the drops before they spawn.

## Before
Only player breaks (`BlockBreakEvent`, `BlockDropItemEvent`) let plugins see drops. Blocks broken by
pistons or water dropped their items with no event to change them.

## Now
```java
public class BlockBreakBlockEvent extends BlockEvent {
    public Block getBlock();             // the block being broken
    public Block getSource();            // the piston or liquid block causing it
    public List<ItemStack> getDrops();   // mutable
}
```

## How to use
```java
@EventHandler
public void onWashedAway(BlockBreakBlockEvent event) {
    if (event.getSource().getType() == Material.WATER) {
        event.getDrops().clear(); // farms cannot harvest with water
    }
}
```
