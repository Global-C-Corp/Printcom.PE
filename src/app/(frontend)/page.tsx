import { Container } from '@/components/Container'

/**
 * Shell technique (CDC T6) : le contenu de la homepage est suspendu jusqu'à la fin du projet.
 * Page statique, aucune lecture base de données.
 */
export default function HomePage() {
  return (
    <Container width="standard" className="py-96">
      <h1 className="text-40 font-semibold">Printcom</h1>
      <p className="mt-12 text-muted">Fondation technique en cours de construction.</p>
    </Container>
  )
}
