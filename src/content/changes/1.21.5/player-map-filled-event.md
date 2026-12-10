---
title: "You can now change the map a player creates from an empty map"
summary: "PlayerMapFilledEvent fires when a player right-clicks an empty map, and lets you replace the filled map item that is created."
version: "1.21.5"
build: 99
date: 2025-05-24
type: added
breaking: false
areas: [players, events, items]
classes:
  - io.papermc.paper.event.player.PlayerMapFilledEvent
prs: [12574]
commits: ["84ee4249c9"]
---

## What changed
Plugins that customise maps (locked maps, custom renderers, map art protection) had to find the
new map in the inventory after the fact.

## Now
`io.papermc.paper.event.player.PlayerMapFilledEvent extends PlayerEvent` (not cancellable):
- `ItemStack getOriginalItem()`: copy of the empty map before it was consumed.
- `ItemStack getCreatedMap()` / `void setCreatedMap(ItemStack)`: the filled map that will be given.

## How to use
```java
@EventHandler
public void onMapFilled(PlayerMapFilledEvent event) {
    ItemStack map = event.getCreatedMap();
    map.editMeta(MapMeta.class, meta -> {
        if (meta.hasMapView()) {
            meta.getMapView().setLocked(true);
        }
    });
    event.setCreatedMap(map);
}
```
