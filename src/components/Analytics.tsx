import Script from 'next/script'

import { liveFeaturesEnabled } from '@/lib/launch'

/** Conteneur GTM unique du site (GA4 configuré dans GTM, aucune balise GA4 directe). Identifiant public. */
const GTM_ID = 'GTM-KSGKGPB6'

/**
 * GTM autorisé : production (après le lancement, voir plus bas) ; previews seulement pendant une session
 * Tag Assistant (adresse ouverte avec `gtm_debug`), pour valider sans polluer les statistiques ; jamais
 * en local. L'admin Payload a sa propre mise en page : GTM n'y est jamais chargé.
 */
const gtmMode = process.env.VERCEL_ENV === 'production' ? 'on' : process.env.VERCEL_ENV === 'preview' ? 'debug' : 'off'

/**
 * Consent Mode v2, mode Basic : consentements refusés par défaut (publicité toujours refusée), puis GTM
 * chargé seulement si le visiteur a accepté (choix gardé dans le navigateur) ou quand il accepte
 * (src/lib/analytics.ts). Placé en tête de <body> : exécuté pendant la lecture du HTML, avant tout
 * événement de la page.
 */
const consentInit = `(function(w,d){w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments)};
w.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
var mode=${JSON.stringify(gtmMode)},ok=mode==='on';
if(mode==='debug'){try{if(/[?&]gtm_debug=/.test(location.search))sessionStorage.setItem('pc-gtm-debug','1');ok=sessionStorage.getItem('pc-gtm-debug')==='1'}catch(e){}}
w.__pcGtm=function(){if(!ok||w.__pcGtmOn)return;w.__pcGtmOn=1;w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(s)};
var c=null;try{c=localStorage.getItem('pc-consent')}catch(e){}
if(c==='granted'){w.gtag('consent','update',{analytics_storage:'granted'});w.__pcGtm()}})(window,document);`

/**
 * Mesure, active en local, sur les previews et en production après le lancement (src/lib/launch.ts)
 * et la validation légale :
 * - GA4 par GTM, avec consentement (ci-dessus) ;
 * - décision C : Vercel Web Analytics et Speed Insights, scripts natifs servis par Vercel sous /_vercel
 *   (aucun paquet npm, aucun cookie, aucune donnée personnelle), absents en local ;
 * - décision D : origine du lead (page d'arrivée et domaine d'origine), notée une fois par session
 *   d'onglet, jointe uniquement à une demande de devis envoyée (QuoteForm).
 */
export function Analytics() {
  if (!liveFeaturesEnabled()) return null
  return (
    <>
      <script id="consent-init" dangerouslySetInnerHTML={{ __html: consentInit }} />
      <Script id="lead-origin" strategy="afterInteractive">
        {`try{if(!sessionStorage.getItem('pc-origin')){var h='';try{h=document.referrer?new URL(document.referrer).hostname:''}catch(e){}if(h===location.hostname)h='';sessionStorage.setItem('pc-origin',JSON.stringify({entryPage:location.pathname,referrerHost:h}))}}catch(e){}`}
      </Script>
      {process.env.VERCEL && (
        <>
          <Script id="vercel-queues" strategy="afterInteractive">
            {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)};`}
          </Script>
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          <Script src="/_vercel/speed-insights/script.js" strategy="afterInteractive" />
        </>
      )}
    </>
  )
}
