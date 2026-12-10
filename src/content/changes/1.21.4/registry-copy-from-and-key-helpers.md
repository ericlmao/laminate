---
title: "New registry entries can start as a copy of an existing one; shorter TypedKey and TagKey factories"
summary: "WritableRegistry#registerWith passes a RegistryBuilderFactory whose copyFrom(key) pre-fills the builder from an existing entry; RegistryKey#typedKey/tagKey and TypedKey/TagKey.create(registryKey, String) shorten key creation; Art.create builds an inline painting variant."
version: "1.21.4"
build: 47
date: 2024-12-26
type: added
breaking: false
areas: [registry]
classes:
  - io.papermc.paper.registry.event.WritableRegistry
  - io.papermc.paper.registry.RegistryBuilderFactory
  - io.papermc.paper.registry.RegistryKey
  - io.papermc.paper.registry.TypedKey
  - io.papermc.paper.registry.tag.TagKey
  - org.bukkit.Art
  - io.papermc.paper.registry.data.InlinedRegistryBuilderProvider
prs: [11796, 12134, 11813]
commits: ["af2812fb0f", "f070081825", "0629524cb2"]
---

## What changed
Registering a new enchantment or damage type that is "like the vanilla one, but..." meant setting
every required builder field by hand. `WritableRegistry` now has a variant that lets you copy an
existing entry first. Key creation got shorter overloads, and `TypedKey` lost its experimental
status.

## Before
```java
event.registry().register(KEY, b -> b
    .description(...).supportedItems(...).weight(...).maxLevel(...)
    .minimumCost(...).maximumCost(...).anvilCost(...).activeSlots(...)); // everything by hand

TypedKey<Enchantment> key = TypedKey.create(RegistryKey.ENCHANTMENT, Key.key("myplugin:frost"));
```

## Now
- `WritableRegistry#registerWith(TypedKey<T> key, Consumer<RegistryBuilderFactory<T, B>> value)`.
  `register(key, Consumer<B>)` still exists and is now a default method that calls
  `registerWith(key, factory -> value.accept(factory.empty()))`.
- `RegistryBuilderFactory<T, B>` (experimental): `B empty()` and `B copyFrom(TypedKey<T> key)`.
  Only one of the two may be called, once; a second call throws `IllegalStateException`.
  `copyFrom` throws `IllegalArgumentException` if the key does not exist.
- `RegistryKey#typedKey(Key)`, `typedKey(String)`, `tagKey(Key)`, `tagKey(String)`.
- `TypedKey.create(RegistryKey, String)` and `TagKey.create(RegistryKey, String)`; the string is
  parsed with `Key.key(String)`.
- `TypedKey` is no longer `@ApiStatus.Experimental` (#12134, build 171).
- `Art.create(Consumer<RegistryBuilderFactory<Art, ? extends PaintingVariantRegistryEntry.Builder>>)`
  (experimental) builds a painting variant that is not registered, for use where the game accepts
  an inline value (#11813, build 60). It is backed by the internal
  `InlinedRegistryBuilderProvider`.

## How to use
```java
static final TypedKey<Enchantment> STRONG_SHARPNESS = RegistryKey.ENCHANTMENT.typedKey("myplugin:strong_sharpness");

context.getLifecycleManager().registerEventHandler(RegistryEvents.ENCHANTMENT.freeze().newHandler(event ->
    event.registry().registerWith(STRONG_SHARPNESS, factory -> factory
        .copyFrom(EnchantmentKeys.SHARPNESS)
        .maxLevel(10)
        .description(Component.text("Strong Sharpness")))));
```
