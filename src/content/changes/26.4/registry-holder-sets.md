---
title: "Registry sets can now mix registered and inline values"
summary: "A new RegistryHolderSet, built with RegistrySet.holderSetBuilder or RegistryFactory#createSetBuilder, holds references and anonymous inline values; RegistryValueSet and the registry argument of RegistryKeySet#resolve are deprecated for removal."
version: "26.4"
build: 29
date: 2026-12-06
type: added
breaking: true
areas: [registry, data-components]
classes:
  - io.papermc.paper.registry.set.RegistryHolderSet
  - io.papermc.paper.registry.set.RegistryHolderSetBuilder
  - io.papermc.paper.registry.set.RegistrySet
  - io.papermc.paper.registry.set.RegistryKeySet
  - io.papermc.paper.registry.set.RegistryValueSet
  - io.papermc.paper.registry.holder.RegistryHolder
  - io.papermc.paper.registry.event.RegistryFactory
  - io.papermc.paper.registry.event.RegistryComposeEvent
  - io.papermc.paper.registry.event.RegistryEntryAddEvent
  - org.bukkit.Registry
prs: [14152]
commits: ["e434d1ecaf", "7a49f39879"]
---

## What changed
Minecraft 26.3 changed several data-driven fields to "holder sets": lists where each element is
either a reference to a registry entry or an inline (unnamed) value. Paper 26.4 models this with
`RegistrySet`'s new third kind, `RegistryHolderSet`, and with a `RegistryFactory` you get from
registry events to create tags, reference holders and holder sets.

## Before
- `RegistrySet.valueSet(RegistryKey, Iterable)` created a `RegistryValueSet` of anonymous values.
- `RegistryKeySet#resolve(Registry)` needed the matching registry passed in.
- `RegistryHolder<T, E>` had no common accessors; you had to check for `Reference` or `Inlined`.

## Now
- `RegistrySet.holderSetBuilder(RegistryKey<T>)` returns a `RegistryHolderSetBuilder<T, E, B>`
  with `add(T value)`, `add(TypedKey<T> key)`, `add(Consumer<RegistryBuilderFactory<T, ? extends B>> inline)`
  and `build()`. The result is a `RegistryHolderSet<T, E>` with `holders()`.
- `RegistrySet.keySet(TypedKey<T> first, TypedKey<T>... rest)` is a new varargs overload.
- `RegistryComposeEvent#factory()` and `RegistryEntryAddEvent#factory()` return a
  `RegistryFactory` with `getOrCreateTag(TagKey)`, `getOrCreateReferenceHolder(TypedKey)`,
  `createInlinedHolder(RegistryKey, Consumer)` and `createSetBuilder(RegistryKey)`.
- `RegistryHolder` now has `registryKey()`, `value()` and `entry()`, and its type parameter is
  bounded: `RegistryHolder<T extends RegistryElement.Buildable<T, E, ?>, E>`.
- `RegistryKeySet#resolve()` takes no argument.
- `TooltipDisplay.Builder#hiddenComponents(RegistryKeySet<DataComponentType>)` is a new overload.

All of this is `@ApiStatus.Experimental`.

## How to use
```java
// Inside a registry event handler, prefer the factory:
RegistryHolderSet<TrimMaterial, TrimMaterialRegistryEntry> materials =
    event.factory().createSetBuilder(RegistryKey.TRIM_MATERIAL)
        .add(TrimMaterialKeys.GOLD)
        .build();

// Outside events, resolve a key set without passing the registry:
Collection<Enchantment> resolved =
    RegistrySet.keySet(EnchantmentKeys.SHARPNESS, EnchantmentKeys.SMITE).resolve();
```

## Migration
- `RegistrySet.valueSet(...)`, `RegistryValueSet` and `RegistryValueSetBuilder` are deprecated
  for removal (since 26.4). Use `RegistrySet.holderSetBuilder(...)`, or
  `event.factory().createSetBuilder(...)` inside a registry event.
- `DialogRegistryEntry.Builder#registryValueSet()` is deprecated for removal; use the event's
  `RegistryFactory` and `RegistryHolderSetBuilder`.
- `RegistryKeySet#resolve(Registry)` is deprecated for removal and now simply calls `resolve()`.
- `Registry#getTagValues(TagKey)` is deprecated for removal; use `registry.getTag(key).resolve()`.
- Code that declares variables as `RegistryHolder<Foo, Bar>` where `Foo` is not a buildable
  registry type no longer compiles because of the new type bound.
