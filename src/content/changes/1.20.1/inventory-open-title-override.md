---
title: "InventoryOpenEvent can change the title the player sees"
summary: "InventoryOpenEvent#titleOverride(Component) replaces the window title sent to the client when a container opens, without changing the view's own title."
version: "1.20.1"
build: 165
date: 2023-08-26
type: added
breaking: false
areas: [events, inventory, text]
classes:
  - org.bukkit.event.inventory.InventoryOpenEvent
prs: [7540]
commits: ["7d13b7066c"]
---

## What changed
Plugins can now rename a container's window for one opening, for example to show "Shop (page 2)"
on a chest, by setting a title override in the open event.

## Before
The title came from the block's custom name or the vanilla default. Changing it per player meant
cancelling the event and opening a copy of the inventory with a custom title, or rewriting the open
packet.

## Now
- `Component InventoryOpenEvent#titleOverride()`: the override set by another listener, or null.
- `void InventoryOpenEvent#titleOverride(Component)`: set or clear (null) the override.

The override is only the title sent in the open packet; `InventoryView#title()` still returns the
original title. Horse inventories ignore the override, because their title comes from the horse's
display name.

## How to use
```java
@EventHandler
public void onOpen(InventoryOpenEvent event) {
    if (event.getInventory().getHolder() instanceof Chest chest && isBank(chest)) {
        event.titleOverride(Component.text("Bank vault", NamedTextColor.GOLD));
    }
}
```
