import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { fr } from '@payloadcms/translations/languages/fr'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Campaigns } from './collections/Campaigns'
import { Categories } from './collections/Categories'
import { Finishes } from './collections/Finishes'
import { LegalPages } from './collections/LegalPages'
import { Materials } from './collections/Materials'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { QuoteRequests } from './collections/QuoteRequests'
import { Tags } from './collections/Tags'
import { Technologies } from './collections/Technologies'
import { Users } from './collections/Users'
import { Expertise } from './globals/Expertise'
import { env } from './lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: env.serverUrl,
  secret: env.payloadSecret,
  admin: {
    user: Users.slug,
    // Avatar intégré : aucune requête vers Gravatar (empreinte de l'email envoyée à un tiers, CSP).
    avatar: 'default',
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
  collections: [
    Categories,
    Products,
    Campaigns,
    QuoteRequests,
    Materials,
    Finishes,
    Technologies,
    Tags,
    LegalPages,
    Media,
    Users,
  ],
  globals: [Expertise],
  // Texte riche minimal (décision D4) : ni upload, ni blocs, ni HTML libre.
  editor: lexicalEditor({
    features: () => [
      ParagraphFeature(),
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
      BoldFeature(),
      ItalicFeature(),
      UnorderedListFeature(),
      OrderedListFeature(),
      LinkFeature({ enabledCollections: ['products', 'categories', 'campaigns'] }),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
    ],
  }),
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
