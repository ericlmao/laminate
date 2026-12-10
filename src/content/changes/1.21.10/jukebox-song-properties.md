---
title: "You can now read a jukebox song's sound, description, length and comparator output"
summary: "JukeboxSong exposes the values of its registry entry: getSound(), getDescription(), getLengthInSeconds() and getComparatorOutput()."
version: "1.21.10"
build: 100
date: 2025-11-01
type: added
breaking: false
areas: [registry, sound, items]
classes:
  - org.bukkit.JukeboxSong
prs: [13214]
commits: ["e8c6ba5068"]
---

## What changed
`JukeboxSong` was a keyed handle with only a translation key. It now exposes the data from the
`jukebox_song` registry entry, including songs added by datapacks.

## Before
To know how long a disc plays (for example to queue the next one) you had to hard-code lengths
or read the datapack JSON yourself.

## Now
- `Sound getSound()`
- `Component getDescription()`
- `float getLengthInSeconds()`
- `int getComparatorOutput()`

## How to use
```java
for (JukeboxSong song : RegistryAccess.registryAccess().getRegistry(RegistryKey.JUKEBOX_SONG)) {
    getLogger().info(song.getKey() + " plays for " + song.getLengthInSeconds()
        + "s, comparator " + song.getComparatorOutput());
}
```
