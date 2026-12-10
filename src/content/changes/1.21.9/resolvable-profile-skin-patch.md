---
title: "Player head and mannequin profiles can override the skin, cape, elytra and model"
summary: "ResolvableProfile gained dynamic() and a SkinPatch that tells the client which texture keys and skin model to render, mirroring the 1.21.9 profile component."
version: "1.21.9"
build: 10
date: 2025-09-23
type: added
breaking: false
areas: [data-components, items, entities]
classes:
  - io.papermc.paper.datacomponent.item.ResolvableProfile
  - io.papermc.paper.datacomponent.item.ResolvableProfile$SkinPatch
  - io.papermc.paper.datacomponent.item.ResolvableProfile$SkinPatchBuilder
prs: [13091]
commits: ["7e706369b4", "44259ea529", "4055274204"]
---

## What changed
In 1.21.9 the vanilla `profile` component (used by player heads and mannequins) can be static
(carries its own properties) or dynamic (only a name or UUID, resolved by the client), and can
override textures with resource-pack keys. Paper's `ResolvableProfile` was extended to match.

## Now
On `ResolvableProfile`:
- `boolean dynamic()`: `true` if the profile only has a name or UUID and the client fetches the
  skin itself. Dynamic profiles have no properties.
- `SkinPatch skinPatch()`: client-side overrides applied on top of the resolved skin.
- `resolve()` now documents the two modes: dynamic profiles are looked up like before; static
  profiles complete with exactly their properties, with filler values for a missing name/UUID.

`ResolvableProfile.SkinPatch` (experimental): `@Nullable Key body()`, `cape()`, `elytra()`,
`PlayerTextures.@Nullable SkinModel model()`, `isEmpty()`, and the factories
`SkinPatch.empty()` and `SkinPatch.skinPatch()` (returns a `SkinPatchBuilder` with `body(Key)`,
`cape(Key)`, `elytra(Key)`, `model(SkinModel)`).

`ResolvableProfile.Builder` gained `skinPatch(SkinPatch)` and
`skinPatch(Consumer<SkinPatchBuilder>)`.

## How to use
```java
ResolvableProfile profile = ResolvableProfile.resolvableProfile()
    .name("Notch")
    .skinPatch(patch -> patch
        .body(Key.key("myplugin", "entity/npc/guard"))
        .model(PlayerTextures.SkinModel.SLIM))
    .build();

ItemStack head = ItemStack.of(Material.PLAYER_HEAD);
head.setData(DataComponentTypes.PROFILE, profile);
```

The texture keys point at textures in a resource pack the client has loaded.

## Migration
Build 24 (rc1) fixed `SkinPatch.empty()` initialisation and a swapped dynamic/static heuristic
in the builder; profiles built on earlier 1.21.9 builds may have been marked with the wrong mode.
