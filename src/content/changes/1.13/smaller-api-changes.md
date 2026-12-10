---
title: "Smaller API changes in Paper 1.13"
summary: "Skull block profiles, bucket event hands, tile entities without snapshots, legacy plugin markers, the Mob migration of SentientNPC, and features shared with the 1.12.2 line."
version: "1.13"
build: 2
date: 2018-07-19
type: added
breaking: false
roundup: true
areas: [blocks, players, events, entities, world, particles, plugins, misc]
classes:
  - org.bukkit.block.Skull
  - org.bukkit.event.player.PlayerBucketEvent
  - org.bukkit.event.player.PlayerBucketEmptyEvent
  - org.bukkit.event.player.PlayerBucketFillEvent
  - org.bukkit.Chunk
  - org.bukkit.UnsafeValues
  - org.bukkit.entity.Vex
  - org.bukkit.entity.EnderDragon
  - com.destroystokyo.paper.entity.SentientNPC
  - org.spigotmc.event.entity.EntityDismountEvent
prs: [1308, 1300, 1322, 1335, 1363, 1364]
commits: ["d5eb80049c", "dd17f98e61", "36e6c991af", "613db95e01", "f835a91d15", "e5ea4656b2", "e67d55d00d", "cae33c7e3c", "93fa0ac04a", "4c1a7f1265", "bd1d0bf426", "edb9d18aed", "af57a5fed5", "66733df5f9", "a1e9cd39d2", "6c32ee4a5c", "4f4a4fc100", "09663381ca", "1fe8472503", "aad194a32e", "0069113b2e", "608b5e5235", "3e19de0cf5", "85bfc4508a", "c2c18b2b7f", "98d4ba9dce", "fa254d2142"]
---

## Blocks and players

- **`Skull#setPlayerProfile(PlayerProfile)` / `getPlayerProfile()`** (`d5eb80049c`, PR #1308): placed
  skull blocks accept a [PlayerProfile](/laminate/changes/1.12.2/player-profile-api/), including
  prefilled textures, like `SkullMeta` already did for items. The profile may not be `null`.
- **`PlayerBucketEvent#getHand()`** (`dd17f98e61`, PR #1300): `PlayerBucketEmptyEvent` and
  `PlayerBucketFillEvent` report which `EquipmentSlot` (main or off hand) held the bucket, with new
  constructors that take the hand. Old constructors infer it from the main-hand item.
- **`Chunk#getTileEntities(boolean useSnapshot)`** (`36e6c991af`): get tile entity states as direct
  references instead of snapshots, like `Block#getState(false)`. `getTileEntities()` still returns
  snapshots. Timings now uses the non-snapshot variant.

## Plugins

- **Legacy plugins are marked with an asterisk** (`613db95e01`): plugins without `api-version: 1.13` in
  `plugin.yml` show as `Name*` in `/plugins` and in the "Enabling" log line.
  `UnsafeValues.isLegacyPlugin(Plugin)` is a static helper that checks this.
- `EntityDismountEvent` stays cancellable: Paper's patch for it was dropped in `aad194a32e` because the
  upstream event now provides it.

## Entities: SentientNPC replaced by Mob

`f835a91d15` (an "Updated Upstream" commit, so it is not tagged as an API commit in the data) adapted
Paper to Bukkit 1.13's new `org.bukkit.entity.Mob` interface:

- `SentientNPC` is deprecated and now extends `Mob`; `getTarget` / `setTarget` live on `Mob`.
- `Vex#getSummoner()` returns the summoning `Mob`; `Vex#getOwner()` (returning `SentientNPC`) is
  deprecated.
- `EnderDragon` extends `Mob`.

`SentientNPC` was removed in [1.13.1](/laminate/releases/1.13.1/).

## Also shipped on the 1.12.2 line

These were developed for both 1.12.2 and 1.13 and are described on the 1.12.2 pages:

- `Location#set`, `add(Location, ...)`, `subtract(Location, ...)` (`cae33c7e3c`): see
  [Location helpers](/laminate/changes/1.12.2/location-helpers/).
- Chunk keys (`93fa0ac04a`, re-applied as `4c1a7f1265`), block keys (`af57a5fed5`, `66733df5f9`) and
  `isChunkGenerated` (`6c32ee4a5c`): see [block and chunk keys](/laminate/changes/1.12.2/block-and-chunk-keys/).
- `ParticleBuilder#force` (`bd1d0bf426`): see [ParticleBuilder](/laminate/changes/1.12.2/particle-builder/).
- `ArmorStand#canTick` / `setCanTick` (`edb9d18aed`) and `BlockPhysicsEvent#getSourceBlock()`
  (`a1e9cd39d2`): see the [1.12.2 roundup](/laminate/changes/1.12.2/smaller-api-changes/).
- `PlayerProfile#complete(boolean, boolean)` was added and removed again (`e67d55d00d`, `e5ea4656b2`);
  no API change remains.
- Javadoc cleanup `4f4a4fc100`.

## Housekeeping (no API surface change)

- 1.13 pre-release plumbing: `09663381ca` (`/version` checks the `pre/1.13` branch and the `Paper-1.13`
  CI job), `1fe8472503`, `aad194a32e`, `0069113b2e`, `608b5e5235`, `c2c18b2b7f` (upstream rebases,
  patch context only).
- Patch renumbering: `3e19de0cf5`, `85bfc4508a`, `fa254d2142`.
- Javadoc: `98d4ba9dce` (also points `TNTPrimeEvent`'s docs at `Material#FIRE_CHARGE`).
