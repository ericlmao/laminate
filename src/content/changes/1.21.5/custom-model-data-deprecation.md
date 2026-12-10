---
title: "Integer custom model data is deprecated in favour of the CustomModelDataComponent"
summary: "ItemMeta#getCustomModelData, hasCustomModelData and setCustomModelData(Integer) are deprecated; hasCustomModelData is now only true when the component has a float, and hasCustomModelDataComponent checks for the component itself."
version: "1.21.5"
build: 13
date: 2025-04-14
type: deprecated
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.components.CustomModelDataComponent
prs: [12414]
commits: ["7d5695d774"]
---

## What changed
Since 1.21.4 the `custom_model_data` component holds lists of floats, flags, strings and
colours. The old integer API maps to the first float. `hasCustomModelData()` returned `true`
for any component, so `getCustomModelData()` threw an `IllegalStateException` ("No numeric
custom model data") for a component with only strings or flags. Now `hasCustomModelData()` is
only `true` when there is at least one float, the integer methods are deprecated, and a
separate check for the component exists.

## Now
- `boolean ItemMeta#hasCustomModelDataComponent()`: is any custom model data set.
- `hasCustomModelData()`, `getCustomModelData()` and `setCustomModelData(Integer)` are
  deprecated (since 1.21.5). An old integer is equivalent to a single entry in
  `CustomModelDataComponent#getFloats()`.
- The `CustomModelDataComponent` javadoc now says what each list is for: floats for
  `range_dispatch`, flags for `condition`, strings for `select`, colours for tints.

## How to use
```java
item.editMeta(meta -> {
    CustomModelDataComponent cmd = meta.getCustomModelDataComponent();
    cmd.setFloats(List.of(1001f));       // replaces setCustomModelData(1001)
    cmd.setStrings(List.of("ruby"));
    meta.setCustomModelDataComponent(cmd);
});
```

## Migration
Replace `setCustomModelData(n)` with a component holding `List.of((float) n)` in its floats, and
`hasCustomModelData()` with `hasCustomModelDataComponent()` when you only need to know whether
anything is set.
