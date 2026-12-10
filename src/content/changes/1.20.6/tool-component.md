---
title: "ItemMeta can now make any item a tool with custom mining speeds"
summary: "The tool data component is exposed as ItemMeta#getTool()/setTool(ToolComponent), with rules that set mining speed and drop correctness per block, tag or material list."
version: "1.20.6"
build: 139
date: 2024-06-13
type: added
breaking: false
areas: [items, data-components, blocks]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.components.ToolComponent
  - org.bukkit.inventory.meta.components.ToolComponent$ToolRule
prs: [10875]
commits: ["79e2cb620e"]
---

## What changed
Minecraft 1.20.5 made tool behaviour a data component. Upstream Bukkit (PR-1015) exposed it on
`ItemMeta`, and it reached Paper 1.20.6 in build 139. With it, any item can mine blocks at a
custom speed, decide whether a block drops when mined, and lose durability per block broken.

## Before
Mining speed and correct-tool checks were fixed per item type.

## Now
On `ItemMeta`: `boolean hasTool()`, `ToolComponent getTool()`, `void setTool(ToolComponent)`.

`ToolComponent`:
- `float getDefaultMiningSpeed()` / `setDefaultMiningSpeed(float)`
- `int getDamagePerBlock()` / `setDamagePerBlock(int)`
- `List<ToolRule> getRules()`, `setRules(List<ToolRule>)`, `removeRule(ToolRule)`
- `addRule(Material, Float speed, Boolean correctForDrops)`, and overloads taking
  `Collection<Material>` or `Tag<Material>`

`ToolRule`: `getBlocks()`/`setBlocks(...)`, `getSpeed()`/`setSpeed(Float)`,
`isCorrectForDrops()`/`setCorrectForDrops(Boolean)`. `null` speed or correctness means "not set
by this rule".

## How to use
```java
ItemStack shovel = new ItemStack(Material.WOODEN_SHOVEL);
shovel.editMeta(meta -> {
    ToolComponent tool = meta.getTool();
    tool.setDefaultMiningSpeed(1.0f);
    tool.setDamagePerBlock(1);
    tool.addRule(Tag.MINEABLE_SHOVEL, 12.0f, true); // dig dirt, sand, gravel very fast
    meta.setTool(tool);
});
```
