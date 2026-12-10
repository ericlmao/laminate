---
title: "Registry freeze() is now compose(), and RegistryFreezeEvent is RegistryComposeEvent"
summary: "RegistryEventProvider#freeze() and RegistryFreezeEvent are deprecated for removal in favour of compose() and RegistryComposeEvent; the old names still work in 1.21.6 and delegate to the new ones."
version: "1.21.6"
build: 1
date: 2025-05-28
type: deprecated
breaking: false
areas: [registry, plugins]
classes:
  - io.papermc.paper.registry.event.RegistryEventProvider
  - io.papermc.paper.registry.event.RegistryComposeEvent
  - io.papermc.paper.registry.event.RegistryFreezeEvent
  - io.papermc.paper.registry.holder.RegistryHolder
commits: ["a24f9b204c"]
---

## What changed
The registry modification event that lets a bootstrapper add new entries (enchantments, painting
variants, mob variants, ...) was called "freeze", although it runs before the registry is frozen,
while it is being composed. It was renamed. This change is part of the squashed "1.21.6 dev"
commit, which is not listed in Paper's build changelog.

## Before
```java
context.getLifecycleManager().registerEventHandler(RegistryEvents.ENCHANTMENT.freeze().newHandler(event ->
    event.registry().register(MY_ENCHANT, b -> { /* ... */ })));
```

## Now
- `RegistryEventProvider#compose()` returns
  `LifecycleEventType.Prioritizable<BootstrapContext, RegistryComposeEvent<T, B>>`.
- `RegistryComposeEvent` has the same methods the freeze event had: `registry()` (`WritableRegistry`)
  and `getOrCreateTag(TagKey)`.
- `freeze()` is a deprecated default method that returns `compose()`, and `RegistryFreezeEvent`
  is a deprecated sub-interface of `RegistryComposeEvent`. Both are
  `@ApiStatus.ScheduledForRemoval(inVersion = "1.21.7 or 1.22, whichever comes first")`.
- New `io.papermc.paper.registry.holder.RegistryHolder` (sealed, `Reference` with `key()` or
  `Inlined` with `entry()`) represents a registry value during loading that is either a reference
  by key or an anonymous inlined entry. It is used by the new jukebox song builder.
- The experimental marker for the lifecycle and registry event packages moved to
  `package-info.java`; the API is still `@ApiStatus.Experimental`.

## How to use
```java
static final TypedKey<Enchantment> MY_ENCHANT = TypedKey.create(RegistryKey.ENCHANTMENT, Key.key("myplugin", "lifesteal"));

@Override
public void bootstrap(BootstrapContext context) {
    context.getLifecycleManager().registerEventHandler(RegistryEvents.ENCHANTMENT.compose().newHandler(event ->
        event.registry().register(MY_ENCHANT, b -> b
            .description(Component.text("Lifesteal"))
            .supportedItems(event.getOrCreateTag(ItemTypeTagKeys.SWORDS))
            .weight(5).maxLevel(3)
            .minimumCost(EnchantmentRegistryEntry.EnchantmentCost.of(10, 5))
            .maximumCost(EnchantmentRegistryEntry.EnchantmentCost.of(30, 5))
            .anvilCost(4)
            .activeSlots(EquipmentSlotGroup.MAINHAND))));
}
```

## Migration
Replace `.freeze()` with `.compose()` and `RegistryFreezeEvent` with `RegistryComposeEvent`.
The old names are removed in a later version.
