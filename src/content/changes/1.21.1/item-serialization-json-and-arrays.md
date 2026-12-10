---
title: "Items can now be serialized to JSON and item arrays to a single byte array"
summary: "UnsafeValues#serializeItemAsJson / deserializeItemFromJson convert items to and from Gson JsonObjects with data versioning, and ItemStack.serializeItemsAsBytes / deserializeItemsFromBytes store whole inventories in one byte array."
version: "1.21.1"
build: 73
date: 2024-09-08
type: added
breaking: false
areas: [items, persistence, inventory]
classes:
  - org.bukkit.UnsafeValues
  - org.bukkit.inventory.ItemStack
prs: [11235, 10387]
commits: ["b09eaf2e8d", "81d94483a2"]
---

## What changed
Paper already had `ItemStack#serializeAsBytes()` for single items. Two additions make storing
items easier:

- **JSON** (PR 11235, build 73): `Bukkit.getUnsafe().serializeItemAsJson(ItemStack)` returns a
  `com.google.gson.JsonObject`; `deserializeItemFromJson(JsonObject)` reads it back, migrated to the
  current data version through Minecraft's data converter. Serializing `ItemStack.empty()` throws
  `IllegalArgumentException`. The javadoc warns that the JSON format changes between versions, so
  it is meant for development use, not for configuration files or user input.
- **Arrays** (PR 10387, build 92): `ItemStack.serializeItemsAsBytes(Collection<ItemStack>)`,
  `serializeItemsAsBytes(ItemStack[])` and `ItemStack.deserializeItemsFromBytes(byte[])` store a
  whole list in one array. `null` and empty items are kept as `ItemStack.empty()`, so slot
  positions survive the round trip.

## Before
Storing an inventory meant serializing every slot separately with `serializeAsBytes()` and
writing your own length-prefixed format, or using Bukkit's `ConfigurationSerializable` output,
which the new javadoc calls unsafe for data migrations.

## How to use
```java
// Save and restore a player's inventory contents
byte[] data = ItemStack.serializeItemsAsBytes(player.getInventory().getContents());
database.save(player.getUniqueId(), data);

ItemStack[] restored = ItemStack.deserializeItemsFromBytes(database.load(player.getUniqueId()));
player.getInventory().setContents(restored);

// JSON, for example for a debug dump
JsonObject json = Bukkit.getUnsafe().serializeItemAsJson(player.getInventory().getItemInMainHand());
```
`database` stands for your own storage code.
