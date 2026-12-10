---
title: "json-simple is no longer part of the Paper API dependencies"
summary: "The paper-api artifact no longer exposes com.googlecode.json-simple; plugins that import org.json.simple must declare it themselves or switch to Gson."
version: "1.21.5"
build: 10
date: 2025-04-14
type: removed
breaking: true
areas: [plugins, misc]
classes: []
commits: ["79036210c1", "8ff94c6344"]
---

## What changed
`paper-api` used to declare `com.googlecode.json-simple:json-simple:1.1.1` as an `api`
dependency, so every plugin compiling against Paper had `org.json.simple.*` on its classpath.
The API no longer uses it (the one internal user, `co.aikar.util.JSONUtil`, dropped its
imports) and the dependency was moved to the server's implementation dependencies. The same
commit set also updated other API dependencies: JetBrains annotations 26.0.2, SLF4J 2.0.16,
Log4j 2.24.1 and checker-qual 3.49.2.

## Before
```java
import org.json.simple.JSONObject; // compiled because paper-api pulled json-simple in
```

## Now
The import fails to compile with only `paper-api` on the classpath. The server still ships
json-simple at runtime, so already compiled plugins keep working, but relying on that is not supported.

## Migration
Use Gson (`com.google.gson`), which is part of the API, or add json-simple to your own build and
shade it:
```kotlin
dependencies {
    implementation("com.googlecode.json-simple:json-simple:1.1.1") { isTransitive = false }
}
```
