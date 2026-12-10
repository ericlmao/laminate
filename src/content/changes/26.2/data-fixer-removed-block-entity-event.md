---
title: "Beds lost their block entity; AsyncServerDataFixerRemoveBlockEntityEvent rescues the data"
summary: "Minecraft 26.2 removed the bed block entity, so the Bed block state is deprecated for removal and bed items no longer carry BlockStateMeta; the new AsyncServerDataFixerRemoveBlockEntityEvent exposes the persistent data of block entities that the data fixer deletes."
version: "26.2"
build: 57
date: 2026-07-12
type: added
breaking: true
areas: [blocks, persistence, events, items]
classes:
  - io.papermc.paper.event.server.AsyncServerDataFixerRemoveBlockEntityEvent
  - org.bukkit.block.Bed
  - org.bukkit.inventory.ItemType
prs: [14033]
commits: ["e04b266661", "0ae1b4239e"]
---

## What changed
In Minecraft 26.2 beds no longer have a block entity. When old chunks are upgraded, the data
fixer deletes bed block entities, including any `PersistentDataContainer` data a plugin had
stored on them. Paper adds an event that runs at that moment so plugins can move the data
elsewhere.

## Now
- `org.bukkit.block.Bed` (the `TileState`) is `@Deprecated(forRemoval = true, since = "26.2")`;
  bed blocks no longer have that state.
- The 16 bed item types (`ItemType.BLACK_BED`, `BLUE_BED`, ...) are now `ItemType.Typed<ItemMeta>`
  instead of `ItemType.Typed<BlockStateMeta>`.
- `io.papermc.paper.event.server.AsyncServerDataFixerRemoveBlockEntityEvent` (not cancellable):
  - `Key getBlockEntityType()`: the removed block entity type, for example `minecraft:bed`.
  - `Key getWorldKey()`: the world (look it up with `Server#getWorld(Key)`).
  - `BlockPosition getBlockPosition()`.
  - `PersistentDataContainerView getPersistentDataContainerView()`: a read-only view of the data
    that was attached to the block entity.

The event runs during chunk loading, on a chunk worker thread or on the main thread if the chunk
is loaded there. Keep handlers fast and do not block; hand heavy work to your own executor.

## How to use
```java
private static final NamespacedKey OWNER = new NamespacedKey("myplugin", "owner");

@EventHandler
public void onBlockEntityRemoved(AsyncServerDataFixerRemoveBlockEntityEvent event) {
    if (!event.getBlockEntityType().equals(Key.key("minecraft", "bed"))) {
        return;
    }
    String owner = event.getPersistentDataContainerView().get(OWNER, PersistentDataType.STRING);
    if (owner != null) {
        // store it in your own thread-safe storage, keyed by world + position
        bedOwners.put(new BedPos(event.getWorldKey(), event.getBlockPosition()), owner);
    }
}
```

## Migration
- Stop storing data on `Bed` block states; use your own storage, or a nearby block entity.
- Code that casts a bed item's meta to `BlockStateMeta` must handle plain `ItemMeta`.
