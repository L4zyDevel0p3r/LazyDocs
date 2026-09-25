---
title: JWT
icon: svg-logos/jwt-icon
order: 3
id: 2d29a6e2-721b-49c2-9e04-9f9f1b2cd910
---

# Concept

JSON Web Tokens are {{<color "emphasize1">}}self-contained{{</color>}}, {{<color "emphasize1">}}signed{{</color>}} tokens.

Unlike opaque tokens which are randomly generated strings, a JWT can tell {{<color "emphasize1">}}who you are{{</color>}}, {{<color "emphasize1">}}what you can access{{</color>}} and {{<color "emphasize1">}}when it expires{{</color>}}.

The server doesn't need to query a database. Everything it needs is inside the token itself.

# How it Works

A JWT has three parts, separated by dots:

{{<color "#d76b31">}}eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9{{</color>}}
<br>
{{<color "#f766dd">}}.{{</color>}}
<br>
{{<color "#9472f7">}}eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0{{</color>}}
<br>
{{<color "#f766dd">}}.{{</color>}}
<br>
{{<color "#8fc88a">}}KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30{{</color>}}

## Header

The header is the smallest piece. It's a JSON object with two fields:

```json
{
  "alg": "HS256",  // The algorithm used for signing
  "typ": "JWT"     // The token type which is always JWT
}
```

## Payload

Actual data lives here.

It contains claims, key-value pairs with information about the user.

There are registered claims like `sub` for subject, `iat` for issued at, and `exp` for expiration.

But there's a critical rule: **Never put sensitive data in the payload!**

The payload is base64 encoded and **{{<color "#e72f2f">}}is not encrypted{{</color>}}**. Anyone having the token can decode and read it.

```json
{
  "sub": "1234567890",
  "name": "John Doe",
  "admin": true,
  "iat": 1516239022,
  "exp": 1516439022
}
```

## Signature

The signature makes the token trustworthy.

The formula is like this:

```
algorithm(
    base64(header) + "." + base64(payload),
    secret_key
) = signature
```

If anyone tampers with header or payload, the signature won't match and the server rejects the token.

# Advantages over Opaque Tokens

With opaque tokens every request means a database lookup. With JWTs, the server just verifies the signature mathematically. So it's fast.

Plus that, JWTs work across multiple servers without any shared state. Each server can independently verify the token using the same secret key.

All of this makes JWTs ideal for scalable and distributed systems.

# The Problem

With opaque tokens, revoking access is simple:

- User logs out → {{<color "#18c535">}}Delete token from database{{</color>}}
- Account compromised → {{<color "#ff7830">}}Wipe the token{{</color>}}
- Next request fails → {{<color "#e72f2f">}}Token no longer exists{{</color>}}

But with JWTs, there's {{<color "emphasize2">}}no database to delete from{{</color>}}.

The token lives on the client and it's self-contained. The server never stored it. So if a token is compromised, the server {{<color "emphasize2">}}keeps accepting it until it expires{{</color>}}.

This is why {{<color "emphasize1">}}short expiration times{{</color>}} are critical. JWTs should live for {{<color "emphasize2">}}minutes, not hours{{</color>}}. The shorter the lifespan, the smaller the window of vulnerability.

But short-lived tokens create another problem. If the access token expires every 15 minutes, does the user have to login every 15 minutes?

# The Solution

The solution is the {{<color "emphasize1">}}refresh token pattern{{</color>}}.

You issue {{<color "emphasize1">}}two tokens{{</color>}}. A {{<color "emphasize2">}}short-lived access token{{</color>}} which lives for 15 minutes and used in every request, and a {{<color "emphasize2">}}long-lived refresh token{{</color>}}, maybe 7 days, which is stored securely and only used to get a {{<color "emphasize2">}}new access token{{</color>}} when the old one expires.

The access token is a JWT. Fast, stateless and self-contained. The refresh token is opaque, which is stored in the database and {{<color "emphasize2">}}can be revoked{{</color>}}.

# Signing Algorithms

JWTs support two main types of signing algorithms.

## Symmetric

Like `HMAC-SHA-256`.

The {{<color "emphasize1">}}same secret key{{</color>}} used to sign and verify tokens.

It's best for monolithic applications where one server does everything.

