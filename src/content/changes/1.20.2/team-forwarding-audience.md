---
title: "Scoreboard teams are Adventure audiences"
summary: "Team now extends ForwardingAudience, so you can send messages, titles and sounds to all online members of a team in one call."
version: "1.20.2"
build: 271
date: 2023-11-04
type: added
breaking: false
areas: [scoreboard, text]
classes:
  - org.bukkit.scoreboard.Team
prs: [9852]
commits: ["15a0de2eef"]
---

## What changed
`org.bukkit.scoreboard.Team` extends `net.kyori.adventure.audience.ForwardingAudience`. All Adventure
audience methods (`sendMessage`, `showTitle`, `playSound`, `sendActionBar`, ...) are forwarded to the
team's player entries that are currently online (looked up by exact name). Non-player entries such
as entity UUIDs are skipped.

## Before
```java
for (String entry : team.getEntries()) {
    Player p = Bukkit.getPlayerExact(entry);
    if (p != null) p.sendMessage(message);
}
```

## Now
```java
team.sendMessage(Component.text("Your team captured the flag!", NamedTextColor.GREEN));
team.showTitle(Title.title(Component.text("Victory"), Component.empty()));
```
