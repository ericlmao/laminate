---
title: "Paper adopts Adventure: chat components are now part of the API"
summary: "The Kyori Adventure library (net.kyori.adventure) is now bundled with Paper's API. Every CommandSender is an Audience, and players, items, signs, books, scoreboards, inventories and the main events gained Component-based methods; most String and BungeeCord equivalents are deprecated."
version: "1.16.5"
build: 473
date: 2021-02-21
type: added
breaking: true
areas: [text, players, events, items, inventory, scoreboard, blocks, sound, commands]
classes:
  - net.kyori.adventure.text.Component
  - net.kyori.adventure.audience.Audience
  - org.bukkit.command.CommandSender
  - org.bukkit.Server
  - org.bukkit.World
  - org.bukkit.entity.Player
  - org.bukkit.entity.Entity
  - org.bukkit.Nameable
  - org.bukkit.NamespacedKey
  - org.bukkit.Sound
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.BookMeta
  - org.bukkit.inventory.InventoryView
  - org.bukkit.block.Sign
  - org.bukkit.scoreboard.Team
  - org.bukkit.scoreboard.Objective
  - org.bukkit.event.player.PlayerJoinEvent
  - org.bukkit.event.player.PlayerQuitEvent
  - org.bukkit.event.player.PlayerKickEvent
  - org.bukkit.event.entity.PlayerDeathEvent
  - org.bukkit.event.block.SignChangeEvent
  - com.destroystokyo.paper.util.VersionFetcher
prs: [4842, 5235, 5241, 5333, 5477, 5579]
commits: ["4e958e229f", "a235c77ce7", "a0093e142b", "27a8d99ec4", "b8020379c6", "afea0e8abf", "a1eebfea96", "511cd52f02", "d23f8b62ef", "c1635eabb4", "846783c8ab", "01f9b65f90", "bf2f8aeaf6", "6caa330c61", "2a67a9e512", "c649585082", "9072c349a0", "4d287e31cc"]
---

## What changed

