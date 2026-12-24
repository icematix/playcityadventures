/**
 * Shop translations of the English source texts in games.ts.
 * games.ts stays the source of truth: a language written there wins over this file.
 * Texts are written for shoppers: facts (stops, distance, time, file language) match games.ts.
 */

type Lang3 = { nl: string; fr: string; de: string };

export const destinationSummaries: Record<string, Partial<Lang3>> = {
  bruges: {
    fr: "Un petit guide pratique pour les familles dans le centre médiéval de Bruges, avec une chasse au trésor à imprimer qui transforme la balade en histoire. Le guide suit le parcours du jeu enfants, du Markt au Minnewater.",
    de: "Ein kurzer, praktischer Familienführer durch das mittelalterliche Zentrum von Brügge, dazu eine Schatzsuche zum Ausdrucken, die den Spaziergang in eine Geschichte verwandelt. Der Führer folgt der Route des Kinderspiels, vom Markt bis zum Minnewater.",
  },
  amsterdam: {
    fr: "Un petit guide pratique pour les familles dans le vieux centre d’Amsterdam, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, de la place du Dam au Magere Brug sur l’Amstel. Les jeux existent en français, anglais, néerlandais et allemand.",
    de: "Ein kurzer, praktischer Familienführer durch die Altstadt von Amsterdam, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, vom Dam bis zur Magere Brug über der Amstel. Die Spiele gibt es auf Deutsch, Englisch, Niederländisch und Französisch.",
  },
  paris: {
    nl: "Een korte, praktische gezinsgids voor een klassieke wandeling door het centrum van Parijs, plus een printbare speurtocht. De gids volgt de route van het kinderspel, van de Notre-Dame tot de Tuilerieëntuin.",
    fr: "Un petit guide pratique pour les familles, pour une balade classique au cœur de Paris, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, de Notre-Dame au jardin des Tuileries.",
    de: "Ein kurzer, praktischer Familienführer für einen klassischen Spaziergang durch das Zentrum von Paris, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, von Notre-Dame bis zum Tuilerien-Garten.",
  },
  "new-york": {
    nl: "Een korte, praktische gezinsgids voor een wandeling door Lower Manhattan, plus een printbare speurtocht. De gids volgt de route van het kinderspel, van Battery Park tot de Brooklyn Bridge.",
    fr: "Un petit guide pratique pour les familles, pour une balade dans Lower Manhattan, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, de Battery Park au pont de Brooklyn.",
    de: "Ein kurzer, praktischer Familienführer für einen Spaziergang durch Lower Manhattan, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, vom Battery Park bis zur Brooklyn Bridge.",
  },
  london: {
    nl: "Een korte, praktische gezinsgids voor een klassieke wandeling door Westminster, plus een printbare speurtocht. De gids volgt de route van het kinderspel, van Trafalgar Square tot de London Eye. De spellen bestaan in het Engels, Nederlands, Frans en Duits.",
    fr: "Un petit guide pratique pour les familles, pour une balade classique dans Westminster, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, de Trafalgar Square au London Eye. Les jeux existent en anglais, néerlandais, français et allemand.",
    de: "Ein kurzer, praktischer Familienführer für einen klassischen Spaziergang durch Westminster, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, vom Trafalgar Square bis zum London Eye. Die Spiele gibt es auf Englisch, Niederländisch, Französisch und Deutsch.",
  },
  rome: {
    fr: "Un petit guide pratique pour les familles, pour une balade dans le centre historique de Rome, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, de la Piazza Navona à la fontaine de Trevi. Les jeux existent en anglais, néerlandais, français et allemand.",
    de: "Ein kurzer, praktischer Familienführer für einen Spaziergang durch das historische Zentrum von Rom, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, von der Piazza Navona bis zum Trevi-Brunnen. Die Spiele gibt es auf Englisch, Niederländisch, Französisch und Deutsch.",
  },
  barcelona: {
    fr: "Un petit guide pratique pour les familles, pour une balade dans la vieille ville de Barcelone, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, du Palau de la Música Catalana à la Plaça Reial. Les fichiers du jeu sont en anglais.",
    de: "Ein kurzer, praktischer Familienführer für einen Spaziergang durch die Altstadt von Barcelona, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, vom Palau de la Música Catalana bis zur Plaça Reial. Die Spieldateien sind auf Englisch.",
  },
  venice: {
    fr: "Un petit guide pratique pour les familles, pour une balade à travers Cannaregio et Castello, avec un jeu de piste à imprimer. Le guide suit le parcours du jeu enfants, du Campo della Madonna dell’Orto au Campo Santa Maria Formosa. Les fichiers du jeu sont en anglais.",
    de: "Ein kurzer, praktischer Familienführer für einen Spaziergang durch Cannaregio und Castello, dazu eine Schnitzeljagd zum Ausdrucken. Der Führer folgt der Route des Kinderspiels, vom Campo della Madonna dell’Orto bis zum Campo Santa Maria Formosa. Die Spieldateien sind auf Englisch.",
  },
  edinburgh: {
    fr: "Deux jeux de piste illustrés dans la vieille ville d’Édimbourg, à faire en autonomie depuis les rues, les closes et les jardins publics, sans billet : une aventure magique en famille avec Isla la licorne, de Greyfriars Bobby jusqu’à la Canongate, et The Thirteenth Close, une enquête à travers les closes du Royal Mile pour les adultes et les ados. Les fichiers du jeu sont en anglais.",
    de: "Zwei illustrierte Stadtspiele auf eigene Faust durch die Altstadt von Edinburgh, gespielt von öffentlichen Straßen, Closes und Gärten aus, ohne Tickets: ein magisches Familienabenteuer mit dem Einhorn Isla von Greyfriars Bobby bis zur Canongate und The Thirteenth Close, eine Ermittlung durch die Closes der Royal Mile für Erwachsene und Jugendliche. Die Spieldateien sind auf Englisch.",
  },
  prague: {
    fr: "Deux jeux de piste illustrés à faire en autonomie dans Prague, depuis les rues, les cours et les ponts publics, sans billet : une chasse au trésor à plat dans la Vieille Ville pour les familles, de la Tour Poudrière à la Tour du pont de la Vieille Ville, et The Alchemist’s Last Experiment, une enquête d’alchimie de 1609 en descente du château de Prague au Clementinum pour les adultes et les ados. Les fichiers du jeu sont en anglais.",
    de: "Zwei illustrierte Stadtspiele auf eigene Faust durch Prag, gespielt von öffentlichen Straßen, Höfen und Brücken aus, ohne Tickets: eine flache Schatzsuche durch die Altstadt für Familien vom Pulverturm bis zum Altstädter Brückenturm und The Alchemist’s Last Experiment, ein Alchemie-Krimi aus dem Jahr 1609 bergab von der Prager Burg zum Clementinum für Erwachsene und Jugendliche. Die Spieldateien sind auf Englisch.",
  },
};

