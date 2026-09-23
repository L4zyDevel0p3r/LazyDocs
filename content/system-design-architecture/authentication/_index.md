---
title: Authentication
icon: streamline/padlock-square-1
order: 2
id: ac29c57e-7ce9-42c2-bdbe-47b1b8049fea
---

# Authentication vs Authorization

{{<color "emphasize2">}}Authentication{{</color>}} and {{<color "emphasize2">}}authorization{{</color>}} are two completely different things.

Authentication is like the bouncer at the door. It asks you:

> Who are you? Prove it.

Authorization comes after authentication. It's like the VIP list. It checks for your permissions. Asks:

> Can you access the VIP lounge?

# HTTP

HTTP is {{<color "emphasize1">}}stateless{{</color>}}.

Every single request is a blank slate. The server has **{{<color "emphasize1">}}zero memory{{</color>}}** of who you are:

```
Request #1 ---Here Are My Credentials---> Server | ✔ "Verified"
Request #2 -----------------------------> Server | ✘ "Who are you?"
```

Every authentication method is just a different answer to **one question**:

> How do you prove your identity when the server forgets you {{<color "emphasize2">}}every single time{{</color>}}?
