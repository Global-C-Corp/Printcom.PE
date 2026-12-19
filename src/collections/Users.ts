import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrSelf, isStaff } from '../lib/access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    group: 'Administration',
    useAsTitle: 'email',
    defaultColumns: ['email', 'role', 'updatedAt'],
  },
  auth: {
    // Protection par compte, en complément du rate limiting Vercel WAF par IP.
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
    },
  },
  access: {
    // Aucune inscription publique. Le premier compte est créé via /admin (écran de premier accès).
    admin: isStaff,
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // Le tout premier compte créé devient administrateur.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
  },
  fields: [
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Administrateur', value: 'admin' },
        { label: 'Éditeur', value: 'editor' },
      ],
      // Seul un administrateur peut attribuer un rôle (empêche l'auto-promotion).
      access: {
        create: isAdmin,
        update: isAdmin,
      },
      admin: {
        description: 'Administrateur : gère les comptes. Éditeur : gère les contenus.',
      },
    },
  ],
}
