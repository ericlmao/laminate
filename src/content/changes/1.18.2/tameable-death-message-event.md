---
title: "You can change or hide the death message sent to a pet's owner"
summary: "TameableDeathMessageEvent fires when a tamed animal dies and its owner is sent a death message; the message can be replaced or the event cancelled."
version: "1.18.2"
build: 265
date: 2022-03-20
type: added
breaking: false
areas: [events, entities, text]
classes:
  - io.papermc.paper.event.entity.TameableDeathMessageEvent
prs: [5392]
commits: ["993f8288fa"]
---

## What changed
When a tamed animal dies and its owner is online, vanilla sends the owner a death message ("Rex
was slain by Zombie") if the `showDeathMessages` game rule is on. `io.papermc.paper.event.entity.TameableDeathMessageEvent` is called for that message.

## Before
The message could not be changed; hiding it meant intercepting the chat packet.

## Now
```java
public class TameableDeathMessageEvent extends EntityEvent implements Cancellable {
    public Tameable getEntity();
    public Component deathMessage();
    public void deathMessage(Component deathMessage);
}
```
Cancelling the event stops the message from being sent.

## How to use
```java
@EventHandler
public void onPetDeath(TameableDeathMessageEvent event) {
    event.deathMessage(Component.text("Your companion has fallen.", NamedTextColor.GRAY)
        .append(Component.newline())
        .append(event.deathMessage()));
}
```
