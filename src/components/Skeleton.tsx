/** Attente de chargement : blocs neutres, annoncée aux lecteurs d'écran. */
export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-busy="true" className="flex flex-col gap-16">
      <p className="sr-only" role="status">
        Chargement…
      </p>
      <div className="h-40 w-2/3 animate-pulse rounded-sm bg-surface-alt" />
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-sm bg-surface-alt" />
      ))}
    </div>
  )
}
