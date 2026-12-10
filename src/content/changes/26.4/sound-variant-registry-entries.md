---
title: "Mob sound variants can now be created and edited"
summary: "New registry entry builders for cat, chicken, cow, pig and wolf sound variants let plugins register custom sound variants or change the vanilla ones during bootstrap."
version: "26.4"
build: 29
date: 2026-12-06
type: added
breaking: false
areas: [registry, entities, sound]
classes:
  - io.papermc.paper.registry.data.CatSoundVariantRegistryEntry
  - io.papermc.paper.registry.data.ChickenSoundVariantRegistryEntry
  - io.papermc.paper.registry.data.CowSoundVariantRegistryEntry
  - io.papermc.paper.registry.data.PigSoundVariantRegistryEntry
  - io.papermc.paper.registry.data.WolfSoundVariantRegistryEntry
  - org.bukkit.entity.Cow
prs: [14152]
commits: ["e434d1ecaf"]
---

## What changed
The sound variant registries (`RegistryKey.CAT_SOUND_VARIANT`, `CHICKEN_SOUND_VARIANT`,
`COW_SOUND_VARIANT`, `PIG_SOUND_VARIANT`, `WOLF_SOUND_VARIANT`) already existed, and entities
already had `getSoundVariant()`/`setSoundVariant(...)`, but there was no builder to create or
change a sound variant. 26.4 adds a registry entry type for each, and the API types
(`Cat.SoundVariant`, `Chicken.SoundVariant`, `Cow.SoundVariant`, `Pig.SoundVariant`,
`Wolf.SoundVariant`) are now `RegistryElement.Modifiable`, so they work with
`RegistryEvents.compose(...)` and `RegistryEvents.entryAdd(...)`.

## Before
You could only pick one of the vanilla sound variants (for example `CowSoundVariantKeys.MOODY`).

## Now
Each entry exposes its sounds as `RegistryHolder<Sound, SoundEventRegistryEntry>` values (a
holder can reference a registered sound or carry an inline one):

| Entry | Sounds |
| --- | --- |
| `CowSoundVariantRegistryEntry` | `ambientSound`, `hurtSound`, `deathSound`, `stepSound` |
| `PigSoundVariantRegistryEntry` | `adultSounds()`/`babySounds()`; `SoundSet` has ambient, hurt, death, step, eat |
| `ChickenSoundVariantRegistryEntry` | `adultSounds()`/`babySounds()`; `SoundSet` has ambient, hurt, death, step |
| `CatSoundVariantRegistryEntry` | `adultSounds()`/`babySounds()`; `SoundSet` has ambient, stray ambient, hiss, hurt, death, eat, beg for food, purr, purreow |
| `WolfSoundVariantRegistryEntry` | `adultSounds()`/`babySounds()`; `SoundSet` has ambient, death, growl, hurt, pant, whine, step |

`SoundSet.of(...)` accepts either `TypedKey<Sound>` or `RegistryHolder<Sound, SoundEventRegistryEntry>`
arguments, and `CowSoundVariantRegistryEntry.Builder` has both overloads for each setter.

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    public static final TypedKey<Cow.SoundVariant> GRUMPY =
        TypedKey.create(RegistryKey.COW_SOUND_VARIANT, Key.key("myplugin:grumpy"));

    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(
            RegistryEvents.compose(RegistryKey.COW_SOUND_VARIANT).newHandler(event ->
                event.registry().register(GRUMPY, b -> b
                    .ambientSound(SoundEventKeys.ENTITY_GOAT_AMBIENT)
                    .hurtSound(SoundEventKeys.ENTITY_COW_HURT)
                    .deathSound(SoundEventKeys.ENTITY_COW_DEATH)
                    .stepSound(SoundEventKeys.ENTITY_COW_STEP)))
        );
    }
}

// Later, at runtime:
Cow.SoundVariant grumpy = RegistryAccess.registryAccess()
    .getRegistry(RegistryKey.COW_SOUND_VARIANT).getOrThrow(MyBootstrap.GRUMPY);
cow.setSoundVariant(grumpy);
```
