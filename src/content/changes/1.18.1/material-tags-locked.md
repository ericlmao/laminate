---
title: "Built-in MaterialTags and EntityTags can no longer be modified"
summary: "Every preset tag in MaterialTags and EntityTags is locked; add/remove calls on them now throw UnsupportedOperationException. BaseTag gained lock() and isLocked()."
version: "1.18.1"
build: 168
date: 2022-01-21
type: changed
breaking: true
areas: [items, blocks, entities]
classes:
  - com.destroystokyo.paper.MaterialTags
  - io.papermc.paper.tag.EntityTags
  - io.papermc.paper.tag.BaseTag
prs: [7378]
commits: ["dcca6cb1be"]
---

## What changed
Paper's preset tags (`MaterialTags.SWORDS`, `MaterialTags.BEDS`, `EntityTags.UNDEADS`, ...) are shared
static objects. A plugin calling `add(...)` on one changed it for every other plugin. Now:

- `BaseTag` (the parent of `MaterialSetTag` and `EntitySetTag`) has `lock()`, which returns the tag,
  and `isLocked()`.
- On a locked tag, the methods that change its contents (the `add(...)` and `not(...)` overloads)
  throw `UnsupportedOperationException("Tag (<key>) is locked")`.
- All fields in `MaterialTags` and `EntityTags` are locked. A unit test enforces it.

## Before
```java
MaterialTags.SWORDS.add(Material.TRIDENT); // silently changed the tag for every plugin
```

## Now
The same call throws `UnsupportedOperationException`.

## How to use
Build your own tag from a preset:
```java
MaterialSetTag weapons = new MaterialSetTag(new NamespacedKey(plugin, "weapons"))
        .add(MaterialTags.SWORDS, MaterialTags.AXES)
        .add(Material.TRIDENT, Material.BOW, Material.CROSSBOW)
        .lock();
```

## Migration
Replace modifications of preset tags with a new tag that copies the preset, as above.
