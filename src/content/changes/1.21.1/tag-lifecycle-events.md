---
title: "Plugins can now add, replace and read registry tags at startup"
summary: "LifecycleEvents.TAGS gives Paper plugin bootstrappers registrars for any registry's tags, before or after nested tags are flattened, so a custom enchantment can join #minecraft:in_enchanting_table or a block can be added to a mineable tag."
version: "1.21.1"
build: 72
date: 2024-09-08
type: added
breaking: false
areas: [registry, datapacks, plugins]
classes:
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents
  - io.papermc.paper.plugin.lifecycle.event.types.TagEventTypeProvider
  - io.papermc.paper.tag.PreFlattenTagRegistrar
  - io.papermc.paper.tag.PostFlattenTagRegistrar
  - io.papermc.paper.tag.TagEntry
prs: [10993]
commits: ["7632de5134"]
---

## What changed
Tags (such as `#minecraft:in_enchanting_table` or `#minecraft:mineable/pickaxe`) control a lot of
vanilla behaviour, and since 1.21 many registries are data-driven. Paper added lifecycle events
that let a plugin modify tags while the server loads them, the same way a data pack would, but
from code. This completes the [registry modification API](/laminate/changes/1.21/registry-modification-api/):
an enchantment registered by a plugin only appears in enchanting tables if it is in the right tags.

## Before
Changing tags required shipping a data pack or using NMS.

## Now
`LifecycleEvents.TAGS` is a `TagEventTypeProvider` with two event types per registry:

- `preFlatten(RegistryKey<T>)`: tags still contain nested tag references. The
  `PreFlattenTagRegistrar<T>` works with `TagEntry<T>` values, created with
  `TagEntry.valueEntry(TypedKey)` or `TagEntry.tagEntry(TagKey)` (with an optional `required` flag).
- `postFlatten(RegistryKey<T>)`: nested tags have been resolved to plain values. The
  `PostFlattenTagRegistrar<T>` works with `TypedKey<T>` values.

Both registrars offer `getAllTags()`, `getTag(TagKey)`, `hasTag(TagKey)`,
`addToTag(TagKey, Collection)` and `setTag(TagKey, Collection)`. Handlers must be registered in a
`PluginBootstrap`, and they run again when data packs are reloaded (the event is a
`ReloadableRegistrarEvent`).

## How to use
Adding a custom enchantment to the enchanting table (adapted from the API javadoc):

```java
public final class MyBootstrap implements PluginBootstrap {
    static final TypedKey<Enchantment> LIFESTEAL =
        TypedKey.create(RegistryKey.ENCHANTMENT, Key.key("myplugin:lifesteal"));

    @Override
    public void bootstrap(BootstrapContext context) {
        LifecycleEventManager<BootstrapContext> manager = context.getLifecycleManager();
        manager.registerEventHandler(LifecycleEvents.TAGS.postFlatten(RegistryKey.ENCHANTMENT), event -> {
            PostFlattenTagRegistrar<Enchantment> registrar = event.registrar();
            registrar.addToTag(EnchantmentTagKeys.IN_ENCHANTING_TABLE, Set.of(LIFESTEAL));
        });
    }
}
```
