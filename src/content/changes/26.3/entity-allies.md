---
title: "Plugins can now decide which entities count as allies"
summary: "Entity#isAlliedTo(Entity) exposes vanilla's alliance check, and keyed predicates added with addAdditionalAlliedRule extend it beyond scoreboard teams."
version: "26.3"
build: 202
date: 2026-10-17
type: added
breaking: false
areas: [entities, scoreboard]
classes:
  - org.bukkit.entity.Entity
prs: [13853]
commits: ["29aeb6081b"]
---

## What changed
Vanilla uses "is allied to" checks in several places (for example sharing a scoreboard team).
Plugins could only influence it by putting entities on teams. 26.3 exposes the check and lets a
plugin add extra rules.

## Now
On `Entity`:

- `boolean isAlliedTo(Entity other)`
- `void addAdditionalAlliedRule(Key key, Predicate<Entity> predicate)`: adds a rule; an existing
  rule with the same key is replaced.
- `void removeAdditionalAlliedRule(Key key)` and `removeAdditionalAlliedRule(Namespaced namespaced)`
  (removes all rules in that namespace).
- `@UnmodifiableView Map<Key, Predicate<Entity>> getAdditionalAlliedRules()`

The javadoc states that these rules are not (currently) persistent, so they are not saved with
the entity; re-add them when you need them again.

## How to use
```java
private static final Key PARTY_RULE = Key.key("myplugin", "party");

public void applyPartyRule(Player player, Party party) {
    player.addAdditionalAlliedRule(PARTY_RULE,
        other -> other instanceof Player p && party.contains(p.getUniqueId()));
}

@EventHandler
public void onQuit(PlayerQuitEvent event) {
    event.getPlayer().removeAdditionalAlliedRule(PARTY_RULE);
}
```
