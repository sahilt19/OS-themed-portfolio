import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { postsMeta, SITE_URL, SHARE_IMAGE } from './src/blog/postsMeta.js'

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Writes dist/blog/<slug>.html for each post: the normal app, but with that post's
// title and description, so link previews (LinkedIn, iMessage, Slack) show the post.
function blogSharePages() {
  return {
    name: 'blog-share-pages',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist')
      const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
      for (const post of postsMeta) {
        const title = escapeHtml(`${post.title} | Sahil Thakare`)
        const description = escapeHtml(post.description)
        const url = `${SITE_URL}/blog/${post.slug}`
        const meta = `<!-- share-meta:start -->
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${SITE_URL}${SHARE_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  <!-- share-meta:end -->`
        const page = html.replace(/<!-- share-meta:start -->[\s\S]*?<!-- share-meta:end -->/, meta)
        if (page === html) throw new Error('share-meta markers missing from index.html')
        // Served at /blog/<slug> by Vercel's cleanUrls (see vercel.json).
        fs.mkdirSync(path.join(dist, 'blog'), { recursive: true })
        fs.writeFileSync(path.join(dist, 'blog', `${post.slug}.html`), page)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogSharePages()],
})
