import type { Locale } from "@/lib/locales";
import type { Placement } from "@/lib/places";

/** Images a partner can download or link to. All digital: nothing here is meant for print. */
export const KIT_ASSETS = ["email-banner", "website-banner", "social-post", "social-story", "qr-card"] as const;
export type KitAsset = (typeof KIT_ASSETS)[number];

export function isKitAsset(value: string | null): value is KitAsset {
  return (KIT_ASSETS as readonly string[]).includes(value ?? "");
}

export const ASSET_SIZE: Record<KitAsset, { width: number; height: number }> = {
  "email-banner": { width: 1200, height: 400 },
  "website-banner": { width: 1200, height: 630 },
  "social-post": { width: 1080, height: 1080 },
  "social-story": { width: 1080, height: 1920 },
  "qr-card": { width: 1080, height: 1350 },
};

/** Each image carries a QR code and link for its own channel, so the dashboard shows where guests come from. */
export const ASSET_PLACEMENT: Record<KitAsset, Placement> = {
  "email-banner": "confirmation",
  "website-banner": "website",
  "social-post": "social",
  "social-story": "social",
  "qr-card": "welcome-guide",
};

/** Ready-made texts, each with the link of its own channel. */
export const KIT_TEXTS = ["pre-arrival", "messaging", "website", "social"] as const;
export type KitText = (typeof KIT_TEXTS)[number];

export const TEXT_PLACEMENT: Record<KitText, Placement> = {
  "pre-arrival": "pre-arrival",
  messaging: "messaging",
  website: "website",
  social: "social",
};

type KitCopy = {
  /** Shown on the images. */
  eyebrow: string;
  headline: string;
  sub: string;
  facts: string;
  scan: string;
  cta: string;
  /** Dashboard labels. */
  asset: Record<KitAsset, { name: string; use: string }>;
  text: Record<KitText, { name: string; use: string; body: string }>;
};

