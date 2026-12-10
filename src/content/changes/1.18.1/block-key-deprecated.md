---
title: "Block keys are fixed for negative Y and deprecated"
summary: "Block.getBlockKeyY(long) now decodes negative Y correctly; getBlockKey and the getBlockKeyX/Y/Z helpers are deprecated because the packing only covers Y from -512 to 511."
version: "1.18.1"
build: 109
date: 2021-12-29
type: deprecated
breaking: false
areas: [blocks, world]
classes:
  - org.bukkit.block.Block
prs: [7219]
commits: ["7d48a46bc2"]
---

## What changed
Paper's block key packs a block position into a `long` (`Block#getBlockKey()`,
`Block.getBlockKey(int x, int y, int z)`) and unpacks it with `getBlockKeyX/Y/Z(long)`. With 1.18's
world depth going below Y=0, unpacking negative Y values returned wrong numbers because
`getBlockKeyY` used an unsigned shift (`>>>`). It now uses a signed shift (`>>`).

At the same time all five methods are `@Deprecated`: the javadoc says the format "only encodes y
block ranges from -512 to 511 and represents an already changed implementation detail".
`Location#toBlockKey()` and `World#getBlockAtKey(long)` followed in
[1.18.2](/laminate/changes/1.18.2/smaller-api-changes/).

## Before
```java
long key = block.getBlockKey();
int y = Block.getBlockKeyY(key); // wrong for y < 0
```

## Now
The value decodes correctly, but new code should not depend on the packing.

## Migration
Store positions in your own format, for example three ints, a `BlockVector`, or your own packing
with enough bits for the world height you support. Keys stored by older plugins can still be read
with the deprecated methods.
