---
title: "ItemStack#editMeta can now target a specific meta type"
summary: "ItemStack#editMeta(Class<M>, Consumer<M>) edits the meta only when it is of the given type and returns whether it did."
version: "1.17.1"
build: 289
date: 2021-10-01
type: added
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.ItemStack
prs: [6502]
commits: ["6847f5781f"]
---

## What changed
`ItemStack#editMeta(Consumer<? super ItemMeta>)` already fetched the meta, ran the consumer and wrote
the meta back. A typed overload was added, and the untyped method now delegates to it with
`ItemMeta.class`.

## Before
```java
item.editMeta(meta -> {
    if (meta instanceof LeatherArmorMeta leather) {
        leather.setColor(Color.RED);
    }
});
```

## Now
```java
public <M extends ItemMeta> boolean editMeta(Class<M> metaClass, Consumer<? super M> consumer);
```
The consumer runs only if `getItemMeta()` is an instance of `metaClass`; then the meta is applied
with `setItemMeta` and the method returns `true`. Otherwise nothing happens and it returns `false`.

## How to use
```java
boolean dyed = item.editMeta(LeatherArmorMeta.class, meta -> meta.setColor(Color.RED));
if (!dyed) {
    player.sendMessage(Component.text("That item cannot be dyed."));
}
```
