---
title: "Smaller API changes in Paper 1.17"
summary: "More fox state, Stray and Wither Skeleton as RangedEntity, SoundCategory as an Adventure sound source, Bukkit#getVersionMessage, a nullability fix, and build housekeeping for the new Gradle API artifact."
version: "1.17"
build: 4
date: 2021-06-18
type: added
breaking: false
roundup: true
areas: [entities, sound, text, plugins, misc]
classes:
  - org.bukkit.entity.Fox
  - org.bukkit.entity.AbstractSkeleton
  - org.bukkit.SoundCategory
  - org.bukkit.Bukkit
  - io.papermc.paper.util.JarManifests
  - org.bukkit.entity.Player
  - org.bukkit.inventory.EntityEquipment
prs: [5743, 6087, 5935, 5890, 6089, 5925, 6088]
commits: ["aed4433aca", "6ea4da4a68", "ba7ffd06e9", "d50cc01b08", "8fe561162e", "1830de58bf", "8827886501", "15e4b30e9e", "22280c5f55", "ad7644ce82", "1882ec3c07"]
---

## Entities

- **Fox behaviour state** (`aed4433aca`, #5743): `Fox#isInterested()` / `setInterested(boolean)`,
  `isLeaping()` / `setLeaping(boolean)`, `isDefending()` / `setDefending(boolean)` and
  `isFaceplanted()` / `setFaceplanted(boolean)` read and set the fox's animation flags (the head tilt
  when interested, the pounce, the defending pose and the "face in the snow" state).
- **Every skeleton is a `RangedEntity`** (`6ea4da4a68`, #6087): Bukkit 1.17 introduced
  `AbstractSkeleton` as the common parent of `Skeleton`, `Stray` and `WitherSkeleton`. Paper's
  `RangedEntity` (with `rangedAttack(LivingEntity, float)`, `setChargingAttack(boolean)` and
  `isChargingAttack()`) moved from `Skeleton` to `AbstractSkeleton`, so strays and wither skeletons
  implement it too.

## Sound and text

- **`SoundCategory` implements Adventure's `Sound.Source.Provider`** (`ba7ffd06e9`, #5935): you can
  pass a Bukkit `SoundCategory` wherever Adventure accepts a `Sound.Source.Provider`.
  `soundSource()` maps each constant to the matching
  `Sound.Source` (`RECORDS` → `RECORD`, `BLOCKS` → `BLOCK`, `PLAYERS` → `PLAYER`).
- **`Player#playerListName()` is `@NotNull`** (`8fe561162e`, #6089): the annotation was wrong; the
  method never returns `null`.

## Server and plugins

- **`Bukkit.getVersionMessage()`** (`d50cc01b08`, #5890): returns the "This server is running Paper
  version ..." line shown by `/version` and at startup, now including the Git commit (and branch when
  not on main). The data comes from the new `io.papermc.paper.util.JarManifests` helper, which reads
  every `META-INF/MANIFEST.MF` on the classpath. This helper was reworked in 1.18.

## Javadoc, annotations and build

- `EntityEquipment#setDropChance` javadoc corrected (`1830de58bf`, #5925).
- The API javadoc links to the Adventure javadoc again and uses the non-Java-5 JetBrains annotations
  (`8827886501`, #6088).
- The API now allows JetBrains `@NotNull`/`@Nullable` as TYPE_USE annotations (for example on array
  elements or return types), and the annotation test accepts them (`15e4b30e9e`, `22280c5f55`).
- SnakeYAML in the API was pinned back to 1.28 to match upstream, fixing comment handling in
  configuration files (`ad7644ce82`).
- Patch ordering fix with no API effect (`1882ec3c07`).
