---
title: "Cats, chickens, cows and pigs now have a sound variant you can read and set"
summary: "Minecraft 26.1 gives some farm animals and cats separate sound variants (for example a royal cat or a mini pig); Cat, Chicken, Cow and Pig gain getSoundVariant/setSoundVariant, backed by new registries and data components."
version: "26.1.1"
date: 2026-04-03
type: added
breaking: false
areas: [entities, registry, data-components, sound]
classes:
  - org.bukkit.entity.Cat
  - org.bukkit.entity.Chicken
  - org.bukkit.entity.Cow
  - org.bukkit.entity.Pig
  - io.papermc.paper.registry.RegistryKey
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.registry.data.CatTypeRegistryEntry
  - io.papermc.paper.registry.data.WolfVariantRegistryEntry
prs: []
commits: ["28f8027abb"]
---

## What changed
In Minecraft 26.1, the sounds a cat, chicken, cow or pig makes are chosen by a sound variant that
is separate from its visual variant. Paper exposes the new registries on the entities, as data
components (so spawn eggs and buckets can carry them), and as registry keys.

## Before
Only the visual variant (`Cat#getCatType()`, `Pig#getVariant()`, ...) existed.

## Now
Each entity interface has a nested `SoundVariant` type (a registry-backed `Keyed`) plus a getter and
setter:

| Entity | Methods | Built-in values |
| --- | --- | --- |
| `Cat` | `Cat.SoundVariant getSoundVariant()`, `setSoundVariant(Cat.SoundVariant)` | `CLASSIC`, `ROYAL` |
| `Chicken` | `Chicken.SoundVariant getSoundVariant()`, `setSoundVariant(Chicken.SoundVariant)` | `CLASSIC`, `PICKY` |
| `Cow` | `Cow.SoundVariant getSoundVariant()`, `setSoundVariant(Cow.SoundVariant)` | `CLASSIC`, `MOODY` |
| `Pig` | `Pig.SoundVariant getSoundVariant()`, `setSoundVariant(Pig.SoundVariant)` | `BIG`, `CLASSIC`, `MINI` |

Also added:

- Registry keys `RegistryKey.CAT_SOUND_VARIANT`, `CHICKEN_SOUND_VARIANT`, `COW_SOUND_VARIANT`,
  `PIG_SOUND_VARIANT`, and typed key classes `CatSoundVariantKeys`, `ChickenSoundVariantKeys`,
  `CowSoundVariantKeys`, `PigSoundVariantKeys`.
- Data components `DataComponentTypes.CAT_SOUND_VARIANT`, `CHICKEN_SOUND_VARIANT`,
  `COW_SOUND_VARIANT`, `PIG_SOUND_VARIANT`.
- Baby textures on the variant registry entries: `babyClientTextureAsset()` and a matching builder
  setter on `CatTypeRegistryEntry`, `ChickenVariantRegistryEntry`, `CowVariantRegistryEntry` and
  `PigVariantRegistryEntry`; `babyWildClientTextureAsset()`, `babyTameClientTextureAsset()` and
  `babyAngryClientTextureAsset()` on `WolfVariantRegistryEntry`.
- The matching `Sound` constants (`ENTITY_CAT_ROYAL_*`, `ENTITY_CHICKEN_PICKY_*`,
  `ENTITY_COW_MOODY_*`, `ENTITY_PIG_BIG_*`, `ENTITY_PIG_MINI_*`, and `ENTITY_BABY_*` sounds for cats,
  chickens, horses, pigs and wolves).

## How to use
```java
@EventHandler
public void onSpawn(CreatureSpawnEvent event) {
    if (event.getEntity() instanceof Pig pig
            && event.getSpawnReason() == CreatureSpawnEvent.SpawnReason.BREEDING) {
        pig.setSoundVariant(Pig.SoundVariant.MINI);
    }
}
```

Item form, for a pig spawn egg:
```java
ItemStack egg = ItemStack.of(Material.PIG_SPAWN_EGG);
egg.setData(DataComponentTypes.PIG_SOUND_VARIANT, Pig.SoundVariant.BIG);
```
