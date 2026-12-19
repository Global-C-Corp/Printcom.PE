import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { fr } from '@payloadcms/translations/languages/fr'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { env } from './lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: env.serverUrl,
  secret: env.payloadSecret,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — Printcom',
    },
  },
  i18n: {
    supportedLanguages: { fr },
    fallbackLanguage: 'fr',
  },
  collections: [Users, Media],
  db: postgresAdapter({
    pool: {
      connectionString: env.databaseUrl,
    },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  // Surface inutilisée : désactivée.
  graphQL: {
    disable: true,
  },
  // Cookies d'authentification acceptés uniquement depuis les origines du site.
  cors: env.allowedOrigins,
  csrf: env.allowedOrigins,
  sharp,
  telemetry: false,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  plugins: [
    vercelBlobStorage({
      // Sans jeton (développement local uniquement) : stockage disque local.
      enabled: Boolean(env.blobToken),
      // Schéma identique avec ou sans jeton : les migrations générées en local valent en ligne.
      alwaysInsertFields: true,
      token: env.blobToken,
      collections: {
        // Médias publics : URL directe Blob/CDN, sans passer par le serveur.
        media: { disablePayloadAccessControl: true },
      },
      // Contourne la limite de 4,5 Mo des fonctions Vercel : envoi direct navigateur → Blob.
      clientUploads: true,
    }),
  ],
})
