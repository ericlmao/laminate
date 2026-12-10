---
title: "Attribute modifiers on items can hide or replace their tooltip line"
summary: "ItemAttributeModifiers entries now carry an AttributeModifierDisplay (default, hidden, or override text), matching the new display field of Minecraft 1.21.6's attribute_modifiers component."
version: "1.21.6"
build: 1
date: 2025-05-28
type: added
breaking: false
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.item.attribute.AttributeModifierDisplay
  - io.papermc.paper.datacomponent.item.ItemAttributeModifiers
commits: ["a24f9b204c"]
---

## What changed
Minecraft 1.21.6 lets each attribute modifier on an item decide how it appears in the tooltip.
Before, you could only hide all of them (via `TOOLTIP_DISPLAY` or `ItemFlag.HIDE_ATTRIBUTES`).

## Now
`io.papermc.paper.datacomponent.item.attribute.AttributeModifierDisplay` (experimental) with
three kinds:
- `AttributeModifierDisplay.reset()` returns `Default`: the normal "+5 Attack Damage" line.
- `AttributeModifierDisplay.hidden()` returns `Hidden`: no line for this modifier.
- `AttributeModifierDisplay.override(ComponentLike)` returns `OverrideText` (`text()`): your own line.

`ItemAttributeModifiers.Entry#display()` returns it, and the builder has
`addModifier(Attribute, AttributeModifier, AttributeModifierDisplay)` and
`addModifier(Attribute, AttributeModifier, EquipmentSlotGroup, AttributeModifierDisplay)`.
The existing two- and three-argument `addModifier` methods use `reset()`.

## How to use
```java
ItemStack sword = ItemStack.of(Material.IRON_SWORD);
AttributeModifier bonus = new AttributeModifier(new NamespacedKey(plugin, "bonus"), 4,
    AttributeModifier.Operation.ADD_NUMBER, EquipmentSlotGroup.MAINHAND);
sword.setData(DataComponentTypes.ATTRIBUTE_MODIFIERS, ItemAttributeModifiers.itemAttributes()
    .addModifier(Attribute.ATTACK_DAMAGE, bonus,
        AttributeModifierDisplay.override(Component.text("Blessed by the moon", NamedTextColor.AQUA))));
```
