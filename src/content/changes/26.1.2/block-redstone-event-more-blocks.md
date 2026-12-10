---
title: "BlockRedstoneEvent now fires for more blocks and validates the new current"
summary: "BlockRedstoneEvent is now called for skulls, copper bulbs, bells, target blocks, note blocks and wind-charge-activated buttons and levers, several wrong old/new values were fixed, and setNewCurrent rejects values outside 0 to 15."
version: "26.1.2"
build: 58
date: 2026-05-03
type: changed
breaking: false
areas: [blocks, events]
classes:
  - org.bukkit.event.block.BlockRedstoneEvent
prs: [12206]
commits: ["11dbf11014"]
---

## What changed
`BlockRedstoneEvent` is meant to report changes to a block's `powered` or `power` state, but many
blocks skipped it or passed wrong values. Paper now calls it in more places and documents how
two-state blocks are represented.

## Before
- No event for skulls, copper bulbs, bells, target blocks, note blocks, or buttons and levers
  activated by a wind charge.
- Lightning rods only fired for 0 to 15, not 15 to 0.
- Command blocks fired even when nothing changed.
- Detector rails passed the same value as old and new current.
- Trapdoors did not fire when already open and then powered.
- Doors and trapdoors reported the received power instead of 0/15.
- Iron and gold pressure plate power changes were not reported correctly.
- `setNewCurrent` accepted any int.

## Now
- The event fires for the blocks above and the listed bugs are fixed.
- For blocks with a boolean `powered` property, "on" is reported as 15 and "off" as 0. Setting a
  different new current prevents most of the block's reaction.
- `getOldCurrent()`, `getNewCurrent()` and `setNewCurrent(int)` are annotated `@IntRange(from = 0, to = 15)`;
  `setNewCurrent` throws `IllegalArgumentException` outside that range.

## How to use
```java
@EventHandler
public void onRedstone(BlockRedstoneEvent event) {
    // Note blocks in the lobby world ignore redstone
    Block block = event.getBlock();
    if (block.getType() == Material.NOTE_BLOCK
            && block.getWorld().getKey().equals(new NamespacedKey(plugin, "lobby"))) {
        event.setNewCurrent(event.getOldCurrent());
    }
}
```

## Migration
Listeners that assumed the event only fires for redstone wire, repeaters and similar components
now see more calls. Code passing values outside 0 to 15 to `setNewCurrent` now fails.
