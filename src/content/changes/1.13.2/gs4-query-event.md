---
title: "You can now change the GS4 query response"
summary: "GS4QueryEvent fires when the server is queried over the GS4 query protocol and lets plugins replace the MOTD, player list, plugin list and other fields."
version: "1.13.2"
build: 575
date: 2019-03-24
type: added
breaking: false
areas: [network, events]
classes:
  - com.destroystokyo.paper.event.server.GS4QueryEvent
prs: [1906]
commits: ["556259dd97"]
---

## What changed
`com.destroystokyo.paper.event.server.GS4QueryEvent` is fired when the server receives a query over the
GS4 protocol (`enable-query` in `server.properties`). It was adapted from Velocity's `ProxyQueryEvent`.
`getQueryType()` is `BASIC` (a subset: MOTD, map, player counts, port) or `FULL`. The response is an
immutable `QueryResponse`; build a modified copy with `toBuilder()` and set it back.

## Before
Plugins could not change the query response; it always reported the server's own values.

## Now
```java
public QueryType getQueryType();
public InetAddress getQuerierAddress();
public QueryResponse getResponse();
public void setResponse(QueryResponse response);

// QueryResponse
public Builder toBuilder();
public static Builder builder();
// Builder: motd, gameVersion, map, currentPlayers, maxPlayers, hostname, port,
//          players(...), clearPlayers(), serverVersion, plugins(...), clearPlugins(), build()
```

## How to use
```java
@EventHandler
public void onQuery(GS4QueryEvent event) {
    event.setResponse(event.getResponse().toBuilder()
        .clearPlugins()
        .serverVersion("MyNetwork")
        .build());
}
```
