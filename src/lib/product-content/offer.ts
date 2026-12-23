/**
 * Section 04 des 92 fiches produits V5.1 : Shared Commercial Offer (CDC MOD-002.A.R2), texte
 * approuvé par le propriétaire le 23/12/2026, recopié sans modification. Indépendant du Brand Value
 * des pages familles, qui reste inchangé.
 */
export const COMMERCIAL_OFFER = {
  title: 'Simplifiez vos achats d’impression. Pas vos exigences.',
  intro:
    'Retrouvez les supports imprimés dont votre entreprise a besoin, regroupez vos demandes et appuyez-vous sur notre expertise pour concrétiser vos projets.',
  points: [
    'Vos besoins, réunis dans une seule demande.',
    'Vos exigences, au centre de nos échanges.',
    'Notre expertise, pour vous accompagner.',
  ],
  /** CTA principal : parcours de devis existant, produit présélectionné. */
  cta: 'Obtenir mon devis',
  /** CTA secondaire : courriel commercial, sans formulaire ni mesure. */
  email: {
    question: 'Vous avez déjà vos références ?',
    label: 'Envoyer ma demande par e-mail',
    href: 'mailto:sales@printcom.ma',
  },
} as const
