---
title: "Read data-driven enchantment properties and control enchanting more precisely"
summary: "Enchantment exposes its description, weight, supported/primary items and exclusive set; ItemStack#enchantWithLevels can be limited to a set of enchantments; the enchanting table seed and anvil level cap can be changed per view."
version: "1.21.1"
build: 30
date: 2024-08-17
type: added
breaking: false
areas: [enchantments, items, inventory]
classes:
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.inventory.view.EnchantmentView
  - org.bukkit.inventory.view.AnvilView
prs: [11115, 11438, 11282, 11475]
commits: ["2e82fd2d2c", "8f56db871b", "a7b8d9574e", "4430e96e1b"]
---

## What changed
With enchantments defined by data packs since 1.21, plugins need to read their definitions
instead of assuming vanilla values. Four additions in 1.21.1 cover reading enchantments and
steering how they are applied.

## Now
**Reading an enchantment** (PR 11115), on `org.bukkit.enchantments.Enchantment`:
- `Component description()`: the display name as defined in the registry.
- `int getWeight()`: how likely it is to be picked in enchanting tables and loot.
- `RegistryKeySet<ItemType> getSupportedItems()`, `@Nullable RegistryKeySet<ItemType> getPrimaryItems()`
  and `RegistryKeySet<Enchantment> getExclusiveWith()` (these three are `@ApiStatus.Experimental`).

**Enchanting with a restricted pool** (PR 11438):
`ItemStack#enchantWithLevels(int levels, RegistryKeySet<Enchantment> keySet, Random random)` and the
matching `ItemFactory` method enchant like an enchanting table at the given level (1 to 30), but
only pick from the given set (for example a tag).

**Enchanting table seed** (PR 11282): `EnchantmentView#setEnchantmentSeed(int)` changes the seed
that decides the offers shown to the player.

**Anvil level cap** (PR 11475): `AnvilView#bypassesEnchantmentLevelRestriction()` and
`bypassEnchantmentLevelRestriction(boolean)` let an anvil combine enchantments above their
maximum level.

## How to use
```java
// Roll only enchantments that can appear in an enchanting table
Registry<Enchantment> registry = RegistryAccess.registryAccess().getRegistry(RegistryKey.ENCHANTMENT);
io.papermc.paper.registry.tag.Tag<Enchantment> table = registry.getTag(EnchantmentTagKeys.IN_ENCHANTING_TABLE);
ItemStack book = new ItemStack(Material.BOOK).enchantWithLevels(30, table, new Random());

@EventHandler
public void onPrepareAnvil(PrepareAnvilEvent event) {
    if (event.getView().getPlayer().hasPermission("example.anvil.unlimited")) {
        event.getView().bypassEnchantmentLevelRestriction(true);
    }
}
```
