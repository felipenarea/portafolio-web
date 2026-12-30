import mdx from '@mdx-js/rollup'
import rehypeShiki from '@shikijs/rehype'
import extractToc from '@stefanprobst/rehype-extract-toc'
import extractTocExport from '@stefanprobst/rehype-extract-toc/mdx'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { createCssVariablesTheme, type ShikiTransformer } from 'shiki'
import { defineConfig } from 'vite'
import { reglas } from './code-grammar.ts'

// https://vite.dev/config/
// Pasa el lenguaje y el title="…" de cada bloque ``` al componente CodeBlock.
const codeLabels: ShikiTransformer = {
  pre(node) {
    node.properties['data-language'] = this.options.lang
    node.properties['data-title'] = this.options.meta?.__raw?.match(/title="([^"]*)"/)?.[1]
  },
}

// Los colores del código salen de las variables --shiki-* de index.css.
const shikiOptions = {
  theme: createCssVariablesTheme(),
  langs: [reglas, 'python' as const],
  transformers: [codeLabels],
}

export default defineConfig({
  // Lee los alias "@/…" de tsconfig.
  resolve: { tsconfigPaths: true },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    // MDX va primero: convierte los .mdx en componentes. remarkGfm agrega las tablas;
    // los otros ponen un id a cada subtítulo y exportan la lista para el índice.
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm], rehypePlugins: [[rehypeShiki, shikiOptions], rehypeSlug, extractToc, extractTocExport] }) },
    reactRouter(),
    tailwindcss(),
  ],
})
