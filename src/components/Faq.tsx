/**
 * Questions fréquentes (T7) : accordéon natif <details>, accessible au clavier et sans JavaScript ;
 * questions en H3 dans le résumé (contenu autorisé par HTML), réponses présentes dans le HTML. Partagé par les Collections et les pages familles.
 */
export function Faq({
  id,
  title,
  items,
}: {
  id: string
  title: string
  items: readonly { question: string; answer: string }[]
}) {
  if (items.length === 0) return null
  return (
    <section aria-labelledby={id} className="mt-64 max-w-reading">
      <h2 id={id} className="text-28 font-semibold">
        {title}
      </h2>
      <div className="mt-16 divide-y divide-border border-y border-border">
        {items.map((item, index) => (
          <details key={`${item.question}-${index}`} className="group py-16">
            <summary className="flex list-none items-center justify-between gap-16 text-17 font-medium [&::-webkit-details-marker]:hidden">
              {/* Titre de niveau 3 sous le H2 de la FAQ (hiérarchie des contenus approuvés), même rendu. */}
              <h3>{item.question}</h3>
              <span aria-hidden="true" className="text-muted group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-8 whitespace-pre-line text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
