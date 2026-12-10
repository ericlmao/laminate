---
title: "NotePlayEvent#setNote and setInstrument work again"
summary: "Changing the note or instrument in NotePlayEvent now changes the sound that plays; the setters are no longer deprecated."
version: "1.18.1"
build: 169
date: 2022-01-22
type: fixed
breaking: false
areas: [events, blocks, sound]
classes:
  - org.bukkit.event.block.NotePlayEvent
prs: [5180]
commits: ["60e46abb00"]
---

## What changed
Upstream deprecated `NotePlayEvent#setInstrument(Instrument)` and `setNote(Note)` with "no effect on
newer Minecraft versions": the server ignored the values set by listeners. Paper's fix (#5180)
changes the server to play the instrument and note from the event, and removes the deprecations.

## Before
Listeners could cancel a note block but not change what it played.

## Now
The event's instrument and note are used for the played sound and the note particle.

## How to use
```java
@EventHandler
public void onNote(NotePlayEvent event) {
    if (event.getBlock().getWorld().getName().equals("concert_hall")) {
        event.setInstrument(Instrument.BELL);
    }
}
```
