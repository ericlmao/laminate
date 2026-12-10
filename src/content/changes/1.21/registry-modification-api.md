---
title: "Plugins can now add and modify enchantments through the registry modification API"
summary: "Paper plugins can hook registry lifecycle events from their bootstrapper to change existing enchantments and game events or register brand-new enchantments with builders, now that 1.21 made enchantments data-driven."
version: "1.21"
build: 1
date: 2024-06-16
type: added
breaking: false
areas: [registry, enchantments, plugins, datapacks]
classes:
  - io.papermc.paper.registry.event.RegistryEvents
  - io.papermc.paper.registry.event.RegistryEntryAddEvent
  - io.papermc.paper.registry.event.RegistryFreezeEvent
  - io.papermc.paper.registry.event.WritableRegistry
  - io.papermc.paper.registry.data.EnchantmentRegistryEntry
  - io.papermc.paper.registry.data.GameEventRegistryEntry
  - io.papermc.paper.registry.set.RegistrySet
  - io.papermc.paper.registry.tag.TagKey
  - io.papermc.paper.registry.keys.tags.EnchantmentTagKeys
  - io.papermc.paper.registry.keys.tags.ItemTypeTagKeys
prs: [10893, 10889, 10898]
commits: ["d9111ccec2", "8dfb85c173", "c1aefeecc6", "b9f7098723"]
---

## What changed
Minecraft 1.21 moved enchantments into data packs: each enchantment is a registry entry defined by
data, not code. Paper added a **registry modification API** so plugins can take part in building
those registries at startup, before the server freezes them:

- **Modify** an existing entry when it is added (`entryAdd`), for example raise Sharpness'
  maximum level.
- **Register** new entries just before the registry is frozen (`freeze`), for example a custom
  enchantment that shows up in the enchanting table and `/enchant`.

In 1.21 this works for two registries: `RegistryEvents.ENCHANTMENT` and
`RegistryEvents.GAME_EVENT`. The handlers must be registered from a Paper plugin's
`PluginBootstrap` (via `BootstrapContext#getLifecycleManager()`), because registries are built
before plugins are enabled.

## Before
Custom enchantments needed NMS registry hacks or a data pack shipped next to the plugin.
`Enchantment` was a Bukkit class with fixed behaviour.

## Now
- `RegistryEvents.ENCHANTMENT` / `GAME_EVENT` are `RegistryEventProvider`s with `entryAdd()` and
  `freeze()` event types.
- `RegistryEntryAddEvent#builder()` returns the entry's mutable builder; `key()` its `TypedKey`.
  Handlers can be narrowed with `.filter(TypedKey)`.
- `RegistryFreezeEvent#registry()` returns a `WritableRegistry` with
  `register(TypedKey<T>, Consumer<? super B>)`.
- Both events offer `getOrCreateTag(TagKey<V>)` to reference tags (for example "all swords") in
  the entry.
- `EnchantmentRegistryEntry.Builder`: `description(Component)`, `supportedItems(...)`,
  `primaryItems(...)`, `weight(int)`, `maxLevel(int)`, `minimumCost(EnchantmentCost)`,
  `maximumCost(EnchantmentCost)`, `anvilCost(int)`, `activeSlots(EquipmentSlotGroup...)`,
  `exclusiveWith(...)`. `EnchantmentCost.of(int base, int perLevel)`.
- `GameEventRegistryEntry.Builder#range(int)`.
- Supporting types: `RegistrySet`/`RegistryKeySet` (sets of keys, `RegistrySet.keySet(...)`),
  `io.papermc.paper.registry.tag.TagKey` and `Tag`, generated `EnchantmentTagKeys` and
  `ItemTypeTagKeys`, and `Registry#getTag(TagKey)` / `hasTag(TagKey)`.

Because the enchantment registry is now data-driven, Paper creates it lazily and deprecated the
`Registry.ENCHANTMENT` and `Registry.JUKEBOX_SONG` constants; look them up with
`RegistryAccess.registryAccess().getRegistry(RegistryKey.ENCHANTMENT)` once the server is running.

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        // Let Sharpness go up to level 10
        context.getLifecycleManager().registerEventHandler(
            RegistryEvents.ENCHANTMENT.entryAdd()
                .newHandler(event -> event.builder().maxLevel(10))
                .filter(EnchantmentKeys.SHARPNESS));

        // Register a new enchantment for swords
        context.getLifecycleManager().registerEventHandler(
            RegistryEvents.ENCHANTMENT.freeze().newHandler(event -> event.registry().register(
                TypedKey.create(RegistryKey.ENCHANTMENT, Key.key("myplugin:lifesteal")),
                builder -> builder
                    .description(Component.text("Lifesteal"))
                    .supportedItems(event.getOrCreateTag(ItemTypeTagKeys.ENCHANTABLE_SWORD))
                    .weight(5)
                    .maxLevel(3)
                    .minimumCost(EnchantmentRegistryEntry.EnchantmentCost.of(10, 8))
                    .maximumCost(EnchantmentRegistryEntry.EnchantmentCost.of(30, 8))
                    .anvilCost(4)
                    .activeSlots(EquipmentSlotGroup.MAINHAND))));
    }
}
```
The bootstrapper is declared in `paper-plugin.yml` with `bootstrapper: com.example.MyBootstrap`.
The new enchantment has no effect of its own; implement its behaviour in listeners by checking
`item.getEnchantmentLevel(...)`.
