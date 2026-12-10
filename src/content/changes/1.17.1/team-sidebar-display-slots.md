---
title: "Objectives can be shown in the per-team-colour sidebars"
summary: "DisplaySlot gained SIDEBAR_TEAM_<COLOR> constants for the vanilla team sidebars, plus getId() and a NAMES index of the vanilla slot names."
version: "1.17.1"
build: 304
date: 2021-10-04
type: added
breaking: false
areas: [scoreboard]
classes:
  - org.bukkit.scoreboard.DisplaySlot
prs: [6690]
commits: ["90f717fa5a"]
---

## What changed
Vanilla has a sidebar slot for each team colour (`/scoreboard objectives setdisplay
sidebar.team.red ...`): players on a team with that colour see that objective instead of the normal
sidebar. Bukkit's `DisplaySlot` only had `BELOW_NAME`, `PLAYER_LIST` and `SIDEBAR`. Paper added the
16 coloured slots.

## Before
Team-coloured sidebars could only be set with the vanilla command.

## Now
```java
public enum DisplaySlot {
    BELOW_NAME, PLAYER_LIST, SIDEBAR,
    SIDEBAR_TEAM_BLACK, SIDEBAR_TEAM_DARK_BLUE, /* ... one per NamedTextColor ... */ SIDEBAR_TEAM_WHITE;

    public static final Index<String, DisplaySlot> NAMES;
    public String getId();     // "belowName", "list", "sidebar", "sidebar.team.red", ...
    public String toString();  // same as getId()
}
```

## How to use
```java
Scoreboard board = Bukkit.getScoreboardManager().getMainScoreboard();
Objective redKills = board.registerNewObjective("red_kills", "dummy", Component.text("Red team kills"));
redKills.setDisplaySlot(DisplaySlot.SIDEBAR_TEAM_RED); // only members of red-coloured teams see it

DisplaySlot slot = DisplaySlot.NAMES.value("sidebar.team.blue"); // lookup by vanilla id
```

## Migration
`DisplaySlot#toString()` now returns the vanilla id (`"sidebar"`) instead of the constant name
(`"SIDEBAR"`). Use `name()` if you relied on the old string.
