---
title: "Events and value classes copy the Locations, Vectors and ItemStacks they are given"
summary: "Constructors of PlayerMoveEvent, EntityTeleportEvent, PlayerRespawnEvent and about fifteen other API classes now clone mutable arguments, and a few getters return copies, so changing an object after passing it in no longer changes the event."
version: "1.21.4"
build: 20
date: 2024-12-22
type: changed
breaking: false
areas: [events, misc]
classes:
  - org.bukkit.event.player.PlayerMoveEvent
  - org.bukkit.event.entity.EntityTeleportEvent
  - org.bukkit.event.player.PlayerRespawnEvent
  - org.bukkit.event.player.PlayerInteractEvent
  - org.bukkit.util.Transformation
  - io.papermc.paper.potion.PotionMix
  - org.bukkit.loot.LootContext
  - org.bukkit.Vibration
prs: [11769, 11798, 11827]
commits: ["083c083188", "d0d0efee02", "d85d318951"]
---

## What changed
Many API classes stored the `Location`, `Vector` or `ItemStack` passed to their constructor as-is.
Whoever created the object could later change it, and the change leaked into the event. #11769
(build 20) makes the constructors copy those values.

## Now
Constructors clone their mutable arguments in:
`BlockDestroyEvent` (effect block data), `PlayerJumpEvent` (from), `PlayerSetSpawnEvent`,
`EntityMoveEvent`, `WorldBorderCenterChangeEvent`, `BlockDispenseEvent` (velocity),
`FluidLevelChangeEvent`, `EntityKnockbackEvent`, `EntityTeleportEvent`, `PlayerMoveEvent`,
`PlayerRespawnEvent`, `PlayerVelocityEvent`, `PlayerSpawnLocationEvent`, `Vibration` block
destinations, `LootContext` and `Transformation`.

Getters that now return a copy on every call: `PotionMix#getResult()`, `getInput()`,
`getIngredient()`, `Vibration.Destination.BlockDestination#getLocation()`,
`LootContext#getLocation()`, `AsyncStructureSpawnEvent#getBoundingBox()`,
`PlayerInteractEvent#getClickedPosition()`.

Not changed: `getFrom()`/`getTo()` on move and teleport events still return the event's own object,
so `event.getTo().setY(...)` keeps working. `Transformation` getters initially returned copies too;
#11798 (build 31) reverted that because "the type is used in a way that requires mutability", so
`getTranslation()`, `getScale()` and the rotation getters return the live objects again while the
constructor still copies.

#11827 (build 41) fixed a `NullPointerException` the change introduced:
`PlayerInteractEvent#getClickedPosition()` returns `null` again when there is no clicked position.

## Migration
Most plugins are unaffected. If your code keeps a reference to a `Location` it passed into a
constructor (for example when calling events yourself) and changes it afterwards, read the value
back from the event instead.
