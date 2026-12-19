import Link from 'next/link'

/** Pagination serveur (T7) : liens réels, état courant annoncé, filtres conservés. */
export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number
  totalPages: number
  hrefFor: (page: number) => string
}) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  )
  const item = 'inline-flex min-h-44 min-w-44 items-center justify-center rounded-sm px-12 text-14'
  return (
    <nav aria-label="Pagination" className="mt-48">
      <ul className="flex flex-wrap items-center justify-center gap-4">
        {page > 1 && (
          <li>
            <Link href={hrefFor(page - 1)} className={`${item} hover:bg-surface-alt`}>
              Précédent
            </Link>
          </li>
        )}
        {pages.map((p, index) => (
          <li key={p} className="flex items-center gap-4">
            {index > 0 && p - pages[index - 1] > 1 && <span aria-hidden="true">…</span>}
            {p === page ? (
              <span aria-current="page" className={`${item} bg-action text-on-action`}>
                <span className="sr-only">Page </span>
                {p}
              </span>
            ) : (
              <Link href={hrefFor(p)} className={`${item} hover:bg-surface-alt`}>
                <span className="sr-only">Page </span>
                {p}
              </Link>
            )}
          </li>
        ))}
        {page < totalPages && (
          <li>
            <Link href={hrefFor(page + 1)} className={`${item} hover:bg-surface-alt`}>
              Suivant
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}
