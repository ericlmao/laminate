---
title: "The remaining MaterialData methods are deprecated"
summary: "Every API that still took or returned legacy org.bukkit.material.MaterialData (ItemStack, BlockState, Enderman, Minecart, ChunkData, recipes, World#spawnFallingBlock) is now deprecated with a BlockData-based replacement."
version: "1.18.2"
build: 334
date: 2022-05-16
type: deprecated
breaking: false
areas: [blocks, items, entities, recipes, world]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.block.BlockState
  - org.bukkit.entity.Enderman
  - org.bukkit.entity.Minecart
  - org.bukkit.generator.ChunkGenerator.ChunkData
  - org.bukkit.inventory.ShapedRecipe
  - org.bukkit.inventory.ShapelessRecipe
  - org.bukkit.inventory.FurnaceRecipe
  - org.bukkit.World
  - org.bukkit.Material
prs: [7585]
commits: ["8d1de8de8d"]
---

## What changed
`MaterialData` is the pre-1.13 block state model. Bukkit marked the `org.bukkit.material` classes as
deprecated long ago, but many methods using them were not. Paper deprecated the rest (#7585), each
with a pointer to the replacement:

| Deprecated | Use instead |
| --- | --- |
| `ItemStack#getData()` / `setData(MaterialData)` | `BlockDataMeta#getBlockData(Material)` / `setBlockData(BlockData)` |
| `BlockState#getData()` / `setData(MaterialData)` | `getBlockData()` / `setBlockData(BlockData)` |
| `Enderman#getCarriedMaterial()` / `setCarriedMaterial(MaterialData)` | `getCarriedBlock()` / `setCarriedBlock(BlockData)` |
| `Minecart#getDisplayBlock()` / `setDisplayBlock(MaterialData)` | `getDisplayBlockData()` / `setDisplayBlockData(BlockData)` |
| `ChunkData#setBlock(int, int, int, MaterialData)`, `setRegion(..., MaterialData)`, `getTypeAndData(...)` | the `BlockData` overloads and `getBlockData(int, int, int)` |
| `World#spawnFallingBlock(Location, MaterialData)` | `spawnFallingBlock(Location, BlockData)` |
| `ShapedRecipe#setIngredient(char, MaterialData)` | `setIngredient(char, RecipeChoice)` |
| `ShapelessRecipe#addIngredient`/`removeIngredient` with `MaterialData` | `addIngredient(RecipeChoice)`, `addIngredient(int, Material)`, `removeIngredient(Material)`, `removeIngredient(int, Material)` |
| `FurnaceRecipe#setInput(MaterialData)` | `setInputChoice(RecipeChoice)` |
| `Material#getData()` | `createBlockData()` |

The enums `GrassSpecies`, `SandstoneType`, `NetherWartsState` and
`org.bukkit.material.types.MushroomBlockTexture`, which only exist for `MaterialData`, are deprecated
too.

## Migration
```java
void giveTnt(Enderman enderman) {
    // Before
    enderman.setCarriedMaterial(new MaterialData(Material.TNT));
    // Now
    enderman.setCarriedBlock(Material.TNT.createBlockData());
}
```
