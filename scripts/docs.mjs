// Prepares the documentation of addok for Starlight, for each version of versions.json.
//
// The pages are written and reviewed in the repository of addok (docs/ and mkdocs.yml), never
// here: src/content/docs/ and src/docs-menu.json are rebuilt at each run.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'

const CACHE = '.cache'
const OUTPUT = 'src/content/docs/docs'
const MENU = 'src/docs-menu.json'
const EDIT_URL = 'https://github.com/addok/addok/edit/main/'
const PAGES_URL = 'https://github.com/addok/addok/blob/main/docs/'
// For search engines, the pages that do not start with a paragraph.
const DESCRIPTIONS = {
  'changelog.md': 'What changes in each version of addok: breaking changes, new features and other changes.',
  'indexing.md': 'How addok prepares the documents, computes their weight and cuts their texts into words to index them.',
  'install.md': 'What addok requires, how to install it in a virtualenv, and how to check that it works.',
  'searching.md': 'What addok does with a query: cleaning the text, choosing the words, looking for documents and filtering them.'
}

if (existsSync('.env')) process.loadEnvFile('.env')

const { repository, stable, versions } = JSON.parse(readFileSync('versions.json', 'utf8'))

function git(...args) {
  execFileSync('git', args, { stdio: ['ignore', 'ignore', 'inherit'] })
}

/** The folder that holds docs/ and mkdocs.yml for this version. */
function getSource(version, ref) {
  if (version === stable && process.env.ADDOK_DIR) return process.env.ADDOK_DIR
  const folder = join(CACHE, ref)
  // A tag does not move, a branch does.
  if (existsSync(folder) && /^v\d/.test(ref)) return folder
  rmSync(folder, { recursive: true, force: true })
  git('-c', 'advice.detachedHead=false', 'clone', '--quiet', '--depth=1', '--filter=blob:none', '--sparse', '--branch', ref, repository, folder)
  git('-C', folder, 'sparse-checkout', 'set', 'docs')
  return folder
}

/**
 * Links between pages: `api.md#health` becomes `../api/#health`. The changelog is also read outside of
 * the documentation, so it links to the pages by their address on GitHub.
 */
function convertLinks(text, isIndex) {
  const up = isIndex ? './' : '../'
  return text.replaceAll(`](${PAGES_URL}`, '](').replace(/\]\(([\w.-]+)\.md(#[^)\s]*)?\)/g, (_, page, anchor = '') =>
    `](${up}${page === 'index' ? '' : `${page}/`}${anchor})`
  )
}

/** Diagrams are drawn in the browser, by src/components/DocsContent.astro. */
function convertDiagrams(text) {
  return text.replace(/^```mermaid\n([\s\S]*?)^```$/gm, (_, diagram) => {
    const escaped = diagram.trim().replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    return `<pre class="mermaid">${escaped}</pre>`
  })
}

/** The first paragraph, without its markup, for search engines. */
function getDescription(body) {
  const paragraph = body.trimStart().split(/\n\s*\n/)[0].trim()
  if (/^(#|- |```)/.test(paragraph)) return undefined
  const text = paragraph
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/:$/, '.')
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text
}

function convertPage(source, name, version) {
  const text = readFileSync(join(source, 'docs', name), 'utf8')
    // A no-break space after the # is not a heading in CommonMark.
    .replace(/^(#+)\u00a0/gm, '$1 ')
  const heading = text.match(/^# (.+)\n/m)
  // Only the changelog has no title.
  const title = heading ? heading[1].trim() : 'Changelog'
  const body = heading ? text.replace(heading[0], '') : text
  const isStable = version === stable
  const data = {
    title,
    description: DESCRIPTIONS[name] ?? getDescription(body),
    editUrl: isStable && EDIT_URL + (name === 'changelog.md' ? 'CHANGELOG.md' : `docs/${name}`),
    ...(isStable
      ? {}
      : {
          pagefind: false,
          banner: { content: `This is the documentation of addok ${version}. <a href="/docs/">Read the current one</a>.` }
        })
  }
  // JSON is valid YAML.
  return `---\n${JSON.stringify(data, null, 2)}\n---\n\n${convertDiagrams(convertLinks(body, name === 'index.md')).trimStart()}`
}

/** The menu of mkdocs.yml, in the format of Starlight. */
function convertMenu(items, base) {
  return items.map(item => {
    const [[label, target]] = Object.entries(item)
    if (Array.isArray(target)) return { label, items: convertMenu(target, base) }
    return { label, slug: target === 'index.md' ? base : `${base}/${target.replace(/\.md$/, '')}` }
  })
}

rmSync(OUTPUT, { recursive: true, force: true })

const menu = Object.entries(versions).map(([version, ref]) => {
  const source = getSource(version, ref)
  const folder = version === stable ? OUTPUT : join(OUTPUT, version)
  mkdirSync(folder, { recursive: true })
  const pages = readdirSync(join(source, 'docs')).filter(name => name.endsWith('.md'))
  for (const name of pages) writeFileSync(join(folder, name), convertPage(source, name, version))
  console.log(`addok ${version}: ${pages.length} pages from ${source}`)
  const { nav } = parse(readFileSync(join(source, 'mkdocs.yml'), 'utf8'))
  const base = version === stable ? 'docs' : `docs/${version}`
  return { version, href: `/${base}/`, items: convertMenu(nav, base) }
})

writeFileSync(MENU, `${JSON.stringify(menu, null, 2)}\n`)
