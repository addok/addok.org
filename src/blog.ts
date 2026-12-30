import { getCollection } from 'astro:content'

/** The articles of a language, the latest first. Drafts are only in `npm run dev`. */
export async function getPosts(lang: string) {
  const posts = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft))
  return posts
    .map(post => ({ ...post, slug: post.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

export async function getPostPaths(lang: string) {
  const posts = await getPosts(lang)
  return posts.map(post => ({ params: { slug: post.slug }, props: { post } }))
}

/** The list of the articles exists from the first one. */
export async function getListPaths(lang: string) {
  const posts = await getPosts(lang)
  return posts.length > 0 ? [{ params: { list: undefined } }] : []
}

export function formatDate(date: Date, lang: string) {
  return date.toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
