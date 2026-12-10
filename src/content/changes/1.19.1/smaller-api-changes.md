---
title: "Smaller API changes in Paper 1.19.1"
summary: "New chat-related kick causes, the Bed block state is usable again, Boat#getBoatMaterial is undeprecated and handles chest boats, plus a copper tag fix and CreeperIgniteEvent docs."
version: "1.19.1"
build: 88
date: 2022-07-29
type: changed
breaking: false
roundup: true
areas: [players, events, blocks, entities, items]
classes:
  - org.bukkit.event.player.PlayerKickEvent
  - org.bukkit.block.Bed
  - org.bukkit.entity.Boat
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.event.entity.CreeperIgniteEvent
prs: [8204, 7330, 8217, 8237, 7507]
commits: ["e5bbb56ac6", "fd557b7d51", "babffb5a46", "a311dcecb3", "1f0d70743e"]
---

## Players and events

- **New `PlayerKickEvent.Cause` values for signed chat** (`e5bbb56ac6`, #8204): `OUT_OF_ORDER_CHAT`,
  `UNSIGNED_CHAT`, `CHAT_VALIDATION_FAILED` and `TOO_MANY_PENDING_CHATS`, so you can tell chat
  validation kicks apart from other kicks.
- **`CreeperIgniteEvent` javadoc** (`1f0d70743e`, #7507): the event is documented as firing when a
  creeper is ignited by flint and steel, `Creeper#ignite()` or `Creeper#setIgnited(boolean)`. The
  commit also fixed issues with when the event is called on the server side.

## Blocks

- **`org.bukkit.block.Bed` is no longer deprecated** (`fd557b7d51`, #7330): the bed block state can
  be used again. `getColor()` is `@NotNull`. `setColor(DyeColor)` is deprecated for removal and
  throws `UnsupportedOperationException`; change the bed's `Material` to change its colour.

## Entities and items

- **`Boat#getBoatMaterial()` is undeprecated and fixed** (`babffb5a46`, #8217): it returns the item
  the boat drops, so chest boats now return the chest boat material (for example `OAK_CHEST_BOAT`)
  instead of the plain boat.
- **`MaterialTags.UNWAXED_COPPER_BLOCKS` and `COPPER_BLOCKS`** (`a311dcecb3`, #8237): now include
  `COPPER_BLOCK` and no longer include `RAW_COPPER`.
