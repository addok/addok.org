---
title: Comment écrire un article
description: Un brouillon qui montre les champs et la mise en page d'un article. À copier, puis à supprimer.
date: 2026-12-29
author: Le nom de l'auteur
draft: true
---

Un article est un fichier Markdown de `src/content/blog/fr/`. Le nom du fichier est son adresse :
celui-ci est à `/fr/blog/example/`. Sa version anglaise a le même nom dans `src/content/blog/en/`.

## Champs

- `title`, `description` et `date` sont obligatoires, `author` ne l'est pas.
- Avec `draft: true`, l'article n'apparaît qu'avec `npm run dev`.

## Code

```bash
addok batch addresses.ndjson
addok ngrams
```
