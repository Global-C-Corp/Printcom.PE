/**
 * Shell technique (CDC T6) : le contenu de la homepage est suspendu jusqu'à la fin du projet.
 * Page statique, aucune lecture base de données.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-6">
      <h1 className="text-3xl font-semibold">Printcom</h1>
      <p className="mt-3 text-neutral-600">Fondation technique en cours de construction.</p>
    </main>
  )
}
