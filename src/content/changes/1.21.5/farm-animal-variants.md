---
title: "Chickens, cows and pigs now have variants, and wolves have sound variants"
summary: "Chicken, Cow and Pig gained getVariant/setVariant for the new temperate/warm/cold variants, Wolf gained getSoundVariant/setSoundVariant, and Cow and MushroomCow share a new AbstractCow parent."
version: "1.21.5"
build: 1
date: 2025-04-12
type: added
breaking: false
areas: [entities, registry]
classes:
  - org.bukkit.entity.Chicken
  - org.bukkit.entity.Cow
  - org.bukkit.entity.Pig
  - org.bukkit.entity.Wolf
  - org.bukkit.entity.AbstractCow
  - io.papermc.paper.registry.RegistryKey
  - org.bukkit.Registry
commits: ["f00727c57e"]
---

## What changed
Minecraft 1.21.5 added climate variants for farm animals and selectable sound sets for wolves.
Each is a data-driven registry, exposed in the API as a `Keyed` interface with constants for the
vanilla entries.

## Now
- `Chicken#getVariant()` / `setVariant(Chicken.Variant)`, constants `TEMPERATE`, `WARM`, `COLD`.
- `Cow#getVariant()` / `setVariant(Cow.Variant)`, same three constants.
- `Pig#getVariant()` / `setVariant(Pig.Variant)`, same three constants.
- `Wolf#getSoundVariant()` / `setSoundVariant(Wolf.SoundVariant)`, constants `CLASSIC`, `ANGRY`,
  `BIG`, `CUTE`, `GRUMPY`, `PUGLIN`, `SAD`.
- New registry keys `RegistryKey.CHICKEN_VARIANT`, `COW_VARIANT`, `PIG_VARIANT`, `WOLF_SOUND_VARIANT`.
- New interface `AbstractCow extends Animals`; both `Cow` and `MushroomCow` extend it, so code
  that should handle any cow can check `instanceof AbstractCow`.
- `Registry.CAT_VARIANT` and `Registry.FROG_VARIANT` are deprecated: use
  `RegistryAccess.registryAccess().getRegistry(RegistryKey.CAT_VARIANT)` (or `FROG_VARIANT`).

## How to use
```java
@EventHandler
public void onSpawn(CreatureSpawnEvent event) {
    if (event.getEntity() instanceof Pig pig && pig.getWorld().getEnvironment() == World.Environment.NETHER) {
        pig.setVariant(Pig.Variant.WARM);
    }
    if (event.getEntity() instanceof Wolf wolf) {
        wolf.setSoundVariant(Wolf.SoundVariant.PUGLIN);
    }
}
```

## Migration
Replace `Registry.CAT_VARIANT` / `Registry.FROG_VARIANT` with the `RegistryAccess` lookup shown above.
