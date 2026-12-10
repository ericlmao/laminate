---
title: "Smaller API changes in 1.21.10"
summary: "BlockData#isReplaceable, PersistentDataContainerView#getSize, PlayerConnection#isConnected, MapPalette#getNearestColor, a REANIMATE spawn reason, Particle.Spell support in ParticleBuilder, arrow removal method deprecations, and several fixes and doc corrections."
version: "1.21.10"
date: 2025-10-07
type: added
breaking: false
roundup: true
areas: [blocks, persistence, network, misc, entities, particles, players, inventory, world, data-components]
classes:
  - org.bukkit.block.data.BlockData
  - io.papermc.paper.persistence.PersistentDataContainerView
  - io.papermc.paper.connection.PlayerConnection
  - org.bukkit.map.MapPalette
  - org.bukkit.event.entity.CreatureSpawnEvent$SpawnReason
  - com.destroystokyo.paper.ParticleBuilder
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Player
  - org.bukkit.block.Crafter
  - io.papermc.paper.datacomponent.item.Weapon
  - org.bukkit.entity.AbstractVillager
  - org.bukkit.World
  - org.bukkit.Server
prs: [13127, 13180, 13157, 13166, 13104, 13126, 13128, 12582, 13195, 13015, 13096, 13260, 12627, 13338, 13205]
commits: ["bae47d3e6b", "b57d6410f6", "ae1e6b72b7", "dd8f9f86f6", "c710b6679b", "1e67ca8ec5", "cf02a0719a", "97452e19d9", "7b9a47298c", "952a024fed", "056268edf2", "ae5e78a487", "6794db4fcb", "f8cf03d68c", "bac3da12da"]
---

## Blocks and world
- `BlockData#isReplaceable()`: whether the block can be replaced directly by placing another
  block (air, tall grass, ...), without needing a placed `Block` (PR 13180). `Block#isReplaceable()`
  got the same description.
- `World#setSpawnFlags(boolean, boolean)` now documents that it only affects natural spawning,
  not spawn eggs, `/summon`, structure mobs or spawners (PR 12627, which also made spawning
  follow vanilla more closely).
- `Server#createWorldBorder()` documents that virtual borders never damage players outside them
  (PR 13338).

## Entities and players
- `CreatureSpawnEvent.SpawnReason.REANIMATE`: a copper golem statue turned back into a copper
  golem. Cancelling the spawn does not stop the statue block from being removed; use
  `EntityChangeBlockEvent` for that (PR 13126).
- `LivingEntity#getNextArrowRemoval()` / `setNextArrowRemoval(int)` are deprecated in favour of
  `getArrowCooldown()` / `setArrowCooldown(int)`, and `getNextBeeStingerRemoval()` /
  `setNextBeeStingerRemoval(int)` in favour of `getBeeStingerCooldown()` /
  `setBeeStingerCooldown(int)`. The old methods now delegate to the new ones. `getArrowsStuck()`
  / `setArrowsStuck(int)` (already deprecated) became default methods. Setting a cooldown of 0
  makes the server recalculate it on the next tick. Values are annotated `@NonNegative` (PR 13127).
- `Player#openBook(ItemStack)` now accepts any item with the `WRITTEN_BOOK_CONTENT` data
  component, and throws `IllegalArgumentException` for `null`, empty items or items without it
  (PR 12582).
- `AbstractVillager#resetOffers()` documents that villagers only get two trades back; call
  `Villager#addTrades(int)` to add the rest (PR 13260).
- `PlayerLeashEntityEvent` is no longer fired twice when clicking an existing leash knot, and is
  only fired when the entity can actually be leashed (PR 13015). `BlockShearEntityEvent` docs now
  say "entity" instead of "sheep".

## Network and persistence
- `PlayerConnection#isConnected()`: whether the connection is still open (PR 13166).
- `PersistentDataContainerView#getSize()`: number of entries in the container (PR 13157).

## Items, maps and particles
- `MapPalette.getNearestColor(java.awt.Color)`: the closest color the map palette can show (PR 13104).
- `ParticleBuilder#color(Color, float)` accepts particles whose data type is `Particle.Spell`
  (`EFFECT`, `INSTANT_EFFECT`); the float is the power. Other `color(...)` overloads list Spell as
  valid (PR 13128).
- `Weapon#itemDamagePerAttack()` was documented as attack damage; it is the durability removed per
  attack. Builder docs corrected too (PR 13096).

## Fixes
- `Crafter#setSlotDisabled(int, boolean)` (and `CrafterView`) had the `disabled` flag inverted in
  the implementation; it now disables the slot when passed `true` (PR 13195).

## Build
- Adventure updated to the 4.25.0 release (PR 13127).

## Build and docs (no API effect)

- Javadoc build: external links now point to javadocs.dev. (#13205, `bac3da12da`)
