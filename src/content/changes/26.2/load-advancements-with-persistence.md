---
title: "Plugin-loaded advancements can now be loaded in bulk and without saving to disk"
summary: "UnsafeValues#loadAdvancement(Key, String, boolean persist) and loadAdvancements(Map<Key, String>, boolean) add bulk loading and control whether advancements are written to the bukkit datapack."
version: "26.2"
build: 98
date: 2026-08-05
type: added
breaking: false
areas: [advancements, datapacks]
classes:
  - org.bukkit.UnsafeValues
prs: [12553]
commits: ["714512e3bc"]
---

## What changed
`Bukkit.getUnsafe().loadAdvancement(key, json)` always saved the advancement into the server's
`bukkit` datapack, so it came back after restarts. The method now has overloads to skip that and to
load several advancements at once; the same commit also fixes persistence of the stored data.

## Now
- `default @Nullable Advancement loadAdvancement(NamespacedKey key, String advancement)`: unchanged
  behaviour (persisted), now a default method calling the overload below with `persist = true`.
- `@Nullable Advancement loadAdvancement(Key key, String advancement, boolean persist)`.
- `List<Advancement> loadAdvancements(Map<Key, String> advancements, boolean persist)`: loads several
  at once and returns the ones that loaded successfully.

With `persist = false` the advancement exists only until the next restart or reload, which suits
plugins that generate their advancements on startup.

## How to use
```java
Map<Key, String> json = new HashMap<>();
for (Quest quest : quests) {
    json.put(Key.key("myplugin", quest.id()), quest.toAdvancementJson());
}
List<Advancement> loaded = Bukkit.getUnsafe().loadAdvancements(json, false);
getLogger().info("Loaded " + loaded.size() + " of " + json.size() + " quest advancements");
```
