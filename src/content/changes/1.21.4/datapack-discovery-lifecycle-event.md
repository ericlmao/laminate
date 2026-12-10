---
title: "Plugins can ship datapacks: the DATAPACK_DISCOVERY lifecycle event"
summary: "In a PluginBootstrap you can register datapacks from your jar or any path with LifecycleEvents.DATAPACK_DISCOVERY and DatapackRegistrar, set their title, auto-enable them and choose their load order position."
version: "1.21.4"
build: 63
date: 2024-12-28
type: added
breaking: false
areas: [datapacks, plugins]
classes:
  - io.papermc.paper.datapack.DatapackRegistrar
  - io.papermc.paper.datapack.DiscoveredDatapack
  - io.papermc.paper.datapack.Datapack
  - io.papermc.paper.datapack.DatapackSource
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents
prs: [11804, 12122]
commits: ["feb8756567", "18da1ae4c0", "00701267c8"]
---

## What changed
Plugins that need custom advancements, loot tables, worldgen or other data-driven content used to
ask server owners to copy a datapack into `world/datapacks`. Paper plugins can now provide the pack
themselves. The server fires the new `DATAPACK_DISCOVERY` lifecycle event every time it searches for
datapacks, and the plugin adds its pack through a `DatapackRegistrar`.

## Before
Copy files into the world's `datapacks` folder (for example with `saveResource`) and tell the admin
to run `/datapack enable` or restart, and hope nothing renamed the world folder.

## Now
- `LifecycleEvents.DATAPACK_DISCOVERY`: a prioritizable lifecycle event for `BootstrapContext`, so it
  can only be registered in `PluginBootstrap#bootstrap`. It fires each time the game discovers
  packs, so a pack that should stay available must be discovered every time.
- `DatapackRegistrar` (experimental):
  - `discoverPack(URI uri, String id)`, `discoverPack(Path path, String id)` and overloads with a
    `Consumer<DatapackRegistrar.Configurer>`; overloads taking a `PluginMeta` set a different
    owning plugin. They return the `DiscoveredDatapack`, or `null` if discovery failed. The pack
    name combines the id with the plugin.
  - `hasPackDiscovered(String)`, `getDiscoveredPack(String)`, `removeDiscoveredPack(String)`,
    `getDiscoveredPacks()` to inspect or drop packs found from other sources.
- `DatapackRegistrar.Configurer`: `title(Component)`, `autoEnableOnServerStart(boolean)` (default
  `false`), `position(boolean fixed, Datapack.Position position)` with `Datapack.Position.TOP` or
  `BOTTOM`.
- `DiscoveredDatapack`: the read-only info (`getName()`, `getTitle()`, `getDescription()`,
  `isRequired()`, `getCompatibility()`, `getRequiredFeatures()`, `getSource()`).
  `Datapack` now extends it, so those getters moved to the super-interface.
- `DatapackSource.PLUGIN` for packs registered this way.

## How to use
With the pack under `src/main/resources/pack` (containing `pack.mcmeta` and `data/`):

```java
public final class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(LifecycleEvents.DATAPACK_DISCOVERY, event -> {
            try {
                URI uri = Objects.requireNonNull(MyBootstrap.class.getResource("/pack")).toURI();
                event.registrar().discoverPack(uri, "provided", configurer -> configurer
                    .title(Component.text("MyPlugin data"))
                    .autoEnableOnServerStart(true));
            } catch (URISyntaxException | IOException e) {
                throw new RuntimeException("Failed to load the bundled datapack", e);
            }
        });
    }
}
```

## Migration
Code that only reads `Datapack` getters is unaffected; they are inherited from `DiscoveredDatapack`.
`PluginBootstrap` is only available to Paper plugins (`paper-plugin.yml`).
