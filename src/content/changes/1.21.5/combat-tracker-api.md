---
title: "You can now read and edit an entity's combat history"
summary: "LivingEntity#getCombatTracker exposes the vanilla combat tracker: the list of recent damage entries, combat state, and the death message vanilla would build from them."
version: "1.21.5"
build: 48
date: 2025-04-30
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.entity.LivingEntity
  - io.papermc.paper.world.damagesource.CombatTracker
  - io.papermc.paper.world.damagesource.CombatEntry
  - io.papermc.paper.world.damagesource.FallLocationType
prs: [11853]
commits: ["e663f99982"]
---

## What changed
Every living entity has a vanilla combat tracker that records recent damage and builds messages
like "Steve was doomed to fall by Zombie". It was only reachable through NMS. The new API
(`@ApiStatus.Experimental`) exposes it.

## Before
Plugins that wanted custom death messages or "last hit by" logic had to track damage
themselves in `EntityDamageEvent` or reach into `net.minecraft.world.damagesource.CombatTracker`.

## Now
`LivingEntity#getCombatTracker()` returns a `CombatTracker` with:
- `getEntity()`, `getCombatEntries()` (a copy), `setCombatEntries(List<CombatEntry>)`,
  `addCombatEntry(CombatEntry)`
- `isInCombat()`, `isTakingDamage()`, `getCombatDuration()`, `resetCombatState()`
- `computeMostSignificantFall()`, `calculateFallLocationType()`
- `getDeathMessage()` returning the `Component` vanilla would show

`CombatEntry` has `getDamageSource()`, `getDamage()`, `getFallLocationType()`, `getFallDistance()`
and the factories `CombatEntry.combatEntry(LivingEntity, DamageSource, float)` and
`CombatEntry.combatEntry(DamageSource, float, FallLocationType, float)`.
`FallLocationType` has constants `GENERIC`, `LADDER`, `VINES`, `WEEPING_VINES`,
`TWISTING_VINES`, `SCAFFOLDING`, `OTHER_CLIMBABLE`, `WATER`.

## How to use
```java
@EventHandler
public void onDeath(PlayerDeathEvent event) {
    CombatTracker tracker = event.getPlayer().getCombatTracker();
    float total = 0;
    for (CombatEntry entry : tracker.getCombatEntries()) {
        total += entry.getDamage();
    }
    getLogger().info(event.getPlayer().getName() + " took " + total + " damage in "
        + tracker.getCombatDuration() + " ticks of combat");
}
```
