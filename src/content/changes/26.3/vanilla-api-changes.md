---
title: "Minecraft 26.3 changed several existing APIs: trims, advancements, composters, biome parameters, effects"
summary: "Trim materials use a palette id, AdvancementDisplay#getX/getY now throw, composting raises a configurable number of levels, BiomeParameterPoint min/max getters are deprecated, Effect.DESTROY_BLOCK changed id, PinkPetals and some tags were removed."
version: "26.3"
build: 1
date: 2026-09-15
type: changed
breaking: true
areas: [registry, advancements, blocks, events, world, entities, misc]
classes:
  - io.papermc.paper.registry.data.TrimMaterialRegistryEntry
  - io.papermc.paper.registry.data.InstrumentRegistryEntry
  - org.bukkit.advancement.AdvancementDisplay
  - io.papermc.paper.event.block.CompostItemEvent
  - io.papermc.paper.event.entity.EntityCompostItemEvent
  - org.bukkit.generator.BiomeParameterPoint
  - org.bukkit.Effect
  - org.bukkit.EntityEffect
  - org.bukkit.block.PistonMoveReaction
  - org.bukkit.block.data.type.PinkPetals
  - org.bukkit.entity.memory.MemoryKey
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - io.papermc.paper.datacomponent.item.consumable.ConsumeEffect
  - org.bukkit.Tag
commits: ["2307f8f477"]
---

## What changed
The Minecraft 26.3 update (Paper's first 26.3 build) changed the shape of several existing API
types to match vanilla. Each item below says what to do.

## Now
**Registry entries**

- `TrimMaterialRegistryEntry`: `baseAssetPath()` and `assetPathOverrides()` (and their builder
  setters) were removed and replaced by `Key paletteId()` / `Builder#paletteId(Key)`, the palette
  texture used for the material.
- `InstrumentRegistryEntry`: new `durabilityDamage()` / `Builder#durabilityDamage(int)` (durability
  consumed per use); `duration` may now be 0 (was required to be positive).

**Advancements**

- `AdvancementDisplay#getX()` and `getY()` are now default methods that always throw
  `UnsupportedOperationException` ("AdvancementDisplay no longer holds onto the location").

**Composting**

- `CompostItemEvent` now carries a number of levels: `getLevelsToRaise()` / `setLevelsToRaise(int)`.
  `willRaiseLevel()` returns `levels > 0`; `setWillRaiseLevel(boolean)` is deprecated for removal.
  The constructors of `CompostItemEvent` and `EntityCompostItemEvent` take an `int` instead of a
  `boolean`.

**World generation**

- `BiomeParameterPoint`: the twelve `getMin*()`/`getMax*()` getters are deprecated for removal
  and return the single value (`getTemperature()`, `getHumidity()`, ...).

**Effects**

- `Effect.DESTROY_BLOCK` now maps to the new vanilla level event 2014; the old id 2001 is now
  `Effect.DESTROY_BLOCK_WITH_SOUND`. New: `SPELL_POTION_SPLASH`, `INSTANT_POTION_SPLASH`,
  `ENDER_DRAGON_EGG_TELEPORT`, `SHULKER_TELEPORT`, `CONSUME_EFFECT_TELEPORT`, `ENDERMAN_TELEPORT`,
  `DESTROY_PROGRESS`, `DESTROY_PROGRESS_WITH_SOUND`.
- `EntityEffect.BOAT_SINK` and `BOAT_LAUNCH`.
- `ConsumeEffect.teleportRandomlyEffect(float diameter, boolean directionalParticles)` and
  `TeleportRandomly#directionalParticles()`; the one-argument factory defaults to `true`.
- `PistonMoveReaction.PUSH_ONLY` moved before `BREAK`, so the ids returned by `getId()` changed
  (`PUSH_ONLY` 1, `BREAK` 2, `BLOCK` 3, `IGNORE` 4).

**Removed**

- `org.bukkit.block.data.type.PinkPetals`, deprecated for removal since 1.21.5. Use `FlowerBed`, which `Material.PINK_PETALS` already uses.
- `MemoryKey.IS_TEMPTED`.
- `VanillaGoal.CAT_LIE_ON_BED` and `TRY_FIND_WATER`; the new keys are `CAT_LIE_ON_BLOCK`,
  `TRY_FIND_LIQUID` and `DOLPHIN_MOVE_TO_ITEM`.
- `Tag.ITEMS_BREWING_FUEL` (a `BREWING_FUEL` data component key was added in the same update),
  `Tag.NETHER_CARVER_REPLACEABLES`, `Tag.OVERWORLD_CARVER_REPLACEABLES` and the matching
  `BlockTypeTagKeys`/`ItemTypeTagKeys`; `Tag.CONVERTABLE_TO_MUD` is deprecated for removal.
- `StructureTagKeys.ON_JUNGLE_EXPLORER_MAPS`, `ON_OCEAN_EXPLORER_MAPS`, `ON_SWAMP_EXPLORER_MAPS`,
  `ON_TRIAL_CHAMBERS_MAPS`, `ON_WOODLAND_EXPLORER_MAPS`.

The javadoc of `PlayerBedEnterEvent.BedEnterResult` and `PlayerBedFailEnterEvent.FailReason`
changed its `@deprecated` tag to an `@apiNote`; the note that enums do not reliably describe how
beds fail is kept.

## How to use
```java
@EventHandler
public void onCompost(CompostItemEvent event) {
    if (event.getItem().getType() == Material.ROTTEN_FLESH) {
        event.setLevelsToRaise(2);
    }
}
```

## Migration
- Trim materials registered from a plugin: replace `baseAssetPath(...)` with
  `paletteId(Key.key(...))`.
- Stop calling `AdvancementDisplay#getX()`/`getY()`.
- Replace `setWillRaiseLevel(bool)` with `setLevelsToRaise(n)`.
- If you stored `PistonMoveReaction#getId()` values, map them again.
