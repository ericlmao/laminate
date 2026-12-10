---
title: "Plugins can now register custom painting variants"
summary: "RegistryEvents.PAINTING_VARIANT and PaintingVariantRegistryEntry.Builder (width, height, title, author, assetId) add or change painting variants from a plugin bootstrapper."
version: "1.21.3"
build: 56
date: 2024-11-23
type: added
breaking: false
areas: [registry, entities]
classes:
  - io.papermc.paper.registry.event.RegistryEvents
  - io.papermc.paper.registry.data.PaintingVariantRegistryEntry
  - org.bukkit.Art
prs: [11648, 11660]
commits: ["6051dac82b"]
---

## What changed
Painting variants are data-driven, and `Art` became a registry interface in 1.21.3 (see
[the interface change](/laminate/changes/1.21.3/attribute-sound-biome-art-interfaces/)). Paper
extended the [registry modification API](/laminate/changes/1.21/registry-modification-api/) to
them, so a plugin can add paintings without shipping a data pack (the texture still has to come
from a resource pack).

## Now
- `RegistryEvents.PAINTING_VARIANT` with `entryAdd()` and `freeze()`.
- `PaintingVariantRegistryEntry.Builder`: `width(int)` and `height(int)` (1 to 16 blocks, fixed
  in PR 11660), `title(Component)`, `author(Component)`, `assetId(Key)` (the texture id).
- `Art#title()`, `author()` and `assetId()` read the same values.

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(
            RegistryEvents.PAINTING_VARIANT.freeze().newHandler(event -> event.registry().register(
                TypedKey.create(RegistryKey.PAINTING_VARIANT, Key.key("myplugin:sunset")),
                builder -> builder
                    .width(2)
                    .height(1)
                    .title(Component.text("Sunset"))
                    .author(Component.text("Server Art Team"))
                    .assetId(Key.key("myplugin:sunset")))));
    }
}
```
