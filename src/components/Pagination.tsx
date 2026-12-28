/**
 * Pagination serveur (T7) : liens réels, état courant annoncé, filtres conservés.
 *
 * Liens HTML natifs (navigation complète), pas `next/link` : `/catalogue?page=n` est réécrit par le
 * proxy vers la route interne du catalogue. Le routeur client de Next.js suppose qu'une réécriture ne
 * dépend pas des paramètres d'URL et réafficherait la page statique `/catalogue` déjà chargée.
 */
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
            <a href={hrefFor(page - 1)} className={`${item} hover:bg-surface-alt`}>
              Précédent
            </a>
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
              <a href={hrefFor(p)} className={`${item} hover:bg-surface-alt`}>
                <span className="sr-only">Page </span>
                {p}
              </a>
            )}
          </li>
        ))}
        {page < totalPages && (
          <li>
            <a href={hrefFor(page + 1)} className={`${item} hover:bg-surface-alt`}>
              Suivant
            </a>
          </li>
        )}
      </ul>
    </nav>
  )
}
