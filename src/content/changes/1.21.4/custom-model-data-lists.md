---
title: "Custom model data is now lists of floats, flags, strings and colors"
summary: "Minecraft 1.21.4 replaced the single integer minecraft:custom_model_data with four lists; the CustomModelData data component and ItemMeta gained matching API, and CustomModelData.customModelData(int) and id() were removed."
version: "1.21.4"
build: 1
date: 2024-12-04
type: changed
breaking: true
areas: [items, data-components]
classes:
  - io.papermc.paper.datacomponent.item.CustomModelData
  - org.bukkit.inventory.meta.components.CustomModelDataComponent
  - org.bukkit.inventory.meta.ItemMeta
commits: ["4601dc901b", "7e601ad916"]
---

## What changed
In Minecraft 1.21.4 the `minecraft:custom_model_data` item component is no longer a single integer.
It holds four lists (`floats`, `flags`, `strings`, `colors`) that item model definitions in a
resource pack can select on. Both item APIs follow the new shape:

- Paper's experimental data component `CustomModelData` is now built with a builder and exposes the
  four lists.
- Bukkit's `ItemMeta` gained a `CustomModelDataComponent` for the same data.

## Before
```java
// 1.21.3, data component API
item.setData(DataComponentTypes.CUSTOM_MODEL_DATA, CustomModelData.customModelData(1001));
int id = item.getData(DataComponentTypes.CUSTOM_MODEL_DATA).id();

// ItemMeta
meta.setCustomModelData(1001);
```

## Now
Data component API (`io.papermc.paper.datacomponent.item.CustomModelData`):
- `static CustomModelData.Builder customModelData()` (replaces `customModelData(int)`)
- `List<Float> floats()`, `List<Boolean> flags()`, `List<String> strings()`, `List<Color> colors()`
  (replace `int id()`)
- `CustomModelData.Builder`: `addFloat(float)`, `addFloats(List<Float>)`, `addFlag(boolean)`,
  `addFlags(List<Boolean>)`, `addString(String)`, `addStrings(List<String>)`, `addColor(Color)`,
  `addColors(List<Color>)`

ItemMeta API:
- `CustomModelDataComponent getCustomModelDataComponent()` and
  `setCustomModelDataComponent(CustomModelDataComponent)`
- `CustomModelDataComponent` has `getFloats/setFloats`, `getFlags/setFlags`,
  `getStrings/setStrings`, `getColors/setColors`. The returned component is a snapshot: set it back
  on the meta after changing it.
- `hasCustomModelData()`, `getCustomModelData()` and `setCustomModelData(Integer)` still exist. On
  Paper 1.21.4, `setCustomModelData(n)` stores `n` as the single entry of the `floats` list, and
  `getCustomModelData()` returns the first float as an `int` (it throws if the float list is empty).

## How to use
```java
ItemStack wand = ItemStack.of(Material.STICK);
wand.setData(DataComponentTypes.CUSTOM_MODEL_DATA, CustomModelData.customModelData()
    .addFloat(1001f)
    .addString("fire")
    .addColor(Color.ORANGE));

// Same thing through ItemMeta
wand.editMeta(meta -> {
    CustomModelDataComponent cmd = meta.getCustomModelDataComponent();
    cmd.setFloats(List.of(1001f));
    cmd.setStrings(List.of("fire"));
    meta.setCustomModelDataComponent(cmd);
});
```

## Migration
- Replace `CustomModelData.customModelData(id)` with
  `CustomModelData.customModelData().addFloat(id)` and `id()` with `floats().get(0)`.
- Code that only uses `ItemMeta#setCustomModelData(Integer)` keeps compiling; the value ends up as
  the first entry of `floats`, so the resource pack's 1.21.4 item model definitions must read that
  index.
