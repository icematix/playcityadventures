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
        "Een product met het label voorbeeldbestand is één pagina en bevat de route niet. Een afgewerkte download is een zip met de kleurversie, de printvriendelijke versie en een telefoon-pdf. Pak die uit.",
        "Belgisch recht is van toepassing, zonder afbreuk te doen aan de dwingende bescherming die je als consument in je eigen land hebt.",
        "Deze tekst is een werkbasis voor de webshop. Laat ze nakijken voor je live betalingen aanneemt, en vul de ondernemings- en btw-gegevens in.",
      ],
    },
    en: {
      title: "Terms of sale",
      paragraphs: [
        "City Adventures sells digital city games: PDF files you print or open on a phone. Nothing is posted to you.",
        "Prices are in euros. For a consumer in Belgium they include 21% VAT. At checkout, VAT is recalculated for the country you give. An EU VAT number from another member state is checked for format only. A live VIES lookup is not connected in this version. A recognised format is treated as a reverse charge. A Belgian VAT number does not remove Belgian VAT.",
        "Files become available once the payment is marked paid. Before you pay, you expressly ask for delivery to start immediately and accept that you lose the 14-day right of withdrawal once the download is available. That is the exception for digital content not supplied on a tangible medium.",
        "One purchase is a licence for private use by one household or one group walking together. You may not resell the files, share them publicly, or let successive guests play them in a venue unless you have a separate hospitality arrangement.",
        "A product marked as a sample file is one page and does not contain the route. A finished download is a zip with the colour version, the printer-friendly version and a phone PDF. Unzip it.",
        "Belgian law applies, without reducing the mandatory consumer protection of the country where you live.",
        "This text is a working base for the shop. Have it reviewed before you take live payments, and fill in the enterprise and VAT details.",
      ],
    },
    fr: {
      title: "Conditions de vente",
      paragraphs: [
        "City Adventures vend des jeux de ville numériques : des PDF à imprimer ou à ouvrir sur un téléphone. Rien n’est envoyé par la poste.",
        "Les prix sont en euros. Pour un consommateur en Belgique, ils comprennent 21 % de TVA. Au paiement, la TVA est recalculée selon le pays indiqué. Un numéro de TVA d’un autre État membre n’est vérifié que dans sa forme. Une consultation VIES en direct n’est pas branchée dans cette version. Une forme reconnue est traitée comme une autoliquidation. Un numéro belge ne retire pas la TVA belge.",
        "Les fichiers sont disponibles dès que le paiement est marqué comme réussi. Avant de payer, vous demandez expressément que la livraison commence tout de suite et vous acceptez de perdre le droit de rétractation de 14 jours dès que le téléchargement est disponible.",
        "Un achat est une licence d’usage privé pour un foyer ou un groupe qui marche ensemble. Vous ne pouvez pas revendre les fichiers, les diffuser publiquement, ni les faire jouer par des clients successifs dans un établissement sans un accord hospitality séparé.",
        "Un produit marqué fichier d’exemple fait une page et ne contient pas le parcours. Un téléchargement fini est un zip avec la version couleur, la version économe en encre et un PDF téléphone. Décompressez-le.",
        "Le droit belge s’applique, sans réduire la protection impérative du pays où vous vivez.",
        "Ce texte est une base de travail. Faites-le relire avant d’encaisser de vrais paiements, et complétez les données d’entreprise et de TVA.",
      ],
    },
    de: {
      title: "Verkaufsbedingungen",
      paragraphs: [
        "City Adventures verkauft digitale Stadtspiele: PDF-Dateien zum Drucken oder Öffnen auf dem Handy. Es wird nichts verschickt.",
        "Die Preise sind in Euro. Für Verbraucher in Belgien enthalten sie 21 % MwSt. An der Kasse wird die MwSt. für das angegebene Land neu gerechnet. Eine USt-IdNr. aus einem anderen Mitgliedstaat wird nur auf das Format geprüft. Eine Live-Abfrage bei VIES ist in dieser Version nicht angebunden. Ein erkanntes Format gilt als Reverse Charge. Eine belgische Nummer nimmt die belgische MwSt. nicht weg.",
        "Die Dateien stehen bereit, sobald die Zahlung als bezahlt gilt. Vor dem Zahlen verlangst du ausdrücklich, dass die Lieferung sofort beginnt, und du verzichtest auf das 14-tägige Widerrufsrecht, sobald der Download bereitsteht.",
        "Ein Kauf ist eine Lizenz für den privaten Gebrauch durch einen Haushalt oder eine Gruppe, die gemeinsam geht. Du darfst die Dateien nicht weiterverkaufen, öffentlich teilen oder nacheinander Gästen in einem Betrieb spielen lassen, außer es gibt eine eigene Hospitality-Vereinbarung.",
        "Ein Produkt mit dem Hinweis Musterdatei ist eine Seite und enthält die Route nicht. Ein fertiger Download ist eine Zip-Datei mit der Farbversion, der druckerfreundlichen Version und einem Handy-PDF. Entpackt sie.",
        "Es gilt belgisches Recht, ohne den zwingenden Verbraucherschutz deines Wohnsitzlandes zu kürzen.",
        "Dieser Text ist eine Arbeitsgrundlage. Lass ihn prüfen, bevor Live-Zahlungen laufen, und trag die Unternehmens- und USt-Angaben ein.",
      ],
    },
  },
  privacy: {
    nl: {
      title: "Privacy",
      paragraphs: [
        "De verwerkingsverantwoordelijke is de verkoper van City Adventures, SmartFormKit in Knokke-Heist. De concrete ondernemingsgegevens staan in de voettekst zodra ze ingevuld zijn.",
        "Voor een bestelling bewaren we je naam, e-mailadres, land, eventueel bedrijfsnaam en btw-nummer, de gekozen avonturen en taal, het bedrag, de betaalstatus en een partnercode als je via een logieslink kwam. We bewaren geen kaartnummers. Betaling loopt via Stripe wanneer die modus aanstaat.",
        "We gebruiken die gegevens om de bestelling te leveren, de btw te bepalen en misbruik van downloadlinks te beperken. Als een schriftelijk afgesproken samenwerking een vergoeding bevat, gebruiken we ze ook om die vergoeding te berekenen.",
        "Downloadlinks werken 7 dagen en kunnen een beperkt aantal keren worden geopend. Boekhoudgegevens horen in België 7 jaar bewaard te worden zodra er echte facturen zijn. Voorbeeld- en testbestellingen mag je wissen.",
        "Je kan inzage, verbetering of wissing vragen via het e-mailadres van de verkoper, zodra dat adres ingesteld is. Je kan ook een klacht indienen bij de Gegevensbeschermingsautoriteit.",
        "Verwerkers, zodra je ze inschakelt: Stripe voor betalingen, Resend voor e-mail, en de hostingprovider van deze site. Deze versie zet geen analysetool aan en verkoopt geen gegevens.",
      ],
    },
    en: {
      title: "Privacy",
      paragraphs: [
        "The controller is the seller of City Adventures, SmartFormKit in Knokke-Heist. The concrete company details appear in the footer once they are filled in.",
        "For an order we keep your name, email, country, optional company name and VAT number, the adventures and language you chose, the amount, the payment status, and a partner code if you arrived through a hospitality link. We do not store card numbers. Payment runs through Stripe when that mode is on.",
        "We use this to deliver the order, decide the VAT and limit abuse of download links. If a written partnership includes a fee, we also use it to calculate that fee.",
        "Download links work for 7 days and can be opened a limited number of times. Belgian accounting records are kept for 7 years once real invoices exist. Example and test orders can be deleted.",
        "You can ask for access, correction or erasure via the seller’s email once that address is configured. You can also complain to the Gegevensbeschermingsautoriteit, the Belgian data protection authority.",
        "Processors, once you switch them on: Stripe for payments, Resend for email, and the host of this site. This version runs no analytics tool and does not sell data.",
      ],
    },
    fr: {
      title: "Vie privée",
      paragraphs: [
        "Le responsable du traitement est le vendeur de City Adventures, SmartFormKit à Knokke-Heist. Les données d’entreprise concrètes apparaissent dans le pied de page dès qu’elles sont remplies.",
        "Pour une commande nous gardons votre nom, votre e-mail, votre pays, éventuellement le nom de société et le numéro de TVA, les aventures et la langue choisies, le montant, l’état du paiement et un code partenaire si vous êtes arrivé par un lien d’hébergement. Nous ne stockons pas les numéros de carte. Le paiement passe par Stripe quand ce mode est actif.",
        "Nous utilisons ces données pour livrer la commande, déterminer la TVA et limiter l’abus des liens de téléchargement. Si un partenariat écrit comprend une rémunération, nous les utilisons aussi pour la calculer.",
        "Les liens de téléchargement fonctionnent 7 jours et peuvent être ouverts un nombre limité de fois. Les pièces comptables belges se gardent 7 ans dès qu’il existe de vraies factures. Les commandes d’exemple et de test peuvent être effacées.",
        "Vous pouvez demander l’accès, la rectification ou l’effacement via l’e-mail du vendeur, une fois cette adresse configurée. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données.",
        "Sous-traitants, une fois activés : Stripe pour les paiements, Resend pour l’e-mail, et l’hébergeur de ce site. Cette version n’active aucun outil d’analyse et ne vend pas de données.",
      ],
    },
    de: {
      title: "Datenschutz",
      paragraphs: [
        "Verantwortlicher ist der Verkäufer von City Adventures, SmartFormKit in Knokke-Heist. Die konkreten Unternehmensangaben stehen in der Fußzeile, sobald sie ausgefüllt sind.",
        "Für eine Bestellung speichern wir Name, E-Mail, Land, optional Firmenname und USt-IdNr., die gewählten Abenteuer und die Sprache, den Betrag, den Zahlungsstatus und einen Partnercode, wenn du über einen Hospitality-Link kamst. Kartennummern speichern wir nicht. Die Zahlung läuft über Stripe, wenn dieser Modus an ist.",
        "Wir nutzen das, um die Bestellung zu liefern, die MwSt. zu bestimmen und Missbrauch von Download-Links zu begrenzen. Wenn eine schriftliche Partnerschaft eine Vergütung enthält, nutzen wir sie auch, um diese zu rechnen.",
        "Download-Links gelten 7 Tage und lassen sich begrenzt oft öffnen. Belgische Buchhaltungsunterlagen bleiben 7 Jahre, sobald es echte Rechnungen gibt. Beispiel- und Testbestellungen dürfen gelöscht werden.",
        "Du kannst Auskunft, Berichtigung oder Löschung über die E-Mail des Verkäufers verlangen, sobald die Adresse gesetzt ist. Eine Beschwerde kann bei der belgischen Datenschutzbehörde (Gegevensbeschermingsautoriteit) eingelegt werden.",
        "Auftragsverarbeiter, sobald eingeschaltet: Stripe für Zahlungen, Resend für E-Mail und der Hoster dieser Site. Diese Version schaltet kein Analysewerkzeug ein und verkauft keine Daten.",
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
        "Een hotel, B&B of toeristische dienst kan een gastcode krijgen. De gastpagina is meteen actief.",
        "Gasten kunnen met die code een korting krijgen. Het percentage hoort bij dat logies.",
        "Een samenwerking, inclusief een eventuele vergoeding, wordt apart en schriftelijk afgesproken. Deze tekst belooft geen percentage en geen uitbetaling.",
        "Testbetalingen zijn geen omzet. De voorbeeldpartner Strandpaviljoen Demo start op nul.",
        "De code is persoonlijk. Zet hem in een welkomstmail of op de site van het logies, niet op een publieke kortingspagina.",
        "Deze tekst is een basis, geen ondertekend contract.",
      ],
    },
    en: {
      title: "Hospitality partner terms",
      paragraphs: [
        "A hotel, B&B or tourism desk can receive a guest code. The guest page is active at once.",
        "Guests can get a discount with that code. The percentage belongs to that property.",
        "A partnership, including any fee, is agreed separately and in writing. This text does not promise a percentage or a payment.",
        "Test payments are not revenue. The example partner Strandpaviljoen Demo starts at zero.",
        "The code is personal. Put it in a welcome email or on the property site, not on a public coupon page.",
        "This text is a base, not a signed contract.",
      ],
    },
    fr: {
      title: "Conditions partenaires hospitality",
      paragraphs: [
        "Un hôtel, un B&B ou un office de tourisme peut recevoir un code invité. La page hôte est active tout de suite.",
        "Les hôtes peuvent obtenir une réduction avec ce code. Le pourcentage appartient à cet hébergement.",
        "Un partenariat, y compris une éventuelle rémunération, se convient à part et par écrit. Ce texte ne promet ni pourcentage ni versement.",
        "Les paiements de test ne sont pas du chiffre d’affaires. Le partenaire d’exemple Strandpaviljoen Demo part de zéro.",
        "Le code est personnel. Placez-le dans un e-mail d’accueil ou sur le site de l’hébergement, pas sur une page publique de coupons.",
        "Ce texte est une base, pas un contrat signé.",
      ],
    },
    de: {
      title: "Bedingungen für Hospitality-Partner",
      paragraphs: [
        "Ein Hotel, ein B&B oder eine Tourismusstelle kann einen Gästecode bekommen. Die Gästeseite ist sofort aktiv.",
        "Gäste können mit diesem Code einen Rabatt bekommen. Der Prozentsatz gehört zu diesem Betrieb.",
        "Eine Partnerschaft, einschließlich einer möglichen Vergütung, wird getrennt und schriftlich vereinbart. Dieser Text verspricht weder einen Prozentsatz noch eine Auszahlung.",
        "Testzahlungen sind kein Umsatz. Der Beispielpartner Strandpaviljoen Demo startet bei null.",
        "Der Code ist persönlich. Leg ihn in eine Willkommensmail oder auf die Seite des Betriebs, nicht auf eine öffentliche Gutscheinseite.",
        "Dieser Text ist eine Grundlage, kein unterschriebener Vertrag.",
      ],
    },
  },
};

export function legalDocument(slug: string, locale: string): Doc | null {
  if (!legalSlugs.includes(slug as LegalSlug)) return null;
  const localized = docs[slug as LegalSlug];
  return localized[locale as Locale] ?? localized.en;
}
