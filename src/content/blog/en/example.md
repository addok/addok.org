---
title: How to write an article
description: A draft that shows the fields and the layout of an article. Copy it, then delete it.
date: 2026-12-29
author: The name of the author
draft: true
---

An article is a Markdown file of `src/content/blog/en/`. The name of the file is its address:
this one is at `/blog/example/`. Its translation has the same name in `src/content/blog/fr/`.

## Fields

- `title`, `description` and `date` are required, `author` is not.
- With `draft: true`, the article is only shown by `npm run dev`.

## Code

```bash
addok batch addresses.ndjson
addok ngrams
```
