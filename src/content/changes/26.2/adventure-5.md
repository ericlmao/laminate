---
title: "Paper 26.2 ships Adventure 5"
summary: "The bundled Adventure library jumped from 4.26.1 to 5.x; Paper removed the Identity/MessageType sendMessage overloads, PaperComponents#plainSerializer, the Book supertype of BookMeta and the Examinable supertype of tab completions."
version: "26.2"
date: 2026-06-17
type: changed
breaking: true
areas: [text, items, commands, plugins]
classes:
  - org.bukkit.command.CommandSender
  - org.bukkit.command.ProxiedCommandSender
  - io.papermc.paper.text.PaperComponents
  - org.bukkit.inventory.meta.BookMeta
  - org.bukkit.inventory.meta.WritableBookMeta
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent$Completion
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.entity.Player
  - co.aikar.timings.TimingsReportListener
prs: [13993]
commits: ["2c0341f9f2", "e4fb026161", "0ae1b4239e", "3e24be0380"]
---

## What changed
Adventure, the text and audience library that Paper exposes as its chat API, had its first major
version bump since Paper adopted it. 26.2 build 20 updated it to 5.1.1 and build 35 to 5.2.0
(`e4fb026161`, #13993); the changes are part of the "Combined 26.2 dev work" commit on Paper's
main branch. Adventure 5 removes APIs that Adventure 4 had deprecated, so Paper removed or changed
the parts of its own API that depended on them.

Adventure's javadocs are now linked from `jd.papermc.io/adventure/<version>/`.

## Before
```java
sender.sendMessage(Identity.nil(), Component.text("hi"), MessageType.SYSTEM);
PlainComponentSerializer plain = PaperComponents.plainSerializer();
Book book = bookMeta;                           // BookMeta extended Adventure's Book
BookMeta built = bookMeta.toBuilder().addPage(page).build();
```

## Now
- `CommandSender` (and `ProxiedCommandSender`, `TimingsReportListener`) no longer override
  `sendMessage(Identity, Component, MessageType)`. They now provide `sendMessage(Component)`,
  `sendMessage(Component, ChatType.Bound)` and `sendMessage(SignedMessage, ChatType.Bound)`. For a
  plain `CommandSender`, the chat-type variants send the message (or the signed message's unsigned
  content, or its plain text) as a system message.
- `PaperComponents#plainSerializer()` (returning the removed `PlainComponentSerializer`) is gone; use
  `PlainTextComponentSerializer.plainText()`. The other `PaperComponents` serializer getters now
  return Adventure's own instances instead of going through `UnsafeValues`.
- `BookMeta` no longer extends `net.kyori.adventure.inventory.Book`, and `BookMeta.BookMetaBuilder`
  / `BookMeta#toBuilder()` were removed (they were deprecated in 1.21.11). `BookMeta` now declares
  `List<Component> pages()`, `BookMeta pages(List<Component>)` and `BookMeta pages(Component...)`
  itself. `WritableBookMeta` implements Adventure's `BookLike`, so `asBook()` converts a book meta to
  an Adventure `Book`.
- `AsyncTabCompleteEvent.Completion` no longer extends `Examinable`.
- `Player` and `PlayerProfile` implement Adventure's `ObjectContentsLike`: `asObjectContents()`
  returns player head object contents, so a player or profile can be used where Adventure accepts
  object contents (for example a head sprite in a text component).
- Hover events: Paper's own code moved from `HoverEvent.ShowEntity.of(...)` to
  `HoverEvent.ShowEntity.showEntity(...)`.

For changes inside Adventure itself, read Adventure's 5.0 migration notes; this page only lists the
changes visible in Paper's API.

## How to use
```java
sender.sendMessage(Component.text("Reloaded.", NamedTextColor.GREEN));

String plain = PlainTextComponentSerializer.plainText().serialize(component);

BookMeta meta = (BookMeta) book.getItemMeta();
meta.pages(Component.text("Page 1"), Component.text("Page 2"));
book.setItemMeta(meta);
player.openBook(meta.asBook());
```

## Migration
- Recompile against 26.2; source that uses removed Adventure 4 APIs no longer compiles.
- Plugins compiled against older API that call `BookMeta#pages(...)` through the old Adventure
  `Book` signatures are rewritten by the server when their `api-version` is older than 26.2
  (`3e24be0380`, build 134). Plugins that declare `api-version: 26.2` must use the new methods.
- Replace `sendMessage(Identity, Component, MessageType)` calls with `sendMessage(Component)`.
