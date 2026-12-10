---
title: "PluginBootstrap#bootstrap takes a BootstrapContext; contexts expose the plugin's jar path"
summary: "Paper plugin bootstrappers now implement bootstrap(BootstrapContext) instead of bootstrap(PluginProviderContext), and PluginProviderContext#getPluginSource() returns the path of the plugin's jar."
version: "1.19.4"
build: 471
date: 2023-03-25
type: changed
breaking: true
areas: [plugins]
classes:
  - io.papermc.paper.plugin.bootstrap.PluginBootstrap
  - io.papermc.paper.plugin.bootstrap.BootstrapContext
  - io.papermc.paper.plugin.bootstrap.PluginProviderContext
prs: [9030, 9267]
commits: ["d5abb94e69", "175a774247"]
---

## What changed
Two changes to the experimental [Paper plugin](/laminate/changes/1.19.3/paper-plugins/) bootstrap
API.

## Before
```java
public class MyBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(PluginProviderContext context) { ... }
}
```

## Now
- `io.papermc.paper.plugin.bootstrap.BootstrapContext extends PluginProviderContext`
  (experimental, `@ApiStatus.NonExtendable`): the context passed during bootstrapping, intended to
  carry bootstrap-only API later.
- `PluginBootstrap#bootstrap(BootstrapContext context)` replaces `bootstrap(PluginProviderContext)`
  (`175a774247`, build 549). `createPlugin(PluginProviderContext)` is unchanged.
- `Path PluginProviderContext#getPluginSource()` (`d5abb94e69`, build 471): the source of the
  plugin, for example its jar file.

## How to use
```java
public class ArenaBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(BootstrapContext context) {
        context.getLogger().info("Loaded from {}", context.getPluginSource().getFileName());
    }
}
```

## Migration
Change the parameter type of your `bootstrap` method from `PluginProviderContext` to
`BootstrapContext` and recompile. Bootstrappers compiled against the old signature no longer
implement the interface method.
