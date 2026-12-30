import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'

export const collections = {
  docs: defineCollection({
    // The default ids lose the dots, which the address of a version needs: /docs/<version>/.
    loader: docsLoader({ generateId: ({ entry }) => entry.replace(/(\/index)?\.md$/, '') }),
    schema: docsSchema()
  }),
  // One folder per language. Use the same file name for the translations of an article.
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '{en,fr}/*.md' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string().optional(),
      // A draft is only shown by `npm run dev`.
      draft: z.boolean().default(false)
    })
  })
}