## Asymmetric

Like `RSA-SHA-256`.

A {{<color "emphasize1">}}private key{{</color>}} is used to sign the tokens and a {{<color "emphasize1">}}public key{{</color>}} verifies them.

This is essential for microservices where the auth server signs tokens with its private key and other services use its public pair to verify it. So the private key stays secure and private on the auth server.

# Security Best Practices

1. Always Use HTTPS

    Without TLS encryption everything is sent in plain text.

2. Token Storage

	Saving tokens on localStorage is dangerous as any JavaScript code can read it. One XSS can expose tokens.

	Instead, store them in HTTP-only cookies. JavaScript cannot access them and they're automatically handled by the browser. Add `SameSite=Strict` to block CSRF attacks too.

3. Short Expiration Times

	Use short expiration times to narrow down vulnerability window.

4. Never Roll Your Own Crypto

	Use battle-tested libraries. Writing your custom implementation can handle edge cases wrong, skip signature checks or has timing attacks you never heard of.

5. Algorithm Pinning

	Explicitly whitelist accepted algorithms when verifying tokens. There's a classic JWT attack where the attacker changes the algorithm to `none` and the server skips verification entirely and accepts the token:

	```python
	# Attacker changed "alg" from "RS256" to "none"
	token = "..."
	header = jwt.get_unverified_header(token)
	payload = jwt.decode(token, public_key, algorithms=[header["alg"]])  # ✘ BAD - Causes Algorithm Confusion Attack
	payload = jwt.decode(token, public_key, algorithms=["RS256"])        # ✔ GOOD - Algorithm is Explicitly Whitelisted
	```

	Or there's another form of this attack where the server supports both symmertic and asymmetric algorithms and chooses them based on the `alg` header. The attacker can extract the public key, create a token using a symmetric algorithm and sign it with the public key and send it to the server. Then the server will treat the public key as an HMAC secret and verifies the token.

# JWKS

**JSON Web Key Set** is a JSON object that contains a set of **JSON Web Keys (JWKs)**, each representing a public cryptographic key.

Think of it as the keyring that holds all the public keys used within a system. Servers and identity providers use it to publish the public keys needed to verify the digital signatures of JWTs.

## How it Works

- **Signing:** An authorization server signs a JWT using a private cryptographic key.
- **Publishing:** The server publishes the matching public keys in a JWKS document at a public URL, often ending in `/.well-known/jwks.json`.
- **Verification:** When an API or client receives a JWT, it reads the key ID (`kid`) from the token header, looks up the matching public key in the JWKS Endpoint Guide, and verifies that the token is authentic.

## Structure

A JWKS has a simple root structure containing a single required member:

- `keys`: An array of JWK objects representing individual cryptographic keys.

```json
{
  "keys": [
    {
      "kty": "RSA",
      "alg": "RS256",
      "use": "sig",
      "kid": "example-key-id-1",
      "n": "u_example_modulus_base64url...",
      "e": "AQAB"
    }
  ]
}
```

Each key object inside the `keys` array defines metadata and cryptographic parameters:

- **`kty` --- Key Type:** The cryptographic algorithm family used with the key (e.g., `RSA` or `EC`).
- **`alg` --- Algorithm:** The specific cryptographic algorithm intended for the key (e.g., `RS256` or `ES256`).
- **`use` --- Public Key Use:** The intended use of the key; `sig` means signature verification, and `enc` means encryption.
- **`kid` --- Key ID:** A unique identifier used to match a specific key against the `kid` header in an incoming JWT.

There are algorithm-specific parameters too:

- **RSA Keys:** Includes `n` (modulus) and `e` (exponent) encoded as base64url values.
- **Elliptic Curve (EC) Keys:** Includes `crv` (curve name like `P-256`), `x` coordinate, and `y` coordinate.
- **X.509 Certificates:** Optionally includes `x5c` (certificate chain) or `x5t` (thumbprint).

## Benefits of Using JWKS

By using JWKS, we gain several benefits:

- **Key Rotation:** Servers can change or rotate their signing keys without breaking client applications, since multiple active keys can coexist in the set.
- **Centralized Security:** Applications do not need hardcoded keys; they fetch them dynamically and securely over HTTPS.
