import type { Locale } from "@/lib/locales";

export const legalSlugs = ["terms", "privacy", "cookies", "partners"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

type Doc = { title: string; paragraphs: string[] };

const docs: Record<LegalSlug, Record<Locale, Doc>> = {
  terms: {
    nl: {
      title: "Verkoopvoorwaarden",
      paragraphs: [
        "City Adventures verkoopt digitale stadsspellen: pdf-bestanden die je zelf print of op een telefoon opent. Er wordt niets fysiek opgestuurd.",
        "De prijs staat in euro en is voor een Belgische consument inclusief 21% btw. Bij het afrekenen wordt de btw herberekend volgens het land dat je opgeeft. Een btw-nummer van een andere EU-lidstaat wordt alleen op formaat gecontroleerd. Een live VIES-controle is in deze versie nog niet aangesloten. Klopt het formaat, dan wordt de btw verlegd. Een Belgisch btw-nummer haalt de Belgische btw er niet af.",
        "Je krijgt toegang tot de bestanden zodra de betaling als geslaagd staat. Vóór je betaalt, vraag je uitdrukkelijk dat de levering meteen begint en aanvaard je dat je het herroepingsrecht van 14 dagen verliest zodra de download beschikbaar is. Dat is de uitzondering voor digitale inhoud die niet op een materiële drager wordt geleverd.",
        "Eén aankoop is een licentie voor privégebruik door één gezin of één groep die samen wandelt. Je mag de bestanden niet doorverkopen, publiek delen of in een zaak laten spelen door opeenvolgende gasten, tenzij je een aparte hospitality-afspraak hebt.",
        "Belgisch recht is van toepassing, zonder afbreuk te doen aan de dwingende bescherming die je als consument in je eigen land hebt.",
      ],
    },
    en: {
      title: "Terms of sale",
      paragraphs: [
        "City Adventures sells digital city games: PDF files you print or open on a phone. Nothing is posted to you.",
        "Prices are in euros. For a consumer in Belgium they include 21% VAT. At checkout, VAT is recalculated for the country you give. An EU VAT number from another member state is checked for format only. A live VIES lookup is not connected in this version. A recognised format is treated as a reverse charge. A Belgian VAT number does not remove Belgian VAT.",
        "Files become available once the payment is marked paid. Before you pay, you expressly ask for delivery to start immediately and accept that you lose the 14-day right of withdrawal once the download is available. That is the exception for digital content not supplied on a tangible medium.",
        "One purchase is a licence for private use by one household or one group walking together. You may not resell the files, share them publicly, or let successive guests play them in a venue unless you have a separate hospitality arrangement.",
        "Belgian law applies, without reducing the mandatory consumer protection of the country where you live.",
      ],
    },
    fr: {
      title: "Conditions de vente",
      paragraphs: [
        "City Adventures vend des jeux de ville numériques : des PDF à imprimer ou à ouvrir sur un téléphone. Rien n’est envoyé par la poste.",
        "Les prix sont en euros. Pour un consommateur en Belgique, ils comprennent 21 % de TVA. Au paiement, la TVA est recalculée selon le pays indiqué. Un numéro de TVA d’un autre État membre n’est vérifié que dans sa forme. Une consultation VIES en direct n’est pas branchée dans cette version. Une forme reconnue est traitée comme une autoliquidation. Un numéro belge ne retire pas la TVA belge.",
        "Les fichiers sont disponibles dès que le paiement est marqué comme réussi. Avant de payer, vous demandez expressément que la livraison commence tout de suite et vous acceptez de perdre le droit de rétractation de 14 jours dès que le téléchargement est disponible.",
        "Un achat est une licence d’usage privé pour un foyer ou un groupe qui marche ensemble. Vous ne pouvez pas revendre les fichiers, les diffuser publiquement, ni les faire jouer par des clients successifs dans un établissement sans un accord hospitality séparé.",
        "Le droit belge s’applique, sans réduire la protection impérative du pays où vous vivez.",
      ],
    },
    de: {
      title: "Verkaufsbedingungen",
      paragraphs: [
        "City Adventures verkauft digitale Stadtspiele: PDF-Dateien zum Drucken oder Öffnen auf dem Handy. Es wird nichts verschickt.",
        "Die Preise sind in Euro. Für Verbraucher in Belgien enthalten sie 21 % MwSt. An der Kasse wird die MwSt. für das angegebene Land neu gerechnet. Eine USt-IdNr. aus einem anderen Mitgliedstaat wird nur auf das Format geprüft. Eine Live-Abfrage bei VIES ist in dieser Version nicht angebunden. Ein erkanntes Format gilt als Reverse Charge. Eine belgische Nummer nimmt die belgische MwSt. nicht weg.",
        "Die Dateien stehen bereit, sobald die Zahlung als bezahlt gilt. Vor dem Zahlen verlangst du ausdrücklich, dass die Lieferung sofort beginnt, und du verzichtest auf das 14-tägige Widerrufsrecht, sobald der Download bereitsteht.",
        "Ein Kauf ist eine Lizenz für den privaten Gebrauch durch einen Haushalt oder eine Gruppe, die gemeinsam geht. Du darfst die Dateien nicht weiterverkaufen, öffentlich teilen oder nacheinander Gästen in einem Betrieb spielen lassen, außer es gibt eine eigene Hospitality-Vereinbarung.",
        "Es gilt belgisches Recht, ohne den zwingenden Verbraucherschutz deines Wohnsitzlandes zu kürzen.",
      ],
    },
  },
  privacy: {
    nl: {
      title: "Privacy",
      paragraphs: [
        "De verwerkingsverantwoordelijke is de verkoper van City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, ondernemingsnummer 0690.980.290.",
        "Voor een bestelling bewaren we je naam, e-mailadres, land, eventueel bedrijfsnaam en btw-nummer, de gekozen avonturen en taal, het bedrag, de betaalstatus en een partnercode als je via een logieslink kwam. We bewaren geen kaartnummers. Betaling loopt via Stripe wanneer die modus aanstaat.",
        "We gebruiken die gegevens om de bestelling te leveren, de btw te bepalen, misbruik van downloadlinks te beperken en, als er een partner aan hangt, een commissie te berekenen. De rechtsgrond is de overeenkomst, en voor de commissie het gerechtvaardigd belang om een afgesproken doorverwijzing toe te rekenen.",
        "Downloadlinks werken 7 dagen en kunnen een beperkt aantal keren worden geopend. Boekhoudgegevens horen in België 7 jaar bewaard te worden zodra er echte facturen zijn. Voorbeeld- en testbestellingen mag je wissen.",
        "Je kan inzage, verbetering of wissing vragen via info@playcityadventures.com. Je kan ook een klacht indienen bij de Gegevensbeschermingsautoriteit.",
        "Verwerkers: Stripe voor betalingen, Resend voor e-mail, en de hostingprovider van deze site. Deze versie zet geen analysetool aan en verkoopt geen gegevens.",
      ],
    },
    en: {
      title: "Privacy",
      paragraphs: [
        "The controller is the seller of City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgium, enterprise number 0690.980.290.",
        "For an order we keep your name, email, country, optional company name and VAT number, the adventures and language you chose, the amount, the payment status, and a partner code if you arrived through a hospitality link. We do not store card numbers. Payment runs through Stripe when that mode is on.",
        "We use this to deliver the order, decide the VAT, limit abuse of download links and, where a partner is attached, calculate a commission. The legal basis is the contract, and for the commission the legitimate interest in attributing an agreed referral.",
        "Download links work for 7 days and can be opened a limited number of times. Belgian accounting records are kept for 7 years once real invoices exist. Example and test orders can be deleted.",
        "You can ask for access, correction or erasure via info@playcityadventures.com. You can also complain to the Gegevensbeschermingsautoriteit, the Belgian data protection authority.",
        "Processors, once you switch them on: Stripe for payments, Resend for email, and the host of this site. This version runs no analytics tool and does not sell data.",
      ],
    },
    fr: {
      title: "Vie privée",
      paragraphs: [
        "Le responsable du traitement est le vendeur de City Adventures : The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgique, numéro d’entreprise 0690.980.290.",
        "Pour une commande nous gardons votre nom, votre e-mail, votre pays, éventuellement le nom de société et le numéro de TVA, les aventures et la langue choisies, le montant, l’état du paiement et un code partenaire si vous êtes arrivé par un lien d’hébergement. Nous ne stockons pas les numéros de carte. Le paiement passe par Stripe quand ce mode est actif.",
        "Nous utilisons ces données pour livrer la commande, déterminer la TVA, limiter l’abus des liens de téléchargement et, s’il y a un partenaire, calculer une commission.",
        "Les liens de téléchargement fonctionnent 7 jours et peuvent être ouverts un nombre limité de fois. Les pièces comptables belges se gardent 7 ans dès qu’il existe de vraies factures. Les commandes d’exemple et de test peuvent être effacées.",
        "Vous pouvez demander l’accès, la rectification ou l’effacement via info@playcityadventures.com. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données.",
        "Sous-traitants : Stripe pour les paiements, Resend pour l’e-mail, et l’hébergeur de ce site. Cette version n’active aucun outil d’analyse et ne vend pas de données.",
      ],
    },
    de: {
      title: "Datenschutz",
      paragraphs: [
        "Verantwortlicher ist der Verkäufer von City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgien, Unternehmensnummer 0690.980.290.",
        "Für eine Bestellung speichern wir Name, E-Mail, Land, optional Firmenname und USt-IdNr., die gewählten Abenteuer und die Sprache, den Betrag, den Zahlungsstatus und einen Partnercode, wenn du über einen Hospitality-Link kamst. Kartennummern speichern wir nicht. Die Zahlung läuft über Stripe, wenn dieser Modus an ist.",
        "Wir nutzen das, um die Bestellung zu liefern, die MwSt. zu bestimmen, Missbrauch von Download-Links zu begrenzen und, wenn ein Partner hängt, eine Provision zu rechnen.",
        "Download-Links gelten 7 Tage und lassen sich begrenzt oft öffnen. Belgische Buchhaltungsunterlagen bleiben 7 Jahre, sobald es echte Rechnungen gibt. Beispiel- und Testbestellungen dürfen gelöscht werden.",
        "Du kannst Auskunft, Berichtigung oder Löschung über info@playcityadventures.com verlangen. Eine Beschwerde kann bei der belgischen Datenschutzbehörde (Gegevensbeschermingsautoriteit) eingelegt werden.",
        "Auftragsverarbeiter: Stripe für Zahlungen, Resend für E-Mail und der Hoster dieser Site. Diese Version schaltet kein Analysewerkzeug ein und verkauft keine Daten.",
      ],
    },
  },
  cookies: {
    nl: {
      title: "Cookies",
      paragraphs: [
        "Deze versie zet geen analysecookies en geen advertentiecookies.",
        "ca_ref onthoudt 30 dagen de partnercode uit een link zoals ?ref=STAY-EXAMPLE, zodat een bestelling aan dat logies toegerekend kan worden. De cookie is httpOnly.",
        "ca_admin en ca_partner zijn sessiecookies voor de beheerder en het partnerportaal. Ze worden alleen gezet nadat je een wachtwoord ingeeft.",
        "Het mandje staat in localStorage op je toestel, niet in een cookie. De taal zit in het adres van de pagina.",
        "Je kan de cookies in je browser wissen. Zonder ca_ref wordt een volgende bestelling niet aan een partner toegerekend.",
      ],
    },
    en: {
      title: "Cookies",
      paragraphs: [
        "This version sets no analytics cookies and no advertising cookies.",
        "ca_ref remembers for 30 days the partner code from a link such as ?ref=STAY-EXAMPLE, so an order can be attributed to that property. The cookie is httpOnly.",
        "ca_admin and ca_partner are session cookies for the shop admin and the partner portal. They are set only after a password is entered.",
        "The cart lives in localStorage on your device, not in a cookie. The language is in the page address.",
        "You can delete the cookies in your browser. Without ca_ref, a later order is not attributed to a partner.",
      ],
    },
    fr: {
      title: "Cookies",
      paragraphs: [
        "Cette version ne pose ni cookie d’analyse ni cookie publicitaire.",
        "ca_ref retient 30 jours le code partenaire d’un lien comme ?ref=STAY-EXAMPLE, pour qu’une commande puisse être attribuée à cet hébergement. Le cookie est httpOnly.",
        "ca_admin et ca_partner sont des cookies de session pour l’administration et le portail partenaire. Ils ne sont posés qu’après un mot de passe.",
        "Le panier vit dans le localStorage de votre appareil, pas dans un cookie. La langue est dans l’adresse de la page.",
        "Vous pouvez effacer les cookies dans votre navigateur. Sans ca_ref, une commande suivante n’est pas attribuée à un partenaire.",
      ],
    },
    de: {
      title: "Cookies",
      paragraphs: [
        "Diese Version setzt keine Analyse-Cookies und keine Werbe-Cookies.",
        "ca_ref merkt sich 30 Tage den Partnercode aus einem Link wie ?ref=STAY-EXAMPLE, damit eine Bestellung diesem Betrieb zugeordnet werden kann. Das Cookie ist httpOnly.",
        "ca_admin und ca_partner sind Sitzungs-Cookies für die Verwaltung und das Partnerportal. Sie werden erst nach einem Passwort gesetzt.",
        "Der Warenkorb liegt im localStorage deines Geräts, nicht in einem Cookie. Die Sprache steht in der Adresse der Seite.",
        "Du kannst die Cookies im Browser löschen. Ohne ca_ref wird eine spätere Bestellung keinem Partner zugeordnet.",
      ],
    },
  },
  partners: {
    nl: {
      title: "Voorwaarden voor logiespartners",
      paragraphs: [
        "Het partnerprogramma van City Adventures wordt aangeboden door The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, ondernemingsnummer 0690.980.290.",
        "Een hotel, B&B of toeristische dienst kan een partnercode aanvragen. De aanvraag wordt eerst nagekeken. Pas na goedkeuring krijg je per mail een login, je code en een gastpagina. We kunnen een aanvraag weigeren zonder reden op te geven.",
        "Je verdient commissie op het bedrag zonder btw van een betaalde bestelling, als je partnerlink of QR-code de laatste was die de klant binnen 30 dagen gebruikte. Een nieuwe partnerlink vervangt de vorige.",
        "De commissie hangt af van het aantal verkopen via jouw code in dezelfde kalendermaand: 20% op verkoop 1 tot 9, 25% vanaf de 10e verkoop en 30% vanaf de 25e verkoop. Elke verkoop krijgt het percentage van zijn plaats in die maand. Elke maand begint opnieuw op 20%.",
        "Bij een terugbetaling vervalt de commissie in dezelfde verhouding. Testbestellingen en aankopen door de partner zelf of voor eigen rekening geven geen commissie.",
        "We betalen maandelijks uit per overschrijving, voor bestellingen die minstens 14 dagen oud zijn en vanaf een openstaand bedrag van € 25. Een lager bedrag schuift door naar de volgende maand. Geef je rekeningnummer en eventueel btw-nummer door via info@playcityadventures.com.",
        "De code is persoonlijk. Gebruik hem in je eigen kanalen voor je gasten, zoals je website, een welkomstmail of een kaart op de kamer, en niet op publieke kortings- of couponsites.",
        "Beide partijen kunnen de samenwerking op elk moment stoppen. Commissie die al verdiend is, wordt nog uitbetaald, behalve bij misbruik. Belgisch recht is van toepassing.",
      ],
    },
    en: {
      title: "Hospitality partner terms",
      paragraphs: [
        "The City Adventures partner programme is offered by The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgium, enterprise number 0690.980.290.",
        "A hotel, B&B or tourism desk can apply for a partner code. Applications are reviewed first. Only after approval do you receive a login, your code and a guest page by email. We may decline an application without giving a reason.",
        "You earn commission on the amount excluding VAT of a paid order, when your partner link or QR code was the last one the customer used within 30 days. A new partner link replaces the previous one.",
        "The commission depends on the number of sales through your code in the same calendar month: 20% on sales 1 to 9, 25% from the 10th sale and 30% from the 25th sale. Each sale earns the rate of its place in that month. Every month starts again at 20%.",
        "On a refund the commission lapses in the same proportion. Test orders and purchases by the partner itself or for its own account earn no commission.",
        "We pay out monthly by bank transfer, for orders at least 14 days old and from an open balance of €25. A lower balance carries over to the next month. Send your bank account and, where relevant, VAT number to info@playcityadventures.com.",
        "The code is personal. Use it in your own channels for your guests, such as your website, a welcome email or a card in the room, and not on public discount or coupon sites.",
        "Either party can end the partnership at any time. Commission already earned is still paid, except in case of abuse. Belgian law applies.",
      ],
    },
    fr: {
      title: "Conditions partenaires hébergement",
      paragraphs: [
        "Le programme partenaires de City Adventures est proposé par The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgique, numéro d’entreprise 0690.980.290.",
        "Un hôtel, un B&B ou un office de tourisme peut demander un code partenaire. La demande est d’abord examinée. Ce n’est qu’après approbation que vous recevez par e-mail vos accès, votre code et une page d’accueil. Nous pouvons refuser une demande sans en donner la raison.",
        "Vous touchez une commission sur le montant hors TVA d’une commande payée, lorsque votre lien partenaire ou votre code QR est le dernier utilisé par le client dans les 30 jours. Un nouveau lien partenaire remplace le précédent.",
        "La commission dépend du nombre de ventes via votre code au cours du même mois civil : 20 % sur les ventes 1 à 9, 25 % dès la 10e vente et 30 % dès la 25e vente. Chaque vente reçoit le taux de sa place dans le mois. Chaque mois recommence à 20 %.",
        "En cas de remboursement, la commission tombe dans la même proportion. Les commandes de test et les achats du partenaire lui-même ou pour son propre compte ne donnent pas de commission.",
        "Nous versons chaque mois par virement, pour les commandes d’au moins 14 jours et à partir d’un solde de 25 €. Un solde inférieur est reporté au mois suivant. Communiquez votre numéro de compte et, le cas échéant, votre numéro de TVA à info@playcityadventures.com.",
        "Le code est personnel. Utilisez-le dans vos propres canaux pour vos hôtes, comme votre site, un e-mail d’accueil ou une carte en chambre, et non sur des sites publics de réductions ou de coupons.",
        "Chaque partie peut mettre fin à la collaboration à tout moment. La commission déjà acquise reste versée, sauf en cas d’abus. Le droit belge s’applique.",
      ],
    },
    de: {
      title: "Bedingungen für Unterkunftspartner",
      paragraphs: [
        "Das Partnerprogramm von City Adventures wird angeboten von der The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgien, Unternehmensnummer 0690.980.290.",
        "Ein Hotel, ein B&B oder eine Tourismusstelle kann einen Partnercode beantragen. Die Anfrage wird zuerst geprüft. Erst nach der Freigabe bekommst du per Mail Zugangsdaten, deinen Code und eine Gästeseite. Wir können eine Anfrage ohne Angabe von Gründen ablehnen.",
        "Du verdienst Provision auf den Betrag ohne MwSt. einer bezahlten Bestellung, wenn dein Partnerlink oder QR-Code der letzte war, den der Kunde innerhalb von 30 Tagen genutzt hat. Ein neuer Partnerlink ersetzt den vorigen.",
        "Die Provision hängt von der Zahl der Verkäufe über deinen Code im selben Kalendermonat ab: 20 % auf Verkauf 1 bis 9, 25 % ab dem 10. Verkauf und 30 % ab dem 25. Verkauf. Jeder Verkauf bekommt den Satz seines Platzes im Monat. Jeder Monat beginnt wieder bei 20 %.",
        "Bei einer Erstattung entfällt die Provision im selben Verhältnis. Testbestellungen und Käufe durch den Partner selbst oder auf eigene Rechnung bringen keine Provision.",
        "Wir zahlen monatlich per Überweisung aus, für Bestellungen, die mindestens 14 Tage alt sind, und ab einem offenen Betrag von 25 €. Ein niedrigerer Betrag wird in den nächsten Monat übertragen. Schick deine Bankverbindung und gegebenenfalls deine USt-IdNr. an info@playcityadventures.com.",
        "Der Code ist persönlich. Nutze ihn in deinen eigenen Kanälen für deine Gäste, etwa auf deiner Website, in einer Willkommensmail oder auf einer Karte im Zimmer, und nicht auf öffentlichen Rabatt- oder Gutscheinseiten.",
        "Beide Seiten können die Zusammenarbeit jederzeit beenden. Bereits verdiente Provision wird noch ausgezahlt, außer bei Missbrauch. Es gilt belgisches Recht.",
      ],
    },
  },
};

export function legalDocument(slug: string, locale: string): Doc | null {
  if (!legalSlugs.includes(slug as LegalSlug)) return null;
  const localized = docs[slug as LegalSlug];
  return localized[locale as Locale] ?? localized.en;
}
