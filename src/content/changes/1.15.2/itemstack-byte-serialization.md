---
title: "ItemStacks can now be serialized to NBT bytes that survive version upgrades"
summary: "ItemStack#serializeAsBytes() and ItemStack.deserializeBytes(byte[]) store items as raw NBT with a DataVersion, and run Minecraft's data converter when loading items saved on an older version."
version: "1.15.2"
build: 298
date: 2020-05-17
type: added
breaking: false
areas: [items, persistence]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.UnsafeValues
commits: ["6f196fe701"]
---

## What changed

Bukkit's `ConfigurationSerializable` format (YAML maps via `ItemStack#serialize()`) relies on
Bukkit's own meta conversion and is known to lose or mangle data across Minecraft upgrades. Paper
adds a binary format that is the item's vanilla NBT plus the data version it was saved with. On
load, the server upgrades it with the same data fixers that convert worlds.

## Before

```java
yaml.set("kit.sword", sword);                // ItemStack#serialize()
ItemStack sword = yaml.getItemStack("kit.sword");
```

Or NMS: `CraftItemStack.asNMSCopy(item).save(new NBTTagCompound())` plus manual version handling.

## Now

```java
// org.bukkit.inventory.ItemStack
@NotNull public byte[] serializeAsBytes();
@NotNull public static ItemStack deserializeBytes(@NotNull byte[] bytes);

// org.bukkit.UnsafeValues (implementation hooks)
byte[] serializeItem(ItemStack item);
ItemStack deserializeItem(byte[] data);
```

## How to use

```java
// Store in a database as BLOB or Base64
String encoded = Base64.getEncoder().encodeToString(item.serializeAsBytes());

// Later, possibly after a Minecraft update
ItemStack restored = ItemStack.deserializeBytes(Base64.getDecoder().decode(encoded));
```
