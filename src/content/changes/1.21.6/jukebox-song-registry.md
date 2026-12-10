---
title: "Plugins can register custom jukebox songs"
summary: "RegistryEvents.JUKEBOX_SONG and JukeboxSongRegistryEntry let a bootstrapper add music discs' songs, with the sound event given by key or defined inline through SoundEventRegistryEntry."
version: "1.21.6"
build: 1
date: 2025-05-28
type: added
breaking: false
areas: [registry, sound, items]
classes:
  - io.papermc.paper.registry.data.JukeboxSongRegistryEntry
  - io.papermc.paper.registry.data.SoundEventRegistryEntry
  - io.papermc.paper.registry.holder.RegistryHolder
  - io.papermc.paper.registry.event.RegistryEvents
commits: ["a24f9b204c"]
---

## What changed
Jukebox songs are a data-driven registry since 1.21. Adding one required a datapack. Paper now
exposes a registry entry builder for them (experimental).

## Now
- `RegistryEvents.JUKEBOX_SONG` (`RegistryEventProvider<JukeboxSong, JukeboxSongRegistryEntry.Builder>`).
- `JukeboxSongRegistryEntry`: `soundEvent()` (`RegistryHolder<Sound, SoundEventRegistryEntry>`),
  `description()` (`Component`), `lengthInSeconds()`, `comparatorOutput()`.
- `JukeboxSongRegistryEntry.Builder`: `soundEvent(TypedKey<Sound>)` for an existing sound,
  `soundEvent(Consumer<RegistryBuilderFactory<Sound, ? extends SoundEventRegistryEntry.Builder>>)`
  for an inline one, or `soundEvent(RegistryHolder)`; plus `description`, `lengthInSeconds`, `comparatorOutput`.
- `SoundEventRegistryEntry.Builder`: `location(Key)` (required, the sound in the resource pack)
  and `fixedRange(@Nullable Float)`. There is no standalone sound event registry event; sound
  events are only created inline.

## How to use
```java
static final TypedKey<JukeboxSong> THEME = TypedKey.create(RegistryKey.JUKEBOX_SONG, Key.key("myplugin", "theme"));

@Override
public void bootstrap(BootstrapContext context) {
    context.getLifecycleManager().registerEventHandler(RegistryEvents.JUKEBOX_SONG.compose().newHandler(event ->
        event.registry().register(THEME, b -> b
            .soundEvent(sound -> sound.empty().location(Key.key("myplugin", "music.theme")))
            .description(Component.text("Server Theme"))
            .lengthInSeconds(95f)
            .comparatorOutput(7))));
}
```
Give the song to an item with the `JUKEBOX_PLAYABLE` data component. Players need a resource
pack that defines `myplugin:music.theme`.