export const productTexts: Record<string, { summary: Partial<Lang3>; facts: Lang3 }> = {
  "bruges-kids": {
    summary: {
      fr: "Une chasse au trésor à imprimer pour les enfants de 6 à 12 ans et leurs adultes. Un œuf de dragon doré est caché quelque part dans Bruges. Fien, jeune gardienne de dragons, le petit dragon doré Glinster et la pie Ekster suivent 12 indices en plein air, du Markt au Minnewater. Disponible en français, anglais, néerlandais et allemand.",
      de: "Eine Schatzsuche zum Ausdrucken für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Irgendwo in Brügge ist ein goldenes Drachenei versteckt. Die junge Drachenhüterin Fien, der kleine goldene Drache Glinster und die Elster Ekster folgen 12 Hinweisen im Freien, vom Markt bis zum Minnewater. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 1,8 km · 60–90 minuten. Voor 2 tot 6 spelers.",
      fr: "12 étapes · environ 1,8 km · 60 à 90 minutes. Pour 2 à 6 joueurs.",
      de: "12 Stationen · etwa 1,8 km · 60–90 Minuten. Für 2 bis 6 Spieler.",
    },
  },
  "bruges-adult": {
    summary: {
      fr: "Une enquête en autonomie dans l’ancien quartier des marchands. Un antiquaire a disparu et son registre a été remplacé par un faux. Écrit pour les 16 ans et plus. Disponible en français, anglais, néerlandais et allemand.",
      de: "Ein Detektivspiel auf eigene Faust durch das alte Kaufmannsviertel. Ein Antiquitätenhändler ist verschwunden, und sein Geschäftsbuch wurde gegen eine Fälschung getauscht. Geschrieben ab 16 Jahren. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes plus een proloog · ongeveer 2,1 km · 90–150 minuten.",
      fr: "12 étapes plus un prologue · environ 2,1 km · 90 à 150 minutes.",
      de: "12 Stationen plus Prolog · etwa 2,1 km · 90–150 Minuten.",
    },
  },
  "amsterdam-kids": {
    summary: {
      fr: "Une aventure illustrée à imprimer pour les enfants de 6 à 12 ans et leurs adultes. Capitaine Gull, la cartographe des canaux, a perdu sa carte : un vent nommé Gale l’a déchirée en sept morceaux. La balade va de la place du Dam au Magere Brug. Disponible en français, anglais, néerlandais et allemand.",
      de: "Ein illustriertes Geschichtenabenteuer zum Ausdrucken für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Kapitänin Gull, die Grachten-Kartografin, hat ihre Karte verloren: Ein Wind namens Gale hat sie in sieben Teile gerissen. Der Weg führt vom Dam bis zur Magere Brug. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "7 haltes · ongeveer 2,2 km · 2–3 uur met pauzes. Twee leeftijdsniveaus op dezelfde pagina.",
      fr: "7 étapes · environ 2,2 km · 2 à 3 heures avec les pauses. Deux niveaux d’âge sur la même page.",
      de: "7 Stationen · etwa 2,2 km · 2–3 Stunden mit Pausen. Zwei Altersstufen auf derselben Seite.",
    },
  },
  "amsterdam-adult": {
    summary: {
      fr: "Un mystère à codes de la gare centrale au Jordaan. Une société fictive d’écrivains qui ne signent que sous pseudonyme se réunit ce soir, et l’une des six lettres est un faux. Disponible en français, anglais, néerlandais et allemand.",
      de: "Ein Chiffren-Krimi vom Hauptbahnhof bis in den Jordaan. Eine erfundene Gesellschaft von Schriftstellern, die nur mit Pseudonym unterschreiben, trifft sich heute Abend, und einer von sechs Briefen ist gefälscht. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "8 haltes · ongeveer 3,0 km · 2½–3½ uur met pauzes.",
      fr: "8 étapes · environ 3,0 km · 2 h 30 à 3 h 30 avec les pauses.",
      de: "8 Stationen · etwa 3,0 km · 2½–3½ Stunden mit Pausen.",
    },
  },
  "amsterdam-bundle": {
    summary: {
      fr: "Les Cartographes des Canaux et La Société des Noms de Plume. Disponible en français, anglais, néerlandais et allemand.",
      de: "Die Grachten-Kartenmacher und Die Gesellschaft der Pseudonyme. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 15 haltes: 2,2 km voor het kinderspel en 3,0 km voor het spel voor volwassenen.",
      fr: "Deux balades, 15 étapes au total : 2,2 km pour le jeu enfants et 3,0 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 15 Stationen: 2,2 km für das Kinderspiel und 3,0 km für das Spiel für Erwachsene.",
    },
  },
  "paris-kids": {
    summary: {
      nl: "Een printbare speurtocht voor kinderen van 6–12 jaar en hun volwassenen. Bijou de duif heeft de gouden ster gestolen. Gus, de kleine stenen waterspuwer van de Notre-Dame, volgt 12 aanwijzingen buiten, van het plein voor de kathedraal tot de Tuilerieëntuin. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "Un jeu de piste à imprimer pour les enfants de 6 à 12 ans et leurs adultes. Bijou le pigeon a volé l’étoile dorée. Gus, la petite gargouille de pierre de Notre-Dame, suit 12 indices en plein air, du parvis de la cathédrale au jardin des Tuileries. Disponible en français, anglais, néerlandais et allemand.",
      de: "Eine Schnitzeljagd zum Ausdrucken für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Die Taube Bijou hat den goldenen Stern gestohlen. Gus, der kleine steinerne Wasserspeier von Notre-Dame, folgt 12 Hinweisen im Freien, vom Vorplatz der Kathedrale bis zum Tuilerien-Garten. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 3,9 km · 2–3 uur met pauzes. Een kortere route, halte 7–12, is ongeveer 1,9 km en duurt 1 tot 1½ uur.",
      fr: "12 étapes · environ 3,9 km · 2 à 3 heures avec les pauses. Un parcours plus court, étapes 7 à 12, fait environ 1,9 km et dure 1 h à 1 h 30.",
      de: "12 Stationen · etwa 3,9 km · 2–3 Stunden mit Pausen. Eine kürzere Route, Stationen 7–12, ist etwa 1,9 km lang und dauert 1 bis 1½ Stunden.",
    },
  },
  "paris-adult": {
    summary: {
      nl: "Een zelfgeleid detectivespel van de Pont Alexandre III tot de Notre-Dame. Een zeldzame kaart is verwisseld voor een vervalsing. Geschreven voor 16 jaar en ouder. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "Une enquête en autonomie du pont Alexandre-III à Notre-Dame. Une carte rare a été remplacée par un faux. Écrit pour les 16 ans et plus. Disponible en français, anglais, néerlandais et allemand.",
      de: "Ein Detektivspiel auf eigene Faust von der Pont Alexandre III bis Notre-Dame. Eine seltene Karte wurde gegen eine Fälschung getauscht. Geschrieben ab 16 Jahren. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 5,8 km · 3–3½ uur met pauzes.",
      fr: "12 étapes · environ 5,8 km · 3 h à 3 h 30 avec les pauses.",
      de: "12 Stationen · etwa 5,8 km · 3–3½ Stunden mit Pausen.",
    },
  },
  "paris-bundle": {
    summary: {
      nl: "De waterspuwer en de gouden ster en De zaak van de verdwenen kaart. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "La gargouille et l’étoile d’or et L’affaire du plan disparu. Disponible en français, anglais, néerlandais et allemand.",
      de: "Der Wasserspeier und der goldene Stern und Der verschwundene Stadtplan. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 24 haltes: 3,9 km voor het kinderspel en 5,8 km voor het spel voor volwassenen.",
      fr: "Deux balades, 24 étapes au total : 3,9 km pour le jeu enfants et 5,8 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 24 Stationen: 3,9 km für das Kinderspiel und 5,8 km für das Spiel für Erwachsene.",
    },
  },
  "new-york-kids": {
    summary: {
      nl: "Een printbare, zelfgeleide speurtocht van Battery Park tot de Brooklyn Bridge, voor kinderen van 6–12 jaar en een volwassene. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "Un jeu de piste à imprimer, en autonomie, de Battery Park au pont de Brooklyn, pour les enfants de 6 à 12 ans et un adulte. Disponible en français, anglais, néerlandais et allemand.",
      de: "Eine Schnitzeljagd zum Ausdrucken, auf eigene Faust, vom Battery Park bis zur Brooklyn Bridge, für Kinder von 6 bis 12 Jahren und einen Erwachsenen. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 3,2 km · 2–3 uur met pauzes. Een kortere route van ongeveer 2 km, zo’n 1½ uur, zit erbij.",
      fr: "12 étapes · environ 3,2 km · 2 à 3 heures avec les pauses. Un parcours plus court d’environ 2 km, environ 1 h 30, est inclus.",
      de: "12 Stationen · etwa 3,2 km · 2–3 Stunden mit Pausen. Eine kürzere Route von etwa 2 km, rund 1½ Stunden, ist dabei.",
    },
  },
  "new-york-adult": {
    summary: {
      nl: "Een zelfgeleid detectivespel voor 16 jaar en ouder: een aparte wandeling van 12 haltes en 5,8 km, los van de route van het kinderspel door Lower Manhattan. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "Une enquête en autonomie pour les 16 ans et plus : une balade à part de 12 étapes et 5,8 km, distincte du parcours enfants dans Lower Manhattan. Disponible en français, anglais, néerlandais et allemand.",
      de: "Ein Detektivspiel auf eigene Faust ab 16 Jahren: ein eigener Spaziergang mit 12 Stationen und 5,8 km, getrennt von der Route des Kinderspiels durch Lower Manhattan. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 5,8 km · 3–3½ uur met pauzes.",
      fr: "12 étapes · environ 5,8 km · 3 h à 3 h 30 avec les pauses.",
      de: "12 Stationen · etwa 5,8 km · 3–3½ Stunden mit Pausen.",
    },
  },
  "new-york-bundle": {
    summary: {
      nl: "De eekhoorn en de gouden appel en Het rendez-vous van de Hudson-ouverture. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
      fr: "L’écureuil et la pomme d’or et Le rendez-vous de l’Ouverture Hudson. Disponible en français, anglais, néerlandais et allemand.",
      de: "Das Eichhörnchen und der goldene Apfel und Das Treffen der Hudson-Ouvertüre. Erhältlich auf Deutsch, Englisch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 24 haltes: 3,2 km voor het kinderspel en 5,8 km voor het spel voor volwassenen.",
      fr: "Deux balades, 24 étapes au total : 3,2 km pour le jeu enfants et 5,8 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 24 Stationen: 3,2 km für das Kinderspiel und 5,8 km für das Spiel für Erwachsene.",
    },
  },
  "london-kids": {
    summary: {
      nl: "Een printbare, zelfgeleide speurtocht van Trafalgar Square tot de London Eye, voor kinderen van 6–12 jaar en een volwassene. Verkrijgbaar in het Engels, Nederlands, Frans en Duits.",
      fr: "Un jeu de piste à imprimer, en autonomie, de Trafalgar Square au London Eye, pour les enfants de 6 à 12 ans et un adulte. Disponible en anglais, néerlandais, français et allemand.",
      de: "Eine Schnitzeljagd zum Ausdrucken, auf eigene Faust, vom Trafalgar Square bis zum London Eye, für Kinder von 6 bis 12 Jahren und einen Erwachsenen. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "7 haltes · ongeveer 2,6 km · 2–3 uur met pauzes.",
      fr: "7 étapes · environ 2,6 km · 2 à 3 heures avec les pauses.",
      de: "7 Stationen · etwa 2,6 km · 2–3 Stunden mit Pausen.",
    },
  },
  "london-adult": {
    summary: {
      nl: "Een zelfgeleid spionagemysterie in de City of London, een andere route dan het kinderspel door Westminster. Verkrijgbaar in het Engels, Nederlands, Frans en Duits.",
      fr: "Un mystère d’espionnage en autonomie dans la City de Londres, sur un autre parcours que le jeu enfants à Westminster. Disponible en anglais, néerlandais, français et allemand.",
      de: "Ein Spionage-Krimi auf eigene Faust in der City of London, auf einer anderen Route als das Kinderspiel durch Westminster. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "11 haltes · ongeveer 4,4 km · 3–4 uur met pauzes.",
      fr: "11 étapes · environ 4,4 km · 3 à 4 heures avec les pauses.",
      de: "11 Stationen · etwa 4,4 km · 3–4 Stunden mit Pausen.",
    },
  },
  "london-bundle": {
    summary: {
      nl: "The Broken Time Machine en The Canary Trap. Verkrijgbaar in het Engels, Nederlands, Frans en Duits.",
      fr: "The Broken Time Machine et The Canary Trap. Disponible en anglais, néerlandais, français et allemand.",
      de: "The Broken Time Machine und The Canary Trap. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 18 haltes: 2,6 km voor het kinderspel en 4,4 km voor het spel voor volwassenen.",
      fr: "Deux balades, 18 étapes au total : 2,6 km pour le jeu enfants et 4,4 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 18 Stationen: 2,6 km für das Kinderspiel und 4,4 km für das Spiel für Erwachsene.",
    },
  },
  "rome-kids": {
    summary: {
      fr: "Un jeu de piste à imprimer, en autonomie, de la Piazza Navona à la fontaine de Trevi, pour les enfants de 6 à 12 ans et un adulte. Disponible en anglais, néerlandais, français et allemand.",
      de: "Eine Schnitzeljagd zum Ausdrucken, auf eigene Faust, von der Piazza Navona bis zum Trevi-Brunnen, für Kinder von 6 bis 12 Jahren und einen Erwachsenen. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "6 haltes · ongeveer 1,9 km · ongeveer 2 uur met pauzes.",
      fr: "6 étapes · environ 1,9 km · environ 2 heures avec les pauses.",
      de: "6 Stationen · etwa 1,9 km · etwa 2 Stunden mit Pausen.",
    },
  },
  "rome-adult": {
    summary: {
      nl: "Een zelfgeleide puzzeltocht door de geschiedenis, voor volwassenen en tieners vanaf 16 jaar. Verkrijgbaar in het Engels, Nederlands, Frans en Duits.",
      fr: "Une chasse aux énigmes historiques en autonomie, pour adultes et ados dès 16 ans. Disponible en anglais, néerlandais, français et allemand.",
      de: "Eine Rätseljagd durch die Geschichte auf eigene Faust, für Erwachsene und Jugendliche ab 16 Jahren. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "9 haltes · ongeveer 2,7 km · 2½–3½ uur met pauzes.",
      fr: "9 étapes · environ 2,7 km · 2 h 30 à 3 h 30 avec les pauses.",
      de: "9 Stationen · etwa 2,7 km · 2½–3½ Stunden mit Pausen.",
    },
  },
  "bruges-bundle": {
    summary: {
      fr: "The Secret of the Golden Dragon et The Mystery of the Missing Merchant ensemble. Disponible en français, néerlandais et allemand.",
      de: "The Secret of the Golden Dragon und The Mystery of the Missing Merchant zusammen. Erhältlich auf Deutsch, Niederländisch und Französisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 24 haltes: 1,8 km voor het kinderspel en 2,1 km voor het spel voor volwassenen.",
      fr: "Deux balades, 24 étapes au total : 1,8 km pour le jeu enfants et 2,1 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 24 Stationen: 1,8 km für das Kinderspiel und 2,1 km für das Spiel für Erwachsene.",
    },
  },
  "rome-bundle": {
    summary: {
      nl: "The Stone Parade en The Broken Medallion. Verkrijgbaar in het Engels, Nederlands, Frans en Duits.",
      fr: "The Stone Parade et The Broken Medallion. Disponible en anglais, néerlandais, français et allemand.",
      de: "The Stone Parade und The Broken Medallion. Erhältlich auf Englisch, Niederländisch, Französisch und Deutsch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 15 haltes: 1,9 km voor het kinderspel en 2,7 km voor het spel voor volwassenen.",
      fr: "Deux balades, 15 étapes au total : 1,9 km pour le jeu enfants et 2,7 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 15 Stationen: 1,9 km für das Kinderspiel und 2,7 km für das Spiel für Erwachsene.",
    },
  },
  "barcelona-kids": {
    summary: {
      fr: "Une chasse à la mosaïque illustrée dans la vieille ville, du Palau de la Música Catalana à la Plaça Reial, pour les enfants de 6 à 12 ans et leurs adultes. Tessa, un petit dragon fait de carreaux cassés, a perdu les sept morceaux de sa Mosaïque du Soleil. À chaque étape, les enfants observent la vraie ville pour trouver le bon morceau, et à la fin un dessin caché apparaît. Deux niveaux d’âge sur la même page. Les fichiers du jeu sont en anglais.",
      de: "Eine illustrierte Mosaik-Schnitzeljagd durch die Altstadt, vom Palau de la Música Catalana bis zur Plaça Reial, für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Tessa, ein kleiner Drache aus zerbrochenen Fliesen, hat die sieben Teile ihres Sonnenmosaiks verloren. An jeder Station schauen die Kinder genau auf die echte Stadt, um das richtige Teil zu finden, und am Ende erscheint ein verborgenes Bild. Zwei Altersstufen auf derselben Seite. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "7 haltes · ongeveer 1,6 km · 1½–2½ uur met pauzes.",
      fr: "7 étapes · environ 1,6 km · 1 h 30 à 2 h 30 avec les pauses.",
      de: "7 Stationen · etwa 1,6 km · 1½–2½ Stunden mit Pausen.",
    },
  },
  "barcelona-adult": {
    summary: {
      fr: "Un mystère artistique le long du Passeig de Gràcia jusqu’à Gràcia, de la Casa Calvet à la Casa Vicens, pour les adultes et les ados dès 16 ans. Ce soir, un dessin de carreau « attribué à Gaudí » passe aux enchères. Avec le carnet d’une dessinatrice oubliée, vous comparez ses croquis aux vraies façades, reconstituez un emblème caché et démasquez la seule affirmation fausse du dossier de l’expert. Les fichiers du jeu sont en anglais.",
      de: "Ein Kunstkrimi entlang des Passeig de Gràcia bis nach Gràcia, von der Casa Calvet bis zur Casa Vicens, für Erwachsene und Jugendliche ab 16. Heute Abend kommt ein Fliesenentwurf „Gaudí zugeschrieben“ unter den Hammer. Mit dem Skizzenbuch einer vergessenen Zeichnerin vergleicht ihr ihre Skizzen mit den echten Fassaden, setzt ein verborgenes Emblem zusammen und entlarvt die eine falsche Aussage im Gutachten des Experten. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "9 haltes · ongeveer 3,4 km · 2–3 uur met pauzes. Voor 1 tot 5 spelers.",
      fr: "9 étapes · environ 3,4 km · 2 à 3 heures avec les pauses. Pour 1 à 5 joueurs.",
      de: "9 Stationen · etwa 3,4 km · 2–3 Stunden mit Pausen. Für 1 bis 5 Spieler.",
    },
  },
  "barcelona-bundle": {
    summary: {
      fr: "Tessa and the Lost Mosaic et The Architect’s Secret. Les fichiers du jeu sont en anglais.",
      de: "Tessa and the Lost Mosaic und The Architect’s Secret. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 16 haltes: 1,6 km voor het kinderspel en 3,4 km voor het spel voor volwassenen.",
      fr: "Deux balades, 16 étapes au total : 1,6 km pour le jeu enfants et 3,4 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 16 Stationen: 1,6 km für das Kinderspiel und 3,4 km für das Spiel für Erwachsene.",
    },
  },
  "venice-kids": {
    summary: {
      fr: "Une aventure illustrée d’île en île à travers Cannaregio et Castello, du Campo della Madonna dell’Orto à Santa Maria Formosa, pour les enfants de 6 à 12 ans et leurs adultes. Zeno, un lionceau ailé qui monte la garde pour la première fois, doit retrouver le plus beau masque de Venise. À chaque étape, les enfants cherchent un vrai détail de la ville, et leur réponse indique à Zeno quel pont traverser sur la Carte magique des îles. Deux niveaux d’âge sur la même page. Les fichiers du jeu sont en anglais.",
      de: "Ein illustriertes Inselhüpf-Abenteuer durch Cannaregio und Castello, vom Campo della Madonna dell’Orto bis Santa Maria Formosa, für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Zeno, ein geflügeltes Löwenjunges in seiner ersten Wachnacht, muss die schönste Maske Venedigs wiederfinden. An jeder Station suchen die Kinder ein echtes Detail der Stadt, und ihre Antwort zeigt Zeno, welche Brücke er auf der magischen Inselkarte nehmen muss. Zwei Altersstufen auf derselben Seite. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "8 haltes · ongeveer 2,1 km · 1½–2½ uur met pauzes.",
      fr: "8 étapes · environ 2,1 km · 1 h 30 à 2 h 30 avec les pauses.",
      de: "8 Stationen · etwa 2,1 km · 1½–2½ Stunden mit Pausen.",
    },
  },
  "venice-adult": {
    summary: {
      fr: "Un mystère cartographique du Rialto à la Punta della Dogana, par San Polo et Dorsoduro, pour les adultes et les ados dès 16 ans. Trois cartes signées en 1796 par la cartographe Livia Morandin se contredisent : l’une est honnête, l’une se trompe, l’une ment, et l’une cache un lieu disparu. Avec le dossier d’une archiviste, vous confrontez les cartes à la ville elle-même. Les fichiers du jeu sont en anglais.",
      de: "Ein Kartenkrimi vom Rialto über San Polo und Dorsoduro bis zur Punta della Dogana, für Erwachsene und Jugendliche ab 16. Drei Karten, 1796 von der Kartografin Livia Morandin signiert, widersprechen sich: eine ist ehrlich, eine irrt, eine lügt, und eine verbirgt einen verschwundenen Ort. Mit dem Dossier einer Archivarin prüft ihr die Karten an der Stadt selbst. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "10 haltes · ongeveer 3,2 km · 2½–3½ uur met pauzes. Voor 1 tot 5 spelers.",
      fr: "10 étapes · environ 3,2 km · 2 h 30 à 3 h 30 avec les pauses. Pour 1 à 5 joueurs.",
      de: "10 Stationen · etwa 3,2 km · 2½–3½ Stunden mit Pausen. Für 1 bis 5 Spieler.",
    },
  },
  "venice-bundle": {
    summary: {
      fr: "Zeno and the Lost Carnival Mask et The Cartographer’s Secret. Les deux jeux passent par des quartiers différents de Venise : vous pouvez les jouer sur deux jours. Les fichiers du jeu sont en anglais.",
      de: "Zeno and the Lost Carnival Mask und The Cartographer’s Secret. Die beiden Spiele führen durch verschiedene Viertel Venedigs, ihr könnt sie also an zwei Tagen spielen. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 18 haltes: 2,1 km voor het kinderspel en 3,2 km voor het spel voor volwassenen.",
      fr: "Deux balades, 18 étapes au total : 2,1 km pour le jeu enfants et 3,2 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 18 Stationen: 2,1 km für das Kinderspiel und 3,2 km für das Spiel für Erwachsene.",
    },
  },
  "edinburgh-kids": {
    summary: {
      fr: "Une aventure illustrée dans la vieille ville, de Greyfriars Bobby et du Grassmarket jusqu’à un jardin paisible de la Canongate, en passant par Victoria Street, Castlehill et les closes du Royal Mile, pour les enfants de 6 à 12 ans et leurs adultes. Isla la licorne a perdu le pouvoir de son grimoire. En dix lieux réels, les enfants regagnent six pouvoirs, choisissent lequel utiliser, récoltent des trésors et font des choix qui changent l’histoire. Deux niveaux d’âge dans un seul jeu. Les fichiers du jeu sont en anglais.",
      de: "Ein illustriertes Abenteuer durch die Altstadt, von Greyfriars Bobby und dem Grassmarket über Victoria Street, Castlehill und die Closes der Royal Mile bis zu einem ruhigen Garten in der Canongate, für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Das Einhorn Isla hat die Kraft seines Zauberbuchs verloren. An zehn echten Orten gewinnen die Kinder sechs Fähigkeiten zurück, wählen, welche sie einsetzen, sammeln Schätze und treffen Entscheidungen, die die Geschichte verändern. Zwei Altersstufen in einem Spiel. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "10 haltes · ongeveer 2,2 km · 2–3 uur met opdrachten en pauzes.",
      fr: "10 étapes · environ 2,2 km · 2 à 3 heures avec les épreuves et les pauses.",
      de: "10 Stationen · etwa 2,2 km · 2–3 Stunden mit Aufgaben und Pausen.",
    },
  },
  "edinburgh-adult": {
    summary: {
      fr: "Une enquête en trois actes à travers les closes et les cours du Royal Mile, pour les adultes et les ados dès 16 ans. En 1824, la nuit du Grand Incendie, la fille d’un imprimeur a noté douze passages secrets descendant de la High Street, et un treizième. Trente-cinq ans plus tard, une société respectable en a publié une version « corrigée ». Vous confrontez l’histoire officielle à ce que vous voyez, évaluez des témoins qui se contredisent et tenez un dossier où les preuves changent de sens. Les fichiers du jeu sont en anglais.",
      de: "Eine Ermittlung in drei Akten durch die Closes und Höfe der Royal Mile, für Erwachsene und Jugendliche ab 16. 1824, in der Nacht des Großen Brandes, schrieb die Tochter eines Druckers zwölf geheime Wege von der High Street hinunter auf, und einen dreizehnten. Fünfunddreißig Jahre später veröffentlichte eine ehrbare Gesellschaft eine „korrigierte“ Fassung. Ihr vergleicht die offizielle Geschichte mit dem, was ihr seht, bewertet Zeugen, die sich widersprechen, und führt ein Dossier, in dem Beweise ihre Bedeutung ändern. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 2,9 km · 2½–3½ uur met pauzes. Voor 1 tot 5 spelers.",
      fr: "12 étapes · environ 2,9 km · 2 h 30 à 3 h 30 avec les pauses. Pour 1 à 5 joueurs.",
      de: "12 Stationen · etwa 2,9 km · 2½–3½ Stunden mit Pausen. Für 1 bis 5 Spieler.",
    },
  },
  "edinburgh-bundle": {
    summary: {
      fr: "The Secret Guardians of Edinburgh et The Thirteenth Close. Les deux parcours traversent la vieille ville : jouez-les sur deux jours, ou laissez les enfants vivre leur aventure pendant que les adultes mènent l’enquête. Les fichiers du jeu sont en anglais.",
      de: "The Secret Guardians of Edinburgh und The Thirteenth Close. Beide Routen führen durch die Altstadt: Spielt sie an zwei Tagen, oder die Kinder erleben ihr Abenteuer, während die Erwachsenen den Fall lösen. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 22 haltes: 2,2 km voor het kinderspel en 2,9 km voor het spel voor volwassenen.",
      fr: "Deux balades, 22 étapes au total : 2,2 km pour le jeu enfants et 2,9 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 22 Stationen: 2,2 km für das Kinderspiel und 2,9 km für das Spiel für Erwachsene.",
    },
  },
  "prague-kids": {
    summary: {
      fr: "Une chasse au trésor illustrée et à plat dans la Vieille Ville de Prague, de la Tour Poudrière à la Tour du pont de la Vieille Ville en passant par Ungelt, la place de la Vieille Ville et Josefov, pour les enfants de 6 à 12 ans et leurs adultes. Suivez Max, Luna et la chouette Barnaby sur onze étapes réelles pour percer le secret du Golem endormi. Inclut un PDF mobile 9:16 interactif hors ligne et des PDF A4 à imprimer. Les fichiers du jeu sont en anglais.",
      de: "Eine illustrierte, flache Schatzsuche durch die Prager Altstadt vom Pulverturm über Ungelt, den Altstädter Ring und Josefov bis zum Altstädter Brückenturm, für Kinder von 6 bis 12 Jahren und ihre Erwachsenen. Folgt Max, Luna und der Eule Barnaby an elf echten Stationen, um das Geheimnis des Schlafenden Golems zu lüften. Enthält ein interaktives Offline-Handy-PDF im Format 9:16 sowie druckbare A4-PDFs. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "11 haltes · ongeveer 2,55 km · 1½–2 uur met opdrachten en pauzes.",
      fr: "11 étapes · environ 2,55 km · 1 h 30 à 2 heures avec les épreuves et les pauses.",
      de: "11 Stationen · etwa 2,55 km · 1½–2 Stunden mit Aufgaben und Pausen.",
    },
  },
  "prague-adult": {
    summary: {
      fr: "Une enquête criminelle d’alchimie de 1609 en descente, de la porte du château de Prague jusqu’au Clementinum en passant par Nerudova, Malá Strana, Kampa et le pont Charles, pour les adultes et les ados dès 16 ans. À la cour de l’empereur Rodolphe II, un alchimiste royal est mort, quatre suspects présentent des alibis contradictoires et des ducats d’or falsifiés désignent un traître. Examinez six pièces à conviction illustrées de 1609 dans le PDF mobile 9:16 hors ligne ou le dossier A4 à imprimer. Les fichiers du jeu sont en anglais.",
      de: "Ein Alchemie-Krimi aus dem Jahr 1609 bergab vom Tor der Prager Burg über Nerudova, Malá Strana, Kampa und die Karlsbrücke bis zum Clementinum, für Erwachsene und Jugendliche ab 16. Am Hof Kaiser Rudolfs II. ist ein königlicher Alchemist tot, vier Verdächtige haben widersprüchliche Alibis und gefälschte Golddukaten weisen auf einen Verräter hin. Untersucht sechs illustrierte Beweisstücke von 1609 im interaktiven Offline-Handy-PDF (9:16) oder im druckbaren A4-Dossier. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "12 haltes · ongeveer 3,7 km bergaf · 2¼–2¾ uur met pauzes. Voor 1 tot 5 spelers.",
      fr: "12 étapes · environ 3,7 km en descente · 2 h 15 à 2 h 45 avec les pauses. Pour 1 à 5 joueurs.",
      de: "12 Stationen · etwa 3,7 km bergab · 2¼–2¾ Stunden mit Pausen. Für 1 bis 5 Spieler.",
    },
  },
  "prague-bundle": {
    summary: {
      fr: "The Secret of the Sleeping Golem et The Alchemist’s Last Experiment. Deux parcours entièrement distincts — la Vieille Ville à plat pour les enfants et la descente du Château au Clementinum pour les adultes — sans énigmes en commun, idéal pour deux jours à Prague. Les fichiers du jeu sont en anglais.",
      de: "The Secret of the Sleeping Golem und The Alchemist’s Last Experiment. Zwei völlig getrennte Routen — die flache Altstadt für Kinder und bergab von der Burg zum Clementinum für Erwachsene — ohne doppelte Rätsel, ideal für zwei Tage in Prag. Die Spieldateien sind auf Englisch.",
    },
    facts: {
      nl: "Twee wandelingen met samen 23 haltes: 2,55 km voor het kinderspel en 3,7 km voor het spel voor volwassenen.",
      fr: "Deux balades, 23 étapes au total : 2,55 km pour le jeu enfants et 3,7 km pour le jeu adultes.",
      de: "Zwei Spaziergänge mit zusammen 23 Stationen: 2,55 km für das Kinderspiel und 3,7 km für das Spiel für Erwachsene.",
    },
  },
};

/** The ages line from games.ts, in the other shop languages. */
export const ageTexts: Record<string, Lang3> = {
  "6–12 with a grown-up": { nl: "6–12 jaar, met een volwassene", fr: "6 à 12 ans, avec un adulte", de: "6–12 Jahre, mit einem Erwachsenen" },
  "adults and teens from 16": { nl: "volwassenen en tieners vanaf 16 jaar", fr: "adultes et ados dès 16 ans", de: "Erwachsene und Jugendliche ab 16" },
  "families with older kids, teens and adults": { nl: "gezinnen met oudere kinderen, tieners en volwassenen", fr: "familles avec grands enfants, ados et adultes", de: "Familien mit älteren Kindern, Jugendliche und Erwachsene" },
};
