---
title: "PersistentDataContainer#has(key) checks for a key regardless of type"
summary: "A new has(NamespacedKey) overload returns whether any value is stored under the key, without needing to know its PersistentDataType."
version: "1.18.1"
build: 142
date: 2022-01-09
type: added
breaking: false
areas: [persistence]
classes:
  - org.bukkit.persistence.PersistentDataContainer
prs: [7278]
commits: ["a736c1a3c7"]
---

## What changed
`PersistentDataContainer#has(NamespacedKey key, PersistentDataType<T, Z> type)` only returns `true`
if the stored value matches the given type. Paper adds an overload that only checks the key.

## Before
```java
boolean tagged = pdc.has(key, PersistentDataType.STRING)
        || pdc.has(key, PersistentDataType.INTEGER)
        || pdc.getKeys().contains(key);
```

## Now
```java
boolean has(@NotNull NamespacedKey key);
```

## How to use
```java
private final NamespacedKey owner = new NamespacedKey(plugin, "owner");

@EventHandler
public void onDrop(PlayerDropItemEvent event) {
    ItemStack item = event.getItemDrop().getItemStack();
    if (item.hasItemMeta() && item.getItemMeta().getPersistentDataContainer().has(owner)) {
        event.setCancelled(true); // owned items cannot be dropped
    }
}
```
