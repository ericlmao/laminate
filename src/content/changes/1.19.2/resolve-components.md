---
title: "Resolve selector, score and NBT components for a sender"
summary: "PaperComponents.resolveWithContext renders SelectorComponent, ScoreComponent and NBTComponent content the way /tellraw does, using a CommandSender as context."
version: "1.19.2"
build: 282
date: 2022-11-23
type: added
breaking: false
areas: [text, commands]
classes:
  - io.papermc.paper.text.PaperComponents
  - org.bukkit.UnsafeValues
prs: [7648]
commits: ["e6e37ba5d7"]
---

## What changed
Adventure components can contain selectors (`@p`), scoreboard scores and NBT lookups. The client
cannot resolve these, so they have to be resolved on the server first, which vanilla does for
`/tellraw`. Paper exposes that step.

## Before
Sending a `Component.selector("@a")` to a player showed the raw pattern, and there was no API to
resolve it.

## Now
In `io.papermc.paper.text.PaperComponents`:
- `static Component resolveWithContext(Component input, @Nullable CommandSender context, @Nullable Entity scoreboardSubject) throws IOException`:
  does **not** check the sender's permission to use selectors.
- `static Component resolveWithContext(Component input, @Nullable CommandSender context, @Nullable Entity scoreboardSubject, boolean bypassPermissions) throws IOException`:
  with `bypassPermissions = false`, the sender's permissions are checked for `@` selectors.

A `CommandSender` is required to resolve NBT, score and selector components; the entity is optional
and used for score components. Translatable components need no extra arguments. `IOException` is
thrown when the content has a syntax error.

## How to use
```java
Component template = Component.text("Online: ").append(Component.selector("@a"));
try {
    Component resolved = PaperComponents.resolveWithContext(template, Bukkit.getConsoleSender(), null);
    Bukkit.broadcast(resolved);
} catch (IOException e) {
    getLogger().warning("Bad selector: " + e.getMessage());
}
```
