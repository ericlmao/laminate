---
title: "Attribute modifiers are now identified by NamespacedKey instead of UUID"
summary: "Minecraft 1.21 replaced attribute modifier UUIDs and names with resource locations; AttributeModifier gained NamespacedKey constructors and getKey(), and the UUID-based constructors and lookups are deprecated."
version: "1.21"
build: 67
date: 2024-07-15
type: changed
breaking: false
areas: [entities, items]
classes:
  - org.bukkit.attribute.AttributeModifier
  - org.bukkit.attribute.AttributeInstance
prs: [11079]
commits: ["9fd5b3cfbd"]
---

## What changed
In Minecraft 1.21 an attribute modifier is identified by a namespaced id such as
`myplugin:speed_boost` instead of a random UUID plus a display name. A fixed key lets a plugin
find and remove its own modifier later without storing a UUID. The Bukkit API followed (upstream),
and Paper added a shorter constructor (PR 11079).

## Before
```java
AttributeModifier mod = new AttributeModifier(UUID.randomUUID(), "speed_boost", 0.2,
    AttributeModifier.Operation.ADD_SCALAR, EquipmentSlotGroup.ANY);
instance.removeModifier(savedUuid);
```

## Now
- `AttributeModifier(NamespacedKey key, double amount, Operation operation)` (Paper, uses
  `EquipmentSlotGroup.ANY`)
- `AttributeModifier(NamespacedKey key, double amount, Operation operation, EquipmentSlotGroup slot)`
- `AttributeModifier` implements `Keyed`: `NamespacedKey getKey()`
- `AttributeInstance#getModifier(Key)` and `removeModifier(Key)` (Adventure `Key`, so a
  `NamespacedKey` works)
- Deprecated: the `UUID`/`String` constructors, `getUniqueId()` (for removal),
  `AttributeInstance#getModifier(UUID)` and `removeModifier(UUID)` (for removal).

## How to use
```java
NamespacedKey boostKey = new NamespacedKey(plugin, "speed_boost");
AttributeInstance speed = player.getAttribute(Attribute.GENERIC_MOVEMENT_SPEED);

speed.removeModifier(boostKey); // safe if it is not present
speed.addModifier(new AttributeModifier(boostKey, 0.2, AttributeModifier.Operation.ADD_SCALAR));
```

## Migration
The deprecated UUID constructors still work: the UUID is converted into the modifier's key.
Switch to your own `NamespacedKey`s so modifiers are clearly owned by your plugin and easy to
find and remove.
