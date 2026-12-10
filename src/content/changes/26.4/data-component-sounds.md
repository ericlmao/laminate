---
title: "Item component sounds are now Sound objects instead of keys"
summary: "Equippable, Consumable, BlocksAttacks, KineticWeapon, PiercingWeapon and the play-sound consume effect now take and return org.bukkit.Sound, and Sound.create lets you build an unregistered sound with any resource location."
version: "26.4"
build: 29
date: 2026-12-06
type: changed
breaking: true
areas: [data-components, sound, items]
classes:
  - org.bukkit.Sound
  - io.papermc.paper.datacomponent.item.Equippable
  - io.papermc.paper.datacomponent.item.Consumable
  - io.papermc.paper.datacomponent.item.BlocksAttacks
  - io.papermc.paper.datacomponent.item.KineticWeapon
  - io.papermc.paper.datacomponent.item.PiercingWeapon
  - io.papermc.paper.datacomponent.item.consumable.ConsumeEffect
  - io.papermc.paper.registry.data.SulfurCubeArchetypeRegistryEntry
prs: [14152]
commits: ["e434d1ecaf", "e53c6697fd"]
---

## What changed
Vanilla stores these item sounds as sound event holders: either a registered sound event or an
inline one (a resource location plus an optional fixed range). Paper exposed them as plain
`net.kyori.adventure.key.Key` values, which could not represent an inline sound with a range.
In 26.4 they use `org.bukkit.Sound`, and `Sound` itself can now be created inline.

## Before
```java
Equippable.equippable(EquipmentSlot.HEAD)
    .equipSound(Key.key("minecraft:item.armor.equip_gold"))
    .build();
```

## Now
Signatures changed from `Key` to `Sound`. All of these getters are `@Nullable` (no sound) and
all builder setters accept `null`, except `ConsumeEffect.PlaySound#sound()`, which is never null:

- `Equippable#equipSound()`, `#shearSound()`, `Equippable.Builder#equipSound(Sound)`, `#shearSound(Sound)`
- `Consumable#sound()`, `Consumable.Builder#sound(Sound)`
- `BlocksAttacks#blockSound()`, `#disableSound()`, and the matching builder methods
- `KineticWeapon#sound()`, `#hitSound()`, and builder methods
- `PiercingWeapon#sound()`, `#hitSound()`, and builder methods
- `ConsumeEffect.playSoundConsumeEffect(Sound)` and `ConsumeEffect.PlaySound#sound()`

`Equippable` and `Consumable` sounds were not nullable in 26.3; they became nullable in the same
release.

New on `Sound`:

- `static Sound create(Key location, @Nullable Float range)`: an inline sound with no registry key.
- `static Sound create(Consumer<RegistryBuilderFactory<Sound, ? extends SoundEventRegistryEntry.Builder>>)`
- `Key location()` (experimental): the sound resource played on the client, available for inline sounds too.
- `@Nullable Float getFixedRange()`: the audible radius in blocks, or `null` if it depends on volume.

`SulfurCubeArchetypeRegistryEntry.SoundSettings#hitSound()` and `#pushSound()` now return
`RegistryHolder<Sound, SoundEventRegistryEntry>` instead of `TypedKey<Sound>`; the old
`SoundSettings.of(TypedKey, TypedKey, float, float)` factory still exists next to a new
`of(RegistryHolder, RegistryHolder, float, float)`.

## How to use
```java
ItemStack helmet = ItemStack.of(Material.LEATHER_HELMET);
helmet.setData(DataComponentTypes.EQUIPPABLE, Equippable.equippable(EquipmentSlot.HEAD)
    .equipSound(Sound.ITEM_ARMOR_EQUIP_GOLD)
    .build());

// A custom resource pack sound that is not in the sound registry, audible up to 24 blocks:
Sound chime = Sound.create(Key.key("myplugin:ui.chime"), 24f);
helmet.setData(DataComponentTypes.CONSUMABLE, Consumable.consumable()
    .sound(chime)
    .build());
```

## Migration
Replace `Key` arguments with a `Sound` constant, `Registry.SOUND_EVENT.getOrThrow(key)`, or
`Sound.create(key, null)` for sounds that are not registered. Code reading these getters must
change its variable types from `Key` to `Sound`; call `sound.location()` if you still need the
key. Do not use `Sound#getKey()` on inline sounds: it is deprecated because sounds can exist
without a registry key.
