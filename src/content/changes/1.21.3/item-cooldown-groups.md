---
title: "Item cooldowns now work per cooldown group, with a new PlayerItemGroupCooldownEvent"
summary: "Since 1.21.2 cooldowns belong to cooldown groups rather than materials: HumanEntity gained ItemStack-based cooldown methods, and PlayerItemGroupCooldownEvent fires for every group cooldown, with PlayerItemCooldownEvent as a subclass."
version: "1.21.3"
build: 42
date: 2024-11-19
type: added
breaking: true
areas: [players, items, events]
classes:
  - io.papermc.paper.event.player.PlayerItemGroupCooldownEvent
  - io.papermc.paper.event.player.PlayerItemCooldownEvent
  - org.bukkit.entity.HumanEntity
prs: [11625]
commits: ["57eab3e312"]
---

## What changed
In Minecraft 1.21.2 an item's cooldown is tracked by a **cooldown group** (a namespaced key). By
default the group is the item's id, but the `use_cooldown` component can put different items in
the same group, so using one puts all of them on cooldown.

## Before
Cooldowns were per `Material`: `HumanEntity#getCooldown(Material)` and
`PlayerItemCooldownEvent#getType()`.

## Now
- `HumanEntity#hasCooldown(ItemStack)`, `getCooldown(ItemStack)` and
  `setCooldown(ItemStack, int ticks)` resolve the stack's cooldown group (upstream).
- `io.papermc.paper.event.player.PlayerItemGroupCooldownEvent` (cancellable) fires whenever a
  cooldown is applied to a group: `NamespacedKey getCooldownGroup()`, `int getCooldown()`,
  `setCooldown(int)`.
- `PlayerItemCooldownEvent` now extends it and is fired when the cooldown comes from a specific
  item type; `getType()` still returns the `Material`.

## How to use
```java
@EventHandler
public void onGroupCooldown(PlayerItemGroupCooldownEvent event) {
    if (event.getCooldownGroup().equals(NamespacedKey.minecraft("ender_pearl"))) {
        event.setCooldown(event.getCooldown() / 2); // halve pearl cooldowns
    }
}
```

## Migration
Listeners for `PlayerItemCooldownEvent` keep working. Code that constructs the event must use
the new constructor `PlayerItemCooldownEvent(Player, Material, NamespacedKey cooldownGroup, int)`.
Listen to `PlayerItemGroupCooldownEvent` to also catch cooldowns that are not tied to one item
type.
