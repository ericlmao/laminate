---
title: "You can now override where copper golems put items"
summary: "ItemTransportingEntitySortEvent fires when an item-transporting entity such as a copper golem checks whether its held item belongs in a container, and setResult(ALLOW/DENY/DEFAULT) overrides the vanilla decision."
version: "26.3"
build: 190
date: 2026-10-14
type: added
breaking: false
areas: [events, entities, inventory]
classes:
  - io.papermc.paper.event.entity.ItemTransportingEntitySortEvent
prs: [13811]
commits: ["a0ded751dc"]
---

## What changed
Copper golems sort items into containers using vanilla rules. Plugins had no way to change which
container an item goes to. `io.papermc.paper.event.entity.ItemTransportingEntitySortEvent`
(an `EntityEvent`) is called while the entity inspects a candidate container.

## Now
- `ItemStack getItemStack()`: a copy of the held item.
- `Inventory getContainerInventory()`: the inventory being considered.
- `Event.Result getResult()` / `void setResult(Event.Result)`: `ALLOW` means the item belongs in
  the container, `DENY` means it does not, `DEFAULT` (the initial value) uses vanilla logic.

The event can be called twice for one visit: once before the container is opened and again
before items are added and the container is closed.

## How to use
```java
@EventHandler
public void onSort(ItemTransportingEntitySortEvent event) {
    Inventory target = event.getContainerInventory();
    if (target.getHolder() instanceof Chest chest
            && chest.getPersistentDataContainer().has(ORE_CHEST)) {
        boolean isOre = Tag.ITEMS_COALS.isTagged(event.getItemStack().getType())
            || event.getItemStack().getType().name().startsWith("RAW_");
        event.setResult(isOre ? Event.Result.ALLOW : Event.Result.DENY);
    }
}
```
