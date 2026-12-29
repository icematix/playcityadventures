/**
 * Frequently asked questions, per shop language. Facts follow the catalog
 * (prisma/games.ts) and the terms (src/content/legal.ts); keep them in step.
 * `link` points to a page inside the shop (without the locale prefix).
 */
export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const FAQ: Record<"nl" | "en" | "fr" | "de" | "es" | "it", FaqItem[]> = {
  nl: [
    {
      q: "Hoe werkt een City Adventures-spel?",
      a: "Je kiest een stad en een spel en rekent af. Meteen daarna krijg je een e-mail met de downloadlink. Je print de bestanden thuis of speelt op je gsm, en volgt de route door de stad. Bij elke halte los je een opdracht op en het verhaal brengt je naar de volgende plek. Je speelt zelfstandig, wanneer het jou past, zonder gids of afspraak.",
      link: { href: "/how-it-works", label: "Zo werkt het" },
    },
    {
      q: "Voor welke leeftijd zijn de spellen?",
      a: "De kinderspellen zijn voor kinderen van 6 tot 12, samen met een volwassene. De detectivespellen zijn voor volwassenen en tieners vanaf 16. Met een gezinsbundel krijg je beide spellen van een stad, zodat iedereen meespeelt.",
    },
    {
      q: "Hoe lang duurt een spel en hoe ver wandel je?",
      a: "Reken op ongeveer 1 tot 3 uur voor een kinderspel en 2 tot 4 uur voor een spel voor volwassenen, pauzes inbegrepen. De routes zijn meestal 1,5 tot 6 km lang. Op elke productpagina staan het aantal haltes, de afstand en de duur van dat spel.",
    },
    {
      q: "Moet ik alles printen?",
      a: "Printen geeft de leukste ervaring: elk spel heeft printbestanden op A4 en US Letter, in kleur en printvriendelijk. Je kunt ook op je gsm spelen met de gsm-versie die bij elk spel zit.",
    },
    {
      q: "Kan ik het eerst gratis proberen?",
      a: "Ja. Op de stadspagina's en bij de kinderspellen kun je een gratis proefpagina downloaden: een echte pagina uit het spel om te printen en te bekijken. Je hoeft er geen e-mailadres voor in te vullen.",
      link: { href: "/destinations", label: "Kies een stad" },
    },
    {
      q: "In welke talen zijn de spellen beschikbaar?",
      a: "De spellen voor Brugge, Amsterdam, Parijs, Londen, Rome en New York zijn er in het Nederlands, Engels, Frans en Duits. Barcelona, Venetië en Edinburgh zijn voorlopig alleen in het Engels. Je kiest de taal van de bestanden in je winkelmandje.",
    },
    {
      q: "Hoe lang blijft mijn downloadlink geldig?",
      a: "De link in je e-mail werkt zeven dagen, tot 30 downloads. Download de bestanden dus meteen en bewaar ze. Is de link verlopen, vraag dan een nieuwe aan via Bestelling opzoeken, met je e-mailadres en ordernummer.",
      link: { href: "/orders/lookup", label: "Bestelling opzoeken" },
    },
    {
      q: "Kan ik een spel cadeau geven?",
      a: "Ja. Vink bij het afrekenen 'Dit is een cadeau' aan, vul naam en e-mailadres van de ontvanger in, eventueel met een persoonlijke boodschap en een verzenddatum tot een jaar vooruit. De ontvanger krijgt een eigen mail met de downloadlink, zonder prijzen.",
    },
    {
      q: "Met hoeveel mensen mag ik spelen?",
      a: "Eén aankoop is bedoeld voor één gezin of één groep die samen speelt. Print gerust een extra exemplaar voor wie meespeelt. Doorverkopen, publiek delen of laten spelen door opeenvolgende gasten in een zaak mag niet zonder aparte afspraak.",
      link: { href: "/partners", label: "Voor hotels en B&B's" },
    },
    {
      q: "Wat als het regent?",
      a: "Je speelt wanneer je wilt, dus je kunt gewoon een droge dag kiezen: de bestanden blijven van jou. Zit je toch binnen, kijk dan naar onze ideeën voor binnen.",
      link: { href: "/indoor", label: "Ideeën voor binnen" },
    },
    {
      q: "Hoe betaal ik en is dat veilig?",
      a: "Je betaalt veilig via Stripe. Je kaartgegevens komen niet bij ons terecht. Bij het afrekenen rekenen we de btw van je land aan, inbegrepen in het totaal.",
    },
    {
      q: "Kan ik mijn aankoop terugsturen?",
      a: "Omdat de bestanden meteen na betaling klaarstaan, vervalt het herroepingsrecht zodra de download beschikbaar is; daar stem je bij het afrekenen mee in. Werkt een bestand niet of ontbreekt er iets, mail ons dan binnen 30 dagen: we sturen een vervangend bestand of een nieuwe link, en lukt dat niet, dan betalen we dat spel terug.",
      link: { href: "/legal/terms", label: "Algemene voorwaarden" },
    },
  ],
  en: [
    {
      q: "How does a City Adventures game work?",
      a: "Pick a city and a game and check out. Straight after, you get an email with the download link. Print the files at home or play on your phone, then follow the route through the city. At each stop you solve a task and the story leads you to the next place. You play on your own, whenever it suits you, without a guide or booking.",
      link: { href: "/how-it-works", label: "How it works" },
    },
    {
      q: "What ages are the games for?",
      a: "The kids’ games are for children aged 6 to 12, played with a grown-up. The detective games are for adults and teens from 16. A family bundle gives you both games for a city, so everyone joins in.",
    },
    {
      q: "How long does a game take and how far do you walk?",
      a: "Allow about 1 to 3 hours for a kids’ game and 2 to 4 hours for an adult game, breaks included. Routes are mostly 1.5 to 6 km long. Each product page lists the stops, distance and time for that game.",
    },
    {
      q: "Do I have to print everything?",
      a: "Printing gives the best experience: every game has print files in A4 and US Letter, in colour and printer-friendly. You can also play on your phone with the phone edition included with every game.",
    },
    {
      q: "Can I try it for free first?",
      a: "Yes. On the city pages and with the kids’ games you can download a free sample page: a real page from the game to print and look at. No email address needed.",
      link: { href: "/destinations", label: "Choose a city" },
    },
    {
      q: "Which languages are the games in?",
      a: "The games for Bruges, Amsterdam, Paris, London, Rome and New York come in Dutch, English, French and German. Barcelona, Venice and Edinburgh are in English for now. You choose the language of the files in your cart.",
    },
    {
      q: "How long does my download link work?",
      a: "The link in your email works for seven days, up to 30 downloads, so download and keep the files straight away. If it has expired, ask for a new one under Find your order, with your email and order number.",
      link: { href: "/orders/lookup", label: "Find your order" },
    },
    {
      q: "Can I give a game as a gift?",
      a: "Yes. Tick 'This is a gift' at checkout and enter the recipient’s name and email, with a personal message and a delivery date up to a year ahead if you like. The recipient gets their own email with the download link, without prices.",
    },
    {
      q: "How many people can play?",
      a: "One purchase is meant for one household or one group playing together. Feel free to print an extra copy for whoever joins. Reselling, sharing publicly or letting successive guests play in a venue is not allowed without a separate agreement.",
      link: { href: "/partners", label: "For hotels and B&Bs" },
    },
    {
      q: "What if it rains?",
      a: "You play whenever you like, so you can simply pick a dry day: the files stay yours. Stuck inside anyway? Have a look at our indoor ideas.",
      link: { href: "/indoor", label: "Indoor ideas" },
    },
    {
      q: "How do I pay, and is it safe?",
      a: "You pay securely through Stripe. Your card details never reach us. At checkout we charge the VAT of your country, included in the total.",
    },
    {
      q: "Can I return my purchase?",
      a: "Because the files are ready straight after payment, the right of withdrawal ends once the download is available; you agree to this at checkout. If a file does not work or something is missing, email us within 30 days: we send a replacement file or a new link, and if that fails we refund that game.",
      link: { href: "/legal/terms", label: "Terms" },
    },
  ],
  fr: [
    {
      q: "Comment fonctionne un jeu City Adventures ?",
      a: "Choisissez une ville et un jeu, puis payez. Juste après, vous recevez un e-mail avec le lien de téléchargement. Imprimez les fichiers chez vous ou jouez sur votre téléphone, puis suivez le parcours dans la ville. À chaque étape vous résolvez une mission et l’histoire vous mène au lieu suivant. Vous jouez en autonomie, quand cela vous convient, sans guide ni réservation.",
      link: { href: "/how-it-works", label: "Comment ça marche" },
    },
    {
      q: "Pour quel âge sont les jeux ?",
      a: "Les jeux pour enfants s’adressent aux 6 à 12 ans, avec un adulte. Les jeux d’enquête sont pour les adultes et les ados dès 16 ans. Avec un lot famille, vous recevez les deux jeux d’une ville et tout le monde participe.",
    },
    {
      q: "Combien de temps dure un jeu et quelle distance marche-t-on ?",
      a: "Comptez environ 1 à 3 heures pour un jeu enfants et 2 à 4 heures pour un jeu adultes, pauses comprises. Les parcours font en général 1,5 à 6 km. Chaque page produit indique les étapes, la distance et la durée du jeu.",
    },
    {
      q: "Faut-il tout imprimer ?",
      a: "L’impression offre la meilleure expérience : chaque jeu contient des fichiers A4 et US Letter, en couleur et en version économique. Vous pouvez aussi jouer sur votre téléphone avec la version mobile incluse dans chaque jeu.",
    },
    {
      q: "Puis-je d’abord essayer gratuitement ?",
      a: "Oui. Sur les pages des villes et avec les jeux pour enfants, vous pouvez télécharger une page d’essai gratuite : une vraie page du jeu à imprimer et à découvrir. Aucune adresse e-mail n’est demandée.",
      link: { href: "/destinations", label: "Choisir une ville" },
    },
    {
      q: "Dans quelles langues sont les jeux ?",
      a: "Les jeux de Bruges, Amsterdam, Paris, Londres, Rome et New York existent en néerlandais, anglais, français et allemand. Barcelone, Venise et Édimbourg sont pour l’instant en anglais. Vous choisissez la langue des fichiers dans votre panier.",
    },
    {
      q: "Combien de temps mon lien de téléchargement reste-t-il valable ?",
      a: "Le lien de votre e-mail fonctionne sept jours, jusqu’à 30 téléchargements : téléchargez et gardez les fichiers tout de suite. S’il a expiré, demandez-en un nouveau via Retrouver ma commande, avec votre e-mail et votre numéro de commande.",
      link: { href: "/orders/lookup", label: "Retrouver ma commande" },
    },
    {
      q: "Puis-je offrir un jeu ?",
      a: "Oui. Cochez « C’est un cadeau » au paiement et indiquez le nom et l’e-mail du destinataire, avec un message personnel et une date d’envoi jusqu’à un an à l’avance si vous le souhaitez. Le destinataire reçoit son propre e-mail avec le lien, sans les prix.",
    },
    {
      q: "À combien peut-on jouer ?",
      a: "Un achat est prévu pour un foyer ou un groupe qui joue ensemble. Imprimez sans souci un exemplaire en plus pour ceux qui vous accompagnent. La revente, le partage public ou l’usage par des clients successifs dans un établissement ne sont pas permis sans accord séparé.",
      link: { href: "/partners", label: "Pour hôtels et B&B" },
    },
    {
      q: "Et s’il pleut ?",
      a: "Vous jouez quand vous voulez : choisissez simplement un jour sec, les fichiers restent à vous. Coincés à l’intérieur ? Découvrez nos idées pour l’intérieur.",
      link: { href: "/indoor", label: "Idées pour l’intérieur" },
    },
    {
      q: "Comment payer, et est-ce sûr ?",
      a: "Vous payez en toute sécurité via Stripe. Vos données de carte ne nous parviennent jamais. Au paiement, nous appliquons la TVA de votre pays, comprise dans le total.",
    },
    {
      q: "Puis-je retourner mon achat ?",
      a: "Comme les fichiers sont disponibles juste après le paiement, le droit de rétractation prend fin dès que le téléchargement est disponible ; vous l’acceptez au paiement. Si un fichier ne fonctionne pas ou s’il manque quelque chose, écrivez-nous dans les 30 jours : nous envoyons un fichier de remplacement ou un nouveau lien, et sinon nous remboursons ce jeu.",
      link: { href: "/legal/terms", label: "Conditions générales" },
    },
  ],
  de: [
    {
      q: "Wie funktioniert ein City-Adventures-Spiel?",
      a: "Du wählst eine Stadt und ein Spiel und bezahlst. Direkt danach bekommst du eine E-Mail mit dem Download-Link. Du druckst die Dateien zu Hause aus oder spielst auf dem Handy und folgst der Route durch die Stadt. An jeder Station löst du eine Aufgabe, und die Geschichte führt dich zum nächsten Ort. Du spielst auf eigene Faust, wann es dir passt, ohne Führung oder Termin.",
      link: { href: "/how-it-works", label: "So funktioniert’s" },
    },
    {
      q: "Für welches Alter sind die Spiele?",
      a: "Die Kinderspiele sind für Kinder von 6 bis 12 Jahren mit einem Erwachsenen. Die Detektivspiele sind für Erwachsene und Jugendliche ab 16. Mit einem Familienpaket bekommst du beide Spiele einer Stadt, damit alle mitspielen.",
    },
    {
      q: "Wie lange dauert ein Spiel und wie weit läuft man?",
      a: "Rechne mit etwa 1 bis 3 Stunden für ein Kinderspiel und 2 bis 4 Stunden für ein Spiel für Erwachsene, Pausen inklusive. Die Routen sind meist 1,5 bis 6 km lang. Auf jeder Produktseite stehen Stationen, Strecke und Dauer des Spiels.",
    },
    {
      q: "Muss ich alles ausdrucken?",
      a: "Ausgedruckt macht es am meisten Spaß: Jedes Spiel hat Druckdateien in A4 und US Letter, farbig und druckerfreundlich. Du kannst auch auf dem Handy spielen, mit der Handy-Version, die bei jedem Spiel dabei ist.",
    },
    {
      q: "Kann ich es zuerst kostenlos ausprobieren?",
      a: "Ja. Auf den Stadtseiten und bei den Kinderspielen kannst du eine kostenlose Probeseite herunterladen: eine echte Seite aus dem Spiel zum Ausdrucken und Anschauen. Eine E-Mail-Adresse brauchst du dafür nicht.",
      link: { href: "/destinations", label: "Stadt wählen" },
    },
    {
      q: "In welchen Sprachen gibt es die Spiele?",
      a: "Die Spiele für Brügge, Amsterdam, Paris, London, Rom und New York gibt es auf Niederländisch, Englisch, Französisch und Deutsch. Barcelona, Venedig und Edinburgh sind vorerst nur auf Englisch. Die Sprache der Dateien wählst du im Warenkorb.",
    },
    {
      q: "Wie lange ist mein Download-Link gültig?",
      a: "Der Link in deiner E-Mail funktioniert sieben Tage, bis zu 30 Downloads. Lade die Dateien also gleich herunter und speichere sie. Ist er abgelaufen, fordere unter Bestellung finden mit E-Mail-Adresse und Bestellnummer einen neuen an.",
      link: { href: "/orders/lookup", label: "Bestellung finden" },
    },
    {
      q: "Kann ich ein Spiel verschenken?",
      a: "Ja. Kreuze an der Kasse „Das ist ein Geschenk“ an und gib Name und E-Mail der beschenkten Person ein, auf Wunsch mit persönlicher Nachricht und einem Versanddatum bis zu einem Jahr im Voraus. Die Person bekommt eine eigene E-Mail mit dem Download-Link, ohne Preise.",
    },
    {
      q: "Mit wie vielen Leuten darf ich spielen?",
      a: "Ein Kauf ist für einen Haushalt oder eine Gruppe gedacht, die zusammen spielt. Drucke gern ein zusätzliches Exemplar für alle, die mitmachen. Weiterverkauf, öffentliches Teilen oder das Spielen durch wechselnde Gäste in einem Betrieb ist ohne gesonderte Vereinbarung nicht erlaubt.",
      link: { href: "/partners", label: "Für Hotels und B&Bs" },
    },
    {
      q: "Und wenn es regnet?",
      a: "Du spielst, wann du willst – such dir einfach einen trockenen Tag aus, die Dateien bleiben deine. Doch drinnen festgehalten? Schau dir unsere Ideen für drinnen an.",
      link: { href: "/indoor", label: "Ideen für drinnen" },
    },
    {
      q: "Wie bezahle ich und ist das sicher?",
      a: "Du bezahlst sicher über Stripe. Deine Kartendaten erreichen uns nie. An der Kasse berechnen wir die Mehrwertsteuer deines Landes, im Gesamtbetrag enthalten.",
    },
    {
      q: "Kann ich meinen Kauf zurückgeben?",
      a: "Da die Dateien direkt nach der Zahlung bereitstehen, erlischt das Widerrufsrecht, sobald der Download verfügbar ist; dem stimmst du an der Kasse zu. Funktioniert eine Datei nicht oder fehlt etwas, schreib uns innerhalb von 30 Tagen: Wir senden eine Ersatzdatei oder einen neuen Link, und klappt das nicht, erstatten wir dieses Spiel.",
      link: { href: "/legal/terms", label: "AGB" },
    },
  ],
  es: [
    {
      q: "¿Cómo funciona un juego de City Adventures?",
      a: "Eliges ciudad y juego, pagas de forma segura y recibes al instante el enlace de descarga. Puedes jugar directamente en tu smartphone (PDF interactivo sin instalar ninguna app y 100 % offline) o imprimir la versión A4 en color o ahorro de tinta.",
      link: { href: "/how-it-works", label: "Cómo funciona" },
    },
    {
      q: "¿Para qué edades es Brujas Kids?",
      a: "Una sola compra incluye AMBOS niveles completos: 6–8 años y 9–12 años (6 PDF en total en tu idioma: Smartphone interactivo, A4 Color Premium y A4 Ahorro de tinta para cada franja de edad).",
    },
    {
      q: "¿Necesito conexión a internet o una app durante el paseo?",
      a: "No. Una vez descargados los PDF en tu teléfono (o impresos en papel), todo funciona 100 % sin conexión y sin cuentas ni aplicaciones.",
    },
    {
      q: "¿Necesito comprar una copia por cada persona?",
      a: "No. Una sola compra (€9,95 para Brujas Kids) sirve para toda la familia o grupo.",
    },
  ],
  it: [
    {
      q: "Come funziona un gioco di City Adventures?",
      a: "Scegli città e gioco, paghi in sicurezza e ricevi subito il link di download. Puoi giocare direttamente sullo smartphone (PDF interattivo senza app e 100% offline) oppure stampare la versione A4 a colori o a risparmio di inchiostro.",
      link: { href: "/how-it-works", label: "Come funziona" },
    },
    {
      q: "Per quali età è pensato Bruges Kids?",
      a: "Un solo acquisto include ENTRAMBI i livelli completi: 6–8 anni e 9–12 anni (6 PDF totali nella lingua scelta: Smartphone interattivo, A4 Colore Premium e A4 Risparmio inchiostro per ciascuna fascia d’età).",
    },
    {
      q: "Serve internet o un’app durante la passeggiata?",
      a: "No. Una volta scaricati i PDF sul telefono (o stampati su carta), tutto funziona 100% offline, senza account né app da installare.",
    },
    {
      q: "Devo acquistare una copia per ogni persona?",
      a: "No. Un solo acquisto (€9,95 per Bruges Kids) vale per tutta la famiglia o il gruppo.",
    },
  ],
};
