---
title: "Dialog API: show native Minecraft dialogs with buttons and input fields"
summary: "Minecraft 1.21.6 added server-driven dialog screens; Paper 1.21.7 exposes them with Dialog.create, a dialog registry for bootstrappers, input fields (text, boolean, number range, single option), and callbacks or PlayerCustomClickEvent to read the response."
version: "1.21.7"
build: 17
date: 2025-07-06
type: added
breaking: false
areas: [players, registry, text, events]
classes:
  - io.papermc.paper.dialog.Dialog
  - io.papermc.paper.dialog.DialogResponseView
  - io.papermc.paper.registry.data.dialog.DialogRegistryEntry
  - io.papermc.paper.registry.data.dialog.DialogBase
  - io.papermc.paper.registry.data.dialog.ActionButton
  - io.papermc.paper.registry.data.dialog.type.DialogType
  - io.papermc.paper.registry.data.dialog.action.DialogAction
  - io.papermc.paper.registry.data.dialog.input.DialogInput
  - io.papermc.paper.registry.data.dialog.body.DialogBody
  - io.papermc.paper.event.player.PlayerCustomClickEvent
  - io.papermc.paper.registry.event.RegistryEvents
  - io.papermc.paper.registry.set.RegistrySet
prs: [12671]
commits: ["b4466ec981", "ba7c982605"]
---

## What changed
Dialogs are modal screens the server can open on the client, with text, items, input fields and
buttons. Before this API, plugins needed a datapack to define them and packets to show them, or
used inventory menus and sign editors as input. Paper exposes the whole dialog system, marked
`@ApiStatus.Experimental`.

## Now
- `io.papermc.paper.dialog.Dialog` (extends Adventure's `DialogLike`). Create one at runtime with
  `Dialog.create(factory -> factory.empty().base(...).type(...))`, or register named dialogs from a
  bootstrapper with `RegistryEvents.DIALOG` (`RegistryKey.DIALOG`, keys in `DialogKeys`).
  Vanilla dialogs: `Dialog.CUSTOM_OPTIONS`, `QUICK_ACTIONS`, `SERVER_LINKS`.
- Show it with `player.showDialog(dialog)` (Adventure `Audience#showDialog`).
- `DialogBase.builder(Component title)`: `externalTitle`, `canCloseWithEscape`, `pause`,
  `afterAction(DialogAfterAction.CLOSE | NONE | WAIT_FOR_RESPONSE)`, `body(List<DialogBody>)`, `inputs(List<DialogInput>)`.
- Bodies: `DialogBody.plainMessage(Component[, width])`, `DialogBody.item(ItemStack)`.
- Inputs: `DialogInput.text(key, label)`, `bool(key, label)`, `numberRange(key, label, start, end)`,
  `singleOption(key, label, List<OptionEntry>)`, each with a builder.
- Types: `DialogType.notice()`, `confirmation(yes, no)`, `multiAction(List<ActionButton>)`,
  `dialogList(RegistrySet<Dialog>)`, `serverLinks(...)`.
- Buttons: `ActionButton.builder(label).tooltip(...).width(...).action(...)`.
- Actions: `DialogAction.staticAction(ClickEvent)`, `commandTemplate(String)` (fills `$(key)`
  placeholders from inputs), `customClick(Key, BinaryTagHolder)`, and
  `customClick(DialogActionCallback, ClickCallback.Options)` which runs your lambda with a
  `DialogResponseView` (`getText`, `getBoolean`, `getFloat`, `payload()`).
- `PlayerCustomClickEvent` fires for every custom click (from dialogs or chat `ClickEvent.custom`),
  with `getIdentifier()`, `getTag()`, `getDialogResponseView()` and `getCommonConnection()`.
  It works for joined players and for players in the configuration phase.
- `RegistrySet.valueSet(RegistryKey, Iterable)` and `DialogRegistryEntry.Builder#registryValueSet()`
  build sets of inline dialogs for `dialogList`.

## How to use
```java
void askForNickname(Player player) {
    Dialog dialog = Dialog.create(factory -> factory.empty()
        .base(DialogBase.builder(Component.text("Choose a nickname"))
            .inputs(List.of(DialogInput.text("nick", Component.text("Nickname")).maxLength(16).build()))
            .build())
        .type(DialogType.confirmation(
            ActionButton.builder(Component.text("Save"))
                .action(DialogAction.customClick((response, audience) -> {
                    String nick = response.getText("nick");
                    if (audience instanceof Player p && nick != null && !nick.isBlank()) {
                        p.displayName(Component.text(nick));
                    }
                }, ClickCallback.Options.builder().uses(1).build()))
                .build(),
            ActionButton.builder(Component.text("Cancel")).build())));
    player.showDialog(dialog);
}
```
Build 25 added missing `@Range` annotations on dialog builder parameters (widths, heights, lengths).
