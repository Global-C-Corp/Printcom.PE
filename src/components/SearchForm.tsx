import Form from 'next/form'

/** Recherche simple (T7) : formulaire GET vers le catalogue, sans JavaScript requis. */
export function SearchForm({ id, defaultValue = '' }: { id: string; defaultValue?: string }) {
  return (
    <Form action="/catalogue" role="search" className="flex w-full items-center gap-8">
      <label htmlFor={id} className="sr-only">
        Rechercher un produit
      </label>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        maxLength={80}
        placeholder="Rechercher un produit"
        className="h-40 w-full min-w-0 rounded-full border border-border-strong bg-surface px-16 text-14 placeholder:text-muted"
      />
      <button type="submit" className="h-40 shrink-0 rounded-full border border-border-strong px-16 text-14 hover:bg-surface-alt">
        Rechercher
      </button>
    </Form>
  )
}
