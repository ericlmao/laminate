---
title: "PlayerAttackEntityCooldownResetEvent is deprecated for removal and fires at a different point"
summary: "The attack cooldown reset event no longer reflects how modern combat resets the cooldown (spears, client-side resets), so it is deprecated for removal; it now fires when the player attacks instead of after damage is applied."
version: "26.1.2"
build: 55
date: 2026-05-03
type: deprecated
breaking: false
areas: [events, players]
classes:
  - com.destroystokyo.paper.event.player.PlayerAttackEntityCooldownResetEvent
prs: [13856]
commits: ["b80b604636"]
---

## What changed
Paper fixed the attack strength ticker being reset at the wrong time. As part of the fix,
`PlayerAttackEntityCooldownResetEvent` moved: it used to be called from the damage handling of the
target (after the damage event), and is now called from the player's attack handling, before the
cooldown is reset. Attacks without a target entity reset the cooldown without firing the event.

The event is now `@Deprecated(since = "26.1", forRemoval = true)`. Its javadoc explains why: it
does not represent spear attacks or the other ways the cooldown can be reset, and cancelling it is
misleading because the client resets its own cooldown display anyway.

## Before
Cancelling the event kept the server-side attack cooldown from resetting after a hit.

## Now
Cancelling still skips the server-side reset for that attack, but the client is not affected and
other reset paths do not fire the event. Plan to stop relying on it.

## Migration
There is no direct replacement. For combat changes, use `EntityDamageByEntityEvent` and the
`Attribute.ATTACK_SPEED` attribute rather than fighting the cooldown reset.
