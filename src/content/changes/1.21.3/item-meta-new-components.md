---
title: "ItemMeta gains 1.21.2 item components, and FoodComponent lost its eating time and effects"
summary: "New ItemMeta getters and setters cover item model, tooltip style, equippable, use cooldown, use remainder, enchantability, glider and damage resistance; eating time and on-eat effects moved out of the food component into the new consumable component."
version: "1.21.3"
build: 1
date: 2024-10-31
type: changed
breaking: true
areas: [items, data-components]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.components.FoodComponent
  - org.bukkit.inventory.meta.components.EquippableComponent
  - org.bukkit.inventory.meta.components.UseCooldownComponent
prs: [11565]
commits: ["9d1c91d083", "9047541397"]
---

## What changed
Minecraft 1.21.2 added many item components and moved "how long it takes to eat and what happens
afterwards" out of `food` into a new `consumable` component. The Bukkit `ItemMeta` API followed:

New on `ItemMeta` (each with a `has...` check):
- `getItemModel()` / `setItemModel(NamespacedKey)`: which item model to render
- `getTooltipStyle()` / `setTooltipStyle(NamespacedKey)`: custom tooltip background
- `getEquippable()` / `setEquippable(EquippableComponent)`: wearable in a slot, with equip
  sound, model, camera overlay, allowed entities, dispensable/swappable/damage-on-hurt flags
- `getUseCooldown()` / `setUseCooldown(UseCooldownComponent)`: cooldown seconds and cooldown group
- `getUseRemainder()` / `setUseRemainder(ItemStack)`: item left after use (replaces
  `FoodComponent#setUsingConvertsTo`)
- `getEnchantable()` / `setEnchantable(Integer)`: enchantability, required for enchanting tables
- `isGlider()` / `setGlider(boolean)`: elytra-style gliding
- `getDamageResistant()` / `setDamageResistant(Tag<DamageType>)`: immune to damage types in a tag

`isFireResistant()` / `setFireResistant(boolean)` are deprecated: use a damage-resistant tag
(fire immunity is now `damage_resistant` with `#minecraft:is_fire`).

**Removed** from `FoodComponent`: `getEatSeconds()`/`setEatSeconds(float)`,
`getEffects()`/`setEffects(...)`/`addEffect(...)` with the `FoodEffect` type, and
`getUsingConvertsTo()`/`setUsingConvertsTo(ItemStack)`. `FoodComponent` now only has nutrition,
saturation and `canAlwaysEat`.

## Before
```java
FoodComponent food = meta.getFood();
food.setEatSeconds(0.5f);
food.addEffect(new PotionEffect(PotionEffectType.SPEED, 200, 0), 1.0f);
meta.setFood(food);
```

## Now
Eating time, animation and effects are set with the `consumable` component, which `ItemMeta`
does not cover; use the [DataComponent API](/laminate/changes/1.21.3/data-component-api/)
(`DataComponentTypes.CONSUMABLE`). The other new components can be set through `ItemMeta`:

```java
ItemStack hat = new ItemStack(Material.LEATHER);
hat.editMeta(meta -> {
    EquippableComponent equippable = meta.getEquippable();
    equippable.setSlot(EquipmentSlot.HEAD);
    meta.setEquippable(equippable);
    meta.setItemModel(new NamespacedKey("myplugin", "party_hat"));
    meta.setGlider(false);
});
```

## Migration
Move eat-time and on-consume effects to `DataComponentTypes.CONSUMABLE`, and
`setUsingConvertsTo` to `ItemMeta#setUseRemainder`. Replace fire resistance with
`setDamageResistant(...)` using the fire damage-type tag.
