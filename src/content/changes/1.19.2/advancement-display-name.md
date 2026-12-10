---
title: "Advancements have a displayName(), and Paper's getDisplay() survives Bukkit's new one"
summary: "Advancement#displayName() and AdvancementDisplay#displayName() return the formatted name shown in chat, and plugins compiled against Spigot's new Advancement#getDisplay() are remapped to keep working on Paper."
version: "1.19.2"
build: 259
date: 2022-11-04
type: added
breaking: false
areas: [advancements, text]
classes:
  - org.bukkit.advancement.Advancement
  - io.papermc.paper.advancement.AdvancementDisplay
prs: [8541, 8584]
commits: ["3d15120f7e", "d98c370fb5"]
---

## What changed
Upstream Bukkit added `Advancement#getDisplay()` returning its own
`org.bukkit.advancement.AdvancementDisplay`. Paper already had `Advancement#getDisplay()` returning
`io.papermc.paper.advancement.AdvancementDisplay` (Adventure components, `Frame`), and the two
signatures cannot coexist.

## Now
- Paper keeps its `io.papermc.paper.advancement.AdvancementDisplay getDisplay()`. When a plugin
  compiled against Spigot's version is loaded, the server rewrites the call to an internal method
  that returns Bukkit's display type, so such plugins still run (`3d15120f7e`, build 259).
- `Component AdvancementDisplay#displayName()` and `Component Advancement#displayName()`
  (`d98c370fb5`, build 290): the formatted name that appears in the chat message when a player
  completes the advancement. `Advancement#displayName()` works even when the advancement has no
  display.

## How to use
```java
@EventHandler
public void onAdvancement(PlayerAdvancementDoneEvent event) {
    Component name = event.getAdvancement().displayName();
    discord.send(event.getPlayer().getName() + " earned " +
            PlainTextComponentSerializer.plainText().serialize(name));
}
```
(`discord` stands for your own integration.)
