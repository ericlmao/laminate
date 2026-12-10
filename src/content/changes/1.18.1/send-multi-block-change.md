---
title: "You can send many fake block changes to a player in one call"
summary: "Player#sendMultiBlockChange(Map<Location, BlockData>) sends client-side block changes grouped into one packet per chunk section, optionally suppressing light updates."
version: "1.18.1"
build: 166
date: 2022-01-20
type: added
breaking: false
areas: [players, blocks, network]
classes:
  - org.bukkit.entity.Player
prs: [7333]
commits: ["2a306f513c"]
---

## What changed
`Player#sendBlockChange(Location, BlockData)` sends one packet per block. Paper adds a batch variant
that groups changes into vanilla's multi-block-change packet, one per affected chunk section. Like
`sendBlockChange`, it only changes what the player sees; the world is not modified.

## Before
Showing a 10x10x10 preview meant 1000 `sendBlockChange` calls and 1000 packets.

## Now
```java
default void sendMultiBlockChange(@NotNull Map<Location, BlockData> blockChanges);
void sendMultiBlockChange(@NotNull Map<Location, BlockData> blockChanges, boolean suppressLightUpdates);
```
The one-argument version passes `suppressLightUpdates = false`.

## How to use
```java
Map<Location, BlockData> preview = new HashMap<>();
BlockData glass = Material.LIME_STAINED_GLASS.createBlockData();
for (int x = 0; x < 10; x++) {
    for (int z = 0; z < 10; z++) {
        preview.put(origin.clone().add(x, 0, z), glass);
    }
}
player.sendMultiBlockChange(preview);
```
