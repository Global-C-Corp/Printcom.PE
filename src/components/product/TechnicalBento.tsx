import { MediaImage } from '@/components/MediaImage'
import { bentoSpans, termPrecision, type TechnicalCard } from '@/lib/product/technical'

// Classes statiques (Tailwind) : largeurs calculées par bentoSpans, sans lien avec le contenu.
const LG = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' } as const
const MD = { 1: 'md:col-span-1', 2: 'md:col-span-2' } as const

/**
 * 3. Caractéristiques techniques (fiche V5.1) : grille Bento générée depuis les relations validées
 * du produit. Noms, variantes, conditions et descriptions rendus côté serveur, dans le HTML : une
 * condition (« selon modèle »…) est toujours affichée avec son terme. La couche visuelle
 * (largeurs, visuel de carte) reste indépendante du contenu. Aucune sélection, configuration,
 * compatibilité ni prix. Composition, visuels et animations définitifs : phase UI/UX.
 */
export function TechnicalBento({ cards }: { cards: TechnicalCard[] }) {
  if (cards.length === 0) return null
  const spans = bentoSpans(cards.length)
  return (
    <section aria-labelledby="caracteristiques" className="mt-64">
      <h2 id="caracteristiques" className="text-28 font-semibold">
        Caractéristiques techniques
      </h2>
      <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const visual = card.items.find((item) => item.image)?.image ?? null
          return (
            <li key={card.key} className={`${MD[spans[index].md]} ${LG[spans[index].lg]}`}>
              <article className="flex h-full flex-col gap-16 rounded-xl border border-border bg-surface p-16 md:p-24">
                {visual && (
                  <div className="relative h-160 overflow-hidden rounded-md bg-surface-alt md:h-200">
                    <MediaImage
                      image={visual}
                      fill
                      sizes="(min-width: 1069px) 520px, (min-width: 735px) 50vw, 100vw"
                    />
                  </div>
                )}
                <div>
                  <p className="text-12 uppercase tracking-wide text-muted">{card.kind}</p>
                  <h3 className="mt-4 text-21 font-semibold">{card.title}</h3>
                </div>
                <ul className="flex flex-col gap-12">
                  {card.items.map((item) => (
                    <li key={item.slug}>
                      <p className="text-17">
                        <span className="font-medium">{item.title}</span>
                        {termPrecision(item.details) && (
                          <span className="text-muted">{termPrecision(item.details)}</span>
                        )}
                      </p>
                      {item.description && (
                        <p className="mt-4 whitespace-pre-line text-14 text-muted">
                          {item.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
