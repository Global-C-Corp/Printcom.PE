import Script from 'next/script'

import { liveFeaturesEnabled } from '@/lib/launch'

/**
 * Décision C : Vercel Web Analytics et Speed Insights, scripts natifs servis par Vercel sous
 * /_vercel (aucun paquet npm, aucun cookie tiers, aucune donnée personnelle). Absents en local.
 * En production, actifs seulement après le lancement (src/lib/launch.ts) et la validation légale.
 *
 * Décision D : origine du lead (page d'arrivée et domaine d'origine), notée une fois par session
 * d'onglet, jointe uniquement à une demande de devis envoyée (QuoteForm).
 */
export function Analytics() {
  if (!liveFeaturesEnabled()) return null
  return (
    <>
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
