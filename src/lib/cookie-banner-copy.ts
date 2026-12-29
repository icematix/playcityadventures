import type { Locale } from "@/lib/locales";

export type CookieBannerCopy = {
  title: string;
  body: string;
  accept: string;
  necessary: string;
  settings: string;
  policy: string;
};

export const COOKIE_BANNER_COPY: Record<Locale, CookieBannerCopy> = {
  nl: {
    title: "Cookies",
    body: "Noodzakelijke cookies houden de winkel, je taal en je mandje bij. Met jouw toestemming gebruiken we ook analysecookies van Google Analytics 4 om te zien hoe de winkel gebruikt wordt, en marketingcookies van Meta (Pixel en Conversions API) om te meten of onze advertenties werken. Je kan dit later altijd wijzigen via Cookie-instellingen.",
    accept: "Aanvaarden",
    necessary: "Enkel noodzakelijke",
    settings: "Cookie-instellingen",
    policy: "Cookiebeleid",
  },
  en: {
    title: "Cookies",
    body: "Necessary cookies keep the shop, your language and your cart working. With your consent we also use Google Analytics 4 cookies to understand how the shop is used, and Meta marketing cookies (Pixel and Conversions API) to measure whether our ads work. You can change this later at any time under Cookie settings.",
    accept: "Accept",
    necessary: "Necessary only",
    settings: "Cookie settings",
    policy: "Cookie policy",
  },
  fr: {
    title: "Cookies",
    body: "Les cookies nécessaires font fonctionner la boutique, la langue et le panier. Avec votre accord, nous utilisons aussi des cookies d’analyse Google Analytics 4 pour comprendre l’usage de la boutique, et des cookies marketing Meta (Pixel et API Conversions) pour mesurer si nos publicités fonctionnent. Vous pouvez modifier ce choix à tout moment via Paramètres des cookies.",
    accept: "Accepter",
    necessary: "Nécessaires uniquement",
    settings: "Paramètres des cookies",
    policy: "Politique relative aux cookies",
  },
  de: {
    title: "Cookies",
    body: "Notwendige Cookies halten den Shop, deine Sprache und den Warenkorb am Laufen. Mit deiner Einwilligung nutzen wir auch Analyse-Cookies von Google Analytics 4, um zu sehen, wie der Shop genutzt wird, und Marketing-Cookies von Meta (Pixel und Conversions API), um zu messen, ob unsere Anzeigen wirken. Du kannst das später jederzeit unter Cookie-Einstellungen ändern.",
    accept: "Akzeptieren",
    necessary: "Nur notwendige",
    settings: "Cookie-Einstellungen",
    policy: "Cookie-Richtlinie",
  },
  es: {
    title: "Cookies",
    body: "Las cookies necesarias mantienen en funcionamiento la tienda, tu idioma y tu cesta. Con tu consentimiento también usamos cookies analíticas de Google Analytics 4 y de marketing de Meta (Pixel y API de Conversiones). Puedes cambiar tu elección en cualquier momento en Configuración de cookies.",
    accept: "Aceptar",
    necessary: "Solo necesarias",
    settings: "Configuración de cookies",
    policy: "Política de cookies",
  },
  it: {
    title: "Cookie",
    body: "I cookie necessari fanno funzionare il negozio, la tua lingua e il carrello. Con il tuo consenso utilizziamo anche cookie analitici Google Analytics 4 e di marketing Meta (Pixel e API Conversioni). Puoi modificare la tua scelta in qualsiasi momento in Impostazioni cookie.",
    accept: "Accetta",
    necessary: "Solo necessari",
    settings: "Impostazioni cookie",
    policy: "Politica sui cookie",
  },
};
