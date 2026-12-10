---
title: "New AsyncChatEvent renders chat as components, per viewer"
summary: "io.papermc.paper.event.player.AsyncChatEvent replaces AsyncPlayerChatEvent on Paper: the message is a Component, viewers() is a set of Audiences, and a ChatRenderer builds the final message separately for each viewer."
version: "1.16.5"
build: 507
date: 2021-03-02
type: added
breaking: false
areas: [events, text, players]
classes:
  - io.papermc.paper.event.player.AsyncChatEvent
  - io.papermc.paper.event.player.ChatEvent
  - io.papermc.paper.event.player.AbstractChatEvent
  - io.papermc.paper.chat.ChatRenderer
  - io.papermc.paper.chat.ChatComposer
  - io.papermc.paper.chat.ChatFormatter
  - org.bukkit.event.player.AsyncPlayerChatEvent
prs: [5289, 5396, 5684, 5702, 5770]
commits: ["9907cedecb", "de94f64850", "ecb0d32cae", "1f28e6eeb2", "5d05da2579"]
---

## What changed

Bukkit's `AsyncPlayerChatEvent` works with a `String` message and a `String.format` pattern, so
chat plugins cannot use hover/click events, translations or per-player formatting without
cancelling the event and sending messages themselves (which breaks other chat plugins). Paper adds
a component-based chat event. It went through three designs inside 1.16.5:

1. **ChatFormatter** (9907cedecb, build 507): `AsyncChatEvent` / `ChatEvent` with
   `recipients()` (a `Set<Player>`), `message()` and a `ChatFormatter` taking
   `(displayName, message)`.
2. **ChatComposer** (de94f64850, build 563): the formatter also receives the source `Player`;
   `ChatFormatter` deprecated.
3. **ChatRenderer** (ecb0d32cae, build 713): rendering happens once per viewer; `viewers()` is a
   `Set<Audience>` that includes the console; `ChatComposer`, `ChatFormatter` and `recipients()`
   are deprecated "for removal with 1.17".

Then 1f28e6eeb2 replaced the `ChatRenderer.DEFAULT` constant with `ChatRenderer.defaultRenderer()`
(the shared viewer-unaware constant cached the first message it rendered, which showed when no
plugin replaced the renderer), and 5d05da2579 added
`originalMessage()`, the message as the player typed it, before any legacy listener changed it.

`AsyncPlayerChatEvent` is now `@Deprecated` (with a `@Warning(false)` so it does not nag yet).
Paper still fires it for compatibility, and the result of legacy listeners feeds into the new
event. The synchronous `ChatEvent` is deprecated and carries a warning, because listening to it
forces chat to wait for the main thread.

## Final API in 1.16.5

```java
// io.papermc.paper.event.player.AbstractChatEvent (cancellable)
@NotNull Set<Audience> viewers();          // mutable; includes the console
@NotNull ChatRenderer renderer();
void renderer(@NotNull ChatRenderer renderer);
@NotNull Component message();
void message(@NotNull Component message);
@NotNull Component originalMessage();       // 5d05da2579

// io.papermc.paper.chat.ChatRenderer
@NotNull Component render(@NotNull Player source, @NotNull Component sourceDisplayName,
                          @NotNull Component message, @NotNull Audience viewer);
static @NotNull ChatRenderer defaultRenderer();   // "<name> message" (chat.type.text)
static @NotNull ChatRenderer viewerUnaware(@NotNull ChatRenderer.ViewerUnaware renderer);

// ChatRenderer.ViewerUnaware: rendered once, same result for everyone
@NotNull Component render(@NotNull Player source, @NotNull Component sourceDisplayName, @NotNull Component message);
```

## How to use

```java
@EventHandler
public void onChat(AsyncChatEvent event) {
    event.renderer((source, displayName, message, viewer) -> {
        Component name = displayName.color(NamedTextColor.AQUA)
            .hoverEvent(Component.text("Click to message " + source.getName()))
            .clickEvent(ClickEvent.suggestCommand("/msg " + source.getName() + " "));
        String plain = PaperComponents.plainSerializer().serialize(message);
        boolean mentioned = viewer instanceof Player && plain.contains(((Player) viewer).getName());
        Component body = mentioned ? message.color(NamedTextColor.YELLOW) : message; // per-viewer highlight
        return name.append(Component.text(": ", NamedTextColor.GRAY)).append(body);
    });

    // staff-only channel
    if (isStaffChannel(event.getPlayer())) {
        event.viewers().removeIf(a -> a instanceof Player && !((Player) a).hasPermission("chat.staff"));
    }
}
```

`PaperComponents` arrived later in 1.16.5 (build 610); on earlier builds use Adventure's
`PlainComponentSerializer.plain()`.

## Migration

- Move from `AsyncPlayerChatEvent#setFormat` / `setMessage` to `AsyncChatEvent#renderer(...)` and
  `message(Component)`. Remove players from `viewers()` instead of `getRecipients()`.
- If you adopted the earlier 1.16.5 designs, replace `formatter(...)` / `composer(...)` with
  `renderer(ChatRenderer.viewerUnaware(...))`, and `recipients()` with `viewers()`.
- Constructors without the `originalMessage` argument are deprecated.
