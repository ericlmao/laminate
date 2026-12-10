---
title: "Enchantment, potion, particle, entity type and other constants were renamed to vanilla names"
summary: "Old Bukkit-only names such as Enchantment.DAMAGE_ALL, Particle.REDSTONE and EntityType.DROPPED_ITEM were removed from the API in favour of the Minecraft names (SHARPNESS, DUST, ITEM); compiled plugins are rewritten on load, but source code must be updated."
version: "1.20.5"
date: 2024-04-23
type: changed
breaking: true
areas: [enchantments, potions, particles, entities, items, misc]
classes:
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.potion.PotionEffectType
  - org.bukkit.potion.PotionType
  - org.bukkit.Particle
  - org.bukkit.entity.EntityType
  - org.bukkit.attribute.Attribute
  - org.bukkit.map.MapCursor$Type
  - org.bukkit.block.banner.PatternType
  - org.bukkit.MusicInstrument
  - org.bukkit.inventory.ItemFlag
commits: ["abc49bf069"]
---

## What changed
With 1.20.5, upstream Bukkit dropped its own historical constant names and now uses the same names
as Minecraft's registries. The old fields are gone from the API jar, so code that references them
no longer compiles against 1.20.5.

Plugins that were already compiled keep working: when the server loads a plugin it rewrites
references to the old field names to the new ones (CraftBukkit's `FieldRename`). You only have to
change your source when you recompile.

## Now
The most commonly used renames:

| Type | Old name | New name |
| --- | --- | --- |
| `Enchantment` | `PROTECTION_ENVIRONMENTAL`, `PROTECTION_FIRE`, `PROTECTION_FALL`, `PROTECTION_EXPLOSIONS`, `PROTECTION_PROJECTILE` | `PROTECTION`, `FIRE_PROTECTION`, `FEATHER_FALLING`, `BLAST_PROTECTION`, `PROJECTILE_PROTECTION` |
| `Enchantment` | `DAMAGE_ALL`, `DAMAGE_UNDEAD`, `DAMAGE_ARTHROPODS` | `SHARPNESS`, `SMITE`, `BANE_OF_ARTHROPODS` |
| `Enchantment` | `DIG_SPEED`, `DURABILITY`, `LOOT_BONUS_BLOCKS`, `LOOT_BONUS_MOBS` | `EFFICIENCY`, `UNBREAKING`, `FORTUNE`, `LOOTING` |
| `Enchantment` | `ARROW_DAMAGE`, `ARROW_KNOCKBACK`, `ARROW_FIRE`, `ARROW_INFINITE` | `POWER`, `PUNCH`, `FLAME`, `INFINITY` |
| `Enchantment` | `OXYGEN`, `WATER_WORKER`, `LUCK` | `RESPIRATION`, `AQUA_AFFINITY`, `LUCK_OF_THE_SEA` |
| `PotionEffectType` | `SLOW`, `FAST_DIGGING`, `SLOW_DIGGING`, `INCREASE_DAMAGE` | `SLOWNESS`, `HASTE`, `MINING_FATIGUE`, `STRENGTH` |
| `PotionEffectType` | `HEAL`, `HARM`, `JUMP`, `CONFUSION`, `DAMAGE_RESISTANCE` | `INSTANT_HEALTH`, `INSTANT_DAMAGE`, `JUMP_BOOST`, `NAUSEA`, `RESISTANCE` |
| `PotionType` | `JUMP`, `SPEED`, `INSTANT_HEAL`, `INSTANT_DAMAGE`, `REGEN` | `LEAPING`, `SWIFTNESS`, `HEALING`, `HARMING`, `REGENERATION` (`UNCRAFTABLE` was removed) |
| `Particle` | `REDSTONE`, `ITEM_CRACK`, `BLOCK_CRACK`, `BLOCK_DUST` | `DUST`, `ITEM`, `BLOCK`, `BLOCK` |
| `Particle` | `EXPLOSION_NORMAL`, `EXPLOSION_LARGE`, `EXPLOSION_HUGE` | `POOF`, `EXPLOSION`, `EXPLOSION_EMITTER` |
| `Particle` | `SMOKE_NORMAL`, `SMOKE_LARGE`, `SPELL_MOB`, `SPELL_WITCH`, `VILLAGER_HAPPY`, `TOTEM` | `SMOKE`, `LARGE_SMOKE`, `ENTITY_EFFECT`, `WITCH`, `HAPPY_VILLAGER`, `TOTEM_OF_UNDYING` |
| `EntityType` | `DROPPED_ITEM`, `PRIMED_TNT`, `FIREWORK`, `LIGHTNING`, `ENDER_CRYSTAL` | `ITEM`, `TNT`, `FIREWORK_ROCKET`, `LIGHTNING_BOLT`, `END_CRYSTAL` |
| `EntityType` | `MINECART_CHEST`, `MINECART_HOPPER`, `MINECART_TNT`, `MUSHROOM_COW`, `SNOWMAN` | `CHEST_MINECART`, `HOPPER_MINECART`, `TNT_MINECART`, `MOOSHROOM`, `SNOW_GOLEM` |
| `EntityType` | `SPLASH_POTION`, `THROWN_EXP_BOTTLE`, `FISHING_HOOK`, `LEASH_HITCH`, `ENDER_SIGNAL` | `POTION`, `EXPERIENCE_BOTTLE`, `FISHING_BOBBER`, `LEASH_KNOT`, `EYE_OF_ENDER` |
| `Attribute` | `HORSE_JUMP_STRENGTH` | `GENERIC_JUMP_STRENGTH` |
| `ItemFlag` | `HIDE_POTION_EFFECTS` | `HIDE_ADDITIONAL_TOOLTIP` (`HIDE_ITEM_SPECIFICS` is deprecated) |
| `MusicInstrument` | `PONDER`, `SING`, ... | `PONDER_GOAT_HORN`, `SING_GOAT_HORN`, ... |
| `MapCursor.Type` | `WHITE_POINTER`, `GREEN_POINTER`, `RED_POINTER`, `BLUE_POINTER`, `WHITE_CROSS` | `PLAYER`, `FRAME`, `RED_MARKER`, `BLUE_MARKER`, `TARGET_X` |
| `PatternType` | `STRIPE_SMALL`, `CIRCLE_MIDDLE`, `RHOMBUS_MIDDLE` | `SMALL_STRIPES`, `CIRCLE`, `RHOMBUS` |

## How to use
```java
ItemStack sword = new ItemStack(Material.DIAMOND_SWORD);
sword.addEnchantment(Enchantment.SHARPNESS, 5);   // was DAMAGE_ALL
sword.addEnchantment(Enchantment.UNBREAKING, 3);  // was DURABILITY

player.addPotionEffect(new PotionEffect(PotionEffectType.JUMP_BOOST, 200, 1)); // was JUMP
world.spawnParticle(Particle.DUST, location, 10,
    new Particle.DustOptions(Color.RED, 1.0f));     // was REDSTONE
```

## Migration
Search your code for the old names in the table and replace them. Names you build from strings
(`Particle.valueOf("REDSTONE")`, config files) are not covered by the compile error; check those
too. If you must support both 1.20.4 and 1.20.5 from one source tree, look the value up by its
Minecraft key (`Registry.ENCHANTMENT.get(NamespacedKey.minecraft("sharpness"))`), which is the same
on both versions.
