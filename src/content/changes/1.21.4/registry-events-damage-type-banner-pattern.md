---
title: "Damage types and banner patterns can be added or modified with registry events"
summary: "RegistryEvents.DAMAGE_TYPE and RegistryEvents.BANNER_PATTERN with DamageTypeRegistryEntry and BannerPatternRegistryEntry builders let bootstrap code register new damage types and banner patterns or change vanilla ones."
version: "1.21.4"
build: 49
date: 2024-12-26
type: added
breaking: false
areas: [registry, datapacks]
classes:
  - io.papermc.paper.registry.event.RegistryEvents
  - io.papermc.paper.registry.data.DamageTypeRegistryEntry
  - io.papermc.paper.registry.data.BannerPatternRegistryEntry
  - io.papermc.paper.InternalAPIBridge
  - org.bukkit.UnsafeValues
prs: [11783, 11803]
commits: ["5c7537cb5c", "953f6f929e"]
---

## What changed
The registry modification API (experimental, used from a `PluginBootstrap`) covers two more
registries. Before 1.21.4 it supported game events, enchantments and painting variants; now `DAMAGE_TYPE` (#11783, build 59) and `BANNER_PATTERN` (#11803, build 49) are
available too.

## Before
New damage types or banner patterns required a datapack.

## Now
- `RegistryEvents.DAMAGE_TYPE`: `RegistryEventProvider<DamageType, DamageTypeRegistryEntry.Builder>`
- `DamageTypeRegistryEntry`: `messageId()`, `exhaustion()`, `damageScaling()`, `damageEffect()`,
  `deathMessageType()`. The builder sets each of them; `messageId`, `exhaustion` and
  `damageScaling` are required.
- `RegistryEvents.BANNER_PATTERN`: `RegistryEventProvider<PatternType, BannerPatternRegistryEntry.Builder>`
- `BannerPatternRegistryEntry`: `assetId()` (the sprite location) and `translationKey()`, both
  required in the builder.
- Internals: `UnsafeValues#getDamageEffect(String)` was removed; `DamageEffect` now resolves its
  constants through the new internal `io.papermc.paper.InternalAPIBridge`. Plugins should not call
  either.

## How to use
```java
public final class MyBootstrap implements PluginBootstrap {
    static final TypedKey<DamageType> CURSE = TypedKey.create(RegistryKey.DAMAGE_TYPE, "myplugin:curse");

    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLifecycleManager().registerEventHandler(RegistryEvents.DAMAGE_TYPE.freeze().newHandler(event ->
            event.registry().register(CURSE, b -> b
                .messageId("myplugin.curse")
                .exhaustion(0.1f)
                .damageScaling(DamageScaling.NEVER))));
    }
}
```
Later, at runtime, deal the damage with
`DamageSource.builder(RegistryAccess.registryAccess().getRegistry(RegistryKey.DAMAGE_TYPE).getOrThrow(CURSE)).build()`.
