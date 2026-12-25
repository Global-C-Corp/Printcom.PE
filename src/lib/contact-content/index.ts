/**
 * Page Contact (`/contact`) — Contact V1 du propriétaire (25/12/2026, `docs/contact/contact-v1.md`) :
 * Architecture V1, Editorial V1 et Technical SEO V1. Textes recopiés à l'identique (test de
 * correspondance exacte, `content.test.ts`) ; aucun texte n'est rédigé, reformulé ou complété ici ;
 * tout changement passe par Git et une preview.
 *
 * Option A (décision du 25/12/2026) : aucun formulaire ; le moteur de devis existant reste l'unique
 * formulaire commercial. Rôles des adresses (Décisions fonctionnelles) : `sales@printcom.ma` pour les
 * demandes commerciales, devis et projets Print & Expo ; `contact@printcom.ma` pour les informations
 * générales et demandes administratives. Aucun téléphone, adresse, horaire, numéro WhatsApp ni réseau
 * social. Délivrabilité des deux adresses à vérifier avant le lancement.
 */

import { paths } from '../urls.ts'

type Channel = {
  title: string
  paragraphs: readonly string[]
  email: string
  cta: string
}

export const CONTACT = {
  seo: {
    title: 'Contactez Printcom | Impression & Expo au Maroc',
    description:
      "Contactez Printcom pour vos demandes de devis, projets d'impression professionnelle et stands d'exposition au Maroc.",
    canonical: 'https://printcom.ma/contact',
    ogTitle: 'Contactez Printcom — Parlons de vos besoins.',
    ogDescription:
      "Retrouvez le contact adapté à vos demandes commerciales, projets d'impression et événements professionnels.",
  },
  /** 01. Contact Hero : introduction textuelle. */
  hero: {
    eyebrow: 'CONTACTEZ PRINTCOM',
    title: 'Parlons de vos besoins.',
    intro:
      "Un projet d'impression, un événement professionnel ou une question ? Retrouvez le contact adapté à votre demande.",
  },
  /** 02. Contact Channels : grille 2 × 1, une colonne sur mobile. */
  channels: {
    title: 'Le bon interlocuteur pour votre demande.',
    items: [
      {
        title: 'Demandes commerciales',
        paragraphs: [
          "Vous souhaitez obtenir des informations sur nos produits, préparer un projet d'impression ou organiser votre prochain espace d'exposition ?",
          'Adressez votre demande à notre équipe commerciale.',
        ],
        email: 'sales@printcom.ma',
        cta: 'Contacter le service commercial',
      },
      {
        title: 'Contact général',
        paragraphs: [
          "Pour vos demandes d'informations générales, vos échanges administratifs ou toute autre question non commerciale, contactez-nous directement.",
        ],
        email: 'contact@printcom.ma',
        cta: 'Nous contacter',
      },
    ] satisfies readonly Channel[],
  },
  /** 03. Commercial Conversion : bloc CTA vers le devis unifié. */
  conversion: {
    title: 'Vous souhaitez obtenir un devis ?',
    text: 'Un besoin précis, plusieurs références ou un projet encore à définir ? Communiquez-nous les informations dont vous disposez.',
    primaryCta: 'Obtenir mon devis',
    signature: 'Simplifiez vos démarches. Pas vos exigences.',
  },
} as const

/** Destinations de l'Editorial V1 : courriel natif de chaque canal, devis unifié sans paramètre. */
export const mailto = (email: string): string => `mailto:${email}`
export const CONTACT_QUOTE = paths.quote()
