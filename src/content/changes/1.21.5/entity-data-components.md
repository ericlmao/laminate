---
title: "Entities can now be read through the data component API, including their variants"
summary: "Entity now extends DataComponentView, and 24 new data component types (wolf/variant, pig/variant, sheep/color, ...) describe entity variants on both entities and items such as spawn eggs and buckets."
version: "1.21.5"
build: 1
date: 2025-04-12
type: added
breaking: false
areas: [data-components, entities]
classes:
  - io.papermc.paper.datacomponent.DataComponentView
  - io.papermc.paper.datacomponent.DataComponentHolder
  - io.papermc.paper.datacomponent.DataComponentTypes
  - org.bukkit.entity.Entity
prs: [12472]
commits: ["f00727c57e", "a112d37025"]
---

## What changed
Minecraft 1.21.5 added "entity variant" components (for example `minecraft:wolf/variant`) that
travel with spawn eggs, buckets and paintings and are applied to the entity when it spawns.
Paper split its data component interface in two: `DataComponentView` (read-only: `getData`,
`getDataOrDefault`, `hasData`) and `DataComponentHolder` (adds the `setData` overloads).
`ItemStack` is a `DataComponentHolder`; `Entity` now implements `DataComponentView`, so you can
read the same component values from a living entity.

## Now
New `DataComponentTypes` constants (all `Valued`): `VILLAGER_VARIANT`, `WOLF_VARIANT`,
`WOLF_SOUND_VARIANT`, `WOLF_COLLAR`, `FOX_VARIANT`, `SALMON_SIZE`, `PARROT_VARIANT`,
`TROPICAL_FISH_PATTERN`, `TROPICAL_FISH_BASE_COLOR`, `TROPICAL_FISH_PATTERN_COLOR`,
`MOOSHROOM_VARIANT`, `RABBIT_VARIANT`, `PIG_VARIANT`, `COW_VARIANT`, `CHICKEN_VARIANT`,
`FROG_VARIANT`, `HORSE_VARIANT`, `PAINTING_VARIANT`, `LLAMA_VARIANT`, `AXOLOTL_VARIANT`,
`CAT_VARIANT`, `CAT_COLLAR`, `SHEEP_COLOR`, `SHULKER_COLOR`. Their value types are the existing
Bukkit types (`Wolf.Variant`, `DyeColor`, `Art`, `Horse.Color`, ...).

`HORSE_VARIANT` was typed as `Horse.Style` in the first builds and corrected to `Horse.Color`
in build 32 (PR 12472); `TROPICAL_FISH_PATTERN` was fixed in the same change.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEntityEvent event) {
    Entity target = event.getRightClicked();
    DyeColor collar = target.getData(DataComponentTypes.WOLF_COLLAR);
    if (collar != null) {
        event.getPlayer().sendMessage(Component.text("Collar colour: " + collar));
    }
}

// spawn eggs carry the variant too
ItemStack egg = ItemStack.of(Material.PIG_SPAWN_EGG);
egg.setData(DataComponentTypes.PIG_VARIANT, Pig.Variant.COLD);
```
