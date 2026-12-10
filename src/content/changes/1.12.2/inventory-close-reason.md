---
title: "InventoryCloseEvent now says why the inventory closed"
summary: "InventoryCloseEvent#getReason() distinguishes the player closing it, teleports, deaths, disconnects, plugins and more, and HumanEntity#closeInventory(Reason) lets plugins pass a reason."
version: "1.12.2"
build: 1481
date: 2018-07-04
type: added
breaking: false
areas: [inventory, events, players]
classes:
  - org.bukkit.event.inventory.InventoryCloseEvent
  - org.bukkit.entity.HumanEntity
prs: []
commits: ["f534210885"]
---

## What changed
`InventoryCloseEvent` has a new `Reason` enum and `getReason()`. `HumanEntity#closeInventory(Reason)`
force-closes the open view with a specific reason.

| Reason | Meaning (javadoc) |
| --- | --- |
| `UNKNOWN` | Unknown reason |
| `TELEPORT` | Player is teleporting |
| `CANT_USE` | Player is no longer permitted to use this inventory |
| `UNLOADED` | The chunk the inventory was in was unloaded |
| `OPEN_NEW` | Opening a new inventory instead |
| `PLAYER` | Closed by the player |
| `DISCONNECT` | Closed due to disconnect |
| `DEATH` | The player died |
| `PLUGIN` | Closed by the Bukkit API |

## Before
Menu plugins could not tell a player pressing Escape from a plugin switching menus or a teleport
closing the view.

## Now
```java
// InventoryCloseEvent
public InventoryCloseEvent(InventoryView transaction, Reason reason);
public Reason getReason();

// HumanEntity
void closeInventory(InventoryCloseEvent.Reason reason);
```
The old `InventoryCloseEvent(InventoryView)` constructor uses `Reason.UNKNOWN`.

## How to use
```java
@EventHandler
public void onClose(InventoryCloseEvent event) {
    if (event.getInventory().getHolder() instanceof ShopMenu
            && event.getReason() == InventoryCloseEvent.Reason.PLAYER) {
        openParentMenu((Player) event.getPlayer());
    }
}
```
