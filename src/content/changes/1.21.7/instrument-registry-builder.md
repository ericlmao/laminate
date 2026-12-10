---
title: "Goat horn instruments can be created by plugins"
summary: "InstrumentRegistryEntry and RegistryEvents.INSTRUMENT let a bootstrapper register instruments, and MusicInstrument.create builds an inline instrument at runtime for the instrument data component."
version: "1.21.7"
build: 9
date: 2025-06-30
type: added
breaking: false
areas: [registry, items, sound]
classes:
  - io.papermc.paper.registry.data.InstrumentRegistryEntry
  - org.bukkit.MusicInstrument
  - io.papermc.paper.registry.event.RegistryEvents
prs: [12682]
commits: ["5661fbbab9"]
---

## What changed
Goat horn sounds are entries of the `instrument` registry. Plugins could read them
(`MusicInstrument`, with the getters added in 1.21.5) but not define new ones.

## Now
- `RegistryEvents.INSTRUMENT` for bootstrap registration (with `compose()`).
- `MusicInstrument.create(Consumer<RegistryBuilderFactory<MusicInstrument, ? extends InstrumentRegistryEntry.Builder>>)`
  creates an inline (unregistered) instrument at runtime.
- `InstrumentRegistryEntry.Builder`: `soundEvent(TypedKey<Sound>)`, `soundEvent(Consumer<...>)` for
  an inline sound event, `soundEvent(RegistryHolder)`, `duration(float)` (seconds of use),
  `range(float)` (blocks), `description(Component)`.

## How to use
```java
MusicInstrument warHorn = MusicInstrument.create(factory -> factory.empty()
    .soundEvent(SoundEventKeys.ITEM_GOAT_HORN_SOUND_0)
    .duration(3f)
    .range(128f)
    .description(Component.text("War Horn")));

ItemStack horn = ItemStack.of(Material.GOAT_HORN);
horn.setData(DataComponentTypes.INSTRUMENT, warHorn);
```
