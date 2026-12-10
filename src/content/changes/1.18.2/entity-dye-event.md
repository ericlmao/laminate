---
title: "EntityDyeEvent covers wolf and cat collars, and pets share CollarColorable"
summary: "EntityDyeEvent fires when a sheep is dyed or a wolf or cat collar is dyed; SheepDyeWoolEvent now extends it. Wolf and Cat implement the new CollarColorable interface."
version: "1.18.2"
build: 307
date: 2022-04-23
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityDyeEvent
  - io.papermc.paper.entity.CollarColorable
  - org.bukkit.event.entity.SheepDyeWoolEvent
  - org.bukkit.entity.Wolf
  - org.bukkit.entity.Cat
prs: [7625]
commits: ["fbbc03a740"]
---

## What changed
- New event `io.papermc.paper.event.entity.EntityDyeEvent`, called when an entity is dyed: currently
  sheep being dyed, and wolf or cat collars being dyed.
- `SheepDyeWoolEvent` now extends `EntityDyeEvent`; its fields and methods moved to the superclass.
- New interface `io.papermc.paper.entity.CollarColorable` with `getCollarColor()` and
  `setCollarColor(DyeColor)`, implemented by `Wolf` and `Cat`.

## Before
There was no event for dyeing a collar, and code handling collars had to check `Wolf` and `Cat`
separately.

## Now
```java
public class EntityDyeEvent extends EntityEvent implements Cancellable {
    public DyeColor getColor();
    public void setColor(DyeColor dyeColor);
    @Nullable public Player getPlayer();
}

public interface CollarColorable extends LivingEntity {
    DyeColor getCollarColor();
    void setCollarColor(DyeColor color);
}
```

## How to use
```java
@EventHandler
public void onDye(EntityDyeEvent event) {
    if (event.getEntity() instanceof CollarColorable && event.getColor() == DyeColor.BLACK) {
        event.setColor(DyeColor.GRAY); // no black collars
    }
}
```

## Migration
Listeners for `SheepDyeWoolEvent` keep working. Its handler list is now the one declared on
`EntityDyeEvent`, so a listener for `EntityDyeEvent` receives sheep dyeing too.
