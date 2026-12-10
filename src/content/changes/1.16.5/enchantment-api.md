---
title: "Enchantments now expose rarity, trade and discovery flags, damage bonus and active slots"
summary: "Enchantment gained isTradeable(), isDiscoverable(), getRarity(), getDamageIncrease(int, EntityCategory) and getActiveSlots()."
version: "1.16.5"
build: 699
date: 2021-05-18
type: added
breaking: true
areas: [enchantments]
classes:
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.enchantments.EnchantmentWrapper
  - io.papermc.paper.enchantments.EnchantmentRarity
prs: [5588]
commits: ["7989028a53"]
---

## What changed

Bukkit's `Enchantment` describes max level, target and conflicts, but not the data vanilla uses to
pick enchantments for tables, loot and villagers. Paper adds it.

## Now

```java
// org.bukkit.enchantments.Enchantment (new abstract methods)
public abstract boolean isTradeable();     // can appear in villager trades
public abstract boolean isDiscoverable();  // can appear from enchanting tables and loot
@NotNull public abstract io.papermc.paper.enchantments.EnchantmentRarity getRarity();
public abstract float getDamageIncrease(int level, @NotNull EntityCategory entityCategory);
@NotNull public abstract Set<EquipmentSlot> getActiveSlots();

// io.papermc.paper.enchantments.EnchantmentRarity
COMMON(10), UNCOMMON(5), RARE(2), VERY_RARE(1);
public int getWeight();
```

`EnchantmentWrapper` delegates the new methods to the wrapped enchantment.

## How to use

```java
// Weighted random pick like vanilla, limited to enchantments that tables and loot can produce
List<Enchantment> pool = Arrays.stream(Enchantment.values())
    .filter(Enchantment::isDiscoverable)
    .collect(Collectors.toList());
int totalWeight = pool.stream().mapToInt(e -> e.getRarity().getWeight()).sum();

float bonus = Enchantment.DAMAGE_UNDEAD.getDamageIncrease(5, EntityCategory.UNDEAD); // Smite V vs undead
```

## Migration

Plugins that subclass `Enchantment` directly (custom enchantments registered through reflection)
must implement the five new abstract methods.
