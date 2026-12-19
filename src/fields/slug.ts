import { ValidationError, type TextField } from 'payload'

import { canPublish } from '../lib/access'
import { SLUG_PATTERN, slugify } from '../lib/slugify'

type SlugOptions = {
  /** Slugs interdits dans cette collection (ex. « goodies », réservé à la famille Goodies). */
  reserved?: string[]
}

/**
 * Slug ASCII unique dans sa collection : clé stable entre environnements et base de l'URL canonique.
 * Vide : généré depuis le titre. Saisi : normalisé (minuscules, sans accents, tirets).
 * Après publication, seul un administrateur peut le modifier (une URL publiée exige une redirection).
 */
export const slugField = ({ reserved = [] }: SlugOptions = {}): TextField => ({
  name: 'slug',
  label: 'Slug (adresse web)',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description:
      'Partie de l’adresse web. Laisser vide : généré depuis le titre. Ne pas modifier après publication sans redirection.',
  },
  access: {
    update: ({ req, doc }) => canPublish(req.user) || doc?._status !== 'published',
  },
  hooks: {
    beforeValidate: [
      ({ value, data, collection, req }) => {
        const slug = slugify(value || data?.title)
        if (reserved.includes(slug)) {
          throw new ValidationError({
            collection: collection?.slug,
            errors: [{ path: 'slug', message: `Le slug « ${slug} » est réservé.` }],
            req,
          })
        }
        return slug || value
      },
    ],
  },
  validate: (value: unknown) =>
    (typeof value === 'string' && SLUG_PATTERN.test(value)) ||
    'Format attendu : minuscules, chiffres et tirets (ex. cartes-de-visite).',
})
