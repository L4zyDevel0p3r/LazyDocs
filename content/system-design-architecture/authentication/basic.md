---
title: Basic
order: 1
id: 6835fa79-be7b-4da4-bf02-9605c4567a3a
---

# How it Works

You join the username and password with a colon, and then base64 encode them.

This encoded string used in a HTTP header and sent with every request:

1. Username: `admin`
2. Password: `admin`
3. Join with colon: `admin:admin`
4. Base64 encode: `YWRtaW46YWRtaW4=`
5. HTTP Header: `Authorization: Basic YWRtaW46YWRtaW4=`

# The Problem

Base64 is an {{<color "emphasize2">}}encoding{{</color>}}, not an {{<color "emphasize2">}}encryption{{</color>}}.

Anyone getting access to this encoded string can decode it and find username and raw password.

That's why basic auth must only be used with {{<color "emphasize2">}}HTTPS{{</color>}}.

Sending it over HTTP is like writing your password on a postcard.

# When to Use/Not Use it

Use it for:

- Internal tools
- Server-to-server communication
- Quick prototypes
- CI/CD pipelines

And never use it for:

- Public-facing APIs
- User login pages
- Mobile apps
