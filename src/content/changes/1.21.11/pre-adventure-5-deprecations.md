---
title: "BookMeta's builder and tab completion Examinable support are deprecated ahead of Adventure 5"
summary: "To prepare for Adventure 5.0, BookMeta#toBuilder and BookMeta.BookMetaBuilder are deprecated for removal, BookMeta and AsyncTabCompleteEvent.Completion will stop extending Adventure types, and Adventure is updated to 4.26.1."
version: "1.21.11"
build: 117
date: 2026-02-20
type: deprecated
breaking: false
areas: [items, text, commands]
classes:
  - org.bukkit.inventory.meta.BookMeta
  - org.bukkit.inventory.meta.BookMeta$BookMetaBuilder
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent$Completion
prs: [13300]
commits: ["79c77f5d7d"]
---

## What changed
Adventure 5.0 will change some interfaces that Paper types currently extend. PR 13300 marks the
affected API now so plugins can migrate before the change lands.

## Now
- `BookMeta#toBuilder()` and every method of `BookMeta.BookMetaBuilder` (`title`, `author`,
  `addPage`, `pages(...)`, `build`) are `@Deprecated(forRemoval = true, since = "1.21.11")`. The
  reason: `BookMeta` is mutable, so a builder is not needed.
- `BookMeta` javadoc warns that it will stop extending `net.kyori.adventure.inventory.Book`.
- `AsyncTabCompleteEvent.Completion#examinableProperties()` is deprecated for removal, and the
  javadoc warns that `Completion` will stop implementing `Examinable`.
- Adventure is updated from 4.25.0 to 4.26.1.

## Before
```java
BookMeta meta = (BookMeta) item.getItemMeta();
item.setItemMeta(meta.toBuilder().title(Component.text("Rules")).addPage(page).build());
```

## How to use
```java
item.editMeta(BookMeta.class, meta -> {
    meta.title(Component.text("Rules"));
    meta.addPages(page);
});
```

## Migration
Mutate `BookMeta` directly instead of using `toBuilder()`. If you pass a `BookMeta` where Adventure
expects a `Book` (for example `Audience#openBook(Book)`), build an Adventure `Book` with
`Book.book(title, author, pages)` instead, or use `Player#openBook(ItemStack)`.
