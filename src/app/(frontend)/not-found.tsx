import Link from 'next/link'

import { Container } from '@/components/Container'
import { paths } from '@/lib/urls'

/** Page introuvable : retour vers les entrées principales, sans contenu inventé. */
export default function NotFound() {
  return (
    <Container width="standard" className="py-96">
      <h1 className="text-40 font-semibold">Page introuvable</h1>
      <p className="mt-12 text-muted">Cette page n’existe pas ou n’est plus publiée.</p>
      <ul className="mt-24 flex flex-wrap gap-16">
        <li>
          <Link href={paths.catalogue()} className="underline">
            Catalogue
          </Link>
        </li>
        <li>
          <Link href={paths.quote()} className="underline">
            Demande de devis
          </Link>
        </li>
      </ul>
    </Container>
  )
}
