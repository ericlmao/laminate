---
title: "Data components, dialogs and other APIs are no longer experimental"
summary: "Paper removed @ApiStatus.Experimental from data components, dialogs, connections, bed enter actions, inventory view builders, the combat tracker and server links, and added @MinecraftVersionDependent to mark API that follows vanilla data closely."
version: "26.2"
build: 100
date: 2026-08-06
type: changed
breaking: false
areas: [data-components, plugins, misc]
classes:
  - io.papermc.paper.annotation.MinecraftVersionDependent
  - io.papermc.paper.datacomponent.DataComponentTypes
prs: [14106]
commits: ["7731202e1f"]
---

## What changed
Several Paper APIs had carried `@ApiStatus.Experimental` since they were introduced. In 26.2 most of
those annotations were removed, mainly from:

- data components (`DataComponentTypes`, `DataComponentType`, `DataComponentHolder`,
  `DataComponentView` and the `io.papermc.paper.datacomponent.item` types)
- bed enter actions (`io.papermc.paper.block.bed`)
- player connections (`io.papermc.paper.connection`)
- inventory view and menu builders (except the location-based builder)
- the combat tracker (`io.papermc.paper.world.damagesource`)
- server links and dialogs
- `ServerBuildInfo`, `BlockPredicate`, `Commands`, a few registry data entries

A new annotation, `@io.papermc.paper.annotation.MinecraftVersionDependent`, marks API that directly
mirrors vanilla data and may change between Minecraft versions with fewer compatibility
guarantees. It replaces `@Experimental` where that was the reason, for example on
`DataComponentTypes`. It has `CLASS` retention and can be placed on types, methods, constructors,
fields and packages.

## Migration
Nothing to change. IDE warnings about experimental API disappear for these types. Treat
`@MinecraftVersionDependent` API as stable within a Minecraft version but expect changes when the
game's data changes.