/** {venue}, {city} and {link} are filled in per partner and channel. */
export const KIT: Record<Locale, KitCopy> = {
  nl: {
    eyebrow: "Aanbevolen door {venue}",
    headline: "Elke stad heeft een geheim.",
    sub: "Ontdek de stad met een zelfgeleid stadsspel: een speurtocht voor kinderen of een detectivezaak voor volwassenen.",
    facts: "Zonder gids · In je eigen tempo · Vanaf € 9,95",
    scan: "Scan en speel",
    cta: "Bekijk de spellen",
    asset: {
      "email-banner": { name: "E-mailbanner", use: "Bovenaan of onderaan je bevestigingsmail. Breedte 600 pixels." },
      "website-banner": { name: "Websitebanner", use: "Op je website, bij ‘Tips voor je verblijf’ of als nieuwsbericht." },
      "social-post": { name: "Social-mediapost", use: "Vierkant, voor Instagram en Facebook." },
      "social-story": { name: "Story", use: "Staand, voor Instagram, Facebook en WhatsApp-status." },
      "qr-card": { name: "QR-kaart", use: "In je digitale gastenmap, op een tablet of welkomstscherm." },
    },
    text: {
      "pre-arrival": {
        name: "Mail vóór aankomst",
        use: "Plak in de mail die je gasten een paar dagen voor aankomst krijgen.",
        body: "Op zoek naar iets leuks tijdens jullie verblijf? Wij raden City Adventures aan: zelfgeleide stadsspellen die je in je eigen tempo speelt. Kinderen gaan op speurtocht, volwassenen lossen een detectivezaak op, met de stad als speelbord. Je hebt geen gids of ticket nodig: je opent het spel op je gsm of drukt het af. Bekijk de spellen: {link}",
      },
      messaging: {
        name: "WhatsApp of sms",
        use: "Kort bericht voor gasten die je via WhatsApp of sms bereikt.",
        body: "Hallo! Tip voor jullie verblijf: een zelfgeleid stadsspel van City Adventures, voor kinderen of volwassenen. Spelen kan meteen op je gsm: {link}",
      },
      website: {
        name: "Tekst voor je website",
        use: "Bij je tips, je FAQ of op een pagina ‘Ontdek de omgeving’.",
        body: "Ontdek de stad als een echte speurneus. Samen met City Adventures bieden we onze gasten zelfgeleide stadsspellen aan: een speurtocht voor kinderen of een detectivezaak voor volwassenen. Je speelt in je eigen tempo, zonder gids, op je gsm of op papier. Bekijk de spellen: {link}",
      },
      social: {
        name: "Bijschrift voor social media",
        use: "Bij de post of story. Zet de link in je bio of in een linksticker.",
        body: "Elke stad heeft een geheim. 🗺️ Onze gasten ontdekken het met een stadsspel van City Adventures: een speurtocht voor kinderen of een detectivezaak voor volwassenen. Zonder gids, in je eigen tempo. Link: {link} #cityadventures #stadsspel #citytrip",
      },
    },
  },
  en: {
    eyebrow: "Recommended by {venue}",
    headline: "Every city has a secret.",
    sub: "Explore the city with a self-guided city game: a treasure hunt for children or a detective case for adults.",
    facts: "No guide · At your own pace · From €9.95",
    scan: "Scan and play",
    cta: "See the games",
    asset: {
      "email-banner": { name: "Email banner", use: "At the top or bottom of your booking confirmation. 600 pixels wide." },
      "website-banner": { name: "Website banner", use: "On your website, with your local tips or as a news item." },
      "social-post": { name: "Social media post", use: "Square, for Instagram and Facebook." },
      "social-story": { name: "Story", use: "Portrait, for Instagram, Facebook and WhatsApp status." },
      "qr-card": { name: "QR card", use: "In your digital guest guide, on a tablet or a welcome screen." },
    },
    text: {
      "pre-arrival": {
        name: "Pre-arrival email",
        use: "Paste into the email your guests get a few days before arrival.",
        body: "Looking for something fun during your stay? We recommend City Adventures: self-guided city games you play at your own pace. Children go on a treasure hunt, adults solve a detective case, with the city as the game board. No guide or ticket needed: open the game on your phone or print it. See the games: {link}",
      },
      messaging: {
        name: "WhatsApp or text message",
        use: "Short message for guests you reach on WhatsApp or by text.",
        body: "Hi! A tip for your stay: a self-guided city game from City Adventures, for children or adults. You can play right away on your phone: {link}",
      },
      website: {
        name: "Text for your website",
        use: "With your tips, your FAQ or on an ‘Explore the area’ page.",
        body: "Explore the city like a real detective. Together with City Adventures we offer our guests self-guided city games: a treasure hunt for children or a detective case for adults. Play at your own pace, without a guide, on your phone or on paper. See the games: {link}",
      },
      social: {
        name: "Social media caption",
        use: "With the post or story. Put the link in your bio or a link sticker.",
        body: "Every city has a secret. 🗺️ Our guests discover it with a City Adventures game: a treasure hunt for children or a detective case for adults. No guide, at your own pace. Link: {link} #cityadventures #citygame #citytrip",
      },
    },
  },
  fr: {
    eyebrow: "Recommandé par {venue}",
    headline: "Chaque ville a un secret.",
    sub: "Découvrez la ville avec un jeu de piste autonome : une chasse au trésor pour les enfants ou une enquête pour les adultes.",
    facts: "Sans guide · À votre rythme · Dès 9,95 €",
    scan: "Scannez et jouez",
    cta: "Voir les jeux",
    asset: {
      "email-banner": { name: "Bandeau e-mail", use: "En haut ou en bas de votre confirmation de réservation. 600 pixels de large." },
      "website-banner": { name: "Bannière de site", use: "Sur votre site, avec vos conseils locaux ou en actualité." },
      "social-post": { name: "Publication réseaux sociaux", use: "Carrée, pour Instagram et Facebook." },
      "social-story": { name: "Story", use: "Verticale, pour Instagram, Facebook et le statut WhatsApp." },
      "qr-card": { name: "Carte QR", use: "Dans votre livret d’accueil numérique, sur une tablette ou un écran d’accueil." },
    },
    text: {
      "pre-arrival": {
        name: "E-mail avant l’arrivée",
        use: "À coller dans l’e-mail que vos hôtes reçoivent quelques jours avant leur arrivée.",
        body: "Envie d’une activité originale pendant votre séjour ? Nous vous conseillons City Adventures : des jeux de piste autonomes à faire à votre rythme. Les enfants partent à la chasse au trésor, les adultes résolvent une enquête, avec la ville comme plateau de jeu. Pas besoin de guide ni de billet : ouvrez le jeu sur votre téléphone ou imprimez-le. Voir les jeux : {link}",
      },
      messaging: {
        name: "WhatsApp ou SMS",
        use: "Message court pour les hôtes que vous contactez par WhatsApp ou SMS.",
        body: "Bonjour ! Une idée pour votre séjour : un jeu de piste autonome City Adventures, pour enfants ou adultes. À jouer tout de suite sur votre téléphone : {link}",
      },
      website: {
        name: "Texte pour votre site",
        use: "Avec vos conseils, votre FAQ ou sur une page « Découvrir les environs ».",
        body: "Découvrez la ville comme un vrai détective. Avec City Adventures, nous proposons à nos hôtes des jeux de piste autonomes : une chasse au trésor pour les enfants ou une enquête pour les adultes. À votre rythme, sans guide, sur votre téléphone ou sur papier. Voir les jeux : {link}",
      },
      social: {
        name: "Légende réseaux sociaux",
        use: "Avec la publication ou la story. Mettez le lien dans votre bio ou un sticker lien.",
        body: "Chaque ville a un secret. 🗺️ Nos hôtes le découvrent avec un jeu City Adventures : une chasse au trésor pour les enfants ou une enquête pour les adultes. Sans guide, à votre rythme. Lien : {link} #cityadventures #jeudepiste #citytrip",
      },
    },
  },
  de: {
    eyebrow: "Empfohlen von {venue}",
    headline: "Jede Stadt hat ein Geheimnis.",
    sub: "Entdeckt die Stadt mit einem selbstgeführten Stadtspiel: eine Schatzsuche für Kinder oder ein Kriminalfall für Erwachsene.",
    facts: "Ohne Führung · Im eigenen Tempo · Ab 9,95 €",
    scan: "Scannen und spielen",
    cta: "Spiele ansehen",
    asset: {
      "email-banner": { name: "E-Mail-Banner", use: "Oben oder unten in deiner Buchungsbestätigung. 600 Pixel breit." },
      "website-banner": { name: "Website-Banner", use: "Auf deiner Website, bei deinen Tipps oder als Neuigkeit." },
      "social-post": { name: "Social-Media-Post", use: "Quadratisch, für Instagram und Facebook." },
      "social-story": { name: "Story", use: "Hochformat, für Instagram, Facebook und WhatsApp-Status." },
      "qr-card": { name: "QR-Karte", use: "In deiner digitalen Gästemappe, auf einem Tablet oder Begrüßungsbildschirm." },
    },
    text: {
      "pre-arrival": {
        name: "Mail vor der Anreise",
        use: "In die Mail einfügen, die deine Gäste ein paar Tage vor der Anreise bekommen.",
        body: "Auf der Suche nach etwas Besonderem während eures Aufenthalts? Wir empfehlen City Adventures: selbstgeführte Stadtspiele, die ihr in eurem eigenen Tempo spielt. Kinder gehen auf Schatzsuche, Erwachsene lösen einen Kriminalfall, mit der Stadt als Spielbrett. Ihr braucht keine Führung und kein Ticket: Öffnet das Spiel auf dem Handy oder druckt es aus. Zu den Spielen: {link}",
      },
      messaging: {
        name: "WhatsApp oder SMS",
        use: "Kurze Nachricht für Gäste, die du per WhatsApp oder SMS erreichst.",
        body: "Hallo! Ein Tipp für euren Aufenthalt: ein selbstgeführtes Stadtspiel von City Adventures, für Kinder oder Erwachsene. Sofort auf dem Handy spielbar: {link}",
      },
      website: {
        name: "Text für deine Website",
        use: "Bei deinen Tipps, in den FAQ oder auf einer Seite ‚Umgebung entdecken‘.",
        body: "Entdeckt die Stadt wie echte Detektive. Zusammen mit City Adventures bieten wir unseren Gästen selbstgeführte Stadtspiele an: eine Schatzsuche für Kinder oder einen Kriminalfall für Erwachsene. Im eigenen Tempo, ohne Führung, auf dem Handy oder auf Papier. Zu den Spielen: {link}",
      },
      social: {
        name: "Bildunterschrift für Social Media",
        use: "Zum Post oder zur Story. Den Link in die Bio oder einen Link-Sticker setzen.",
        body: "Jede Stadt hat ein Geheimnis. 🗺️ Unsere Gäste entdecken es mit einem Spiel von City Adventures: eine Schatzsuche für Kinder oder ein Kriminalfall für Erwachsene. Ohne Führung, im eigenen Tempo. Link: {link} #cityadventures #stadtspiel #städtereise",
      },
    },
  },
  es: {
    eyebrow: "Recomendado por {venue}",
    headline: "Cada ciudad guarda un secreto.",
    sub: "Explora la ciudad con un juego urbano autoguiado: una búsqueda del tesoro para niños o un caso de detectives para adultos.",
    facts: "Sin guía · A tu ritmo · Desde €9,95",
    scan: "Escanea y juega",
    cta: "Ver los juegos",
    asset: {
      "email-banner": { name: "Banner de correo", use: "Arriba o abajo de tu correo de confirmación. 600 píxeles de ancho." },
      "website-banner": { name: "Banner web", use: "En tu sitio web, con tus recomendaciones locales o como noticia." },
      "social-post": { name: "Publicación social", use: "Cuadrada, para Instagram y Facebook." },
      "social-story": { name: "Story", use: "Vertical, para Instagram, Facebook y estado de WhatsApp." },
      "qr-card": { name: "Tarjeta QR", use: "En tu guía digital de huéspedes, en una tablet o pantalla de bienvenida." },
    },
    text: {
      "pre-arrival": {
        name: "Correo previo a la llegada",
        use: "Pégalo en el correo que reciben tus huéspedes unos días antes de llegar.",
        body: "¿Buscas algo divertido durante tu estancia? Te recomendamos City Adventures: juegos urbanos autoguiados a tu ritmo. Los niños hacen una búsqueda del tesoro y los adultos resuelven un caso de detectives con la ciudad como tablero. Sin guía ni entradas: abre el juego en el móvil o imprímelo. Ver los juegos: {link}",
      },
      messaging: {
        name: "WhatsApp o SMS",
        use: "Mensaje corto para huéspedes con los que contactas por WhatsApp o SMS.",
        body: "¡Hola! Una idea para tu estancia: un juego urbano autoguiado de City Adventures, para niños o adultos. Puedes jugar al instante en tu móvil: {link}",
      },
      website: {
        name: "Texto para tu web",
        use: "Con tus recomendaciones, FAQ o en una página de ‘Qué hacer’.",
        body: "Explora la ciudad como un auténtico detective. Junto con City Adventures ofrecemos a nuestros huéspedes juegos urbanos autoguiados: búsqueda del tesoro para niños o caso de detectives para adultos. A tu ritmo, sin guía, en papel o móvil. Ver los juegos: {link}",
      },
      social: {
        name: "Texto para redes sociales",
        use: "Para acompañar la publicación o story. Pon el enlace en tu bio o sticker.",
        body: "Cada ciudad guarda un secreto. 🗺️ Nuestros huéspedes lo descubren con City Adventures: búsqueda del tesoro para niños o caso de detectives para adultos. Sin guía, a tu ritmo. Enlace: {link} #cityadventures #citygame #citytrip",
      },
    },
  },
  it: {
    eyebrow: "Consigliato da {venue}",
    headline: "Ogni città ha un segreto.",
    sub: "Esplora la città con un gioco di città in autonomia: una caccia al tesoro per bambini o un caso investigativo per adulti.",
    facts: "Senza guida · Al tuo ritmo · Da €9,95",
    scan: "Scansiona e gioca",
    cta: "Vedi i giochi",
    asset: {
      "email-banner": { name: "Banner email", use: "In alto o in basso nella tua email di conferma. Larghezza 600 pixel." },
      "website-banner": { name: "Banner sito web", use: "Sul tuo sito, tra i consigli locali o come notizia." },
      "social-post": { name: "Post social", use: "Quadrato, per Instagram e Facebook." },
      "social-story": { name: "Story", use: "Verticale, per Instagram, Facebook e stato WhatsApp." },
      "qr-card": { name: "Scheda QR", use: "Nella guida digitale ospiti, su tablet o schermo di benvenuto." },
    },
    text: {
      "pre-arrival": {
        name: "Email pre-arrivo",
        use: "Incolla nell'email che gli ospiti ricevono qualche giorno prima dell'arrivo.",
        body: "Cerchi un'attività divertente durante il soggiorno? Consigliamo City Adventures: giochi di città in autonomia da fare al tuo ritmo. I bambini fanno una caccia al tesoro, gli adulti risolvono un caso investigativo con la città come tabellone. Nessuna guida né biglietto: gioca sullo smartphone o stampa i PDF. Vedi i giochi: {link}",
      },
      messaging: {
        name: "WhatsApp o SMS",
        use: "Messaggio breve per ospiti contattati via WhatsApp o SMS.",
        body: "Ciao! Un consiglio per il tuo soggiorno: un gioco di città in autonomia di City Adventures, per bambini o adulti. Puoi giocare subito sullo smartphone: {link}",
      },
      website: {
        name: "Testo per il sito web",
        use: "Tra i tuoi consigli, nelle FAQ o nella pagina ‘Esplora la zona’.",
        body: "Esplora la città come un vero detective. Con City Adventures offriamo ai nostri ospiti giochi di città in autonomia: caccia al tesoro per bambini o caso investigativo per adulti. Al tuo ritmo, senza guida, su carta o smartphone. Vedi i giochi: {link}",
      },
      social: {
        name: "Didascalia social",
        use: "Per accompagnare il post o la story. Inserisci il link in bio o nello sticker.",
        body: "Ogni città ha un segreto. 🗺️ I nostri ospiti lo scoprono con City Adventures: caccia al tesoro per bambini o caso investigativo per adulti. Senza guida, al tuo ritmo. Link: {link} #cityadventures #citygame #citytrip",
      },
    },
  },
};

export function fillKit(text: string, values: { venue?: string; city?: string; link?: string }): string {
  return text
    .replaceAll("{venue}", values.venue ?? "")
    .replaceAll("{city}", values.city ?? "")
    .replaceAll("{link}", values.link ?? "");
}

