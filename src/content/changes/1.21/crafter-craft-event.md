---
title: "New CrafterCraftEvent lets you change or cancel what a crafter block produces"
summary: "CrafterCraftEvent fires when a crafter block crafts an item, exposing the matched CraftingRecipe and a modifiable result."
version: "1.21"
build: 94
date: 2024-07-19
type: added
breaking: false
areas: [events, recipes, blocks]
classes:
  - org.bukkit.event.block.CrafterCraftEvent
  - org.bukkit.inventory.CraftingRecipe
prs: [11082, 11114]
commits: ["2a39276794", "968bdeb46f"]
---

## What changed
The crafter block (added in 1.21) crafts automatically when powered. Paper ported the upstream
proposal for an event so plugins can see and control those crafts (PR 11082). To make every
crafter recipe reportable, complex (special) recipes such as banner duplication now also extend
`CraftingRecipe` (PR 11114).

## Before
There was no event for crafter crafts; `CraftItemEvent` only fires for players.

## Now
`org.bukkit.event.block.CrafterCraftEvent` (cancellable, marked `@ApiStatus.Experimental`):
- `Block getBlock()`: the crafter
- `CraftingRecipe getRecipe()`
- `ItemStack getResult()` (a copy) and `setResult(ItemStack)`

## How to use
```java
@EventHandler
public void onCrafterCraft(CrafterCraftEvent event) {
    if (event.getResult().getType() == Material.TNT) {
        event.setCancelled(true); // no automated TNT
    }
}
```
