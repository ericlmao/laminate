---
title: "Async tab completions can now carry hover tooltips"
summary: "AsyncTabCompleteEvent#completions() returns Completion objects with a suggestion and an optional Component tooltip that the client shows next to the suggestion."
version: "1.16.5"
build: 650
date: 2021-05-07
type: added
breaking: false
areas: [commands, events, text]
classes:
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent
  - io.papermc.paper.util.TransformingRandomAccessList
prs: [5504, 5600]
commits: ["29785297b5", "8ed45920cf"]
---

## What changed

Brigadier suggestions can have a tooltip shown when the player hovers the suggestion in the chat
box. `AsyncTabCompleteEvent` only took strings; it now takes completion objects.

## Now

```java
// com.destroystokyo.paper.event.server.AsyncTabCompleteEvent
@NotNull List<Completion> completions();                      // mutable
void completions(@NotNull List<Completion> newCompletions);
@NotNull List<String> getCompletions();                       // live string view of completions()
void setCompletions(@NotNull List<String> completions);              // still supported

// AsyncTabCompleteEvent.Completion
@NotNull String suggestion();
@Nullable Component tooltip();
static Completion completion(@NotNull String suggestion);
static Completion completion(@NotNull String suggestion, @Nullable Component tooltip);
```

A new constructor `AsyncTabCompleteEvent(CommandSender, String buffer, boolean isCommand, Location)`
was added; the one that takes an initial `List<String>` is deprecated. `getCompletions()` is backed by the new `io.papermc.paper.util.TransformingRandomAccessList`, so
string edits and completion edits stay in sync. 8ed45920cf removed JetBrains `@NotNull` type-use
annotations from the generic parameters (`List<@NotNull Completion>` became `List<Completion>`).

## How to use

```java
@EventHandler
public void onTab(AsyncTabCompleteEvent event) {
    if (!event.isCommand() || !event.getBuffer().startsWith("/warp ")) return;
    List<AsyncTabCompleteEvent.Completion> list = new ArrayList<>();
    for (Warp warp : warps.all()) {
        list.add(AsyncTabCompleteEvent.Completion.completion(warp.name(),
            Component.text(warp.description(), NamedTextColor.GRAY)));
    }
    event.completions(list);
    event.setHandled(true);
}
```
