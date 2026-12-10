---
title: "New events for game rule changes and data pack reloads"
summary: "WorldGameRuleChangeEvent fires (cancellable) when a game rule changes by command or API, and ServerResourcesReloadedEvent fires after data packs are reloaded so plugins can re-register recipes and advancements."
version: "1.16.4"
build: 378
date: 2021-01-03
type: added
breaking: false
areas: [events, world, datapacks, recipes]
classes:
  - io.papermc.paper.event.world.WorldGameRuleChangeEvent
  - io.papermc.paper.event.server.ServerResourcesReloadedEvent
commits: ["f3ba3dee05", "91eda5bd37"]
---

## WorldGameRuleChangeEvent

Fires when a world's game rule is changed by a command or the API. Cancellable.

```java
// io.papermc.paper.event.world.WorldGameRuleChangeEvent extends WorldEvent implements Cancellable
@Nullable CommandSender getCommandSender(); // null when changed through the API
@NotNull GameRule<?> getGameRule();
@NotNull String getValue();
void setValue(@NotNull String value);
```

(f3ba3dee05)

## ServerResourcesReloadedEvent

Fires after server resources such as data packs were reloaded (for example `/minecraft:reload`).
Custom recipes and advancements added by plugins can be lost in such a reload; this event is the
place to add them back.

```java
// io.papermc.paper.event.server.ServerResourcesReloadedEvent extends ServerEvent
@NotNull Cause getCause(); // COMMAND or PLUGIN
```

(91eda5bd37)

## How to use

```java
@EventHandler
public void onRuleChange(WorldGameRuleChangeEvent event) {
    if (event.getGameRule() == GameRule.KEEP_INVENTORY && event.getWorld().getName().equals("hardcore")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onReload(ServerResourcesReloadedEvent event) {
    recipes.registerAll(); // calls Bukkit.addRecipe(...) again
}
```
