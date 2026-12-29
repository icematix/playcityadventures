
export const legalSlugs = ["terms", "privacy", "cookies", "partners"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

type Doc = { title: string; paragraphs: string[] };

/** The day these texts last changed. Shown at the top of each legal page. */
export const LEGAL_UPDATED = "2026-12-27";

const docs: Record<LegalSlug, Record<"nl" | "en" | "fr" | "de", Doc>> = {
  terms: {
    nl: {
      title: "Verkoopvoorwaarden",
      paragraphs: [
        "City Adventures is een merk van The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, België, ondernemingsnummer 0690.980.290. Je bereikt ons via info@playcityadventures.com.",
        "City Adventures verkoopt digitale stadsspellen: pdf-bestanden die je zelf print of op een telefoon opent. Er wordt niets fysiek opgestuurd.",
        "De prijzen staan in euro. Voor een koper in België zijn ze inclusief 21% btw. Woon je in een ander EU-land, dan rekenen we de btw van dat land aan; buiten de Europese Unie rekenen we geen btw aan. Het totaal zie je vóór je betaalt. Geef je een btw-nummer op, dan komt het op de factuur. We passen geen btw-verlegging toe.",
        "Je betaalt online via Stripe. Zodra de betaling geslaagd is, krijg je meteen toegang tot de bestanden op de bestelpagina en per e-mail. Downloadlinks werken 7 dagen en kunnen een beperkt aantal keren worden geopend.",
        "Vóór je betaalt, vraag je uitdrukkelijk dat de levering meteen begint en aanvaard je dat je het herroepingsrecht van 14 dagen verliest zodra de download beschikbaar is. Dat is de wettelijke uitzondering voor digitale inhoud die niet op een materiële drager wordt geleverd.",
        "Werkt een bestand niet, ontbreekt er een deel of opent een download niet, mail ons dan binnen 30 dagen na je aankoop met je bestelnummer. We sturen je kosteloos een correct bestand of een nieuwe downloadlink. Lukt dat niet, dan betalen we het bedrag van dat spel terug. Dit doet geen afbreuk aan je wettelijke rechten als de digitale inhoud niet aan de overeenkomst beantwoordt.",
        "Eén aankoop is een licentie voor privégebruik door één gezin of één groep die samen speelt. Je mag de bestanden niet doorverkopen, publiek delen of in een zaak laten spelen door opeenvolgende gasten, tenzij je een aparte afspraak met ons hebt.",
        "Je speelt op eigen verantwoordelijkheid op de openbare weg. Volg het verkeer, de lokale regels en de veiligheidstips in de bestanden. Kinderen spelen onder toezicht van een volwassene.",
        "Heb je een klacht, mail dan naar info@playcityadventures.com. We antwoorden binnen 14 dagen. Komen we er samen niet uit, dan kan je als consument terecht bij de Consumentenombudsdienst (Koning Albert II-laan 8, 1000 Brussel, consumentenombudsdienst.be). Het Europese ODR-platform voor onlinegeschillen bestaat sinds 20 juli 2025 niet meer.",
        "Belgisch recht is van toepassing, zonder afbreuk te doen aan de dwingende bescherming die je als consument in je eigen land hebt.",
      ],
    },
    en: {
      title: "Terms of sale",
      paragraphs: [
        "City Adventures is a brand of The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgium, enterprise number 0690.980.290. You can reach us at info@playcityadventures.com.",
        "City Adventures sells digital city games: PDF files you print or open on a phone. Nothing is posted to you.",
        "Prices are in euros. For a buyer in Belgium they include 21% VAT. If you live in another EU country, we charge the VAT of that country; outside the European Union we charge no VAT. You see the total before you pay. If you give a VAT number, it appears on the invoice. We do not apply the reverse charge.",
        "You pay online through Stripe. As soon as the payment succeeds, the files are available on the order page and by email. Download links work for 7 days and can be opened a limited number of times.",
        "Before you pay, you expressly ask for delivery to start immediately and accept that you lose the 14-day right of withdrawal once the download is available. That is the legal exception for digital content not supplied on a tangible medium.",
        "If a file does not work, a part is missing or a download will not open, email us within 30 days of your purchase with your order number. We send you a correct file or a new download link free of charge. If that is not possible, we refund the price of that game. This does not affect your statutory rights if the digital content does not conform to the contract.",
        "One purchase is a licence for private use by one household or one group playing together. You may not resell the files, share them publicly, or let successive guests play them in a venue unless you have a separate agreement with us.",
        "You play on public streets at your own responsibility. Follow traffic, local rules and the safety tips in the files. Children play under the supervision of an adult.",
        "If you have a complaint, email info@playcityadventures.com. We reply within 14 days. If we cannot solve it together, consumers can turn to the Belgian Consumer Ombudsman Service (Consumentenombudsdienst, Boulevard du Roi Albert II 8, 1000 Brussels, consumentenombudsdienst.be). The European ODR platform for online disputes has not existed since 20 July 2025.",
        "Belgian law applies, without reducing the mandatory consumer protection of the country where you live.",
      ],
    },
    fr: {
      title: "Conditions de vente",
      paragraphs: [
        "City Adventures est une marque de The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgique, numéro d’entreprise 0690.980.290. Vous pouvez nous joindre à info@playcityadventures.com.",
        "City Adventures vend des jeux de ville numériques : des PDF à imprimer ou à ouvrir sur un téléphone. Rien n’est envoyé par la poste.",
        "Les prix sont en euros. Pour un acheteur en Belgique, ils comprennent 21 % de TVA. Si vous habitez un autre pays de l’UE, nous appliquons la TVA de ce pays ; en dehors de l’Union européenne, nous ne facturons pas de TVA. Vous voyez le total avant de payer. Si vous indiquez un numéro de TVA, il figure sur la facture. Nous n’appliquons pas l’autoliquidation.",
        "Vous payez en ligne via Stripe. Dès que le paiement a réussi, les fichiers sont disponibles sur la page de commande et par e-mail. Les liens de téléchargement fonctionnent 7 jours et peuvent être ouverts un nombre limité de fois.",
        "Avant de payer, vous demandez expressément que la livraison commence tout de suite et vous acceptez de perdre le droit de rétractation de 14 jours dès que le téléchargement est disponible. C’est l’exception légale pour les contenus numériques non fournis sur un support matériel.",
        "Si un fichier ne fonctionne pas, s’il manque une partie ou si un téléchargement ne s’ouvre pas, écrivez-nous dans les 30 jours suivant l’achat avec votre numéro de commande. Nous vous envoyons gratuitement un fichier correct ou un nouveau lien. Si ce n’est pas possible, nous remboursons le prix de ce jeu. Cela ne porte pas atteinte à vos droits légaux en cas de défaut de conformité du contenu numérique.",
        "Un achat est une licence d’usage privé pour un foyer ou un groupe qui joue ensemble. Vous ne pouvez pas revendre les fichiers, les diffuser publiquement, ni les faire jouer par des clients successifs dans un établissement sans accord séparé avec nous.",
        "Vous jouez sur la voie publique sous votre propre responsabilité. Respectez la circulation, les règles locales et les conseils de sécurité des fichiers. Les enfants jouent sous la surveillance d’un adulte.",
        "Pour une réclamation, écrivez à info@playcityadventures.com. Nous répondons dans les 14 jours. Si nous ne trouvons pas de solution ensemble, le consommateur peut s’adresser au Service de Médiation pour le Consommateur (boulevard du Roi Albert II 8, 1000 Bruxelles, mediationconsommateur.be). La plateforme européenne de règlement en ligne des litiges (RLL) n’existe plus depuis le 20 juillet 2025.",
        "Le droit belge s’applique, sans réduire la protection impérative du pays où vous vivez.",
      ],
    },
    de: {
      title: "Verkaufsbedingungen",
      paragraphs: [
        "City Adventures ist eine Marke der The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgien, Unternehmensnummer 0690.980.290. Du erreichst uns unter info@playcityadventures.com.",
        "City Adventures verkauft digitale Stadtspiele: PDF-Dateien zum Drucken oder Öffnen auf dem Handy. Es wird nichts verschickt.",
        "Die Preise sind in Euro. Für Käufer in Belgien enthalten sie 21 % MwSt. Wohnst du in einem anderen EU-Land, berechnen wir die Mehrwertsteuer dieses Landes; außerhalb der Europäischen Union berechnen wir keine Mehrwertsteuer. Den Gesamtbetrag siehst du vor dem Bezahlen. Gibst du eine USt-IdNr. an, steht sie auf der Rechnung. Ein Reverse-Charge-Verfahren wenden wir nicht an.",
        "Du bezahlst online über Stripe. Sobald die Zahlung erfolgreich ist, stehen die Dateien auf der Bestellseite und per E-Mail bereit. Download-Links gelten 7 Tage und lassen sich begrenzt oft öffnen.",
        "Vor dem Bezahlen verlangst du ausdrücklich, dass die Lieferung sofort beginnt, und du nimmst zur Kenntnis, dass dein 14-tägiges Widerrufsrecht erlischt, sobald der Download bereitsteht. Das ist die gesetzliche Ausnahme für digitale Inhalte, die nicht auf einem körperlichen Datenträger geliefert werden.",
        "Funktioniert eine Datei nicht, fehlt ein Teil oder öffnet sich ein Download nicht, schreib uns innerhalb von 30 Tagen nach dem Kauf mit deiner Bestellnummer. Wir schicken dir kostenlos eine korrekte Datei oder einen neuen Download-Link. Ist das nicht möglich, erstatten wir den Preis dieses Spiels. Deine gesetzlichen Rechte bei nicht vertragsgemäßen digitalen Inhalten bleiben unberührt.",
        "Ein Kauf ist eine Lizenz für den privaten Gebrauch durch einen Haushalt oder eine Gruppe, die gemeinsam spielt. Du darfst die Dateien nicht weiterverkaufen, öffentlich teilen oder nacheinander Gästen in einem Betrieb spielen lassen, außer es gibt eine eigene Vereinbarung mit uns.",
        "Du spielst auf öffentlichen Straßen auf eigene Verantwortung. Achte auf den Verkehr, die örtlichen Regeln und die Sicherheitshinweise in den Dateien. Kinder spielen unter Aufsicht eines Erwachsenen.",
        "Für eine Beschwerde schreib an info@playcityadventures.com. Wir antworten innerhalb von 14 Tagen. Finden wir gemeinsam keine Lösung, können sich Verbraucher an den belgischen Verbraucherombudsdienst wenden (Consumentenombudsdienst, Koning Albert II-laan 8, 1000 Brüssel, consumentenombudsdienst.be). Die europäische OS-Plattform für Online-Streitigkeiten gibt es seit dem 20. Juli 2025 nicht mehr.",
        "Es gilt belgisches Recht, ohne den zwingenden Verbraucherschutz deines Wohnsitzlandes zu kürzen.",
      ],
    },
  },
  privacy: {
    nl: {
      title: "Privacy",
      paragraphs: [
        "De verwerkingsverantwoordelijke is de verkoper van City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, ondernemingsnummer 0690.980.290.",
        "Voor een bestelling bewaren we je naam, e-mailadres, land, eventueel bedrijfsnaam en btw-nummer, de gekozen avonturen en taal, het bedrag, de betaalstatus en een partnercode als je via een logieslink kwam. Je betaalt via Stripe; je kaartgegevens komen niet bij ons terecht.",
        "Geef je een spel cadeau, dan bewaren we ook de naam en het e-mailadres van de ontvanger, je boodschap en de verzenddatum. We gebruiken die alleen om het cadeau te bezorgen en mailen de ontvanger verder niets. Vraag de ontvanger vooraf of dat goed is.",
        "Vraag je het gratis Brugge-proefspel aan, dan bewaren we je e-mailadres, de taal, de stad en het tijdstip. We sturen het proefspel meteen en na twee dagen één opvolgmail over de Brugge-spellen. Uitschrijven kan met 1 klik in die mails. De rechtsgrond is jouw vraag om het proefspel. Na uitschrijving bewaren we het bewijs daarvan zodat we je niet opnieuw mailen.",
        "We gebruiken die gegevens om de bestelling te leveren, de factuur en de btw op te maken, misbruik van downloadlinks te beperken en, als er een partner aan hangt, een commissie te berekenen. De rechtsgrond is de overeenkomst, de wettelijke boekhoudplicht, en voor de commissie het gerechtvaardigd belang om een afgesproken doorverwijzing toe te rekenen.",
        "Downloadlinks werken 7 dagen. Bestel- en factuurgegevens bewaren we zo lang als de Belgische boekhoudwetgeving voorschrijft (momenteel tien jaar). Gegevens van partneraanvragen die niet doorgaan, wissen we binnen een jaar.",
        "We tellen bezoeken anoniem, zonder cookies en zonder persoonlijke profielen. Per bekeken pagina bewaren we alleen de pagina, de website waarvan je kwam, het land, het soort apparaat (mobiel, tablet of computer) en eventuele campagnecodes in de link. Je IP-adres en browsergegevens bewaren we niet. Die telling wordt na 400 dagen gewist. We gebruiken daarnaast Cloudflare Web Analytics, dat ook zonder cookies werkt. We verkopen geen gegevens.",
        "Als je optionele cookies aanvaardt, kunnen we Google Analytics 4 in je browser laden om paginabezoeken, productweergaven, proefspelaanvragen, checkout en aankopen te meten, en Meta Pixel laden en, bij een aankoop of een aanvraag van het gratis proefspel, een bijhorend serverevenement via de Meta Conversions API sturen. Voor Meta hashen we je e-mailadres. Zonder die toestemming laden we Google Analytics en de Pixel niet, zetten we geen analyse- of marketingcookies en sturen we geen Conversions API-evenement. Je kan je keuze later intrekken via Cookie-instellingen in de voettekst. Campagnecodes uit een advertentielink (utm_source, utm_medium, utm_campaign, utm_content) bewaren we first-party in je browsersessie, zodat een bestelling of proefspelaanvraag aan die campagne gekoppeld kan worden.",
        "Verwerkers die voor ons werken: Stripe (betalingen), Resend (bestel- en partnermail), Brevo (proefspel-mails), Cloudflare (hosting, opslag van de bestanden en bezoekstatistieken) en, alleen na toestemming voor optionele cookies, Google Ireland Ltd. (Google Analytics 4) en Meta Platforms Ireland Ltd. (Pixel en Conversions API). Met elk van hen gelden afspraken over gegevensbescherming.",
        "Je kan inzage, verbetering, wissing of overdracht van je gegevens vragen via info@playcityadventures.com. Je kan ook een klacht indienen bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).",
      ],
    },
    en: {
      title: "Privacy",
      paragraphs: [
        "The controller is the seller of City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgium, enterprise number 0690.980.290.",
        "For an order we keep your name, email, country, optional company name and VAT number, the adventures and language you chose, the amount, the payment status, and a partner code if you arrived through a hospitality link. You pay through Stripe; your card details never reach us.",
        "If you give a game as a gift, we also keep the recipient’s name and email, your message and the delivery date. We use them only to deliver the gift and send the recipient nothing else. Please check with the recipient first.",
        "If you request the free Bruges teaser, we keep your email address, language, city and the time of signup. We send the teaser immediately and one follow-up email about the Bruges games after two days. You can unsubscribe in 1 click from those emails. The legal basis is your request for the teaser. After you unsubscribe we keep a record of that so we do not mail you again.",
        "We use this to deliver the order, issue the invoice and account for VAT, limit abuse of download links and, where a partner is attached, calculate a commission. The legal basis is the contract, the legal duty to keep accounts, and for the commission the legitimate interest in attributing an agreed referral.",
        "Download links work for 7 days. Order and invoice records are kept as long as Belgian accounting law requires (currently ten years). Data from partner applications that do not go ahead is deleted within a year.",
        "We count visits anonymously, without cookies and without personal profiles. For each page viewed we keep only the page, the website you came from, the country, the device type (mobile, tablet or computer) and any campaign codes in the link. We do not store your IP address or browser details. This count is deleted after 400 days. We also use Cloudflare Web Analytics, which works without cookies too. We do not sell data.",
        "If you accept optional cookies, we may load Google Analytics 4 in your browser to measure page views, product views, teaser signups, checkout and purchases, and we may load the Meta Pixel and, after a purchase or a free-teaser signup, send a matching server event through the Meta Conversions API. We hash your email address for Meta. Without that consent we do not load Google Analytics or the Pixel, we do not set analytics or marketing cookies, and we do not send Conversions API events. You can withdraw consent later under Cookie settings in the footer. Campaign codes from an ad link (utm_source, utm_medium, utm_campaign, utm_content) stay in first-party session storage so an order or teaser signup can be attributed to that campaign.",
        "Processors working for us: Stripe (payments), Resend (order and partner email), Brevo (teaser emails), Cloudflare (hosting, file storage and visit statistics) and, only after consent to optional cookies, Google Ireland Ltd. (Google Analytics 4) and Meta Platforms Ireland Ltd. (Pixel and Conversions API). Data protection terms apply with each of them.",
        "You can ask for access, correction, erasure or a copy of your data via info@playcityadventures.com. You can also complain to the Belgian data protection authority (Gegevensbeschermingsautoriteit / Autorité de protection des données).",
      ],
    },
    fr: {
      title: "Vie privée",
      paragraphs: [
        "Le responsable du traitement est le vendeur de City Adventures : The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgique, numéro d’entreprise 0690.980.290.",
        "Pour une commande nous gardons votre nom, votre e-mail, votre pays, éventuellement le nom de société et le numéro de TVA, les aventures et la langue choisies, le montant, l’état du paiement et un code partenaire si vous êtes arrivé par un lien d’hébergement. Vous payez via Stripe ; vos données de carte ne nous parviennent jamais.",
        "Si vous offrez un jeu, nous gardons aussi le nom et l’e-mail du destinataire, votre message et la date d’envoi. Nous les utilisons uniquement pour livrer le cadeau et n’envoyons rien d’autre au destinataire. Prévenez-le d’abord.",
        "Si vous demandez l’extrait gratuit de Bruges, nous gardons votre adresse e-mail, la langue, la ville et l’heure d’inscription. Nous envoyons l’extrait tout de suite et un seul e-mail de suivi sur les jeux de Bruges après deux jours. Vous pouvez vous désinscrire en 1 clic depuis ces e-mails. La base légale est votre demande de l’extrait. Après désinscription, nous gardons une trace afin de ne plus vous écrire.",
        "Nous utilisons ces données pour livrer la commande, établir la facture et la TVA, limiter l’abus des liens de téléchargement et, s’il y a un partenaire, calculer une commission. La base légale est le contrat, l’obligation comptable légale et, pour la commission, l’intérêt légitime d’attribuer une recommandation convenue.",
        "Les liens de téléchargement fonctionnent 7 jours. Les données de commande et de facture sont conservées aussi longtemps que l’exige le droit comptable belge (actuellement dix ans). Les données des demandes de partenariat qui n’aboutissent pas sont effacées dans l’année.",
        "Nous comptons les visites de façon anonyme, sans cookies et sans profils personnels. Pour chaque page vue, nous gardons uniquement la page, le site d’où vous venez, le pays, le type d’appareil (mobile, tablette ou ordinateur) et les éventuels codes de campagne du lien. Nous ne conservons ni votre adresse IP ni les données de votre navigateur. Ce comptage est effacé après 400 jours. Nous utilisons aussi Cloudflare Web Analytics, qui fonctionne également sans cookies. Nous ne vendons pas de données.",
        "Si vous acceptez les cookies optionnels, nous pouvons charger Google Analytics 4 dans votre navigateur pour mesurer les pages vues, les vues produit, les demandes d’extrait, le paiement et les achats, et charger le Pixel Meta et, après un achat ou une demande de l’extrait gratuit, envoyer un événement serveur correspondant via l’API Conversions de Meta. Nous hachons alors votre adresse e-mail pour Meta. Sans ce consentement, nous ne chargeons ni Google Analytics ni le Pixel, nous ne posons pas de cookies d’analyse ou marketing et nous n’envoyons pas d’événement Conversions API. Vous pouvez retirer votre choix plus tard via Paramètres des cookies dans le pied de page. Les codes de campagne d’un lien publicitaire (utm_source, utm_medium, utm_campaign, utm_content) restent dans le stockage de session first-party, pour attribuer une commande ou une demande d’extrait à cette campagne.",
        "Sous-traitants qui travaillent pour nous : Stripe (paiements), Resend (e-mails de commande et partenaires), Brevo (e-mails de l’extrait), Cloudflare (hébergement, stockage des fichiers et statistiques de visite) et, uniquement après consentement aux cookies optionnels, Google Ireland Ltd. (Google Analytics 4) et Meta Platforms Ireland Ltd. (Pixel et API Conversions). Des engagements de protection des données s’appliquent avec chacun d’eux.",
        "Vous pouvez demander l’accès, la rectification, l’effacement ou une copie de vos données via info@playcityadventures.com. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données (autoriteprotectiondonnees.be).",
      ],
    },
    de: {
      title: "Datenschutz",
      paragraphs: [
        "Verantwortlicher ist der Verkäufer von City Adventures: The Botanist BV, Lippenslaan 278, 8300 Knokke-Heist, Belgien, Unternehmensnummer 0690.980.290.",
        "Für eine Bestellung speichern wir Name, E-Mail, Land, optional Firmenname und USt-IdNr., die gewählten Abenteuer und die Sprache, den Betrag, den Zahlungsstatus und einen Partnercode, wenn du über einen Unterkunftslink kamst. Du bezahlst über Stripe; deine Kartendaten erreichen uns nie.",
        "Verschenkst du ein Spiel, speichern wir auch Name und E-Mail der beschenkten Person, deine Nachricht und das Versanddatum. Wir nutzen sie nur, um das Geschenk zuzustellen, und senden der Person sonst nichts. Frag sie bitte vorher.",
        "Wenn du die kostenlose Brügge-Vorschau anforderst, speichern wir deine E-Mail-Adresse, die Sprache, die Stadt und den Zeitpunkt. Wir senden die Vorschau sofort und nach zwei Tagen eine einmalige E-Mail zu unseren Brügge-Spielen. Abmelden kannst du dich mit 1 Klick in diesen E-Mails. Rechtsgrundlage ist deine Anfrage der Vorschau. Nach der Abmeldung speichern wir diesen Nachweis, damit wir dich nicht erneut anschreiben.",
        "Wir nutzen das, um die Bestellung zu liefern, die Rechnung und die Mehrwertsteuer zu erstellen, Missbrauch von Download-Links zu begrenzen und, wenn ein Partner beteiligt ist, eine Provision zu berechnen. Rechtsgrundlage sind der Vertrag, die gesetzliche Buchführungspflicht und für die Provision das berechtigte Interesse, eine vereinbarte Empfehlung zuzuordnen.",
        "Download-Links gelten 7 Tage. Bestell- und Rechnungsdaten bewahren wir so lange auf, wie das belgische Buchhaltungsrecht es verlangt (derzeit zehn Jahre). Daten aus Partneranfragen, die nicht zustande kommen, löschen wir innerhalb eines Jahres.",
        "Besuche zählen wir anonym, ohne Cookies und ohne persönliche Profile. Pro aufgerufener Seite speichern wir nur die Seite, die Website, von der du kamst, das Land, den Gerätetyp (Mobil, Tablet oder Computer) und eventuelle Kampagnencodes im Link. Deine IP-Adresse und Browserdaten speichern wir nicht. Diese Zählung wird nach 400 Tagen gelöscht. Zusätzlich nutzen wir Cloudflare Web Analytics, das ebenfalls ohne Cookies funktioniert. Wir verkaufen keine Daten.",
        "Wenn du optionale Cookies akzeptierst, können wir Google Analytics 4 in deinem Browser laden, um Seitenaufrufe, Produktansichten, Vorschau-Anfragen, Checkout und Käufe zu messen, und das Meta-Pixel laden sowie nach einem Kauf oder einer Anfrage der kostenlosen Vorschau ein passendes Server-Ereignis über die Meta Conversions API senden. Für Meta hashen wir deine E-Mail-Adresse. Ohne diese Einwilligung laden wir weder Google Analytics noch das Pixel, setzen keine Analyse- oder Marketing-Cookies und senden keine Conversions-API-Ereignisse. Du kannst die Wahl später unter Cookie-Einstellungen in der Fußzeile widerrufen. Kampagnencodes aus einem Anzeigenlink (utm_source, utm_medium, utm_campaign, utm_content) bleiben im first-party Sitzungsspeicher, damit eine Bestellung oder Vorschau-Anfrage dieser Kampagne zugeordnet werden kann.",
        "Auftragsverarbeiter, die für uns arbeiten: Stripe (Zahlungen), Resend (Bestell- und Partner-E-Mail), Brevo (Vorschau-E-Mails), Cloudflare (Hosting, Speicherung der Dateien und Besuchsstatistik) und, nur nach Einwilligung zu optionalen Cookies, Google Ireland Ltd. (Google Analytics 4) und Meta Platforms Ireland Ltd. (Pixel und Conversions API). Mit jedem von ihnen gelten Datenschutzvereinbarungen.",
        "Du kannst Auskunft, Berichtigung, Löschung oder eine Kopie deiner Daten über info@playcityadventures.com verlangen. Eine Beschwerde kannst du bei der belgischen Datenschutzbehörde (Gegevensbeschermingsautoriteit) einlegen.",
      ],
    },
  },
  cookies: {
    nl: {
      title: "Cookies",
      paragraphs: [
        "Noodzakelijke cookies laten de winkel werken. Analyse-cookies van Google Analytics 4 en marketingcookies van Meta laden we alleen als je daarvoor kiest in de cookiebanner.",
        "pca_cookie_consent onthoudt 6 maanden of je optionele cookies aanvaardde (all) of enkel noodzakelijke cookies koos (necessary). SameSite=Lax, first-party.",
        "NEXT_LOCALE onthoudt de taal die je koos. ca_cur onthoudt de munt waarin je de prijzen wilt zien (je betaalt altijd in euro).",
        "ca_ref en ca_sid onthouden 30 dagen de partnercode van een logies als je via hun link of QR-code kwam, zodat een bestelling aan dat logies toegerekend kan worden. Ze zijn httpOnly en bevatten geen persoonsgegevens.",
        "ca_partner is een sessiecookie voor het partnerportaal en wordt pas gezet nadat een partner inlogt.",
        "pca_utm en de sessieopslag van je browser onthouden campagnecodes (utm_source, utm_medium, utm_campaign, utm_content) van de link waarmee je binnenkwam, zodat een bestelling of proefspelaanvraag aan die campagne gekoppeld kan worden. Dat is first-party attributie, geen advertentieprofiel.",
        "Als je Aanvaarden kiest, kan Google Analytics 4 cookies zoals _ga en _ga_* zetten en meten we paginabezoeken, productweergaven, proefspelaanvragen, checkout en aankopen. Die analysecookies worden alleen geplaatst na toestemming. Meta Pixel kan dan cookies zoals _fbp zetten. We sturen ook, waar nodig, een serverevenement via de Meta Conversions API. Kies je Enkel noodzakelijke, of trek je later je keuze in via Cookie-instellingen in de voettekst, dan laden we Google Analytics en de Pixel niet, zetten we geen _ga-, _ga_*- of _fbp-cookies en sturen we geen analyse- of marketingevenementen.",
        "Je mandje staat in de lokale opslag van je browser, niet in een cookie. Je kan cookies en lokale opslag altijd wissen in je browser; zonder ca_ref wordt een volgende bestelling niet aan een partner toegerekend.",
      ],
    },
    en: {
      title: "Cookies",
      paragraphs: [
        "Necessary cookies keep the shop working. We load Google Analytics 4 analytics cookies and Meta marketing cookies only if you choose that in the cookie banner.",
        "pca_cookie_consent remembers for 6 months whether you accepted optional cookies (all) or chose necessary cookies only (necessary). SameSite=Lax, first-party.",
        "NEXT_LOCALE remembers the language you chose. ca_cur remembers the currency you want to see prices in (you always pay in euros).",
        "ca_ref and ca_sid remember for 30 days the partner code of a property if you came through its link or QR code, so an order can be attributed to that property. They are httpOnly and hold no personal data.",
        "ca_partner is a session cookie for the partner portal and is set only after a partner logs in.",
        "pca_utm and your browser’s session storage remember campaign codes (utm_source, utm_medium, utm_campaign, utm_content) from the link you arrived on, so an order or teaser signup can be attributed to that campaign. That is first-party attribution, not an advertising profile.",
        "If you choose Accept, Google Analytics 4 may set cookies such as _ga and _ga_* and we measure page views, product views, teaser signups, checkout and purchases. Those analytics cookies are placed only after consent. The Meta Pixel may then set cookies such as _fbp. Where needed we also send a server event through the Meta Conversions API. If you choose Necessary only, or later withdraw consent under Cookie settings in the footer, we do not load Google Analytics or the Pixel, we do not set _ga, _ga_* or _fbp cookies, and we do not send analytics or marketing events.",
        "Your cart is kept in your browser’s local storage, not in a cookie. You can always clear cookies and local storage in your browser; without ca_ref, a later order is not attributed to a partner.",
      ],
    },
    fr: {
      title: "Cookies",
      paragraphs: [
        "Les cookies nécessaires font fonctionner la boutique. Nous ne chargeons les cookies d’analyse Google Analytics 4 et les cookies marketing Meta que si vous le choisissez dans le bandeau cookies.",
        "pca_cookie_consent retient 6 mois si vous avez accepté les cookies optionnels (all) ou seulement les cookies nécessaires (necessary). SameSite=Lax, first-party.",
        "NEXT_LOCALE retient la langue choisie. ca_cur retient la devise dans laquelle vous voulez voir les prix (vous payez toujours en euros).",
        "ca_ref et ca_sid retiennent 30 jours le code partenaire d’un hébergement si vous êtes arrivé par son lien ou son code QR, pour qu’une commande puisse lui être attribuée. Ils sont httpOnly et ne contiennent pas de données personnelles.",
        "ca_partner est un cookie de session pour le portail partenaire, posé uniquement après la connexion d’un partenaire.",
        "pca_utm et le stockage de session de votre navigateur retiennent les codes de campagne (utm_source, utm_medium, utm_campaign, utm_content) du lien d’arrivée, pour attribuer une commande ou une demande d’extrait à cette campagne. C’est une attribution first-party, pas un profil publicitaire.",
        "Si vous choisissez Accepter, Google Analytics 4 peut poser des cookies comme _ga et _ga_* et nous mesurons les pages vues, les vues produit, les demandes d’extrait, le paiement et les achats. Ces cookies d’analyse ne sont posés qu’après consentement. Le Pixel Meta peut alors poser des cookies comme _fbp. Au besoin, nous envoyons aussi un événement serveur via l’API Conversions de Meta. Si vous choisissez Nécessaires uniquement, ou si vous retirez plus tard votre choix via Paramètres des cookies dans le pied de page, nous ne chargeons ni Google Analytics ni le Pixel, nous ne posons pas de cookies _ga, _ga_* ou _fbp et nous n’envoyons pas d’événements d’analyse ou marketing.",
        "Votre panier est conservé dans le stockage local de votre navigateur, pas dans un cookie. Vous pouvez toujours effacer les cookies et le stockage local dans votre navigateur ; sans ca_ref, une commande suivante n’est pas attribuée à un partenaire.",
      ],
    },
    de: {
      title: "Cookies",
      paragraphs: [
        "Notwendige Cookies halten den Shop am Laufen. Analyse-Cookies von Google Analytics 4 und Marketing-Cookies von Meta laden wir nur, wenn du das im Cookie-Banner wählst.",
        "pca_cookie_consent merkt sich 6 Monate, ob du optionale Cookies akzeptiert hast (all) oder nur notwendige Cookies gewählt hast (necessary). SameSite=Lax, first-party.",
        "NEXT_LOCALE merkt sich die gewählte Sprache. ca_cur merkt sich die Währung, in der du Preise sehen möchtest (du bezahlst immer in Euro).",
        "ca_ref und ca_sid merken sich 30 Tage den Partnercode einer Unterkunft, wenn du über deren Link oder QR-Code kamst, damit eine Bestellung ihr zugeordnet werden kann. Sie sind httpOnly und enthalten keine personenbezogenen Daten.",
        "ca_partner ist ein Sitzungs-Cookie für das Partnerportal und wird erst nach der Anmeldung eines Partners gesetzt.",
        "pca_utm und der Sitzungsspeicher deines Browsers merken sich Kampagnencodes (utm_source, utm_medium, utm_campaign, utm_content) aus dem Link, über den du kamst, damit eine Bestellung oder Vorschau-Anfrage dieser Kampagne zugeordnet werden kann. Das ist first-party Zuordnung, kein Werbeprofil.",
        "Wählst du Akzeptieren, kann Google Analytics 4 Cookies wie _ga und _ga_* setzen und wir messen Seitenaufrufe, Produktansichten, Vorschau-Anfragen, Checkout und Käufe. Diese Analyse-Cookies werden erst nach der Einwilligung gesetzt. Das Meta-Pixel kann dann Cookies wie _fbp setzen. Wo nötig senden wir auch ein Server-Ereignis über die Meta Conversions API. Wählst du Nur notwendige, oder widerrufst du später unter Cookie-Einstellungen in der Fußzeile, laden wir weder Google Analytics noch das Pixel, setzen keine _ga-, _ga_*- oder _fbp-Cookies und senden keine Analyse- oder Marketing-Ereignisse.",
        "Dein Warenkorb liegt im lokalen Speicher deines Browsers, nicht in einem Cookie. Du kannst Cookies und lokalen Speicher jederzeit im Browser löschen; ohne ca_ref wird eine spätere Bestellung keinem Partner zugeordnet.",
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
  return localized[(locale === "es" || locale === "it" ? "en" : locale) as "nl" | "en" | "fr" | "de"] ?? localized.en;
}
