---
title: JOSE Framework
order: 4
id: e7cb296b-684d-4570-9375-158e83a0fca0
---

The **JSON Object Signing and Encryption** framework is a collection of IETF standards used to securely transfer claims between parties using JSON structures.

It defines how to create signed messages (JWS), encrypted messages (JWE), the keys to use (JWK) and the algorithms that are allowed (JWA).

# JWT --- JSON Web Token

The payload or set of claims being transported.

It defines {{<color "emphasize2">}}a compact way to represent information using claims{{</color>}}.

Common JWT claims include:

1. **`iss` --- Issuer:** Issuer of the JWT. Which is the system who sent it.
2. **`sub` --- Subject:** Subject of the JWT (the user. who the information is about).
3. **`aud` --- Audience:** Recipient for which the JWT is intended (who is this payload for).
4. **`iat` --- Issued at:** The time at which the token was issued.
5. **`exp` --- Expiration time:** Time after which the JWT expires.

A JWT is just a set of claims. To be useful, it must be transmitted securely. So it is {{<color "emphasize1">}}wrapped inside the JWS or JWE{{</color>}}.

Read the full documentation at {{<icon "svg-logos/jwt-icon">}}{{<ref-uuid "2d29a6e2-721b-49c2-9e04-9f9f1b2cd910" />}}.

# JWS --- JSON Web Signature

Secures data integrity and authenticity with a digital signature. It's used to ensure that the data hasn't been tampered with.

It's a 3-part long compact string containing **{{<color "success">}}header{{</color>}}**, **{{<color "warning">}}payload{{</color>}}** and **{{<color "featured">}}signature{{</color>}}**.

1. The **{{<color "success">}}Header{{</color>}}** includes metadata about the signature like `alg` which is the algorithm used for signing.
2. The **{{<color "warning">}}Payload{{</color>}}** is the claims that are being sent.
3. The **{{<color "featured">}}Signature{{</color>}}** is created by encoding the {{<color "success">}}Header{{</color>}} and the {{<color "warning">}}Payload{{</color>}} and signing it with a secret key.

# JWE --- JSON Web Encryption

Secures data confidentiality by encrypting the payload so it is unreadable without the key.

It's a much longer string than the JWS and has 5 parts:

1. The **{{<color "success">}}Header{{</color>}}** which describes the encryption algorithms.
2. The **{{<color "danger">}}Encrypted Key{{</color>}}** which is an encrypted secret key that was used to encrypt the payload.
3. The **{{<color "#d944a7">}}Initialization Vector{{</color>}}**. This is a random value to make sure that the encryption is unique.
4. The **{{<color "warning">}}Ciphertext{{</color>}}**. This is the actual payload which is encrypted.
5. The **{{<color "featured">}}Authentication Tag{{</color>}}**. It's a checksum used to verify the integrity and authenticity of the {{<color "warning">}}Ciphertext{{</color>}} and the {{<color "success">}}Header{{</color>}}.

# JWA --- JSON Web Algorithms

Defines the rulebook of allowed algorithms (such as `RS256` or `AES`) used for signing and encryption.

# JWK --- JSON Web Key

It allows us to represent cryptographic keys as JSON objects instead of standard files like PEM or DER.

# JWKS --- JSON Web Key Set

It's a simple JSON object that contains a set of JWKs.

Read the full documentation at {{<icon "svg-logos/jwt-icon">}}{{<ref-uuid "2d29a6e2-721b-49c2-9e04-9f9f1b2cd910" />}}.

# Summary

**{{<color "emphasize1">}}JOSE{{</color>}}** is the set of standards that tells you how everything works.

**{{<color "emphasize1">}}JWS{{</color>}}** and **{{<color "emphasize1">}}JWE{{</color>}}** are the containers that we put the information inside of.

**{{<color "emphasize1">}}JWA{{</color>}}** and **{{<color "emphasize1">}}JWK{{</color>}}** are the tools that tell us how things work together and put together.

And **{{<color "emphasize1">}}JWT{{</color>}}** is just the information that wraps inside the JWS or JWE.

A side note:

While JWS and JWE objects can be written as big JSON objects, a JWT must **always** use {{<color "emphasize1">}}compact serialization{{</color>}}. Which is the long string which is separated by dots.
This will make them safe to use in URLs.
