---
title: "New player events for arm swings, sign commands, naming mobs and stonecutter recipes"
summary: "PlayerArmSwingEvent says which hand swung, PlayerSignCommandPreprocessEvent marks commands run from signs, PlayerNameEntityEvent fires when a name tag is used, and PlayerStonecutterRecipeSelectEvent fires when a stonecutter recipe is selected."
version: "1.16.5"
build: 442
date: 2021-01-23
type: added
breaking: false
areas: [events, players, entities, recipes, commands]
classes:
  - io.papermc.paper.event.player.PlayerArmSwingEvent
  - org.bukkit.event.player.PlayerAnimationEvent
  - io.papermc.paper.event.player.PlayerSignCommandPreprocessEvent
  - io.papermc.paper.event.player.PlayerNameEntityEvent
  - io.papermc.paper.event.player.PlayerStonecutterRecipeSelectEvent
prs: [6197, 6169]
commits: ["92cea84823", "4615f58a70", "5b20df6bf0", "091e6700fe"]
---

## PlayerArmSwingEvent

Extends `PlayerAnimationEvent` and adds `@NotNull EquipmentSlot getHand()`, so you can tell an
off-hand swing from a main-hand swing. The `PlayerAnimationEvent(Player)` constructor is
deprecated in favour of `PlayerAnimationEvent(Player, PlayerAnimationType)`. Backported from 1.17
in 1.16.5 build 785. (92cea84823)

## PlayerSignCommandPreprocessEvent

A `PlayerCommandPreprocessEvent` subclass fired when a player clicks a sign whose text has a
`run_command` click event. `getSign()` returns the `Sign`. Such commands run with elevated
permissions, so this is the place to block them. Backported from 1.17 together with the fix that
routes sign commands through normal command handling (1.16.5 build 782). (4615f58a70)

## PlayerNameEntityEvent

Fires when a player renames a living entity with a name tag. Cancellable.
`getEntity()` / `setEntity(LivingEntity)`, `getName()` / `setName(Component)` and
`isPersistent()` / `setPersistent(boolean)` (whether the mob stops despawning). (5b20df6bf0)

## PlayerStonecutterRecipeSelectEvent

Fires when a player selects a recipe in a stonecutter. Cancellable.
`getStonecutterInventory()`, `getStonecuttingRecipe()` and
`setStonecuttingRecipe(StonecuttingRecipe)`. (091e6700fe)

## How to use

```java
@EventHandler
public void onSignCommand(PlayerSignCommandPreprocessEvent event) {
    if (!event.getPlayer().hasPermission("signs.commands")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onName(PlayerNameEntityEvent event) {
    String plain = PaperComponents.plainSerializer().serialize(event.getName());
    if (filter.isOffensive(plain)) {
        event.setCancelled(true);
    }
}
```
