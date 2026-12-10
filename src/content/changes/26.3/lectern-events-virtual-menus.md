---
title: "Lectern events now work for virtual lectern menus, so getLectern() can be null"
summary: "PlayerTakeLecternBookEvent and PlayerLecternPageChangeEvent now carry the LecternInventory, and their getLectern() returns null when the menu has no lectern block behind it."
version: "26.3"
build: 248
date: 2026-11-10
type: changed
breaking: true
areas: [events, inventory, blocks]
classes:
  - org.bukkit.event.player.PlayerTakeLecternBookEvent
  - io.papermc.paper.event.player.PlayerLecternPageChangeEvent
  - io.papermc.paper.event.player.PlayerChangeBeaconEffectEvent
  - org.bukkit.inventory.LecternInventory
prs: [13439]
commits: ["0727243c94"]
---

## What changed
`MenuType` menus for block entities (lectern, beacon, ...) can be opened without a real block.
Paper's server code now distinguishes a menu bound to a real block entity from a virtual one,
and the lectern events were adjusted so they can fire for virtual lecterns too.

## Before
```java
@EventHandler
public void onTake(PlayerTakeLecternBookEvent event) {
    Location where = event.getLectern().getLocation(); // never null
}
```

## Now
- `PlayerTakeLecternBookEvent#getInventory()` and `PlayerLecternPageChangeEvent#getInventory()`
  return the `LecternInventory`.
- `getLectern()` on both events is now `@Nullable`: `null` when the inventory has no lectern
  holder, for example a virtual lectern menu.
- `PlayerTakeLecternBookEvent#getBook()` now reads the book from the event's inventory.
- `PlayerChangeBeaconEffectEvent#getBeacon()` is documented as "the block at the menu's location",
  which may not be a beacon when the menu is virtual.
- Constructors changed: `PlayerTakeLecternBookEvent(Player, LecternInventory, @Nullable Lectern)`
  and `PlayerLecternPageChangeEvent(Player, LecternInventory, @Nullable Lectern, ItemStack, PageChangeDirection, int, int)`.

## How to use
```java
@EventHandler
public void onPageChange(PlayerLecternPageChangeEvent event) {
    Lectern lectern = event.getLectern();
    if (lectern == null) {
        return; // virtual lectern opened by a plugin
    }
    // real lectern block at lectern.getLocation()
}
```

## Migration
Null-check `getLectern()` before using it. Use `getInventory()` for the book instead of
`getLectern().getInventory()`.
