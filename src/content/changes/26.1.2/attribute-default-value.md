---
title: "Attribute#getDefaultValue replaces the misleading AttributeInstance#getDefaultValue"
summary: "Attributes now expose their registry default directly; AttributeInstance#getDefaultValue is deprecated because it returns that same server-wide default, not the entity's own base value."
version: "26.1.2"
build: 67
date: 2026-05-31
type: deprecated
breaking: false
areas: [entities, registry]
classes:
  - org.bukkit.attribute.Attribute
  - org.bukkit.attribute.AttributeInstance
  - org.bukkit.entity.EntityType
prs: [13345]
commits: ["10a73fe40f"]
---

## What changed
`AttributeInstance#getDefaultValue()` sounds like "this entity's default", but it returns the
attribute's global default from the registry. Paper moves that value to `Attribute` and deprecates
the instance method.

## Before
```java
double def = zombie.getAttribute(Attribute.MOVEMENT_SPEED).getDefaultValue();
// the attribute's registry default, not the zombie's own default movement speed
```

## Now
- `double Attribute#getDefaultValue()`: the attribute's default value.
- `AttributeInstance#getDefaultValue()` is deprecated since 26.1.
- For the defaults of a specific entity type, use `EntityType#getDefaultAttributes()`
  (check `hasDefaultAttributes()` first).

## How to use
```java
double registryDefault = Attribute.MOVEMENT_SPEED.getDefaultValue();

if (EntityType.ZOMBIE.hasDefaultAttributes()) {
    AttributeInstance zombieSpeed = EntityType.ZOMBIE.getDefaultAttributes()
        .getAttribute(Attribute.MOVEMENT_SPEED);
    double zombieDefault = zombieSpeed == null ? registryDefault : zombieSpeed.getBaseValue();
}
```
