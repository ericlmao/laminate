---
title: "Experience orbs now report why they spawned, and pickups and merges are events"
summary: "ExperienceOrb gains a spawn reason plus source and trigger entity UUIDs, PlayerPickupExperienceEvent and ExperienceOrbMergeEvent are cancellable, and Player#giveExp can apply Mending."
version: "1.12.2"
build: 1276
date: 2017-12-19
type: added
breaking: false
areas: [entities, players, events, enchantments]
classes:
  - org.bukkit.entity.ExperienceOrb
  - com.destroystokyo.paper.event.player.PlayerPickupExperienceEvent
  - com.destroystokyo.paper.event.entity.ExperienceOrbMergeEvent
  - org.bukkit.entity.Player
prs: []
commits: ["c208d652b4", "9f204c2a91", "0fcd0b5c52", "46394cb8b0", "fc194dfaae"]
---

## What changed
- `ExperienceOrb#getSpawnReason()` returns an `ExperienceOrb.SpawnReason`: `PLAYER_DEATH`,
  `ENTITY_DEATH`, `FURNACE`, `BREED`, `VILLAGER_TRADE`, `FISHING`, `BLOCK_BREAK`, `CUSTOM`,
  `EXP_BOTTLE` or `UNKNOWN` (orbs from before this API). `getTriggerEntityId()` is the entity that
  caused the drop (for a kill, the killer) and `getSourceEntityId()` the entity it relates to (the dead
  mob, or the baby when breeding). `c208d652b4`.
- `PlayerPickupExperienceEvent` (`com.destroystokyo.paper.event.player`, cancellable) fires when a player
  is about to pick up an orb; cancelling leaves the orb in the world. It extends `PlayerEvent` since
  `0fcd0b5c52`.
- `ExperienceOrbMergeEvent` (`com.destroystokyo.paper.event.entity`, cancellable) fires before two orbs
  merge; cancel to keep them apart.
- `Player#giveExp(int amount, boolean applyMending)` and `Player#applyMending(int amount)` (`fc194dfaae`)
  repair Mending items the same way picking up an orb does. `applyMending` returns the experience left
  after repairs.

## Before
Orbs carried only their value. Plugins could not tell a mob-kill orb from a bottle orb, and
`Player#giveExp(int)` never repaired Mending gear.

## Now
```java
// org.bukkit.entity.ExperienceOrb
SpawnReason getSpawnReason();
@Nullable UUID getTriggerEntityId();
@Nullable UUID getSourceEntityId();
@Deprecated default boolean isFromBottle(); // getSpawnReason() == EXP_BOTTLE

// PlayerPickupExperienceEvent
public ExperienceOrb getExperienceOrb();

// ExperienceOrbMergeEvent
public ExperienceOrb getMergeTarget();  // absorbs the other orb
public ExperienceOrb getMergeSource();  // removed when merged

// org.bukkit.entity.Player
default void giveExp(int amount);       // giveExp(amount, false)
void giveExp(int amount, boolean applyMending);
int applyMending(int amount);
```

## How to use
```java
@EventHandler
public void onPickup(PlayerPickupExperienceEvent event) {
    ExperienceOrb orb = event.getExperienceOrb();
    if (orb.getSpawnReason() == ExperienceOrb.SpawnReason.ENTITY_DEATH
            && !event.getPlayer().getUniqueId().equals(orb.getTriggerEntityId())) {
        event.setCancelled(true); // only the killer may collect kill XP
    }
}
```

## Migration
`ExperienceOrb#isFromBottle()` (added on the 1.11 line) is now a deprecated default method; use
`getSpawnReason() == SpawnReason.EXP_BOTTLE`.
