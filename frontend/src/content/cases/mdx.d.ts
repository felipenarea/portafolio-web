// Le dice a TypeScript qué exporta cada .mdx, además del texto.
declare module '*.mdx' {
  export const meta: import('./types.ts').CaseMeta
  export const tableOfContents: import('../../components/PageIndex.tsx').IndexEntry[]
}
