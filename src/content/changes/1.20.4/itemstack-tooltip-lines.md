---
title: "You can compute the tooltip lines an item would show"
summary: "ItemStack#computeTooltipLines(TooltipContext, Player) returns the item's tooltip as Adventure components, for normal, advanced (F3+H) or creative tooltips."
version: "1.20.4"
build: 416
date: 2024-02-10
type: added
breaking: false
areas: [items, text]
classes:
  - org.bukkit.inventory.ItemStack
  - io.papermc.paper.inventory.tooltip.TooltipContext
prs: [10185]
commits: ["581fb30a4c"]
---

## What changed
The client builds an item's tooltip from its name, enchantments, attributes, lore and more. Paper
lets plugins run the same computation on the server, for example to show an item in chat, a book
or a website.

## Before
Plugins rebuilt tooltips by hand from `ItemMeta`, missing vanilla lines such as attribute modifiers
or potion effects, or used NMS (`ItemStack#getTooltipLines`).

## Now
- `List<Component> ItemStack#computeTooltipLines(TooltipContext context, Player player)`: an
  immutable list (may be empty). `player` may be null; it is used for player-specific lines.
- `TooltipContext.create()`: neither advanced nor creative.
- `TooltipContext.create(boolean advanced, boolean creative)`, plus `asAdvanced()`, `asCreative()`,
  `isAdvanced()`, `isCreative()`. Advanced tooltips are those shown with F3+H; creative tooltips are
  those of the creative inventory.

Tooltip contents are not guaranteed to stay the same across Minecraft versions.

## How to use
```java
List<Component> lines = item.computeTooltipLines(TooltipContext.create(), player);
Component hover = Component.join(JoinConfiguration.newlines(), lines);
Bukkit.broadcast(Component.text("[" + player.getName() + "'s item]").hoverEvent(HoverEvent.showText(hover)));
```
