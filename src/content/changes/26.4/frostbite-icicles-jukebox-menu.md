---
title: "API for 26.4's frostbite, ice balls, icicles, freezing effect and jukebox menu"
summary: "New Frostbite and IceBall entity interfaces, IceCrystal and Icicle block data, a FREEZING potion effect, jukebox playlist mode and a JUKEBOX menu type with its own JukeboxView."
version: "26.4"
build: 29
date: 2026-12-06
type: added
breaking: false
areas: [entities, blocks, potions, inventory]
classes:
  - org.bukkit.entity.Frostbite
  - org.bukkit.entity.IceBall
  - org.bukkit.block.data.type.IceCrystal
  - org.bukkit.block.data.type.Icicle
  - org.bukkit.block.data.type.Jukebox
  - org.bukkit.inventory.MenuType
  - org.bukkit.inventory.view.JukeboxView
  - org.bukkit.inventory.JukeboxInventory
  - org.bukkit.potion.PotionEffectType
commits: ["e53c6697fd", "36537b943c", "6f39b5ad84"]
---

## What changed
Minecraft 26.4 added new mobs, a projectile, ice blocks, a freezing effect and a jukebox
screen. Paper added hand-written interfaces for the ones that need more than a constant.

## Now
- `org.bukkit.entity.Frostbite extends Zombie, RangedEntity` (`EntityType.FROSTBITE`), a zombie
  variant that can attack at range.
- `org.bukkit.entity.IceBall extends ThrowableProjectile` (`EntityType.ICE_BALL`). It was first
  added as `Iceball` and renamed to `IceBall` in build 40, before 26.4 left the release
  candidate phase.
- `org.bukkit.block.data.type.IceCrystal extends Directional, Waterlogged` for `ICE_CRYSTAL`.
- `org.bukkit.block.data.type.Icicle extends Speleothem, Attachable` for `ICICLE`.
- `org.bukkit.block.data.type.Jukebox#isPlaylistMode()` / `setPlaylistMode(boolean)` for the new
  `playlist_mode` block state property.
- `MenuType.JUKEBOX` (`MenuType.Typed<JukeboxView, LocationInventoryViewBuilder<JukeboxView>>`)
  and `JukeboxView`, whose `getTopInventory()` returns a `JukeboxInventory`.
  `JukeboxInventory#getRecord()` and `#getHolder()` are now annotated `@Nullable`.
- `PotionEffectType.FREEZING` ("Freezes an entity as if it was in powdered snow"),
  `PotionType.FREEZING` and `LONG_FREEZING`, `Particle.FREEZING`.
- `CreatureSpawnEvent.SpawnReason.FROZEN` now also covers conversions caused by the freezing
  effect, not only powder snow.

## How to use
```java
@EventHandler
public void onLaunch(ProjectileLaunchEvent event) {
    if (event.getEntity() instanceof IceBall ball && ball.getShooter() instanceof Frostbite) {
        ball.setVelocity(ball.getVelocity().multiply(1.5));
    }
}

// Freeze a player for 10 seconds
player.addPotionEffect(new PotionEffect(PotionEffectType.FREEZING, 200, 0));

// Open a virtual jukebox screen
JukeboxView view = MenuType.JUKEBOX.builder()
    .location(jukeboxBlock.getLocation())
    .build(player);
player.openInventory(view);
```
