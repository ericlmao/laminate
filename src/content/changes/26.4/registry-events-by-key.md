---
title: "Registry modification events are now looked up by registry key"
summary: "RegistryEvents.compose(RegistryKey) and RegistryEvents.entryAdd(RegistryKey) replace the per-registry RegistryEvents constants, which are deprecated for removal, and every registry-backed type now declares whether it can be built, inlined or modified."
version: "26.4"
build: 29
date: 2026-12-06
type: changed
breaking: true
areas: [registry, plugins]
classes:
  - io.papermc.paper.registry.event.RegistryEvents
  - io.papermc.paper.registry.event.RegistryEventProvider
  - io.papermc.paper.registry.RegistryElement
  - io.papermc.paper.registry.data.InlinedRegistryBuilderProvider
  - io.papermc.paper.registry.data.RegistryBuilderProvider
prs: [14152]
commits: ["e434d1ecaf"]
---

## What changed
Until 26.3 every modifiable registry had its own constant on `RegistryEvents`
(`RegistryEvents.ENCHANTMENT`, `RegistryEvents.WOLF_VARIANT`, ...) and you called
`.compose()` or `.entryAdd()` on it. In 26.4 there are two generic factory methods that take the
`RegistryKey` instead, and all 21 constants are deprecated for removal.

To make those methods type-safe, Paper added `io.papermc.paper.registry.RegistryElement<T>` and
three marker sub-interfaces. Registry-backed API types (`Enchantment`, `Sound`, `Art`,
`DamageType`, `TrimMaterial`, `Cat.Type`, `Wolf.Variant`, `BlockType`, `Fluid`, `GameEvent`,
`MenuType`, `Structure`, `JukeboxSong`, `WorldClock`, `Timeline`, `PotPatternType`,
`DataComponentType`, `PoiType`, `MapCursor.Type`, `Villager.Type` and others) now extend one of
them:

- `RegistryElement<T>`: has `is(TypedKey<T>)`, `is(Key)` and `is(TagKey<T>)`.
- `RegistryElement.Buildable<T, E, B>`: links the API type `T` to its registry entry type `E` and builder `B`.
- `RegistryElement.Inlineable<T, E, B>`: values can be created inline, without a registry key (for example `Sound`, `MusicInstrument`, `TrimMaterial`).
- `RegistryElement.Modifiable<T, E, B>`: the registry supports `RegistryEvents.compose` and `RegistryEvents.entryAdd`.

## Before
```java
context.getLifecycleManager().registerEventHandler(
    RegistryEvents.ENCHANTMENT.entryAdd().newHandler(event -> { /* ... */ }));
```

## Now
```java
public static <API extends RegistryElement.Modifiable<API, E, B>, E, B extends RegistryBuilder<API>>
    RegistryEntryAddEventType<API, B> entryAdd(RegistryKey<API> registryKey);

public static <API extends RegistryElement.Modifiable<API, E, B>, E, B extends RegistryBuilder<API>>
    LifecycleEventType.Prioritizable<BootstrapContext, RegistryComposeEvent<API, B>> compose(RegistryKey<API> registryKey);
```

Passing a key whose type is not `Modifiable` (for example `RegistryKey.BLOCK`) does not compile.
Because `Cat.SoundVariant`, `Chicken.SoundVariant`, `Cow.SoundVariant`, `Pig.SoundVariant` and
`Wolf.SoundVariant` are now `Modifiable`, their registries can be modified as well; see
[Mob sound variants can now be created and edited](/laminate/changes/26.4/sound-variant-registry-entries/).

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(
            RegistryEvents.entryAdd(RegistryKey.ENCHANTMENT)
                .newHandler(event -> event.builder().maxLevel(10))
                .filter(EnchantmentKeys.SHARPNESS)
        );
    }
}
```

## Migration
- Replace `RegistryEvents.X.compose()` with `RegistryEvents.compose(RegistryKey.X)` and
  `RegistryEvents.X.entryAdd()` with `RegistryEvents.entryAdd(RegistryKey.X)`. The constants
  still work in 26.4 but are marked `@Deprecated(forRemoval = true, since = "26.4")`.
- `RegistryEventProvider` itself is deprecated for removal and its type parameter now requires
  `T extends RegistryElement.Modifiable<T, ?, B>`.
- The API diff reports 35 "breaking" classes for 26.4. 31 of them are registry types that now
  extend `RegistryElement` and so gained its abstract `is(...)` methods. This only breaks code
  that implements these interfaces itself, which plugins are not supposed to do (they are
  implemented by the server). Normal callers are not affected.
- The internal `InlinedRegistryBuilderProvider` (marked `@ApiStatus.Internal`) was removed and
  replaced by the internal `RegistryBuilderProvider`. Use the public factory methods such as
  `MusicInstrument.create(...)`, `TrimMaterial.create(...)`, `Dialog.create(...)` or
  `Sound.create(...)` instead of either provider.
