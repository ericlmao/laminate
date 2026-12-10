---
title: "Brigadier commands, lifecycle events, registry keys and more are no longer experimental"
summary: "PR 12712 removed @ApiStatus.Experimental from the Brigadier command API, the lifecycle event API, RegistryKey, TagKey, FeatureFlag, Input, JukeboxSong, PluginMeta and other types; registry modification events and damage types stay experimental."
version: "1.21.7"
build: 2
date: 2025-06-28
type: changed
breaking: false
areas: [commands, plugins, registry]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.command.brigadier.BasicCommand
  - io.papermc.paper.command.brigadier.CommandSourceStack
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - io.papermc.paper.plugin.lifecycle.event.LifecycleEventManager
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents
  - io.papermc.paper.registry.RegistryKey
  - io.papermc.paper.registry.tag.TagKey
  - io.papermc.paper.plugin.configuration.PluginMeta
  - org.bukkit.FeatureFlag
  - org.bukkit.Input
  - org.bukkit.JukeboxSong
prs: [12712]
commits: ["371a422567"]
---

## What changed
Many Paper APIs added during 1.20.x and 1.21.x were annotated `@ApiStatus.Experimental`, which
IDEs flag as a warning on every use. This change declares a large set of them stable. Like the
Configuration API, this commit is missing from Paper's build changelog: it was merged on
2025-06-28 between the last 1.21.6 build and the first 1.21.7 build, so it first shipped in
1.21.7 build 2.

## Now
No longer experimental:
- The Brigadier command API: `Commands`, `BasicCommand`, `CommandSourceStack`,
  `MessageComponentSerializer`, `ArgumentTypes`, `CustomArgumentType`, resolvers, range providers,
  `SignedMessageResolver`, `ItemStackPredicate`, and `CommandRegisteredEvent`.
- The lifecycle event API (`LifecycleEventManager`, handlers, registrars, `LifecycleEvents`),
  except `LifecycleEvents.TAGS` and `LifecycleEvents.DATAPACK_DISCOVERY`, which are now
  individually marked experimental.
- `RegistryKey`, `TagKey`, `PluginMeta`, `FeatureFlag`, `Input`/`PlayerInputEvent`,
  `JukeboxSong`, `EquipmentSlotGroup`, `BlockDispenseLootEvent`, `VaultDisplayItemEvent`,
  `DataComponentView`, parts of `Registry`, `Material`, `BlockState`, `BlockData`,
  `AbstractArrow`, `Player` and `JavaPlugin`.
- Most `org.bukkit.damage` types lost their per-class annotation, but the package itself is still
  marked experimental in `package-info.java` (the damage package was released in 1.21.8, see
  [that change](/laminate/changes/1.21.8/damage-api-stable/)).

Still experimental: the registry modification events (`io.papermc.paper.registry.event`),
and `TrialSpawner#getNormalConfiguration()` / `getOminousConfiguration()` (newly marked).

## Migration
Nothing to change. You can drop `@SuppressWarnings("UnstableApiUsage")` for these types.
