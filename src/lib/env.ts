/**
 * Variables d'environnement serveur, validées au démarrage.
 * Ne jamais importer ce fichier dans un composant client.
 * Liste et rôle de chaque variable : .env.example et README.md.
 */

const required = (name: string): string => {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Variable d'environnement manquante : ${name} (voir .env.example)`)
  }
  return value
}

const toOrigin = (value: string, name: string): string => {
  try {
    return new URL(value).origin
  } catch {
    throw new Error(`Variable d'environnement invalide : ${name} doit être une URL absolue`)
  }
}

const isVercel = Boolean(process.env.VERCEL)
const isVercelPreview = process.env.VERCEL_ENV === 'preview'

/**
 * Les migrations (script `pnpm migrate`) utilisent la connexion directe Neon.
 * Le site utilise la connexion poolée.
 */
const databaseUrl =
  process.env.PAYLOAD_DB_DIRECT === '1' && process.env.DATABASE_URL_UNPOOLED
    ? process.env.DATABASE_URL_UNPOOLED
    : required('DATABASE_URL')

const payloadSecret = required('PAYLOAD_SECRET')
if (payloadSecret.length < 32) {
  throw new Error('PAYLOAD_SECRET doit contenir au moins 32 caractères aléatoires')
}

/**
 * URL publique du site. En preview Vercel, SITE_URL peut rester vide :
 * l'URL est déduite de VERCEL_BRANCH_URL / VERCEL_URL (fournies par Vercel).
 */
const previewOrigins = isVercelPreview
  ? [process.env.VERCEL_BRANCH_URL, process.env.VERCEL_URL]
      .filter((host): host is string => Boolean(host))
      .map((host) => `https://${host}`)
  : []

const configuredSiteUrl = process.env.SITE_URL
  ? toOrigin(process.env.SITE_URL, 'SITE_URL')
  : undefined

const siteUrl = configuredSiteUrl ?? previewOrigins[0] ?? required('SITE_URL')

/** Sur Vercel, le disque est éphémère : le stockage Blob est obligatoire. */
const blobToken = isVercel ? required('BLOB_READ_WRITE_TOKEN') : process.env.BLOB_READ_WRITE_TOKEN

export const env = {
  databaseUrl,
  payloadSecret,
  siteUrl,
  /**
   * URL serveur Payload : uniquement si SITE_URL est fixée (local, production).
   * En preview, URLs relatives : l'admin marche sur l'URL de branche comme de déploiement.
   */
  serverUrl: configuredSiteUrl,
  /** Origines autorisées pour CORS et CSRF (cookies d'authentification). */
  allowedOrigins: Array.from(new Set([siteUrl, ...previewOrigins])),
  blobToken,
} as const
