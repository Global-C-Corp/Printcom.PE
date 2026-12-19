import Link from 'next/link'

/** Accès famille en tête du catalogue (T7) : nom et lien, rendus en HTML. */
export function CategoryLinks({ families, current }: { families: { title: string; href: string; slug: string }[]; current?: string }) {
  if (families.length === 0) return null
  return (
    <nav aria-label="Familles de produits">
      <ul className="flex flex-wrap gap-8">
        {families.map((family) => (
          <li key={family.slug}>
            <Link
              href={family.href}
              aria-current={family.slug === current ? 'page' : undefined}
              className="inline-flex min-h-44 items-center rounded-full border border-border px-16 text-14 hover:border-border-strong aria-[current=page]:border-action aria-[current=page]:bg-action aria-[current=page]:text-on-action"
            >
              {family.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
