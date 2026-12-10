---
title: "Scoreboards and teams accept entities directly, and teams can add many entries at once"
summary: "Objective#getScoreFor(Entity), Scoreboard#getScoresFor/resetScoresFor/getEntityTeam and Team#addEntity/removeEntity/hasEntity work with any entity; addEntities/addEntries and removeEntities/removeEntries batch updates into one packet. The OfflinePlayer methods are no longer deprecated."
version: "1.18.1"
build: 91
date: 2021-12-22
type: added
breaking: false
areas: [scoreboard, entities]
classes:
  - org.bukkit.scoreboard.Objective
  - org.bukkit.scoreboard.Scoreboard
  - org.bukkit.scoreboard.Team
prs: [6871, 6640]
commits: ["9012ae8880", "87d8ef9f24"]
---

## What changed
Scoreboard entries are strings: a player's name, or an entity's UUID string for other entities.
Paper adds `Entity` overloads that pick the right entry for you (#6871), and batch methods on `Team`
(#6640).

It also removes the upstream `@Deprecated` from the `OfflinePlayer` methods
(`Objective#getScore(OfflinePlayer)`, `Scoreboard#getScores(OfflinePlayer)`,
`resetScores(OfflinePlayer)`, `getPlayerTeam(OfflinePlayer)`, `Team#addPlayer`, `removePlayer`,
`hasPlayer`).

## Before
```java
team.addEntry(zombie.getUniqueId().toString());
team.addEntry(player.getName());
```
Adding 50 entries sent 50 team update packets.

## Now
```java
// Objective
Score getScoreFor(Entity entity);
// Scoreboard
Set<Score> getScoresFor(Entity entity);
void resetScoresFor(Entity entity);
@Nullable Team getEntityTeam(Entity entity);
// Team
void addEntity(Entity entity);
boolean removeEntity(Entity entity);
boolean hasEntity(Entity entity);
void addEntities(Entity... entities);              void addEntities(Collection<Entity> entities);
void addEntries(String... entries);                void addEntries(Collection<String> entries);
boolean removeEntities(Entity... entities);        boolean removeEntities(Collection<Entity> entities);
boolean removeEntries(String... entries);          boolean removeEntries(Collection<String> entries);
```
The batch methods send one packet for all entries. Entries already on another team are removed from
it, as with `addEntry`.

## How to use
```java
Team glowRed = board.registerNewTeam("glow_red");
glowRed.color(NamedTextColor.RED);
glowRed.addEntities(world.getEntitiesByClass(Zombie.class).toArray(new Entity[0]));

for (Zombie zombie : world.getEntitiesByClass(Zombie.class)) {
    zombie.setGlowing(true); // glow outline uses the team colour
}
```
