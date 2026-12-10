---
title: "Scoreboards can hide or restyle score numbers and give entries custom names"
summary: "Objective#numberFormat and Score#numberFormat set how numbers render (blank, styled, or replaced by a component); Score#customName, isTriggerable and Objective#setAutoUpdateDisplay expose the rest of the 1.20.3 scoreboard features."
version: "1.20.4"
build: 341
date: 2023-12-23
type: added
breaking: false
areas: [scoreboard, text]
classes:
  - org.bukkit.scoreboard.Objective
  - org.bukkit.scoreboard.Score
  - io.papermc.paper.scoreboard.numbers.NumberFormat
  - io.papermc.paper.scoreboard.numbers.StyledFormat
  - io.papermc.paper.scoreboard.numbers.FixedFormat
prs: [10037, 10036, 10031]
commits: ["e7e1c8a832", "1964b22439", "351923d17e"]
---

## What changed
Minecraft 1.20.3 lets the server control how each score number is drawn in the sidebar, tab list
and below-name displays, give each score line a custom display name, and decide whether `/trigger`
works for a score. Paper exposes all of it.

## Before
Sidebars always showed the red score numbers on the right. Plugins that wanted clean sidebars used
team prefixes/suffixes and hid numbers with resource packs or packets.

## Now
Number formats (`io.papermc.paper.scoreboard.numbers`, #10036):
- `NumberFormat.blank()`: no number at all.
- `NumberFormat.noStyle()`, `NumberFormat.styled(Style)` and
  `NumberFormat.styled(StyleBuilderApplicable...)`: the number with a custom style (`StyledFormat`).
- `NumberFormat.fixed(ComponentLike)`: replaces the number with a component (`FixedFormat`).
- `Objective#numberFormat()` / `numberFormat(NumberFormat)`: format for all scores of the objective
  (null resets to the client default).
- `Score#numberFormat()` / `numberFormat(NumberFormat)`: format for one score (null uses the
  objective's format).

Scores and objectives (#10037):
- `Score#customName()` / `customName(Component)`: a display name for the entry; setting it creates
  the score with value 0 if it is not set.
- `Score#isTriggerable()` / `setTriggerable(boolean)`: whether the score's owner can use `/trigger`
  on it. Only valid on `Criteria.TRIGGER` objectives; the setter throws `IllegalArgumentException`
  otherwise.
- `Objective#willAutoUpdateDisplay()` / `setAutoUpdateDisplay(boolean)`: the vanilla
  `displayautoupdate` setting, which makes score displays update automatically on changes.

## How to use
```java
Objective sidebar = board.registerNewObjective("info", Criteria.DUMMY, Component.text("Server"));
sidebar.setDisplaySlot(DisplaySlot.SIDEBAR);
sidebar.numberFormat(NumberFormat.blank()); // no red numbers

Score line = sidebar.getScore("line1");
line.setScore(2);
line.customName(Component.text("Online: " + Bukkit.getOnlinePlayers().size()));

Score coins = sidebar.getScore("line2");
coins.setScore(1);
coins.customName(Component.text("Coins"));
coins.numberFormat(NumberFormat.fixed(Component.text("1,250", NamedTextColor.GOLD)));
```
