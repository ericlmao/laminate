---
title: "Save and load a PersistentDataContainer as a byte array"
summary: "PersistentDataContainer#serializeToBytes() and readFromBytes(byte[], boolean) turn a container into bytes and back, for storing it in a database or file."
version: "1.19.2"
build: 153
date: 2022-09-18
type: added
breaking: false
areas: [persistence]
classes:
  - org.bukkit.persistence.PersistentDataContainer
prs: [7505]
commits: ["63cb7472ac"]
---

## What changed
`PersistentDataContainer` data lives on an item, entity, chunk or block entity. Paper adds a way to
copy the whole container out as bytes and read it back into another container.

## Before
Moving PDC data to external storage meant iterating `getKeys()` and serializing each value yourself,
which requires knowing every key's `PersistentDataType`.

## Now
- `byte[] serializeToBytes() throws IOException`
- `void readFromBytes(byte[] bytes, boolean clear) throws IOException`: with `clear = true` the
  container is emptied first
- `void readFromBytes(byte[] bytes) throws IOException`: same as `readFromBytes(bytes, true)`

## How to use
```java
// Back up a player's custom data when they leave...
byte[] backup = player.getPersistentDataContainer().serializeToBytes();
database.save(player.getUniqueId(), backup);

// ...and restore it on another server.
byte[] stored = database.load(player.getUniqueId());
if (stored != null) {
    player.getPersistentDataContainer().readFromBytes(stored);
}
```
(Both methods throw `IOException`; handle it in real code. `database` is your own storage.)
