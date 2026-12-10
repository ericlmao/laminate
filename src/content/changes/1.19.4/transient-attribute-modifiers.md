---
title: "Add attribute modifiers that are not saved"
summary: "AttributeInstance#addTransientModifier(AttributeModifier) adds a modifier that is not written to the entity's saved data, so it disappears on restart or unload."
version: "1.19.4"
build: 546
date: 2023-06-05
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.attribute.AttributeInstance
prs: [9244]
commits: ["956062a5d5"]
---

## What changed
Vanilla distinguishes permanent attribute modifiers (saved with the entity) from transient ones
(used for things like sprinting). `AttributeInstance#addModifier` only creates permanent ones.

## Before
Plugins that apply temporary buffs had to remember to remove their modifiers before the player logs
out or the server stops, or the modifier stayed on the entity forever.

## Now
`void addTransientModifier(AttributeModifier modifier)`: the modifier works like any other but is
not persisted with the entity's NBT data. Remove it early with `removeModifier` as usual.

## How to use
```java
AttributeInstance speed = player.getAttribute(Attribute.GENERIC_MOVEMENT_SPEED);
speed.addTransientModifier(new AttributeModifier(
        UUID.randomUUID(), "event_speed_boost", 0.2, AttributeModifier.Operation.MULTIPLY_SCALAR_1));
```