[Adventure](https://docs.adventure.kyori.net/) is a text and audience library. Its central type is
`net.kyori.adventure.text.Component`, an immutable tree of text with colors (including hex),
decorations, click and hover events, translations, keybinds and fonts. An `Audience` is anything
that can receive messages, titles, action bars, boss bars, sounds and books.

With PR #4842 (build 473) Paper's API depends on `adventure-api`,
`adventure-text-serializer-gson`, `adventure-text-serializer-legacy` and
`adventure-text-serializer-plain`. Plugins compiled against `paper-api` get these on the classpath
automatically; nothing has to be shaded. The version was 4.4.0 at first, then 4.5.0 (managed
through `adventure-bom`, a235c77ce7), 4.5.1 (a0093e142b), 4.6.0 (9907cedecb) and 4.7.0
(27a8d99ec4, b8020379c6). Paper's javadoc links to Adventure's javadoc (afea0e8abf).

Spigot keeps using legacy `§` strings and BungeeCord `BaseComponent`s; this API is Paper-only.

## Before

```java
player.sendMessage(ChatColor.GOLD + "Welcome, " + player.getDisplayName());
player.sendTitle("Round 1", ChatColor.RED + "Fight!", 10, 70, 20);
player.spigot().sendMessage(ChatMessageType.ACTION_BAR, new TextComponent("..."));
meta.setDisplayName(ChatColor.AQUA + "Frost Blade");
event.setJoinMessage(ChatColor.YELLOW + player.getName() + " joined");
```

## Now

**Audiences.** `CommandSender` extends `Audience`, so players, the console and command blocks
accept `sendMessage(Component)`, `showTitle(Title)`, `sendActionBar(Component)`,
`showBossBar(BossBar)`, `playSound(Sound)` and `openBook(Book)`. `Server` and `World` are
`ForwardingAudience`s (all online players and the console, or all players in the world).
`Player` is `Identified` (`identity()` is its UUID). `ProxiedCommandSender` forwards to its caller.

**Component getters and setters** were added next to the String ones, named without `get`/`set`:

| Type | New methods |
| --- | --- |
| `Player` | `displayName()`, `displayName(Component)`, `playerListName()`, `playerListName(Component)`, `playerListHeader()`, `playerListFooter()`, `kick(Component)`, `sendSignChange(Location, List<Component>)` (+ `DyeColor` overload), `locale()` returning `java.util.Locale` |
| `Nameable` (entities, containers) | `customName()`, `customName(Component)` |
| `ItemMeta` | `displayName()`, `displayName(Component)`, `lore()`, `lore(List<Component>)` |
| `BookMeta` (now extends Adventure `Book`) | `title()`, `title(Component)`, `author()`, `author(Component)`, `page(int)`, `page(int, Component)`, `addPages(Component...)`, `toBuilder()` |
| `Sign` | `lines()`, `line(int)`, `line(int, Component)` |
| `Team` | `displayName`, `prefix`, `suffix` (get/set Component), `color()` / `color(NamedTextColor)` |
| `Objective` / `Scoreboard` | `displayName()` / `displayName(Component)`, `registerNewObjective(String, String, Component[, RenderType])` |
| `Server` / `Bukkit` | `broadcast(Component)`, `broadcast(Component, String permission)`, `createInventory(..., Component title)`, `createMerchant(Component)`, `motd()`, `shutdownMessage()` |
| `InventoryView` / `InventoryType` | `title()` / `defaultTitle()` |
| `Enchantment` | `displayName(int level)` |
| `MapCursor` | `caption()`, `caption(Component)` and Component constructors |

**Events** gained Component accessors: `PlayerJoinEvent#joinMessage()`,
`PlayerQuitEvent#quitMessage()`, `PlayerKickEvent#reason()` / `leaveMessage()`,
`PlayerDeathEvent#deathMessage()`, `SignChangeEvent#lines()` / `line(int, Component)`,
`AsyncPlayerPreLoginEvent` / `PlayerPreLoginEvent` / `PlayerLoginEvent#kickMessage()` and
`disallow(Result, Component)`, `BroadcastMessageEvent#message()`, `ServerListPingEvent#motd()`,
`UnknownCommandEvent#message()`, `ProfileWhitelistVerifyEvent#kickMessage()`,
and `PlayerHandshakeEvent#failMessage()`, each with a setter of the same name.
`PlayerLocaleChangeEvent#locale()` returns the new `java.util.Locale` (no setter).

**Interop.** `NamespacedKey` implements Adventure's `Key`; `org.bukkit.Sound` implements
`net.kyori.adventure.sound.Sound.Type` (01f9b65f90), so `Sound.sound(org.bukkit.Sound.X, ...)`
works; `Entity` and `ItemStack` implement `HoverEventSource`, so they can be passed to
`Component#hoverEvent(...)` to show an entity card or item tooltip.

## How to use

```java
import net.kyori.adventure.text.Component;
import net.kyori.adventure.text.format.NamedTextColor;
import net.kyori.adventure.text.format.TextDecoration;
import net.kyori.adventure.title.Title;

@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    event.joinMessage(Component.text(player.getName() + " joined", NamedTextColor.YELLOW));

    player.sendMessage(Component.text("Welcome, ", NamedTextColor.GOLD).append(player.displayName()));
    player.showTitle(Title.title(Component.text("Round 1"), Component.text("Fight!", NamedTextColor.RED)));
    player.sendActionBar(Component.text("Kit selected", NamedTextColor.GREEN));
}

ItemStack blade = new ItemStack(Material.DIAMOND_SWORD);
ItemMeta meta = blade.getItemMeta();
meta.displayName(Component.text("Frost Blade", NamedTextColor.AQUA).decoration(TextDecoration.ITALIC, false));
meta.lore(Collections.singletonList(Component.translatable("enchantment.minecraft.frost_walker")));
blade.setItemMeta(meta);

// Show the item's tooltip when hovering a chat message
Bukkit.getServer().sendMessage(Component.text("[Frost Blade]").hoverEvent(blade));
```

## Migration

- The String-based methods listed above (`ItemMeta#setDisplayName`, `Player#kickPlayer(String)`,
  `PlayerJoinEvent#setJoinMessage`, `Bukkit.broadcastMessage`, the `createInventory` overloads
  with a String title, ...) are `@Deprecated` but still work. They convert through the legacy
  section serializer, so `§` colors keep working. `CommandSender#sendMessage(String)` is not
  deprecated.
- BungeeCord-component methods added by Paper (`Player#sendMessage(BaseComponent)`,
  `ItemMeta#setDisplayNameComponent`, `ItemFactory#hoverContentOf`, and the
  `com.destroystokyo.paper.Title` class) are deprecated in favour of Adventure.
- Custom `CommandSender` implementations inherit Adventure's default methods, which forward
  messages through `sendMessage(String)` after legacy serialization.
- `VersionFetcher#getVersionMessage(String)` now returns a `Component` instead of a `String`, and
  `/version` output is a component with a "click to copy" event (4d287e31cc). Forks that implement
  `VersionFetcher` must update.

## Follow-up fixes in 1.16.5

- `PlayerJoinEvent` and `PlayerQuitEvent` treated a `null` legacy message as an empty component;
  `null` now means "no message" again (a1eebfea96).
- `ServerListPingEvent` converted legacy MOTD strings with a serializer that did not understand
  the `§x§r§r§g§g§b§b` hex color format; it now does (511cd52f02); later all events switched to the implementation-provided serializer (see
  `PaperComponents`).
- `InventoryView#title()` is no longer abstract, so plugin subclasses of `InventoryView` compile
  again (d23f8b62ef).
- `PlayerDeathEvent#getDeathMessage()` returns the original legacy string when one was set, for
  plugins that parse it (c1635eabb4).
- `Server#broadcast(Component)` was added and `BroadcastMessageEvent` fires correctly for
  component broadcasts (9072c349a0).
- `BookMeta#toBuilder()` returns a `BookMetaBuilder` (2a67a9e512) and `BookMeta#title(Component)`
  / `author(Component)` are documented to return the same instance (c649585082).
- Javadoc, nullness annotations and annotation test updates: 846783c8ab, bf2f8aeaf6, 6caa330c61.
