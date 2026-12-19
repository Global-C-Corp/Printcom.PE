import type { SerializedLinkNode } from '@payloadcms/richtext-lexical'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { docPath } from '@/lib/urls'

/** Lien externe accepté : http(s), mailto, tel ou chemin du site. Sinon, texte simple. */
const safeUrl = (url: string | undefined): string | null =>
  url && (/^(https?:|mailto:|tel:)/i.test(url) || /^\/(?!\/)/.test(url)) ? url : null

/** Lien interne vers un document publié et peuplé ; un document non publié reste du texte. */
const internalHref = (node: SerializedLinkNode): string | null => {
  const doc = node.fields.doc as { relationTo?: string; value?: unknown } | null | undefined
  const value = doc?.value as { slug?: string } | number | string | undefined
  if (!doc?.relationTo || !value || typeof value !== 'object' || !value.slug) return null
  return docPath(doc.relationTo, value.slug)
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  link: ({ node, nodesToJSX }) => {
    const link = node as SerializedLinkNode
    const children = nodesToJSX({ nodes: link.children })
    if (link.fields.linkType === 'internal') {
      const href = internalHref(link)
      return href ? <Link href={href}>{children}</Link> : <span>{children}</span>
    }
    const href = safeUrl(link.fields.url)
    if (!href) return <span>{children}</span>
    return link.fields.newTab ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    )
  },
})

/** Texte riche Payload (Lexical), rendu serveur, liens internes résolus par src/lib/urls.ts. */
export function RichText({ data, className = '' }: { data: unknown; className?: string }) {
  if (!data || typeof data !== 'object') return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      converters={converters}
      className={`prose-pc ${className}`}
    />
  )
}
