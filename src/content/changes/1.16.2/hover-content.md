---
title: "You can now build item and entity hover content for chat components"
summary: "ItemFactory#hoverContentOf(ItemStack) and hoverContentOf(Entity, ...) create BungeeCord hover Content objects, so chat messages can show an item tooltip or an entity card on hover."
version: "1.16.2"
build: 172
date: 2020-08-31
type: added
breaking: false
areas: [text, items, entities]
classes:
  - org.bukkit.inventory.ItemFactory
commits: ["07bca94f71"]
---

## What changed

Minecraft 1.16 changed hover events to use structured "contents" (`show_item` with id, count and
NBT; `show_entity` with type, UUID and name). BungeeCord's chat API added
`net.md_5.bungee.api.chat.hover.content.Content`, but building an `Item` content requires the
item's NBT as a string, which Bukkit does not expose. Paper adds factory methods that do it.

## Now

```java
// org.bukkit.inventory.ItemFactory
@NotNull Content hoverContentOf(@NotNull ItemStack itemStack);
@NotNull Content hoverContentOf(@NotNull Entity entity);
@NotNull Content hoverContentOf(@NotNull Entity entity, @Nullable String customName);
@NotNull Content hoverContentOf(@NotNull Entity entity, @Nullable BaseComponent customName);
@NotNull Content hoverContentOf(@NotNull Entity entity, @NotNull BaseComponent[] customName);
```

`Content` is `net.md_5.bungee.api.chat.hover.content.Content`.

## How to use

```java
// "[Diamond Sword]" in chat that shows the real tooltip, enchantments included
ItemStack hand = player.getInventory().getItemInMainHand();
TextComponent text = new TextComponent("[" + hand.getType().name() + "]");
text.setHoverEvent(new HoverEvent(HoverEvent.Action.SHOW_ITEM,
    Bukkit.getItemFactory().hoverContentOf(hand)));
Bukkit.spigot().broadcast(text);
```

## Migration

In 1.16.5 the `Entity` overloads were deprecated in favour of Adventure (`hoverContentOf(ItemStack)`
was not): `ItemStack` and `Entity` implement `HoverEventSource`, so you can pass them directly to
`Component#hoverEvent(...)`.
