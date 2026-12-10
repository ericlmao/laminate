---
title: "You can now read an advancement's title, icon, frame and tree position"
summary: "Advancement#getDisplay() returns an AdvancementDisplay (title, description, icon, frame, toast/chat/hidden flags, background), and getParent(), getChildren() and getRoot() walk the advancement tree."
version: "1.17.1"
build: 342
date: 2021-10-20
type: added
breaking: false
areas: [advancements, text]
classes:
  - io.papermc.paper.advancement.AdvancementDisplay
  - org.bukkit.advancement.Advancement
prs: [6175]
commits: ["40ee63496c"]
---

## What changed
`org.bukkit.advancement.Advancement` only exposed its key and criteria. Paper adds the display data
shown in the advancement screen, toasts and chat, and navigation through the tree.

## Before
Getting an advancement's title meant building a translation key by convention or reading the
datapack JSON.

## Now
```java
// Advancement
@Nullable AdvancementDisplay getDisplay();        // null when totally hidden, e.g. recipe advancements
@Nullable Advancement getParent();
@NotNull @Unmodifiable Collection<Advancement> getChildren();
@NotNull Advancement getRoot();

// io.papermc.paper.advancement.AdvancementDisplay
@NotNull Frame frame();              // CHALLENGE, GOAL, TASK
@NotNull Component title();
@NotNull Component description();
@NotNull ItemStack icon();           // a copy
boolean doesShowToast();
boolean doesAnnounceToChat();
boolean isHidden();
@Nullable NamespacedKey backgroundPath();   // only for root advancements

enum Frame implements Translatable { CHALLENGE, GOAL, TASK; TextColor color(); }
```
`Frame#translationKey()` returns `advancements.toast.<frame>`, and `color()` is the colour vanilla
uses for the frame (dark purple for challenges, green otherwise). `Frame.NAMES` indexes frames by
their vanilla names.

## How to use
```java
@EventHandler
public void onAdvancement(PlayerAdvancementDoneEvent event) {
    AdvancementDisplay display = event.getAdvancement().getDisplay();
    if (display == null || !display.doesAnnounceToChat()) {
        return;
    }
    getLogger().info(event.getPlayer().getName() + " completed "
        + PlainTextComponentSerializer.plainText().serialize(display.title())
        + " (" + display.frame() + ")");
}
```
