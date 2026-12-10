---
title: "One event now covers result slots in anvils and grindstones"
summary: "New PrepareResultEvent is the common parent of PrepareAnvilEvent and PrepareGrindstoneEvent; PrepareGrindstoneEvent is deprecated in favour of listening to the parent or checking the inventory type."
version: "1.16.1"
build: 61
date: 2020-07-05
type: added
breaking: false
areas: [events, inventory]
classes:
  - com.destroystokyo.paper.event.inventory.PrepareResultEvent
  - com.destroystokyo.paper.event.inventory.PrepareGrindstoneEvent
  - org.bukkit.event.inventory.PrepareAnvilEvent
prs: [3776]
commits: ["178a6e502d"]
---

## What changed

`PrepareResultEvent` fires when an inventory with a result slot recomputes its result. Bukkit's
`PrepareAnvilEvent` now extends it, and Paper's `PrepareGrindstoneEvent` (added in 1.15.2) was
rewritten as a subclass. One listener can now handle every result-slot inventory.

## Before

Separate listeners for `PrepareAnvilEvent` and `PrepareGrindstoneEvent`, each with its own
`getResult()` / `setResult()`.

## Now

```java
// com.destroystokyo.paper.event.inventory.PrepareResultEvent extends InventoryEvent
public PrepareResultEvent(@NotNull InventoryView inventory, @Nullable ItemStack result);
@Nullable public ItemStack getResult();
public void setResult(@Nullable ItemStack result);
```

- `PrepareAnvilEvent extends PrepareResultEvent` (was `extends InventoryEvent`). Its
  `getResult()`/`setResult()` delegate to the parent, and it no longer has its own `HandlerList`
  field (the `getHandlers()`/`getHandlerList()` pair is commented out), so it uses
  `PrepareResultEvent`'s handler list.
- `PrepareGrindstoneEvent extends PrepareResultEvent` and is `@Deprecated`.

## How to use

```java
@EventHandler
public void onPrepareResult(PrepareResultEvent event) {
    ItemStack result = event.getResult();
    if (result != null && isSoulbound(result)) {
        event.setResult(null); // block repairing or disenchanting soulbound items anywhere
    }
}
```

## Migration

Listeners on `PrepareAnvilEvent` still work. Because the anvil event now shares the parent's
handler list, a `PrepareResultEvent` listener receives anvil and grindstone events; check
`event.getInventory().getType()` if you only want one. Replace `PrepareGrindstoneEvent` with
`PrepareResultEvent` plus an `InventoryType.GRINDSTONE` check.
