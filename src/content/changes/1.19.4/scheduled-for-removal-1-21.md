---
title: "Old duplicate Paper APIs are scheduled for removal in 1.21"
summary: "Long-deprecated Paper APIs that upstream replaced (PlayerLocaleChangeEvent, PlayerInitialSpawnEvent, EntityTransformedEvent, HeightmapType, old Effect names, More World API getters, removed mob goals and more) are now @Deprecated(forRemoval = true) with @ApiStatus.ScheduledForRemoval(inVersion = \"1.21\")."
version: "1.19.4"
build: 548
date: 2023-06-07
type: deprecated
breaking: false
areas: [events, world, entities, misc]
classes:
  - com.destroystokyo.paper.event.player.PlayerLocaleChangeEvent
  - com.destroystokyo.paper.event.player.PlayerInitialSpawnEvent
  - com.destroystokyo.paper.event.entity.EntityTransformedEvent
  - com.destroystokyo.paper.inventory.ItemStackRecipeChoice
  - com.destroystokyo.paper.HeightmapType
  - org.bukkit.World
  - org.bukkit.WorldBorder
  - org.bukkit.Location
  - org.bukkit.Effect
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - io.papermc.paper.event.world.StructureLocateEvent
  - io.papermc.paper.world.structure.ConfiguredStructure
  - io.papermc.paper.event.player.AsyncChatDecorateEvent
prs: [9041]
commits: ["14cfd64d2d"]
---

## What changed
These APIs were already `@Deprecated`. Paper now marks them `forRemoval = true` and adds
`@ApiStatus.ScheduledForRemoval(inVersion = "1.21")`, so compilers warn louder and plugin authors know
the deadline. Nothing was removed in 1.19.4.

## Now
| Scheduled for removal | Use instead |
| --- | --- |
| `com.destroystokyo.paper.event.player.PlayerLocaleChangeEvent` | `org.bukkit.event.player.PlayerLocaleChangeEvent` |
| `com.destroystokyo.paper.event.player.PlayerInitialSpawnEvent` | `org.spigotmc.event.player.PlayerSpawnLocationEvent` |
| `com.destroystokyo.paper.event.entity.EntityTransformedEvent` | `org.bukkit.event.entity.EntityTransformEvent` |
| `com.destroystokyo.paper.inventory.ItemStackRecipeChoice` (marked "Draft API") | no replacement is named; Bukkit's `RecipeChoice.ExactChoice` matches exact items |
| `com.destroystokyo.paper.HeightmapType` and the `World` / `Location` methods taking it (`getHighestBlockYAt(..., HeightmapType)`, `getHighestBlockAt(..., HeightmapType)`, `Location#toHighestLocation(HeightmapType)`) | `org.bukkit.HeightMap` overloads |
| `WorldBorder#isInBounds(Location)` | `WorldBorder#isInside(Location)` |
| `World#isUltrawarm()`, `hasSkylight()`, `hasBedrockCeiling()`, `doesBedWork()`, `doesRespawnAnchorWork()` | `isUltraWarm()`, `hasSkyLight()`, `hasCeiling()`, `isBedWorks()`, `isRespawnAnchorWorks()` |
| `Effect.PHANTOM_BITES`, `ZOMBIE_CONVERTS_TO_DROWNED`, `HUSK_CONVERTS_TO_ZOMBIE`, `GRINDSTONE_USED`, `BOOK_PAGE_TURNED`, `COMPOSTER_COMPOSTS`, `LAVA_CONVERTS_BLOCK`, `REDSTONE_TORCH_BURNS_OUT`, `ENDER_EYE_PLACED`, `ENDER_DRAGON_DESTROYS_BLOCK`, `WET_SPONGE_VAPORIZES_IN_NETHER` | `PHANTOM_BITE`, `ZOMBIE_CONVERTED_TO_DROWNED`, `HUSK_CONVERTED_TO_ZOMBIE`, `GRINDSTONE_USE`, `BOOK_PAGE_TURN`, `COMPOSTER_FILL_ATTEMPT`, `LAVA_INTERACT`, `REDSTONE_TORCH_BURNOUT`, `END_PORTAL_FRAME_FILL`, `ENDER_DRAGON_DESTROY_BLOCK`, `SPONGE_DRY` |
| `io.papermc.paper.event.world.StructureLocateEvent` | `StructuresLocateEvent` |
| `ConfiguredStructure`, `Registry.CONFIGURED_STRUCTURE` | `org.bukkit.generator.structure.Structure`, `Registry.STRUCTURE` |
| `AsyncChatDecorateEvent#isPreview()` | nothing (chat preview no longer exists) |
| About 80 `VanillaGoal` keys that were already deprecated (for example `ANGER` and `ANGER_OTHER`, "removed in 1.16", and old names such as `FOX_SLEEP`, `POLARBEAR_MELEE`, `SLIME_IDLE`) | the non-deprecated `VanillaGoal` keys |

## Migration
Search your code for deprecation warnings that mention "scheduled for removal" and switch to the
replacement in the table before updating to 1.21.
