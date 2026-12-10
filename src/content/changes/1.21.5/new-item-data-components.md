---
title: "New item data components: weapon, blocks_attacks, potion duration scale and more"
summary: "The 1.21.5 data components weapon, blocks_attacks, potion_duration_scale, provides_trim_material, provides_banner_patterns and break_sound are exposed, and Equippable and Tool gained new fields."
version: "1.21.5"
build: 1
date: 2025-04-12
type: added
breaking: false
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.item.Weapon
  - io.papermc.paper.datacomponent.item.BlocksAttacks
  - io.papermc.paper.datacomponent.item.blocksattacks.DamageReduction
  - io.papermc.paper.datacomponent.item.blocksattacks.ItemDamageFunction
  - io.papermc.paper.datacomponent.item.Equippable
  - io.papermc.paper.datacomponent.item.Tool
  - org.bukkit.inventory.meta.components.EquippableComponent
prs: [12538, 12560]
commits: ["f00727c57e", "f1dbed072c", "358786774c"]
---

## What changed
Minecraft 1.21.5 moved shield and weapon behaviour into item components, so any item can block
attacks like a shield or disable a shield like an axe. Paper exposes them through the data
component API (still `@ApiStatus.Experimental`).

## Now
New entries in `DataComponentTypes`:

| Constant | Value type | Meaning |
| --- | --- | --- |
| `WEAPON` | `Weapon` | `itemDamagePerAttack()` (durability lost per hit) and `disableBlockingForSeconds()` |
| `BLOCKS_ATTACKS` | `BlocksAttacks` | Makes the item block like a shield |
| `POTION_DURATION_SCALE` | `Float` | Multiplier for potion effect durations from this item |
| `PROVIDES_TRIM_MATERIAL` | `TrimMaterial` | The item works as a trim material in a smithing table |
| `PROVIDES_BANNER_PATTERNS` | `TagKey<PatternType>` | The item unlocks banner patterns in a loom |
| `BREAK_SOUND` | `Key` | Sound played when the item breaks |

`BlocksAttacks` has `blockDelaySeconds()`, `disableCooldownScale()`, `bypassedBy()`
(`TagKey<DamageType>`), `blockSound()`, `disableSound()`, and (since build 83, PR 12538)
`damageReductions()` (`List<DamageReduction>`) and `itemDamage()` (`ItemDamageFunction`).
`DamageReduction` has `type()` (`RegistryKeySet<DamageType>`, null means all), `horizontalBlockingAngle()`,
`base()` and `factor()`; `ItemDamageFunction` has `threshold()`, `base()`, `factor()` and
`damageToApply(float)`.

Existing components gained fields:
- `Equippable#equipOnInteract()` / `Builder#equipOnInteract(boolean)` and the Bukkit
  `EquippableComponent#isEquipOnInteract()` / `setEquipOnInteract(boolean)`: right-clicking an
  entity with the item equips it on that entity.
- `Tool#canDestroyBlocksInCreative()` / `Builder#canDestroyBlocksInCreative(boolean)`.

## How to use
```java
ItemStack blade = ItemStack.of(Material.IRON_SWORD);
// the sword blocks half of incoming damage from the front after 0.25 s of holding use
blade.setData(DataComponentTypes.BLOCKS_ATTACKS, BlocksAttacks.blocksAttacks()
    .blockDelaySeconds(0.25f)
    .addDamageReduction(DamageReduction.damageReduction()
        .horizontalBlockingAngle(90f).base(0f).factor(0.5f).build())
    .itemDamage(ItemDamageFunction.itemDamageFunction()
        .threshold(1f).base(0f).factor(1f).build()));
// and disables a shield it hits for 5 seconds
blade.setData(DataComponentTypes.WEAPON, Weapon.weapon()
    .itemDamagePerAttack(1).disableBlockingForSeconds(5f));
```
