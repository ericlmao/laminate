---
title: "Edit an ItemStack's PDC without ItemMeta, and copy data components between stacks"
summary: "ItemStack#editPersistentDataContainer(Consumer) edits the persistent data container directly, and ItemStack#copyDataFrom(ItemStack, Predicate<DataComponentType>) copies selected data components (and removals) from another stack."
version: "1.21.4"
build: 153
date: 2025-02-16
type: added
breaking: false
areas: [items, persistence, data-components]
classes:
  - org.bukkit.inventory.ItemStack
prs: [12022, 12224]
commits: ["608f004a2c", "c467df95a2"]
---

## What changed
Two shortcuts on `ItemStack`:

- Writing to an item's `PersistentDataContainer` required going through `ItemMeta`
  (`editMeta(meta -> meta.getPersistentDataContainer().set(...))`), which converts the whole item
  meta. `editPersistentDataContainer` edits the container directly (#12022, build 153).
- Copying a few data components from one item to another required reading and setting each one.
  `copyDataFrom` takes a filter (#12224, build 221).

## Now
- `boolean editPersistentDataContainer(Consumer<PersistentDataContainer> consumer)`: the container
  is only valid inside the consumer. Returns `false` if the edit failed, for example on empty or
  invalid stacks.
- `void copyDataFrom(ItemStack source, Predicate<DataComponentType> filter)` (experimental): copies
  component values and component removals for every type the filter accepts.

## How to use
```java
NamespacedKey owner = new NamespacedKey(plugin, "owner");
sword.editPersistentDataContainer(pdc ->
    pdc.set(owner, PersistentDataType.STRING, player.getUniqueId().toString()));

// Make a golden carrot that is eaten and glints like an enchanted golden apple
Set<DataComponentType> types = Set.of(
    DataComponentTypes.CONSUMABLE,
    DataComponentTypes.ENCHANTMENT_GLINT_OVERRIDE,
    DataComponentTypes.RARITY);
ItemStack carrot = ItemStack.of(Material.GOLDEN_CARROT);
carrot.copyDataFrom(ItemStack.of(Material.ENCHANTED_GOLDEN_APPLE), types::contains);
```
