---
title: "Plugins can now register custom armor trim patterns and materials"
summary: "RegistryEvents.TRIM_PATTERN and TRIM_MATERIAL, with TrimPatternRegistryEntry and TrimMaterialRegistryEntry builders, let plugins add or modify trims at bootstrap; TrimPattern.create and TrimMaterial.create build inline values."
version: "26.2"
build: 50
date: 2026-07-06
type: added
breaking: false
areas: [registry, items]
classes:
  - io.papermc.paper.registry.data.TrimPatternRegistryEntry
  - io.papermc.paper.registry.data.TrimMaterialRegistryEntry
  - io.papermc.paper.registry.event.RegistryEvents
  - org.bukkit.inventory.meta.trim.TrimPattern
  - org.bukkit.inventory.meta.trim.TrimMaterial
prs: [12812]
commits: ["3f59d1ed48"]
---

## What changed
Armor trim patterns and materials are data-driven registries in vanilla. Paper's registry
modification API now covers them, so plugins can add trims without a datapack (the client still
needs a resource pack for the textures).

## Before
Custom trims required shipping a datapack; plugins could only read `Registry.TRIM_PATTERN` and
`Registry.TRIM_MATERIAL`.

## Now
- `TrimPatternRegistryEntry`: `Key assetId()`, `Component description()`, `boolean decal()`; its
  `Builder` has `assetId(Key)`, `description(Component)`, `decal(boolean)`.
- `TrimMaterialRegistryEntry`: `String baseAssetPath()`, `Map<Key, String> assetPathOverrides()`
  (keyed by equipment asset id), `Component description()`; its `Builder` requires `baseAssetPath`
  and `description`.
- `RegistryEvents.TRIM_PATTERN` and `RegistryEvents.TRIM_MATERIAL` for compose (register new) and
  entry-add (modify existing) handlers.
- `TrimPattern.create(Consumer<RegistryBuilderFactory<TrimPattern, ? extends TrimPatternRegistryEntry.Builder>>)`
  and `TrimMaterial.create(...)` build an inline (unregistered) value, for use in item components.

Both entry types are `@ApiStatus.Experimental`.

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(RegistryEvents.TRIM_PATTERN.compose().newHandler(event ->
            event.registry().register(
                TypedKey.create(RegistryKey.TRIM_PATTERN, Key.key("myplugin", "lightning")),
                builder -> builder
                    .assetId(Key.key("myplugin", "lightning"))
                    .description(Component.translatable("trim_pattern.myplugin.lightning"))
                    .decal(false))));
    }
}
```
