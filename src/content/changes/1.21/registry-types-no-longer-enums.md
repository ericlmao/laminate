---
title: "Cat, frog and villager types, banner patterns and map cursors are no longer Java enums"
summary: "Cat.Type, Frog.Variant, Villager.Type, Villager.Profession, PatternType and MapCursor.Type became interfaces backed by registries, so data-pack values can exist; switch statements and EnumMap/EnumSet over them no longer compile."
version: "1.21"
build: 90
date: 2024-07-18
type: changed
breaking: true
areas: [entities, registry, blocks, items]
classes:
  - org.bukkit.entity.Cat$Type
  - org.bukkit.entity.Frog$Variant
  - org.bukkit.entity.Villager$Type
  - org.bukkit.entity.Villager$Profession
  - org.bukkit.block.banner.PatternType
  - org.bukkit.map.MapCursor$Type
  - org.bukkit.util.OldEnum
prs: [11102, 11197]
commits: ["dd11ef8441", "77a5779e24"]
---

## What changed
Upstream Bukkit turned several "registry-like" enums into interfaces, because their values come
from Minecraft registries and data packs can add new ones. The inner enums changed in build 90
(Bukkit PR-1029); `PatternType` followed in build 128 so that data-pack banner patterns work
(SPIGOT-7837). The affected types are:

- `org.bukkit.entity.Cat.Type`
- `org.bukkit.entity.Frog.Variant`
- `org.bukkit.entity.Villager.Type` and `Villager.Profession`
- `org.bukkit.block.banner.PatternType`
- `org.bukkit.map.MapCursor.Type`

The constants (`Cat.Type.TABBY`, `Villager.Profession.FARMER`, `PatternType.STRIPE_TOP`, ...)
still exist as static fields. To soften the change they implement the deprecated
`org.bukkit.util.OldEnum` interface, which provides `name()`, `ordinal()` and `compareTo`, and the
types keep deprecated static `valueOf(String)` and `values()` methods.

## Before
```java
switch (villager.getProfession()) {
    case FARMER -> giveSeeds(player);
    case LIBRARIAN -> giveBook(player);
    default -> {}
}
EnumMap<Villager.Profession, Integer> counts = new EnumMap<>(Villager.Profession.class);
```

## Now
Compare with `==` or `equals`, key maps by the value or its `NamespacedKey`, and look values up
through the registry:

```java
Villager.Profession profession = villager.getProfession();
if (profession == Villager.Profession.FARMER) {
    giveSeeds(player);
} else if (profession == Villager.Profession.LIBRARIAN) {
    giveBook(player);
}

Map<Villager.Profession, Integer> counts = new HashMap<>();
Villager.Profession fromConfig = Registry.VILLAGER_PROFESSION.get(NamespacedKey.minecraft("cleric"));
```

## Migration
- Source code: replace `switch` over these types with `if`/`else`, `EnumMap`/`EnumSet` with
  `HashMap`/`HashSet`, and `valueOf(name)`/`values()` with `Registry.<TYPE>.get(key)` and
  iteration over the registry. `OldEnum` and the static helpers are deprecated for removal.
- Compiled plugins: the server rewrites calls on these types when loading older plugins, so most
  existing jars keep running without a rebuild.
