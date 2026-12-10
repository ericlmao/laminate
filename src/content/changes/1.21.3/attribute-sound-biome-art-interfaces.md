---
title: "Attribute, Sound, Biome, Fluid and Art are no longer enums, and attributes lost their GENERIC_/PLAYER_ prefixes"
summary: "Five more Bukkit enums became registry-backed interfaces in 1.21.3, and the attribute constants were renamed to match Minecraft (Attribute.GENERIC_MAX_HEALTH is now Attribute.MAX_HEALTH)."
version: "1.21.3"
build: 3
date: 2024-10-31
type: changed
breaking: true
areas: [entities, sound, world, registry]
classes:
  - org.bukkit.attribute.Attribute
  - org.bukkit.Sound
  - org.bukkit.block.Biome
  - org.bukkit.Fluid
  - org.bukkit.Art
  - org.bukkit.Registry
prs: [11543, 11561]
commits: ["52a05907c7", "c6aa61ee18"]
---

## What changed
Continuing the change started in [1.21](/laminate/changes/1.21/registry-types-no-longer-enums/),
upstream Bukkit turned five more enums into interfaces that extend `OldEnum` and `Keyed`:

- `org.bukkit.attribute.Attribute` (Bukkit PR-1070, build 3)
- `org.bukkit.block.Biome` (PR-1073, build 3) and `org.bukkit.Fluid` (PR-1071, build 3)
- `org.bukkit.Sound` (PR-1074, build 12) and `org.bukkit.Art` (PR-1075, build 12)

Minecraft 1.21.2 also dropped the `generic.`/`player.`/`zombie.` prefixes from attribute ids, and
the Bukkit constants follow: `GENERIC_MAX_HEALTH` is now `MAX_HEALTH`,
`GENERIC_MOVEMENT_SPEED` is `MOVEMENT_SPEED`, `PLAYER_BLOCK_INTERACTION_RANGE` is
`BLOCK_INTERACTION_RANGE`, `ZOMBIE_SPAWN_REINFORCEMENTS` is `SPAWN_REINFORCEMENTS`, and so on for
all attributes.

Related: `Registry.ART`, `Registry.BIOME` and `Registry.INSTRUMENT` are deprecated (use
`RegistryAccess` with `RegistryKey.PAINTING_VARIANT`, `BIOME`, `INSTRUMENT`), `Biome.CUSTOM` is
deprecated for removal, and `Art` gained `title()`, `author()` and `assetId()`.

## Before
```java
AttributeInstance health = player.getAttribute(Attribute.GENERIC_MAX_HEALTH);
switch (block.getBiome()) {
    case DESERT -> ...
}
```

## Now
```java
AttributeInstance health = player.getAttribute(Attribute.MAX_HEALTH);
Biome biome = block.getBiome();
if (biome == Biome.DESERT) {
    // ...
}
Sound sound = Registry.SOUNDS.get(NamespacedKey.minecraft("entity.experience_orb.pickup"));
```

## Migration
- Rename attribute constants (drop `GENERIC_`, `PLAYER_` and `ZOMBIE_`). Already compiled plugins
  keep working: the server maps the old field names when it loads them.
- Replace `switch` statements, `EnumMap`/`EnumSet`, `values()` and `valueOf(...)` over these five
  types with `==` comparisons, `HashMap`/`HashSet` and registry lookups. The `OldEnum` helpers
  still exist but are deprecated for removal.
- Data-pack biomes are now real `Biome` values instead of `Biome.CUSTOM`.
