# addok.org

The website of [addok](https://github.com/addok/addok): a home page, the documentation and a blog.
It is a static site, made with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build).

## Run it

It needs Node.js 22.23 or later, and Git. First copy `.env.example` to `.env`.

```bash
npm install
npm run dev      # http://localhost:4321, with the drafts of the blog
npm run build    # writes the site in dist/
npm run preview  # serves dist/, with the search in the documentation
```

## The documentation

The documentation is not in this repository. It is written and reviewed with the code of addok, in
its folders [`docs/`](https://github.com/addok/addok/tree/main/docs) and its `mkdocs.yml` for the menu.

`npm run docs`, which `dev` and `build` run first, takes the pages and the menu from there, for each
version of `versions.json`:

- the version named in `stable` is at `/docs/`, any other one at `/docs/<version>/`;
- each version has its Git reference: a branch or a tag.

To see your changes to the documentation before they are published, give the path of your local copy of addok
in `ADDOK_DIR`, in `.env`: the stable version is then read from there. Run
`npm run docs` again after each change.

## The home page

Its texts are in `src/i18n/en.ts` and `src/i18n/fr.ts`, with those of the legal notice. Its structure is in
`src/components/Home.astro`. The images shown when someone shares a link are `public/share-en.png` and
`public/share-fr.png`.

### The playground

It is on the home page and, with the whole screen, at `/demo/`. Its code is in
`src/components/Playground.astro` and `src/scripts/playground.js`. It calls a real addok from the
browser, at the address given by `PUBLIC_DEMO_URL`, in `.env` or in the environment of the build. This addok:

- has the addresses of the whole of France;
- must be in HTTPS once the site is online, or browsers refuse to call it;
- must have a limit of requests in the web server before it: addok has none. While someone types, the
  playground sends at most four searches per second (`SEARCH_INTERVAL`), and it understands the answer 429.

The map is made with [MapLibre](https://maplibre.org) and the tiles of
[OpenFreeMap](https://openfreemap.org).

## The blog

An article is a Markdown file in `src/content/blog/en/` or `src/content/blog/fr/`. Its translation has the
same file name. `title`, `description` and `date` are required, `author` is not. With `draft: true`, the
article is only shown by `npm run dev`.

The blog, and its link in the menu, appear with the first published article.

## Publishing

`.github/workflows/publish.yml` builds the site and publishes it on GitHub Pages, at each push on `main`.
The documentation is taken from the repository of addok at that moment: after a change there, run the
workflow by hand, from the Actions tab.
