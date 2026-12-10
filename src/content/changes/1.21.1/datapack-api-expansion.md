---
title: "Paper's datapack API can now look up packs by name and read titles, descriptions and sources"
summary: "Datapack gained getTitle(), getDescription(), isRequired(), getRequiredFeatures(), getSource() and computeDisplayName(); DatapackManager gained getPack(String) and refreshPacks()."
version: "1.21.1"
build: 95
date: 2024-09-22
type: added
breaking: false
areas: [datapacks]
classes:
  - io.papermc.paper.datapack.Datapack
  - io.papermc.paper.datapack.DatapackManager
  - io.papermc.paper.datapack.DatapackSource
prs: [10828]
commits: ["e8297c4cca"]
---

## What changed
Paper's `io.papermc.paper.datapack` API (reached via `Bukkit.getDatapackManager()`) could list
packs and toggle them, but exposed little else. PR 10828 filled in the details.

## Now
`DatapackManager`:
- `@Nullable Datapack getPack(String name)`: look up one pack by name.
- `void refreshPacks()`: refreshes the available and selected packs (finds new ones, removes old
  ones, updates metadata); some changes only apply after the next `/minecraft:reload`.

`Datapack`:
- `Component getTitle()`, `Component getDescription()`
- `Component computeDisplayName()`: the component vanilla uses to display the pack (source,
  description, name and enabled state)
- `boolean isRequired()`: whether the pack is required to be enabled
- `Set<FeatureFlag> getRequiredFeatures()`
- `DatapackSource getSource()`: where the pack comes from (new `DatapackSource` type)

## How to use
```java
DatapackManager packs = Bukkit.getDatapackManager();
packs.refreshPacks();
Datapack pack = packs.getPack("file/my_pack");
if (pack != null && !pack.isEnabled()) {
    pack.setEnabled(true);
    sender.sendMessage(Component.text("Enabled ").append(pack.computeDisplayName()));
}
```
A `Datapack` is a snapshot and is not updated when packs change. `setEnabled` triggers a data
reload when the state changes.
