---
title: "ItemMeta#customName replaces displayName, and ItemStack#effectiveName returns the name players see"
summary: "ItemMeta gained hasCustomName(), customName() and customName(Component), named after the minecraft:custom_name component; displayName() is now an obsolete alias. ItemStack#effectiveName() returns the final rendered name."
version: "1.21.4"
build: 5
date: 2024-12-07
type: added
breaking: false
areas: [items, text]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.ItemStack
prs: [11685, 11770]
commits: ["5403894bd4", "a07cec16f8"]
---

## What changed
Paper's Adventure name methods on `ItemMeta` were called `displayName()`, which was easy to confuse
with the vanilla `item_name` component and with the name the client finally shows. They now have
names that match the component they edit (`minecraft:custom_name`, the name an anvil sets). A
second addition, `ItemStack#effectiveName()`, gives you the name as the player sees it in the
inventory.

## Before
```java
meta.displayName(Component.text("Excalibur"));
Component name = meta.hasDisplayName() ? meta.displayName() : null;
// No API for "the name the client shows", which also depends on item_name,
// the translated item name, potion type, rarity colour, italics ...
```

## Now
On `ItemMeta`:
- `boolean hasCustomName()`
- `@Nullable Component customName()`
- `void customName(@Nullable Component customName)`
- `hasDisplayName()`, `displayName()` and `displayName(Component)` are now default methods that
  delegate to the methods above, marked `@ApiStatus.Obsolete(since = "1.21.4")`.

On `ItemStack`:
- `Component effectiveName()`: "the effective name of this item stack shown to player in
  inventory", taking into account the custom name (with italics), the potion effect, the
  translatable name and rarity.

## How to use
```java
ItemStack sword = ItemStack.of(Material.DIAMOND_SWORD);
sword.editMeta(meta -> meta.customName(Component.text("Excalibur")));

// e.g. in a shop GUI log line
player.sendMessage(Component.text("You bought ").append(sword.effectiveName()));
```

## Migration
Nothing breaks. Prefer `customName` in new code; `displayName` keeps working as an alias.
