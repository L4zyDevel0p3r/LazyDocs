---
title: Bearer
icon: streamline/key-frame
order: 2
id: 58bad5ab-29cb-4ce2-8021-7c9e0a61cc3c
---

> Whoever holds ("bears") the token is granted access.

# How it Works

First, the client sends their username and password to the server.

The server checks the credentials and if they're valid, it generates a {{<color "emphasize2">}}unique token{{</color>}}, stores it in the database and sends it back.

From this point, the client never sends the credentials again. It just sends the generated token in the `Authorization` header with every request:

```
Authorization: Bearer abcdefgh123456
```

Server checks it, and if it's valid it {{<color "emphasize2">}}grants access{{</color>}} to the resource.

It's a massive upgrade over basic auth. But traditional bearer tokens are {{<color "emphasize1">}}opaque{{</color>}}. The token itself is just a {{<color "emphasize2">}}random string{{</color>}} and {{<color "emphasize1">}}means nothing{{</color>}} on its own.

# The Problem with Opaque Tokens

Every time a request comes in, the server receives this random string and has to look it up in the database:

> Is this token valid? Who does it belong to? What permissions do they have?

Every single request {{<color "emphasize2">}}queries{{</color>}} the database. This works fine when we have one server and one database.

But when we scale and add more servers or services, every server {{<color "emphasize2">}}needs access{{</color>}} to the {{<color "emphasize2">}}same token database{{</color>}}. The {{<color "emphasize2">}}more server{{</color>}} we add, the {{<color "emphasize2">}}more complex{{</color>}} the token lookup becomes.

But what if the token itself could carry the information the server needs, so it never has to look anything up? Or in simple words, the token didn't need a database?

{{<icon "svg-logos/jwt-icon">}}{{<ref-uuid "2d29a6e2-721b-49c2-9e04-9f9f1b2cd910" />}} answers this question.
