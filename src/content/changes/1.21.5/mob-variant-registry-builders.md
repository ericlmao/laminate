---
title: "Plugins can register custom cat, chicken, cow, frog, pig and wolf variants"
summary: "New registry entry builders let a plugin bootstrapper add custom variants to the cat, chicken, cow, frog, pig and wolf variant registries, using client texture assets from a resource pack."
version: "1.21.5"
build: 72
date: 2025-05-06
type: added
breaking: false
areas: [registry, entities]
classes:
  - io.papermc.paper.registry.data.CatTypeRegistryEntry
  - io.papermc.paper.registry.data.ChickenVariantRegistryEntry
  - io.papermc.paper.registry.data.CowVariantRegistryEntry
  - io.papermc.paper.registry.data.FrogVariantRegistryEntry
  - io.papermc.paper.registry.data.PigVariantRegistryEntry
  - io.papermc.paper.registry.data.WolfVariantRegistryEntry
  - io.papermc.paper.registry.data.client.ClientTextureAsset
  - io.papermc.paper.registry.event.RegistryEvents
prs: [12417]
commits: ["e2da5d2f0a"]
---

## What changed
Mob variants are data-driven registries. Before this change a plugin could only add them with a
datapack. Paper now provides registry entry builders and `RegistryEvents` entries for them, so a
plugin can register variants from its bootstrapper like it already could for enchantments or
painting variants.

## Now
- `RegistryEvents.CAT_VARIANT`, `CHICKEN_VARIANT`, `COW_VARIANT`, `FROG_VARIANT`, `PIG_VARIANT`,
  `WOLF_VARIANT`.
- Builders: `CatTypeRegistryEntry.Builder`, `FrogVariantRegistryEntry.Builder` (both
  `clientTextureAsset(ClientTextureAsset)`), `ChickenVariantRegistryEntry.Builder`,
  `CowVariantRegistryEntry.Builder`, `PigVariantRegistryEntry.Builder` (plus `model(Model)`, where
  `Model` is `NORMAL`/`COLD` for chickens and pigs and `NORMAL`/`COLD`/`WARM` for cows), and
  `WolfVariantRegistryEntry.Builder` (`angryClientTextureAsset`, `wildClientTextureAsset`,
  `tameClientTextureAsset`).
- `ClientTextureAsset.clientTextureAsset(Key identifier)` (texture path derived from the
  identifier), `clientTextureAsset(Key identifier, Key texturePath)` and `clientTextureAsset(String)`.

Spawn conditions are not part of these builders. The textures must exist on the client (resource pack).

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    static final TypedKey<Pig.Variant> GHOST_PIG =
        TypedKey.create(RegistryKey.PIG_VARIANT, Key.key("myplugin", "ghost"));

    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(RegistryEvents.PIG_VARIANT.freeze().newHandler(event ->
            event.registry().register(GHOST_PIG, b -> b
                .clientTextureAsset(ClientTextureAsset.clientTextureAsset("myplugin:entity/pig/ghost"))
                .model(PigVariantRegistryEntry.Model.NORMAL))));
    }
}

// later, in the plugin
Pig.Variant ghost = RegistryAccess.registryAccess().getRegistry(RegistryKey.PIG_VARIANT).getOrThrow(MyBootstrap.GHOST_PIG);
pig.setVariant(ghost);
```
