import { readFileSync } from 'node:fs'
import { satteri } from '@astrojs/markdown-satteri'
import sitemap from '@astrojs/sitemap'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import en from './src/i18n/en.ts'

// Written by scripts/docs.mjs
const menu = JSON.parse(readFileSync('src/docs-menu.json', 'utf8'))

const SITE = 'https://addok.org'

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // Keep the quotes and the dashes as they are written.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  integrations: [
    // The documentation is only in English: under /fr/, its pages repeat the English ones.
    sitemap({ filter: page => !page.startsWith(`${SITE}/fr/docs/`) }),
    starlight({
      title: 'Addok',
      description: 'The open-source address search engine.',
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/share-en.png` } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: en.image } }
      ],
      customCss: ['./src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/addok/addok' }],
      locales: {
        root: { label: 'English', lang: 'en' },
        fr: { label: 'Français', lang: 'fr' }
      },
      // One group per version: src/docs-routes.ts keeps the one of the page.
      sidebar: menu.map(({ version, items }) => ({ label: version, items })),
      routeMiddleware: './src/docs-routes.ts',
      components: {
        MarkdownContent: './src/components/DocsContent.astro',
        Sidebar: './src/components/DocsSidebar.astro',
        TableOfContents: './src/components/DocsTableOfContents.astro'
      }
    })
  ]
})
