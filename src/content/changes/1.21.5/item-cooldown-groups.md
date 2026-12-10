---
title: "Item cooldowns can now be read and set by cooldown group key"
summary: "HumanEntity#getCooldown(Key) and setCooldown(Key, int) work on use_cooldown groups directly, so items that share a custom cooldown group can be handled without an ItemStack."
version: "1.21.5"
build: 26
date: 2025-04-22
type: added
breaking: false
areas: [players, items]
classes:
  - org.bukkit.entity.HumanEntity
prs: [12435]
commits: ["d22644aada"]
---

## What changed
Since 1.21.2 items can declare a `use_cooldown` component with a `cooldown_group` key, and all
items in the same group share one cooldown. The cooldown API only accepted a `Material` or an
`ItemStack`, so a group could only be addressed through an item that happened to belong to it.

## Now
- `int getCooldown(Key key)`: remaining ticks for the cooldown group.
- `void setCooldown(Key key, int ticks)`: set it; `0` removes the cooldown.

The key is the same value as `UseCooldown#cooldownGroup()`.

## How to use
```java
private static final Key SPELLS = Key.key("myplugin", "spells");

void castSpell(Player player) {
    if (player.getCooldown(SPELLS) > 0) {
        player.sendActionBar(Component.text("Spells are on cooldown"));
        return;
    }
    // ... cast ...
    player.setCooldown(SPELLS, 60); // every item in the "myplugin:spells" group greys out for 3 s
}
```
