---
title: "ASM is no longer on the API compile classpath"
summary: "paper-api now declares ASM as an implementation dependency, so plugins that used org.objectweb.asm through paper-api must declare it themselves."
version: "1.17.1"
build: 117
date: 2021-07-19
type: removed
breaking: true
areas: [plugins]
classes: []
prs: [6229]
commits: ["c75a8378a2"]
---

## What changed
Paper uses ASM internally to generate fast event executors. Until this change the API's Gradle build
declared `org.ow2.asm:asm` and `asm-commons` 9.0 as `api` dependencies, which put them on every
plugin's compile classpath. They are now `implementation` dependencies (version 9.1). The commit
message notes that ASM was never meant to be exposed, and that the server had relocated it anyway,
so plugins could not safely rely on it at runtime.

## Before
`import org.objectweb.asm.ClassReader;` compiled in a plugin that only depended on `paper-api`.

## Now
Those imports fail to compile unless you add ASM yourself.

## Migration
If your plugin really uses ASM, add it as a dependency and shade (and relocate) it into your jar:

```kotlin
dependencies {
    compileOnly("io.papermc.paper:paper-api:1.17.1-R0.1-SNAPSHOT")
    implementation("org.ow2.asm:asm:9.1")
}
```
