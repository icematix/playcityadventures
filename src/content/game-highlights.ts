import type { Locale } from "@/lib/locales";
import type { GameHighlights } from "./game-highlights-types";

export type { GameHighlights };

/**
 * Story, landmarks and expectations per game and shop language, without spoilers.
 * Checked by scripts/check-game-highlights.mjs (npm run check:highlights).
 *
 * The Worker never imports this module. `scripts/bundle-game-highlights.ts`
 * writes one JSON file per game and language under public/game-highlights/,
 * and the product page loads only that file.
 */

export const GAME_HIGHLIGHTS: Record<string, Partial<Record<Locale, GameHighlights>> & Record<"nl" | "en" | "fr" | "de", GameHighlights>> = {
  "bruges-kids": {
    "nl": {
      "missionHook": "Op een regenachtige dag vindt Fien een oude kaart van Brugge op de zolder van haar grootmoeder, en in de hoek knippert een piepklein gouden draakje naar haar. Glinster, de Gouden Draak van Brugge, verstopte ooit zijn laatste ei ergens in de stad, en sindsdien bewaken stenen leeuwen, heiligen, een dichter en bronzen ruiters het. Maar Ekster is dol op blinkende dingen… Worden jullie Drakenwachters en volgen jullie het spoor van de Markt naar het Minnewater?",
      "whatYouWillSee": [
        {
          "name": "De Markt en het standbeeld van de twee helden",
          "note": "Het grote plein waar het avontuur begint, midden in het middeleeuwse Brugge."
        },
        {
          "name": "De Burg en het Stadhuis",
          "note": "Een plein vol trotse gotische steen, op een paar stappen van de Markt."
        },
        {
          "name": "De Blinde-Ezelstraat en de Vismarkt",
          "note": "Een smal straatje met een gouden boog, en de oude vismarkt met haar historische pomp."
        },
        {
          "name": "De Rozenhoedkaai",
          "note": "Het beroemde zicht op de reien, met het Belfort boven de daken."
        },
        {
          "name": "De Nepomucenusbrug en de tuin van Hof Arents",
          "note": "Een heilige op een brug en bronzen ruiters in een stille tuin."
        },
        {
          "name": "Het Begijnhof en het Minnewater",
          "note": "De rustige begijnhofpoort en het meer van de liefde, waar het spoor eindigt."
        }
      ],
      "whatToExpect": [
        "Volg 12 checkpoints van de Markt naar het Minnewater, ongeveer 1,8 km door het historische centrum.",
        "Bij elke checkpoint kijken de kinderen goed naar iets echts, zoals een standbeeld, een pomp of een poort, en lossen ze een puzzel op.",
        "Elke puzzel levert een codeletter op voor het Ontdekkerspaspoort, en sommige ook een gouden cijfer voor de finale.",
        "Zeven soorten puzzels zorgen voor afwisseling: drakensloten, runen, prentjes zoeken, woordvakjes en tekenen.",
        "De volwassene houdt het hintboekje bij, met twee hints per checkpoint en een plan B voor elke halte. Een speurbingo en een kleurplaat zitten erbij voor onderweg of voor de terugreis."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar die samen met een volwassene op ontdekking gaan, met 2 tot 6 spelers. Een zachte eerste kennismaking met het stadsspel.",
      "metaDescriptionSuggestion": "Speurtocht in Brugge voor kinderen van 6 tot 12: help Fien en de gouden draak Glinster met 12 aanwijzingen van de Markt naar het Minnewater. Print of gsm."
    },
    "en": {
      "missionHook": "On a rainy day, Fien finds an old map of Bruges in her grandma's attic, and in the corner a tiny golden dragon blinks back at her. Glinster, the Golden Dragon of Bruges, once hid his last egg somewhere in the city, guarded ever since by stone lions, saints, a poet and bronze riders. But Ekster the magpie loves shiny things… Will your family become Dragon Keepers and follow the trail from the Markt to the Minnewater?",
      "whatYouWillSee": [
        {
          "name": "The Markt and the statue of the two heroes",
          "note": "The grand square where the adventure begins, right in the middle of medieval Bruges."
        },
        {
          "name": "The Burg and the City Hall",
          "note": "A square of proud Gothic stone, just a few steps from the Markt."
        },
        {
          "name": "Blinde-Ezelstraat and the Vismarkt",
          "note": "A narrow lane with a golden arch, and the old fish market with its historic pump."
        },
        {
          "name": "Rozenhoedkaai",
          "note": "The famous canal view, with the Belfry rising above the rooftops."
        },
        {
          "name": "The Nepomucenus bridge and Hof Arents garden",
          "note": "A saint on a bridge and bronze riders hidden in a quiet garden."
        },
        {
          "name": "The Begijnhof and the Minnewater",
          "note": "The peaceful beguinage gate and the lake of love, where the trail ends."
        }
      ],
      "whatToExpect": [
        "Follow 12 checkpoints from the Markt to the Minnewater, about 1.8 km through the historic centre.",
        "At every checkpoint the children look closely at something real, such as a statue, a pump or a gate, and solve a puzzle.",
        "Each puzzle gives a code letter for the Explorer Passport, and some also give a gold digit for the finale.",
        "Seven kinds of puzzles keep it varied: dragon locks, runes, picture matches, word boxes and drawing.",
        "The grown-up keeps the hint booklet with two hints per checkpoint and a Plan B for every stop. Spotter bingo and a colouring page are included for breaks or the trip home."
      ],
      "whoIsItFor": "For families with children aged 6–12 who explore together with a grown-up, in a group of 2–6 players. A gentle first city game for young dragon keepers.",
      "metaDescriptionSuggestion": "Bruges treasure hunt for kids aged 6–12: help Fien and the golden dragon Glinster follow 12 clues from the Markt to the Minnewater. Print or phone."
    },
    "fr": {
      "missionHook": "Par un jour de pluie, Fien découvre une vieille carte de Bruges dans le grenier de sa grand-mère, et dans un coin, un minuscule dragon doré lui fait un clin d'œil. Glinster, le Dragon d'or de Bruges, a caché autrefois son dernier œuf quelque part dans la ville, gardé depuis par des lions de pierre, des saints, un poète et des cavaliers de bronze. Mais Ekster la pie adore tout ce qui brille… Votre famille deviendra-t-elle Gardienne du Dragon et suivra-t-elle la piste du Markt jusqu'au Minnewater ?",
      "whatYouWillSee": [
        {
          "name": "Le Markt et la statue des deux héros",
          "note": "La grande place où commence l'aventure, au cœur du Bruges médiéval."
        },
        {
          "name": "Le Burg et l'hôtel de ville",
          "note": "Une place de fières pierres gothiques, à quelques pas du Markt."
        },
        {
          "name": "La Blinde-Ezelstraat et le Vismarkt",
          "note": "Une ruelle étroite avec une arche dorée, et l'ancien marché aux poissons avec sa pompe historique."
        },
        {
          "name": "Le Rozenhoedkaai",
          "note": "La célèbre vue sur les canaux, avec le Beffroi au-dessus des toits."
        },
        {
          "name": "Le pont Nepomucenus et le jardin Hof Arents",
          "note": "Un saint sur un pont et des cavaliers de bronze cachés dans un jardin paisible."
        },
        {
          "name": "Le Béguinage et le Minnewater",
          "note": "La porte paisible du béguinage et le lac d'amour, où la piste s'achève."
        }
      ],
      "whatToExpect": [
        "Suivez 12 étapes du Markt au Minnewater, environ 1,8 km à travers le centre historique.",
        "À chaque étape, les enfants observent attentivement quelque chose de réel, comme une statue, une pompe ou une porte, et résolvent une énigme.",
        "Chaque énigme donne une lettre-code pour le Passeport d'explorateur, et certaines donnent aussi un chiffre doré pour la finale.",
        "Sept types d'énigmes apportent de la variété : serrures de dragon, runes, images à associer, cases de mots et dessin.",
        "L'adulte garde le livret d'indices, avec deux indices par étape et un plan B pour chaque arrêt. Un bingo d'observation et un coloriage sont inclus pour les pauses ou le trajet du retour."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans qui explorent avec un adulte, en groupe de 2 à 6 joueurs. Une première chasse au trésor tout en douceur.",
      "metaDescriptionSuggestion": "Chasse au trésor à Bruges pour enfants de 6 à 12 ans : aidez Fien et le dragon d'or Glinster à suivre 12 indices du Markt au Minnewater. À imprimer."
    },
    "de": {
      "missionHook": "An einem regnerischen Tag findet Fien auf dem Dachboden ihrer Großmutter eine alte Karte von Brügge, und in der Ecke zwinkert ihr ein winziger goldener Drache zu. Glinster, der Goldene Drache von Brügge, hat einst sein letztes Ei irgendwo in der Stadt versteckt, und seitdem bewachen es steinerne Löwen, Heilige, ein Dichter und bronzene Reiter. Aber Ekster, die Elster, liebt alles, was glänzt … Werdet ihr zu Drachenhütern und folgt der Spur vom Markt zum Minnewater?",
      "whatYouWillSee": [
        {
          "name": "Der Markt und die Statue der zwei Helden",
          "note": "Der große Platz, auf dem das Abenteuer beginnt, mitten im mittelalterlichen Brügge."
        },
        {
          "name": "Der Burg und das Rathaus",
          "note": "Ein Platz voll stolzem gotischem Stein, nur wenige Schritte vom Markt entfernt."
        },
        {
          "name": "Die Blinde-Ezelstraat und der Vismarkt",
          "note": "Eine schmale Gasse mit einem goldenen Bogen und der alte Fischmarkt mit seiner historischen Pumpe."
        },
        {
          "name": "Der Rozenhoedkaai",
          "note": "Der berühmte Blick auf die Grachten, mit dem Belfried über den Dächern."
        },
        {
          "name": "Die Nepomukbrücke und der Garten von Hof Arents",
          "note": "Ein Heiliger auf einer Brücke und bronzene Reiter in einem stillen Garten."
        },
        {
          "name": "Der Beginenhof und das Minnewater",
          "note": "Das friedliche Beginenhoftor und der See der Liebe, wo die Spur endet."
        }
      ],
      "whatToExpect": [
        "Folgt 12 Stationen vom Markt zum Minnewater, etwa 1,8 km durch die historische Altstadt.",
        "An jeder Station schauen sich die Kinder etwas Echtes genau an, etwa eine Statue, eine Pumpe oder ein Tor, und lösen ein Rätsel.",
        "Jedes Rätsel bringt einen Codebuchstaben für den Entdeckerpass, manche auch eine goldene Ziffer für das Finale.",
        "Sieben Rätselarten sorgen für Abwechslung: Drachenschlösser, Runen, Bilder zuordnen, Wortfelder und Zeichnen.",
        "Die erwachsene Begleitung behält das Hinweisheft mit zwei Hinweisen pro Station und einem Plan B für jeden Halt. Ein Such-Bingo und ein Ausmalbild sind für Pausen oder die Heimreise dabei."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren, die gemeinsam mit einem Erwachsenen auf Entdeckung gehen, mit 2 bis 6 Spielern. Ein sanfter Einstieg ins Stadtspiel.",
      "metaDescriptionSuggestion": "Schatzsuche in Brügge für Kinder von 6 bis 12: Helft Fien und dem goldenen Drachen Glinster mit 12 Hinweisen vom Markt zum Minnewater. Drucken oder Handy."
    },
    "es": {
      "missionHook": "En el desván de su abuela, Fien encuentra un misterioso mapa antiguo de Brujas y de pronto salta de él un diminuto dragón dorado: ¡Glinster! Juntos seguís 12 paradas interactivas desde el Markt hasta el Minnewater para proteger el último huevo de dragón dorado antes de que la urraca Ekster lo encuentre.",
      "whatYouWillSee": [
        { "name": "El Markt y la estatua de los dos héroes", "note": "La gran plaza medieval donde arranca la aventura frente al Campanario." },
        { "name": "La plaza Burg y el Ayuntamiento gótico", "note": "Fachadas llenas de detalles esculpidos a pocos pasos del Markt." },
        { "name": "Vismarkt, Huidenvettersplein y Rozenhoedkaai", "note": "El rincón más fotogénico de los canales de Brujas." },
        { "name": "Hof Arents, Walplein, Begijnhof y Minnewater", "note": "Jardines escondidos, puentes de piedra y el romántico Lago del Amor." }
      ],
      "whatToExpect": [
        "Dos niveles de edad completos incluidos en una sola compra: 6–8 años y 9–12 años.",
        "6 PDF descargables al instante en español: Smartphone interactivo (9:16, sin app y 100 % offline), A4 Color Premium y A4 Ahorro de tinta para ambos niveles.",
        "12 paradas interactivas de observación real (±2,5 km · ±1,5–2 horas), con mapas a pie, sistema de pistas progresivas en 3 niveles y diploma oficial."
      ],
      "whoIsItFor": "Familias con niños de 6 a 12 años que quieren descubrir Brujas jugando, a su propio ritmo, en móvil o en papel.",
      "metaDescriptionSuggestion": "Búsqueda del tesoro familiar en Brujas (6–8 y 9–12 años): 12 paradas, ±2,5 km, 6 PDF en español (Smartphone sin app + A4 Color y Ahorro de tinta)."
    },
    "it": {
      "missionHook": "Nella soffitta della nonna, Fien trova un’antica mappa misteriosa di Bruges e all’improvviso prende vita un minuscolo drago dorato: Glinster! Insieme seguirete 12 tappe interattive dal Markt al Minnewater per proteggere l’ultimo uovo di drago dorato prima che la gazza Ekster lo trovi.",
      "whatYouWillSee": [
        { "name": "Il Markt e la statua dei due eroi", "note": "La grande piazza medievale dove inizia l’avventura di fronte al Belfort." },
        { "name": "Piazza Burg e il Municipio gotico", "note": "Facciate ricche di statue e dettagli a pochi passi dal Markt." },
        { "name": "Vismarkt, Huidenvettersplein e Rozenhoedkaai", "note": "Lo scorcio più celebre sui canali di Bruges." },
        { "name": "Hof Arents, Walplein, Beghinaggio e Minnewater", "note": "Giardini nascosti, ponti in pietra e il Lago dell’Amore." }
      ],
      "whatToExpect": [
        "Due livelli di età completi inclusi in un solo acquisto: 6–8 anni e 9–12 anni.",
        "6 PDF scaricabili subito in italiano: Smartphone interattivo (9:16, senza app e 100% offline), A4 Colore Premium e A4 Risparmio inchiostro per entrambe le età.",
        "12 tappe interattive con osservazioni dal vivo (±2,5 km · ±1,5–2 ore), mappe a piedi, aiuti progressivi su 3 livelli e diploma ufficiale."
      ],
      "whoIsItFor": "Famiglie con bambini dai 6 ai 12 anni che vogliono scoprire Bruges giocando, al proprio ritmo, sullo smartphone o su carta.",
      "metaDescriptionSuggestion": "Caccia al tesoro in famiglia a Bruges (6–8 e 9–12 anni): 12 tappe, ±2,5 km, 6 PDF in italiano (Smartphone senza app + A4 Colore e Ink-Saver)."
    }
  },
  "bruges-adult": {
    "nl": {
      "missionHook": "Op een zondagmorgen in Brugge wordt een envelop onder de deur van Verlinde Antiquariaat geschoven: een blad met vreemde tekens, een oude wandelroute en één zin van de verdwenen eigenaar. Zijn nicht Lotte weet waarom haar oom Ambroos vertrok: zijn kostbaarste bezit, een koopmansboek uit 1478, werd verwisseld voor een vervalsing, en maandag komt het onder de hamer. Vijf mensen konden erbij, en één van hen is een dief. Volg het spoor van Ambroos door de oude koopmanswijk en vind hem voor vanavond.",
      "whatYouWillSee": [
        {
          "name": "De Markt",
          "note": "De proloog begint aan de noordkant van het grote plein, op de hoek met de Vlamingstraat."
        },
        {
          "name": "Hof Bladelin en de Genuese loge",
          "note": "Koopmanshuizen uit de tijd dat Brugge een handelsmetropool was, vol gebeeldhouwde details."
        },
        {
          "name": "De Poortersloge",
          "note": "De loge aan de Academiestraat, met haar sierlijke deuropening en de witte beer in een nis."
        },
        {
          "name": "Het Jan van Eyckplein",
          "note": "Het oude havenplein met het Tolhuis en het standbeeld van schilder Jan van Eyck."
        },
        {
          "name": "De Torenbrug en de Sint-Gilliskerk",
          "note": "Een brug aan het einde van de Spaanse Loskaai en de kerk van Sint-Gillis."
        },
        {
          "name": "De Spanjaardstraat en de Augustijnenbrug",
          "note": "Renaissancetoegangen, het huis van de notarissen en de brug met drie bogen."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 checkpoints plus een proloog, ongeveer 2,1 km door de oude koopmanswijk.",
        "Bij elke halte lees je een echt detail op een gevel, deuropening of brug en gebruik je het om het volgende bewijsstuk te ontgrendelen.",
        "Je bestudeert de verdachten, hun nummers en de feiten van de zaak, en houdt je eigen bewijsdossier bij.",
        "Speel in je eigen tempo: reken op 90 tot 150 minuten, met tijd voor een koffie langs de reien.",
        "Hints en oplossingen zijn inbegrepen, en in de finale noem je met bewijs de dief en de medeplichtige. Print op A4 of US Letter, of speel met de gsm-editie."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar, koppels, vrienden of gezinnen met oudere kinderen die houden van een detectiveverhaal met echte geschiedenis.",
      "metaDescriptionSuggestion": "Detectivezaak in Brugge voor 16+: volg het spoor van een verdwenen antiquair door de oude koopmanswijk en ontmasker de dief van het koopmansboek."
    },
    "en": {
      "missionHook": "On a Sunday morning in Bruges, an envelope is pushed under the door of Verlinde Antiquariaat: a page of strange signs, an old walking route and one line from the missing owner. His niece Lotte knows why her uncle Ambroos left: his most precious possession, a merchant's ledger from 1478, was swapped for a forgery, and on Monday it goes under the hammer. Five people could have handled it, and one of them is a thief. Follow Ambroos's trail through the old merchant quarter and find him before tonight.",
      "whatYouWillSee": [
        {
          "name": "The Markt",
          "note": "The prologue starts on the north side of the great square, at the corner with Vlamingstraat."
        },
        {
          "name": "Hof Bladelin and the Genoese Lodge",
          "note": "Merchant houses from Bruges' days as a trading capital, full of carved details."
        },
        {
          "name": "The Poortersloge",
          "note": "The burghers' lodge on Academiestraat, with its ornate doorway and the white bear in a niche."
        },
        {
          "name": "Jan van Eyckplein",
          "note": "The old harbour square with the Tolhuis and the statue of the painter Jan van Eyck."
        },
        {
          "name": "The Tower Bridge and Sint-Gilliskerk",
          "note": "A bridge at the end of the Spaanse Loskaai and the church of St Giles."
        },
        {
          "name": "Spanjaardstraat and the Augustijnenbrug",
          "note": "Renaissance gateways, the notaries' house and the bridge of three arches."
        }
      ],
      "whatToExpect": [
        "Walk 12 checkpoints plus a prologue, about 2.1 km through the old merchant quarter.",
        "At each stop you read a real detail on a facade, doorway or bridge and use it to unlock the next piece of evidence.",
        "You study the suspects, their numbers and the case facts, and keep your own evidence record.",
        "Play at your own pace: allow 90–150 minutes, with time for a coffee along the canals.",
        "Hints and solutions are included, and the finale asks you to name the thief and the accomplice with proof. Print on A4 or US Letter, or play from the phone edition."
      ],
      "whoIsItFor": "For adults and teens aged 16+, couples, friends or families with older children who enjoy a detective story with real history.",
      "metaDescriptionSuggestion": "Bruges detective game for ages 16+: follow a missing antique dealer's trail through the old merchant quarter and unmask the ledger thief. 12 stops."
    },
    "fr": {
      "missionHook": "Un dimanche matin à Bruges, une enveloppe est glissée sous la porte de Verlinde Antiquariaat : une page de signes étranges, un ancien itinéraire et une seule phrase du propriétaire disparu. Sa nièce Lotte sait pourquoi son oncle Ambroos est parti : son bien le plus précieux, un livre de comptes de marchand de 1478, a été remplacé par un faux, et lundi il passe sous le marteau. Cinq personnes ont pu y toucher, et l'une d'elles est un voleur. Suivez la piste d'Ambroos dans l'ancien quartier marchand et retrouvez-le avant ce soir.",
      "whatYouWillSee": [
        {
          "name": "Le Markt",
          "note": "Le prologue commence au nord de la grande place, à l'angle de la Vlamingstraat."
        },
        {
          "name": "Hof Bladelin et la loge génoise",
          "note": "Des maisons de marchands de l'époque où Bruges était une capitale du commerce, riches en détails sculptés."
        },
        {
          "name": "La Poortersloge",
          "note": "La loge des bourgeois, Academiestraat, avec sa porte ouvragée et l'ours blanc dans une niche."
        },
        {
          "name": "La Jan van Eyckplein",
          "note": "L'ancienne place du port avec le Tolhuis et la statue du peintre Jan van Eyck."
        },
        {
          "name": "Le pont de la Tour et la Sint-Gilliskerk",
          "note": "Un pont au bout du Spaanse Loskaai et l'église Saint-Gilles."
        },
        {
          "name": "La Spanjaardstraat et l'Augustijnenbrug",
          "note": "Des portails Renaissance, la maison des notaires et le pont aux trois arches."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes plus un prologue, environ 2,1 km dans l'ancien quartier marchand.",
        "À chaque arrêt, vous lisez un détail réel sur une façade, une porte ou un pont, et vous l'utilisez pour débloquer la preuve suivante.",
        "Vous étudiez les suspects, leurs numéros et les faits de l'affaire, et vous tenez votre propre dossier de preuves.",
        "Jouez à votre rythme : comptez 90 à 150 minutes, avec le temps d'un café au bord des canaux.",
        "Les indices et les solutions sont inclus, et la finale vous demande de nommer le voleur et son complice avec des preuves. Imprimez en A4 ou US Letter, ou jouez avec l'édition smartphone."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans, les couples, les amis ou les familles avec de grands enfants qui aiment les enquêtes mêlées d'histoire vraie.",
      "metaDescriptionSuggestion": "Enquête à Bruges dès 16 ans : suivez la piste d'un antiquaire disparu dans l'ancien quartier marchand et démasquez le voleur du livre de comptes."
    },
    "de": {
      "missionHook": "An einem Sonntagmorgen in Brügge wird ein Umschlag unter der Tür von Verlinde Antiquariaat durchgeschoben: eine Seite mit seltsamen Zeichen, eine alte Wegroute und ein einziger Satz des verschwundenen Besitzers. Seine Nichte Lotte weiß, warum ihr Onkel Ambroos gegangen ist: Sein wertvollster Besitz, ein Kaufmannsbuch von 1478, wurde gegen eine Fälschung ausgetauscht, und am Montag kommt es unter den Hammer. Fünf Personen konnten daran, und eine davon ist ein Dieb. Folgt Ambroos' Spur durch das alte Kaufmannsviertel und findet ihn vor heute Abend.",
      "whatYouWillSee": [
        {
          "name": "Der Markt",
          "note": "Der Prolog beginnt an der Nordseite des großen Platzes, an der Ecke zur Vlamingstraat."
        },
        {
          "name": "Hof Bladelin und die Genueser Loge",
          "note": "Kaufmannshäuser aus der Zeit, als Brügge eine Handelsmetropole war, voller gemeißelter Details."
        },
        {
          "name": "Die Poortersloge",
          "note": "Die Loge in der Academiestraat mit ihrem verzierten Portal und dem weißen Bären in einer Nische."
        },
        {
          "name": "Der Jan van Eyckplein",
          "note": "Der alte Hafenplatz mit dem Tolhuis und der Statue des Malers Jan van Eyck."
        },
        {
          "name": "Die Turmbrücke und die Sint-Gilliskerk",
          "note": "Eine Brücke am Ende des Spaanse Loskaai und die Kirche St. Ägidius."
        },
        {
          "name": "Die Spanjaardstraat und die Augustijnenbrug",
          "note": "Renaissanceportale, das Haus der Notare und die Brücke mit den drei Bögen."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen plus einen Prolog, etwa 2,1 km durch das alte Kaufmannsviertel.",
        "An jedem Halt lest ihr ein echtes Detail an einer Fassade, einem Portal oder einer Brücke und nutzt es, um das nächste Beweisstück freizuschalten.",
        "Ihr studiert die Verdächtigen, ihre Nummern und die Fakten des Falls und führt euer eigenes Beweisprotokoll.",
        "Spielt in eurem eigenen Tempo: Plant 90 bis 150 Minuten ein, mit Zeit für einen Kaffee an den Grachten.",
        "Hinweise und Lösungen sind enthalten, und im Finale benennt ihr mit Beweisen den Dieb und den Komplizen. Druckt auf A4 oder US Letter, oder spielt mit der Smartphone-Ausgabe."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, Paare, Freunde oder Familien mit älteren Kindern, die Krimigeschichten mit echter Geschichte mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Brügge ab 16: Folgt der Spur eines verschwundenen Antiquars durch das alte Kaufmannsviertel und entlarvt den Dieb des Kaufmannsbuchs."
    },
    "es": {
      "missionHook": "Un domingo por la mañana en Brujas, aparece un sobre bajo la puerta de Verlinde Antiquariaat: una hoja con símbolos extraños, una ruta a pie y una sola frase del propietario desaparecido. Su sobrina Lotte sabe por qué se marchó su tío Ambroos: su libro mayor de 1478 fue sustituido por una falsificación y el lunes sale a subasta. Cinco personas tuvieron acceso y una es el ladrón. Sigue el rastro de Ambroos por el antiguo barrio mercantil y resuelve el caso antes del anochecer.",
      "whatYouWillSee": [
        { "name": "El Markt", "note": "El prólogo comienza en el lado norte de la gran plaza, junto a Vlamingstraat." },
        { "name": "Hof Bladelin y la Logia Genovesa", "note": "Casas mercantiles de la época dorada de Brujas, llenas de detalles tallados." },
        { "name": "La Poortersloge", "note": "La antigua lonja burguesa en Academiestraat, con su pórtico y el oso blanco." },
        { "name": "Jan van Eyckplein", "note": "La antigua plaza portuaria con el Tolhuis y la estatua del pintor Jan van Eyck." },
        { "name": "El puente de la Torre y Sint-Gilliskerk", "note": "El puente al final de Spaanse Loskaai y la iglesia de San Gil." },
        { "name": "Spanjaardstraat y el Augustijnenbrug", "note": "Portadas renacentistas, la casa de los notarios y el puente de tres arcos." }
      ],
      "whatToExpect": [
        "Recorre 12 paradas más un prólogo, unos 2,1 km por el antiguo barrio mercantil de Brujas.",
        "En cada parada observas detalles reales en fachadas, pórticos o puentes para desbloquear la siguiente pista.",
        "Analizas a los cinco sospechosos, sus coartadas y los hechos del caso en tu registro de pruebas.",
        "Juega a tu ritmo: calcula 90–150 minutos con tiempo para una pausa junto a los canales.",
        "Incluye pistas progresivas, soluciones y los 3 formatos: PDF interactivo para móvil (9:16), A4 Color y A4 Ahorro de tinta."
      ],
      "whoIsItFor": "Para adultos y jóvenes desde 16 años, parejas, amigos o familias con hijos mayores que disfrutan de un misterio histórico al aire libre.",
      "metaDescriptionSuggestion": "Juego de detectives en Brujas (16+): sigue el rastro de un anticuario desaparecido por el barrio mercantil y descubre al ladrón. 12 paradas."
    },
    "it": {
      "missionHook": "Una domenica mattina a Bruges, una busta viene infilata sotto la porta di Verlinde Antiquariaat: un foglio con strani simboli, un vecchio percorso a piedi e una frase del proprietario scomparso. Sua nipote Lotte sa perché lo zio Ambroos se n’è andato: il suo libro mastro del 1478 è stato sostituito con un falso e lunedì andrà all’asta. Cinque persone potevano accedervi e una è il ladro. Segui le tracce di Ambroos nel quartiere mercantile e trova la prova decisiva.",
      "whatYouWillSee": [
        { "name": "Il Markt", "note": "Il prologo inizia sul lato nord della piazza principale, all’angolo con Vlamingstraat." },
        { "name": "Hof Bladelin e la Loggia Genovese", "note": "Dimore mercantili dell’epoca d’oro di Bruges, ricche di dettagli scolpiti." },
        { "name": "La Poortersloge", "note": "L’antica loggia borghese in Academiestraat, con il portale decorato e l’orso bianco." },
        { "name": "Jan van Eyckplein", "note": "L’antica piazza del porto con il Tolhuis e la statua del pittore Jan van Eyck." },
        { "name": "Il Ponte della Torre e Sint-Gilliskerk", "note": "Il ponte in fondo a Spaanse Loskaai e la chiesa di San Gilles." },
        { "name": "Spanjaardstraat e l’Augustijnenbrug", "note": "Portali rinascimentali, la casa dei notai e il ponte a tre archi." }
      ],
      "whatToExpect": [
        "Percorri 12 tappe più un prologo, circa 2,1 km nell’antico quartiere mercantile di Bruges.",
        "A ogni tappa osservi dettagli reali su facciate, portali o ponti per sbloccare il documento successivo.",
        "Esamini i cinque sospettati, i loro numeri e i fatti del caso nel tuo registro delle prove.",
        "Gioca al tuo ritmo: calcola 90–150 minuti, con tutto il tempo per una pausa lungo i canali.",
        "Include indizi progressivi, soluzioni e tutti e 3 i formati: PDF interattivo smartphone (9:16), A4 Colore e A4 Risparmio inchiostro."
      ],
      "whoIsItFor": "Per adulti e ragazzi dai 16 anni in su, coppie, amici o famiglie con figli grandi che amano un giallo storico all’aperto.",
      "metaDescriptionSuggestion": "Gioco investigativo a Bruges (16+): segui le tracce di un antiquario scomparso nel quartiere mercantile e smaschera il ladro. 12 tappe."
    },
  },
  "bruges-bundle": {
    "nl": {
      "missionHook": "Twee avonturen, één middeleeuwse stad. In Het geheim van de Gouden Draak zoeken Fien en het kleine draakje Glinster naar een verborgen gouden ei, terwijl Ekster elk blinkend ding in de gaten houdt. In Het mysterie van de verdwenen koopman is een antiquair verdwenen en is zijn kostbare koopmansboek verwisseld voor een vervalsing, met een spoor van vreemde tekens door de oude koopmanswijk. Kinderen volgen de draak van de Markt naar het Minnewater, terwijl tieners en volwassenen de zaak uitpluizen tussen koopmanshuizen en oude bruggen.",
      "whatYouWillSee": [
        {
          "name": "De Markt",
          "note": "Het startpunt van het drakenspoor, en de proloog van de koopmanszaak."
        },
        {
          "name": "De Rozenhoedkaai",
          "note": "Het beroemde zicht op de reien op de route voor kinderen."
        },
        {
          "name": "Het Begijnhof en het Minnewater",
          "note": "De begijnhofpoort en het meer waar het drakenspoor eindigt."
        },
        {
          "name": "Hof Bladelin en de Poortersloge",
          "note": "Koopmanshuizen uit de handelstijd van Brugge op de detectiveroute."
        },
        {
          "name": "Het Jan van Eyckplein",
          "note": "Het oude havenplein met het standbeeld van de schilder."
        },
        {
          "name": "De Spanjaardstraat en de Augustijnenbrug",
          "note": "Renaissancetoegangen en de brug met drie bogen."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 12 checkpoints voor de kinderen en 12 checkpoints plus een proloog voor het detectivespel.",
        "De kinderroute is ongeveer 1,8 km en duurt 60 tot 90 minuten; de route voor volwassenen is ongeveer 2,1 km en duurt 90 tot 150 minuten.",
        "Kinderen kijken goed naar standbeelden, poorten en bruggen en verzamelen codeletters in hun Ontdekkerspaspoort.",
        "Detectives lezen echte details op gevels en deuropeningen om bewijs te ontgrendelen en bestuderen de verdachten.",
        "Hints en oplossingen zijn voor beide spellen inbegrepen, zodat niemand blijft vastzitten. Speel op twee verschillende dagen, of splits je op en kom weer samen om verhalen uit te wisselen."
      ],
      "whoIsItFor": "Voor gezinnen met verschillende leeftijden: kinderen van 6 tot 12 spelen de drakenspeurtocht met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar de detectivezaak opnemen.",
      "metaDescriptionSuggestion": "Bundel Brugge: een drakenspeurtocht voor kinderen van 6 tot 12 en een detectivezaak voor 16+, twee wandelingen zonder gids door het middeleeuwse Brugge."
    },
    "en": {
      "missionHook": "Two adventures, one medieval city. In The Secret of the Golden Dragon, Fien and the tiny dragon Glinster search for a hidden golden egg, while Ekster the magpie eyes every shiny thing. In The Mystery of the Missing Merchant, an antique dealer has vanished and his precious ledger has been swapped for a forgery, leaving a trail of strange signs through the old merchant quarter. Children follow the dragon from the Markt to the Minnewater, while teens and adults crack the case among merchant houses and old bridges.",
      "whatYouWillSee": [
        {
          "name": "The Markt",
          "note": "The starting point of the dragon trail, and the prologue of the merchant case."
        },
        {
          "name": "Rozenhoedkaai",
          "note": "The famous canal view on the children's route."
        },
        {
          "name": "The Begijnhof and the Minnewater",
          "note": "The beguinage gate and the lake where the dragon trail ends."
        },
        {
          "name": "Hof Bladelin and the Poortersloge",
          "note": "Merchant houses from Bruges' trading days on the detective route."
        },
        {
          "name": "Jan van Eyckplein",
          "note": "The old harbour square with the statue of the painter."
        },
        {
          "name": "Spanjaardstraat and the Augustijnenbrug",
          "note": "Renaissance gateways and the bridge of three arches."
        }
      ],
      "whatToExpect": [
        "Two complete games: 12 checkpoints for the kids and 12 checkpoints plus a prologue for the detective game.",
        "The kids' route is about 1.8 km and takes 60–90 minutes; the adult route is about 2.1 km and takes 90–150 minutes.",
        "Children look closely at statues, gates and bridges and collect code letters in their Explorer Passport.",
        "Detectives read real details on facades and doorways to unlock evidence and study the suspects.",
        "Hints and solutions are included for both games, so nobody stays stuck. Play on two different days, or split up and meet again to swap stories."
      ],
      "whoIsItFor": "For mixed-age families: children aged 6–12 play the dragon treasure hunt with a grown-up, while teens and adults aged 16+ take on the detective case.",
      "metaDescriptionSuggestion": "Bruges bundle: a dragon treasure hunt for kids aged 6–12 and a detective case for ages 16+, two self-guided walks through medieval Bruges in one bundle."
    },
    "fr": {
      "missionHook": "Deux aventures, une seule ville médiévale. Dans Le secret du dragon d'or, Fien et le petit dragon Glinster cherchent un œuf d'or caché, tandis qu'Ekster la pie guette tout ce qui brille. Dans Le mystère du marchand disparu, un antiquaire a disparu et son précieux livre de comptes a été remplacé par un faux, laissant une piste de signes étranges dans l'ancien quartier marchand. Les enfants suivent le dragon du Markt au Minnewater, tandis que les ados et les adultes élucident l'affaire parmi les maisons de marchands et les vieux ponts.",
      "whatYouWillSee": [
        {
          "name": "Le Markt",
          "note": "Le point de départ de la piste du dragon, et le prologue de l'affaire du marchand."
        },
        {
          "name": "Le Rozenhoedkaai",
          "note": "La célèbre vue sur les canaux, sur le parcours des enfants."
        },
        {
          "name": "Le Béguinage et le Minnewater",
          "note": "La porte du béguinage et le lac où s'achève la piste du dragon."
        },
        {
          "name": "Hof Bladelin et la Poortersloge",
          "note": "Des maisons de marchands de l'âge d'or commercial de Bruges, sur le parcours de l'enquête."
        },
        {
          "name": "La Jan van Eyckplein",
          "note": "L'ancienne place du port avec la statue du peintre."
        },
        {
          "name": "La Spanjaardstraat et l'Augustijnenbrug",
          "note": "Des portails Renaissance et le pont aux trois arches."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 12 étapes pour les enfants et 12 étapes plus un prologue pour l'enquête.",
        "Le parcours enfants fait environ 1,8 km et dure 60 à 90 minutes ; le parcours adultes fait environ 2,1 km et dure 90 à 150 minutes.",
        "Les enfants observent statues, portes et ponts et collectionnent des lettres-codes dans leur Passeport d'explorateur.",
        "Les détectives lisent de vrais détails sur les façades et les portes pour débloquer des preuves et étudient les suspects.",
        "Les indices et les solutions sont inclus pour les deux jeux, pour que personne ne reste bloqué. Jouez sur deux jours différents, ou séparez-vous et retrouvez-vous pour échanger vos histoires."
      ],
      "whoIsItFor": "Pour les familles de tous âges : les enfants de 6 à 12 ans jouent la chasse au trésor du dragon avec un adulte, tandis que les ados et adultes dès 16 ans mènent l'enquête.",
      "metaDescriptionSuggestion": "Pack Bruges : une chasse au trésor du dragon pour enfants de 6 à 12 ans et une enquête dès 16 ans, deux parcours autonomes dans le Bruges médiéval."
    },
    "de": {
      "missionHook": "Zwei Abenteuer, eine mittelalterliche Stadt. In Das Geheimnis des Goldenen Drachen suchen Fien und der winzige Drache Glinster nach einem versteckten goldenen Ei, während Ekster, die Elster, jedes glänzende Ding im Auge behält. In Das Rätsel um den verschwundenen Kaufmann ist ein Antiquar verschwunden und sein kostbares Kaufmannsbuch gegen eine Fälschung ausgetauscht worden, mit einer Spur seltsamer Zeichen durch das alte Kaufmannsviertel. Kinder folgen dem Drachen vom Markt zum Minnewater, während Teenager und Erwachsene den Fall zwischen Kaufmannshäusern und alten Brücken lösen.",
      "whatYouWillSee": [
        {
          "name": "Der Markt",
          "note": "Der Startpunkt der Drachenspur und der Prolog des Kaufmannsfalls."
        },
        {
          "name": "Der Rozenhoedkaai",
          "note": "Der berühmte Blick auf die Grachten auf der Kinderroute."
        },
        {
          "name": "Der Beginenhof und das Minnewater",
          "note": "Das Beginenhoftor und der See, wo die Drachenspur endet."
        },
        {
          "name": "Hof Bladelin und die Poortersloge",
          "note": "Kaufmannshäuser aus Brügges Handelszeit auf der Detektivroute."
        },
        {
          "name": "Der Jan van Eyckplein",
          "note": "Der alte Hafenplatz mit der Statue des Malers."
        },
        {
          "name": "Die Spanjaardstraat und die Augustijnenbrug",
          "note": "Renaissanceportale und die Brücke mit drei Bögen."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 12 Stationen für die Kinder und 12 Stationen plus einen Prolog für das Detektivspiel.",
        "Die Kinderroute ist etwa 1,8 km lang und dauert 60 bis 90 Minuten; die Route für Erwachsene ist etwa 2,1 km lang und dauert 90 bis 150 Minuten.",
        "Kinder schauen sich Statuen, Tore und Brücken genau an und sammeln Codebuchstaben in ihrem Entdeckerpass.",
        "Detektive lesen echte Details an Fassaden und Portalen, um Beweise freizuschalten, und studieren die Verdächtigen.",
        "Hinweise und Lösungen sind für beide Spiele enthalten, damit niemand feststeckt. Spielt an zwei verschiedenen Tagen, oder teilt euch auf und trefft euch wieder, um Geschichten auszutauschen."
      ],
      "whoIsItFor": "Für Familien mit gemischtem Alter: Kinder von 6 bis 12 spielen die Drachenschatzsuche mit einem Erwachsenen, während Teenager und Erwachsene ab 16 den Detektivfall übernehmen.",
      "metaDescriptionSuggestion": "Brügge-Paket: eine Drachenschatzsuche für Kinder von 6 bis 12 und ein Detektivfall ab 16, zwei selbstgeführte Spaziergänge durch das alte Brügge."
    },
    "es": {
      "missionHook": "Dos aventuras completas en una misma ciudad medieval. En El secreto del Dragón Dorado, Fien y el pequeño dragón Glinster buscan un huevo dorado escondido mientras Ekster la urraca vigila cada brillo. En El misterio del mercader desaparecido, un anticuario ha desaparecido y su libro mayor fue cambiado por una falsificación en el antiguo barrio mercantil. Los niños siguen al dragón del Markt al Minnewater y los adultos resuelven el crimen entre casas mercantiles y puentes.",
      "whatYouWillSee": [
        { "name": "El Markt", "note": "Punto de partida de la búsqueda del dragón y prólogo del caso del mercader." },
        { "name": "Rozenhoedkaai", "note": "La célebre vista de los canales en el recorrido infantil." },
        { "name": "El Begijnhof y el Minnewater", "note": "La puerta del beguinaje y el lago donde termina la aventura infantil." },
        { "name": "Hof Bladelin y la Poortersloge", "note": "Casas mercantiles de la Brujas comercial en la ruta de detectives." },
        { "name": "Jan van Eyckplein", "note": "La antigua plaza portuaria con la estatua del pintor." },
        { "name": "Spanjaardstraat y el Augustijnenbrug", "note": "Portadas renacentistas y el puente de tres arcos." }
      ],
      "whatToExpect": [
        "Dos juegos completos: 12 paradas para niños (niveles 6–8 y 9–12) y 12 paradas más prólogo para adultos (16+).",
        "La ruta infantil recorre unos 2,5 km (1,5–2 h) y la ruta de detectives unos 2,1 km (90–150 min).",
        "Recibes los 9 PDF en tu idioma: móvil 9:16 offline, A4 Color Premium y A4 Ahorro de tinta para ambos juegos.",
        "Incluye pistas progresivas y soluciones completas para que nadie se quede atascado en ningún momento."
      ],
      "whoIsItFor": "Para familias de distintas edades: los niños de 6 a 12 años juegan la búsqueda del dragón y los jóvenes y adultos de 16+ resuelven el caso de detectives.",
      "metaDescriptionSuggestion": "Pack Brujas: búsqueda del tesoro infantil (6–12) y juego de detectives (16+), dos rutas autónomas por la Brujas medieval con 9 PDF."
    },
    "it": {
      "missionHook": "Due avventure complete nella stessa città medievale. Ne Il segreto del Drago d’Oro, Fien e il piccolo drago Glinster cercano un uovo d’oro nascosto mentre la gazza Ekster tiene d’occhio ogni luccichio. Ne Il mistero del mercante scomparso, un antiquario è sparito e il suo libro mastro è stato sostituito con un falso nel quartiere mercantile. I bambini seguono il drago dal Markt al Minnewater, mentre ragazzi e adulti risolvono il caso tra palazzi e ponti antichi.",
      "whatYouWillSee": [
        { "name": "Il Markt", "note": "Punto di partenza della caccia al drago e prologo del caso del mercante." },
        { "name": "Rozenhoedkaai", "note": "La celebre veduta sui canali lungo il percorso per bambini." },
        { "name": "Il Begijnhof e il Minnewater", "note": "La porta del beghinaggio e il lago dove si conclude la caccia al drago." },
        { "name": "Hof Bladelin e la Poortersloge", "note": "Dimore mercantili della Bruges commerciale lungo la pista investigativa." },
        { "name": "Jan van Eyckplein", "note": "L’antica piazza del porto con la statua del pittore." },
        { "name": "Spanjaardstraat e l’Augustijnenbrug", "note": "Portali rinascimentali e il ponte a tre archi." }
      ],
      "whatToExpect": [
        "Due giochi completi: 12 tappe per bambini (livelli 6–8 e 9–12) e 12 tappe più prologo per adulti (16+).",
        "Il percorso bambini è di circa 2,5 km (1,5–2 ore) e il giallo adulti di circa 2,1 km (90–150 minuti).",
        "Ricevi tutti i 9 PDF nella tua lingua: smartphone 9:16 offline, A4 Colore Premium e A4 Risparmio inchiostro.",
        "Include indizi progressivi e soluzioni complete per entrambi i giochi, da giocare in due giorni o in parallelo."
      ],
      "whoIsItFor": "Per famiglie di età diverse: i bambini di 6–12 anni giocano la caccia al drago mentre ragazzi e adulti 16+ affrontano il caso investigativo.",
      "metaDescriptionSuggestion": "Pacchetto Bruges: caccia al tesoro bambini (6–12) e gioco investigativo (16+), due percorsi autonomi nella Bruges medievale con 9 PDF."
    },
  },
  "amsterdam-kids": {
    "nl": {
      "missionHook": "Bij zonsopgang voor Amsterdam Centraal wordt een klein, honingkleurig zandstenen keitje wakker en knippert met twee heldere oogjes. Hij heet Kruim, en anders dan alle gebeeldhouwde dierenstenen die trots op de grachtenpanden prijken, heeft hij geen eigen gevel. Dan komt er een wapperend koperen briefje aangewaaid, ondertekend door The Secret Animal Society. Volg twaalf echte aanwijzingen langs de oude haven en de grachten, lees de torens, sluizen en gevelstenen van Amsterdam, en ontdek waar een klein steentje echt thuishoort.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Het statige station aan het IJ, waar het spoor van Kruim begint op het Stationsplein."
        },
        {
          "name": "De Schreierstoren",
          "note": "De oude haventoren aan de Prins Hendrikkade, vlak bij het water."
        },
        {
          "name": "De Nieuwe Brug en de Nieuwezijds Kolk",
          "note": "Een oude brug met een steen van Nicolaas Witsen, en een stil hoekje met gevelstenen op de huizen."
        },
        {
          "name": "Het West-Indisch Huis",
          "note": "Het historische huis aan de Herenmarkt met wapenschilden op de gevel."
        },
        {
          "name": "De pakhuizen aan de Brouwersgracht",
          "note": "Hoge grachtenpakhuizen, gezien vanaf de overkant, met hun hijsbalken."
        },
        {
          "name": "De Noordermarkt en de Prinsengracht",
          "note": "Verhalen in steen in de Jordaan, vlak bij het einde van het spoor aan Prinsengracht 175."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over 2,7 km op vlakke stoepen en bruggen, van Amsterdam Centraal naar de Jordaan.",
        "Bij elke halte kijk je goed naar het echte Amsterdam: torens, sluizen, gevelstenen en hijsbalken.",
        "Knippen, schrijven of internet is niet nodig; neem gewoon het boekje mee en kijk goed rond.",
        "Reken op 1,5 tot 2 uur in een rustig gezinstempo, met ruimte voor een pauze aan de gracht.",
        "Hints en oplossingen zitten achteraan, dichtgevouwen tot je ze nodig hebt. Op het einde kun je de Guardian-kaartjes verzamelen; print op A4 of speel offline op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 7 tot 10 jaar en een volwassene. Ideaal voor nieuwsgierige kinderen die graag dieren en details op oude gebouwen spotten.",
      "metaDescriptionSuggestion": "Speurtocht in Amsterdam voor kinderen van 7 tot 10: help het steentje Kruim met 12 aanwijzingen van Centraal naar de Jordaan. Print of speel op je gsm."
    },
    "en": {
      "missionHook": "At sunrise outside Amsterdam Centraal, a small honey-coloured sandstone pebble blinks awake. His name is Kruim, Dutch for crumb, and he has no gable of his own, unlike all the carved animal stones that perch proudly on the canal houses. Then a fluttering brass note arrives, signed by The Secret Animal Society. Follow twelve real clues across the old harbour and canals, read Amsterdam's towers, locks and picture stones, and discover where a little stone truly belongs.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "The grand station on the IJ, where Kruim's trail starts on Stationsplein."
        },
        {
          "name": "The Schreierstoren",
          "note": "The old harbour tower on Prins Hendrikkade, close to the water."
        },
        {
          "name": "Nieuwe Brug and the Nieuwezijds Kolk",
          "note": "An old bridge with a stone of Nicolaas Witsen, and a quiet corner with picture stones on the houses."
        },
        {
          "name": "The West-Indisch Huis",
          "note": "The historic house on Herenmarkt with coats of arms on its facade."
        },
        {
          "name": "The Brouwersgracht warehouses",
          "note": "Tall canal warehouses seen from the opposite quay, with their lifting beams."
        },
        {
          "name": "Noordermarkt and Prinsengracht",
          "note": "Stories carved in stone in the Jordaan, near the end of the trail at Prinsengracht 175."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over 2.7 km on flat pavements and bridges, from Amsterdam Centraal to the Jordaan.",
        "At each stop you look closely at real Amsterdam: towers, locks, gable stones and lifting beams.",
        "No cutting, writing or internet is needed; just carry the booklet and observe.",
        "Allow 1.5–2 hours at an easy family pace, with room for a break by the canals.",
        "Progressive hints and solutions sit at the back, folded away until you need them. At the end you can collect the Guardian keepsakes; print on A4 or play offline on your phone."
      ],
      "whoIsItFor": "For families with children aged 7–10 and a grown-up. Great for curious kids who love spotting animals and details on old buildings.",
      "metaDescriptionSuggestion": "Amsterdam treasure hunt for kids aged 7–10: help the little stone Kruim follow 12 clues from Centraal to the Jordaan. Print or play offline on your phone."
    },
    "fr": {
      "missionHook": "Au lever du soleil devant Amsterdam Centraal, un petit galet de grès couleur miel s'éveille et cligne de ses deux yeux brillants. Il s'appelle Kruim, « miette » en néerlandais, et contrairement à toutes les pierres sculptées en forme d'animaux qui trônent fièrement sur les maisons des canaux, il n'a pas de pignon à lui. Puis arrive un petit mot de laiton qui voltige, signé par The Secret Animal Society. Suivez douze vrais indices à travers l'ancien port et les canaux, lisez les tours, les écluses et les pierres illustrées d'Amsterdam, et découvrez où un petit caillou se sent vraiment chez lui.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "La grande gare au bord de l'IJ, où la piste de Kruim commence sur le Stationsplein."
        },
        {
          "name": "La Schreierstoren",
          "note": "L'ancienne tour du port sur le Prins Hendrikkade, tout près de l'eau."
        },
        {
          "name": "Le Nieuwe Brug et le Nieuwezijds Kolk",
          "note": "Un vieux pont avec une pierre de Nicolaas Witsen, et un coin tranquille avec des pierres illustrées sur les maisons."
        },
        {
          "name": "Le West-Indisch Huis",
          "note": "La maison historique du Herenmarkt, avec des armoiries sur sa façade."
        },
        {
          "name": "Les entrepôts du Brouwersgracht",
          "note": "De hauts entrepôts de canal vus depuis le quai d'en face, avec leurs poutres de levage."
        },
        {
          "name": "Le Noordermarkt et le Prinsengracht",
          "note": "Des histoires gravées dans la pierre dans le Jordaan, près de la fin de la piste au Prinsengracht 175."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur 2,7 km, sur des trottoirs plats et des ponts, d'Amsterdam Centraal au Jordaan.",
        "À chaque étape, observez le vrai Amsterdam : tours, écluses, pierres de pignon et poutres de levage.",
        "Pas besoin de découper, d'écrire ou d'avoir internet : emportez simplement le livret et regardez bien autour de vous.",
        "Comptez 1 h 30 à 2 h à un rythme familial tranquille, avec le temps d'une pause au bord des canaux.",
        "Les indices progressifs et les solutions sont à la fin, pliés jusqu'à ce que vous en ayez besoin. À la fin, vous pouvez collectionner les cartes de Gardiens ; imprimez en A4 ou jouez hors ligne sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 7 à 10 ans et un adulte. Idéal pour les enfants curieux qui aiment repérer les animaux et les détails sur les vieux bâtiments.",
      "metaDescriptionSuggestion": "Chasse au trésor à Amsterdam pour enfants de 7 à 10 ans : aidez le petit galet Kruim à suivre 12 indices de Centraal au Jordaan. À imprimer ou sur mobile."
    },
    "de": {
      "missionHook": "Bei Sonnenaufgang vor Amsterdam Centraal wacht ein kleiner, honigfarbener Sandsteinkiesel auf und blinzelt mit zwei hellen Augen. Er heißt Kruim, auf Niederländisch „Krümel“, und anders als all die gemeißelten Tiersteine, die stolz an den Grachtenhäusern prangen, hat er keinen eigenen Giebel. Dann flattert ein Messingzettel herbei, unterschrieben von The Secret Animal Society. Folgt zwölf echten Hinweisen durch den alten Hafen und die Grachten, lest Amsterdams Türme, Schleusen und Bildsteine, und entdeckt, wo ein kleiner Stein wirklich hingehört.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Der stattliche Bahnhof am IJ, wo Kruims Spur auf dem Stationsplein beginnt."
        },
        {
          "name": "Der Schreierstoren",
          "note": "Der alte Hafenturm an der Prins Hendrikkade, ganz nah am Wasser."
        },
        {
          "name": "Die Nieuwe Brug und der Nieuwezijds Kolk",
          "note": "Eine alte Brücke mit einem Stein von Nicolaas Witsen und eine stille Ecke mit Bildsteinen an den Häusern."
        },
        {
          "name": "Das West-Indisch Huis",
          "note": "Das historische Haus am Herenmarkt mit Wappen an der Fassade."
        },
        {
          "name": "Die Lagerhäuser am Brouwersgracht",
          "note": "Hohe Grachtenlagerhäuser, vom gegenüberliegenden Kai aus gesehen, mit ihren Hebebalken."
        },
        {
          "name": "Der Noordermarkt und der Prinsengracht",
          "note": "In Stein gemeißelte Geschichten im Jordaan, nahe dem Ende der Spur am Prinsengracht 175."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über 2,7 km auf ebenen Gehwegen und Brücken, von Amsterdam Centraal in den Jordaan.",
        "An jeder Station schaut ihr euch das echte Amsterdam genau an: Türme, Schleusen, Giebelsteine und Hebebalken.",
        "Schneiden, Schreiben oder Internet sind nicht nötig; nehmt einfach das Heft mit und schaut genau hin.",
        "Plant 1,5 bis 2 Stunden in ruhigem Familientempo ein, mit Zeit für eine Pause an der Gracht.",
        "Schrittweise Hinweise und Lösungen liegen hinten, gefaltet, bis ihr sie braucht. Am Ende könnt ihr die Wächterkarten sammeln; druckt auf A4 oder spielt offline auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 7 bis 10 Jahren und einer erwachsenen Begleitung. Ideal für neugierige Kinder, die gern Tiere und Details an alten Gebäuden entdecken.",
      "metaDescriptionSuggestion": "Schatzsuche in Amsterdam für Kinder von 7 bis 10: Helft dem kleinen Stein Kruim mit 12 Hinweisen von Centraal in den Jordaan. Drucken oder am Handy."
    }
  },
  "amsterdam-adult": {
    "nl": {
      "missionHook": "In 1662 opende Amsterdam het grootste deel van zijn grachtengordel en gaf het bouwkavels aan de Herengracht aan burgers die de skyline durfden vorm te geven. Vandaag blijft er één laatste kavel over in handen van de fictieve Stichting 1662, bewaard voor een architect die deze stad echt begrijpt. De stichting heeft jou op de shortlist gezet, en je wandeling van Amsterdam Centraal naar de Herengracht is je examen op het terrein. Haast je niet, en vertrouw nooit een gevel op het eerste gezicht: de helft van Amsterdam vertelt je een verhaal, de andere helft spreekt het stilletjes tegen.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Het startpunt op het Stationsplein, met zicht op de oude haven."
        },
        {
          "name": "De Nieuwe Brug en het Korenmetershuisje",
          "note": "Een historische brug en het piepkleine weeghuisje aan de Nieuwezijds Kolk."
        },
        {
          "name": "De Beurs van Berlage en de Dam",
          "note": "De vroegere koopmansbeurs en het Koninklijk Paleis op de Dam."
        },
        {
          "name": "Magna Plaza en de Torensluis",
          "note": "Een statig voormalig postkantoor en een van de oudste bruggen van Amsterdam, over de Singel."
        },
        {
          "name": "Het Huis met de Hoofden en de Westerkerk",
          "note": "Het huis met de hoofden aan de Keizersgracht en de hoge Westertoren."
        },
        {
          "name": "De Negen Straatjes en de Cromhouthuizen",
          "note": "De negen straatjes en de rij grachtenpanden aan de Herengracht waar het examen eindigt."
        }
      ],
      "whatToExpect": [
        "Wandel langs 13 bezienswaardigheden over 4,0 km, van Amsterdam Centraal naar de Cromhouthuizen aan de Herengracht.",
        "Elke opdracht gebruikt echte gevels, plaquettes, straatnaamborden en bruggen.",
        "Onderweg maak je vier architecturale keuzes die het grachtenpand bepalen dat je in de finale verdient.",
        "Speel in je eigen tempo: reken op 2 tot 3 uur, met stops op terrasjes langs de grachten.",
        "Hints en oplossingen zitten apart achteraan in het boekje. Apps, accounts of internet zijn niet nodig; print op A4 of gebruik de gsm-editie in 9:16."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van architectuur, geschiedenis en een slimme uitdaging, van koppels tot vriendengroepen.",
      "metaDescriptionSuggestion": "Detectivezaak in Amsterdam voor 16+: leg het examen van de Stichting 1662 af langs 13 plekken van Centraal naar de Herengracht en verdien je grachtenpand."
    },
    "en": {
      "missionHook": "In 1662 Amsterdam opened the grandest sweep of its canal ring and granted Herengracht building plots to citizens bold enough to shape a skyline. Today one final plot remains in the care of the fictional Stichting 1662, held for an architect who genuinely understands this city. The Trust has shortlisted you, and your walk from Amsterdam Centraal to the Herengracht is your live field examination. Do not hurry, and never trust a facade at first glance: half of Amsterdam is telling you a story, and the other half is quietly contradicting it.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "The starting point on Stationsplein, facing the old harbour."
        },
        {
          "name": "Nieuwe Brug and the Korenmetershuisje",
          "note": "A historic bridge and the tiny grain weigh house on Nieuwezijds Kolk."
        },
        {
          "name": "The Beurs van Berlage and Dam Square",
          "note": "The former stock exchange and the Royal Palace on the Dam."
        },
        {
          "name": "Magna Plaza and the Torensluis",
          "note": "A grand former post office and one of Amsterdam's oldest bridges, over the Singel."
        },
        {
          "name": "Huis met de Hoofden and the Westerkerk",
          "note": "The house with the heads on the Keizersgracht and the tall Westertoren."
        },
        {
          "name": "De Negen Straatjes and the Cromhouthuizen",
          "note": "The nine little streets and the row of canal houses on the Herengracht where the examination ends."
        }
      ],
      "whatToExpect": [
        "Walk 13 landmarks over 4.0 km, from Amsterdam Centraal to the Cromhouthuizen on the Herengracht.",
        "Every challenge uses real facades, plaques, street signs and bridges.",
        "Along the way you make four architectural choices that shape the canal house you earn at the finale.",
        "Play at your own pace: allow 2–3 hours, with stops at cafés along the canals.",
        "Progressive hints and solutions are kept separately at the back of the booklet. No apps, accounts or internet are needed; print on A4 or use the 9:16 phone edition."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who love architecture, history and a clever challenge, from couples to groups of friends.",
      "metaDescriptionSuggestion": "Amsterdam detective game for ages 16+: take the 1662 Trust's field exam across 13 landmarks from Centraal to the Herengracht and earn your own canal house."
    },
    "fr": {
      "missionHook": "En 1662, Amsterdam ouvrit la plus grande partie de sa ceinture de canaux et accorda des parcelles le long du Herengracht aux citoyens assez audacieux pour façonner une ligne d'horizon. Aujourd'hui, une dernière parcelle reste entre les mains de la fictive Stichting 1662, réservée à un architecte qui comprend vraiment cette ville. La fondation vous a présélectionné, et votre marche d'Amsterdam Centraal au Herengracht est votre examen sur le terrain. Ne vous pressez pas, et ne faites jamais confiance à une façade au premier regard : la moitié d'Amsterdam vous raconte une histoire, l'autre la contredit en silence.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Le point de départ sur le Stationsplein, face à l'ancien port."
        },
        {
          "name": "Le Nieuwe Brug et le Korenmetershuisje",
          "note": "Un pont historique et la minuscule maison des mesureurs de grain sur le Nieuwezijds Kolk."
        },
        {
          "name": "La Beurs van Berlage et la place du Dam",
          "note": "L'ancienne bourse de commerce et le Palais royal sur le Dam."
        },
        {
          "name": "Magna Plaza et le Torensluis",
          "note": "Une ancienne poste majestueuse et l'un des plus vieux ponts d'Amsterdam, sur le Singel."
        },
        {
          "name": "Le Huis met de Hoofden et la Westerkerk",
          "note": "La maison aux têtes sur le Keizersgracht et la haute Westertoren."
        },
        {
          "name": "Les Negen Straatjes et les Cromhouthuizen",
          "note": "Les neuf petites rues et la rangée de maisons du Herengracht où l'examen s'achève."
        }
      ],
      "whatToExpect": [
        "Parcourez 13 lieux sur 4,0 km, d'Amsterdam Centraal aux Cromhouthuizen sur le Herengracht.",
        "Chaque défi s'appuie sur de vraies façades, plaques, plaques de rue et ponts.",
        "En chemin, vous faites quatre choix architecturaux qui déterminent la maison de canal que vous obtenez à la finale.",
        "Jouez à votre rythme : comptez 2 à 3 heures, avec des pauses en terrasse le long des canaux.",
        "Les indices progressifs et les solutions sont rangés à part, à la fin du livret. Aucune application, aucun compte ni internet n'est nécessaire ; imprimez en A4 ou utilisez l'édition mobile 9:16."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment l'architecture, l'histoire et les défis malins, en couple ou entre amis.",
      "metaDescriptionSuggestion": "Enquête à Amsterdam dès 16 ans : passez l'examen de la fondation 1662 à travers 13 lieux, de Centraal au Herengracht, et gagnez votre maison de canal."
    },
    "de": {
      "missionHook": "Im Jahr 1662 eröffnete Amsterdam den größten Teil seines Grachtenrings und vergab Baugrundstücke am Herengracht an Bürger, die mutig genug waren, eine Skyline zu formen. Heute bleibt ein letztes Grundstück in der Hand der fiktiven Stichting 1662, aufbewahrt für einen Architekten, der diese Stadt wirklich versteht. Die Stiftung hat euch in die engere Wahl genommen, und euer Weg von Amsterdam Centraal zum Herengracht ist eure Prüfung vor Ort. Beeilt euch nicht und traut keiner Fassade auf den ersten Blick: Die Hälfte von Amsterdam erzählt euch eine Geschichte, die andere widerspricht ihr leise.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Der Startpunkt auf dem Stationsplein, mit Blick auf den alten Hafen."
        },
        {
          "name": "Die Nieuwe Brug und das Korenmetershuisje",
          "note": "Eine historische Brücke und das winzige Kornhäuschen am Nieuwezijds Kolk."
        },
        {
          "name": "Die Beurs van Berlage und der Dam",
          "note": "Die frühere Handelsbörse und der Königspalast am Dam."
        },
        {
          "name": "Magna Plaza und die Torensluis",
          "note": "Ein stattliches ehemaliges Postamt und eine der ältesten Brücken Amsterdams, über den Singel."
        },
        {
          "name": "Das Huis met de Hoofden und die Westerkerk",
          "note": "Das Haus mit den Köpfen am Keizersgracht und der hohe Westerturm."
        },
        {
          "name": "Die Negen Straatjes und die Cromhouthuizen",
          "note": "Die neun kleinen Straßen und die Reihe von Grachtenhäusern am Herengracht, wo die Prüfung endet."
        }
      ],
      "whatToExpect": [
        "Geht 13 Sehenswürdigkeiten über 4,0 km, von Amsterdam Centraal zu den Cromhouthuizen am Herengracht.",
        "Jede Aufgabe nutzt echte Fassaden, Tafeln, Straßenschilder und Brücken.",
        "Unterwegs trefft ihr vier architektonische Entscheidungen, die das Grachtenhaus bestimmen, das ihr im Finale erhaltet.",
        "Spielt in eurem eigenen Tempo: Plant 2 bis 3 Stunden ein, mit Pausen in Cafés an den Grachten.",
        "Schrittweise Hinweise und Lösungen liegen getrennt hinten im Heft. Keine Apps, Konten oder Internet nötig; druckt auf A4 oder nutzt die Handy-Ausgabe im Format 9:16."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Architektur, Geschichte und knifflige Herausforderungen mögen, vom Paar bis zur Freundesgruppe.",
      "metaDescriptionSuggestion": "Detektivspiel in Amsterdam ab 16: Legt die Prüfung der Stiftung 1662 an 13 Orten von Centraal zum Herengracht ab und verdient euer eigenes Grachtenhaus."
    }
  },
  "amsterdam-bundle": {
    "nl": {
      "missionHook": "Twee avonturen langs de grachten van Amsterdam. In The Secret Animal Society volgt Kruim, een klein zandstenen keitje zonder eigen gevel, twaalf aanwijzingen van een wapperend koperen briefje langs de oude haven en de grachten. In The 1662 Commission zet de fictieve grachtenstichting Stichting 1662 jou op de shortlist voor haar laatste kavel aan de Herengracht, en je wandeling is een examen op het terrein. Eén bundel, twee manieren om de torens, gevelstenen, bruggen en grachtenpanden van Amsterdam te lezen.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Het statige station waar beide avonturen beginnen."
        },
        {
          "name": "De Schreierstoren en de Nieuwe Brug",
          "note": "De oude haventoren en een historische brug aan de Prins Hendrikkade."
        },
        {
          "name": "Het West-Indisch Huis en de Brouwersgracht",
          "note": "Wapenschilden aan de Herenmarkt en hoge grachtenpakhuizen."
        },
        {
          "name": "De Beurs van Berlage en de Dam",
          "note": "De vroegere koopmansbeurs en het Koninklijk Paleis."
        },
        {
          "name": "Het Huis met de Hoofden en de Westerkerk",
          "note": "Het huis met de hoofden aan de Keizersgracht en de Westertoren."
        },
        {
          "name": "De Jordaan en de Herengracht",
          "note": "Prinsengracht 175, De Negen Straatjes en de Cromhouthuizen."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 12 haltes voor de kinderen en 13 bezienswaardigheden voor de volwassenen.",
        "De kinderroute is 2,7 km en duurt 1,5 tot 2 uur; de route voor volwassenen is 4,0 km en duurt 2 tot 3 uur.",
        "Kinderen kijken goed naar torens, sluizen, gevelstenen en hijsbalken.",
        "Volwassenen lezen echte gevels, plaquettes en bruggen, en maken vier architecturale keuzes die hun grachtenpand bepalen.",
        "Hints en oplossingen zitten apart achteraan in beide boekjes. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 7 tot 10 spelen met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar het architectuurexamen afleggen.",
      "metaDescriptionSuggestion": "Bundel Amsterdam: een speurtocht voor kinderen van 7 tot 10 en een architectuurmysterie voor 16+, twee wandelingen langs de grachten tot de Jordaan."
    },
    "en": {
      "missionHook": "Two adventures through the canals of Amsterdam. In The Secret Animal Society, Kruim, a small sandstone pebble with no gable of his own, follows twelve clues from a fluttering brass note across the old harbour and canals. In The 1662 Commission, the fictional canal trust Stichting 1662 shortlists you for its final Herengracht plot, and your walk is a live field examination. One bundle, two ways to read Amsterdam's towers, gable stones, bridges and canal houses.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "The grand station where both adventures begin."
        },
        {
          "name": "The Schreierstoren and Nieuwe Brug",
          "note": "The old harbour tower and a historic bridge on Prins Hendrikkade."
        },
        {
          "name": "The West-Indisch Huis and Brouwersgracht",
          "note": "Coats of arms on Herenmarkt and tall canal warehouses."
        },
        {
          "name": "The Beurs van Berlage and Dam Square",
          "note": "The former stock exchange and the Royal Palace."
        },
        {
          "name": "Huis met de Hoofden and the Westerkerk",
          "note": "The house with the heads on the Keizersgracht and the Westertoren."
        },
        {
          "name": "The Jordaan and the Herengracht",
          "note": "Prinsengracht 175, De Negen Straatjes and the Cromhouthuizen."
        }
      ],
      "whatToExpect": [
        "Two complete games: 12 stops for the kids and 13 landmarks for the adults.",
        "The kids' route is 2.7 km and takes 1.5–2 hours; the adult route is 4.0 km and takes 2–3 hours.",
        "Children look closely at towers, locks, picture stones and lifting beams.",
        "Adults read real facades, plaques and bridges, and make four architectural choices that shape their canal house.",
        "Hints and solutions are kept separately at the back of both booklets. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 7–10 play with a grown-up, while teens and adults aged 16+ take the architecture examination.",
      "metaDescriptionSuggestion": "Amsterdam bundle: a treasure hunt for kids aged 7–10 and an architecture mystery for ages 16+, two self-guided canal walks from Centraal to the Jordaan."
    },
    "fr": {
      "missionHook": "Deux aventures le long des canaux d'Amsterdam. Dans The Secret Animal Society, Kruim, un petit galet de grès sans pignon à lui, suit douze indices d'un petit mot de laiton à travers l'ancien port et les canaux. Dans The 1662 Commission, la fictive fondation des canaux Stichting 1662 vous présélectionne pour sa dernière parcelle du Herengracht, et votre marche est un examen sur le terrain. Un seul pack, deux façons de lire les tours, les pierres de pignon, les ponts et les maisons de canal d'Amsterdam.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "La grande gare où commencent les deux aventures."
        },
        {
          "name": "La Schreierstoren et le Nieuwe Brug",
          "note": "L'ancienne tour du port et un pont historique sur le Prins Hendrikkade."
        },
        {
          "name": "Le West-Indisch Huis et le Brouwersgracht",
          "note": "Des armoiries sur le Herenmarkt et de hauts entrepôts de canal."
        },
        {
          "name": "La Beurs van Berlage et le Dam",
          "note": "L'ancienne bourse de commerce et le Palais royal."
        },
        {
          "name": "Le Huis met de Hoofden et la Westerkerk",
          "note": "La maison aux têtes sur le Keizersgracht et la Westertoren."
        },
        {
          "name": "Le Jordaan et le Herengracht",
          "note": "Le Prinsengracht 175, les Negen Straatjes et les Cromhouthuizen."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 12 étapes pour les enfants et 13 lieux pour les adultes.",
        "Le parcours enfants fait 2,7 km et dure 1 h 30 à 2 h ; le parcours adultes fait 4,0 km et dure 2 à 3 heures.",
        "Les enfants observent tours, écluses, pierres illustrées et poutres de levage.",
        "Les adultes lisent de vraies façades, plaques et ponts, et font quatre choix architecturaux qui déterminent leur maison de canal.",
        "Les indices et les solutions sont rangés à part, à la fin des deux livrets. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 7 à 10 ans jouent avec un adulte, tandis que les ados et adultes dès 16 ans passent l'examen d'architecture.",
      "metaDescriptionSuggestion": "Pack Amsterdam : une chasse au trésor pour enfants de 7 à 10 ans et un mystère d'architecture dès 16 ans, deux promenades le long des canaux d'Amsterdam."
    },
    "de": {
      "missionHook": "Zwei Abenteuer durch die Grachten von Amsterdam. In The Secret Animal Society folgt Kruim, ein kleiner Sandsteinkiesel ohne eigenen Giebel, zwölf Hinweisen von einem flatternden Messingzettel durch den alten Hafen und die Grachten. In The 1662 Commission nimmt euch die fiktive Grachtenstiftung Stichting 1662 für ihr letztes Grundstück am Herengracht in die engere Wahl, und euer Spaziergang ist eine Prüfung vor Ort. Ein Paket, zwei Arten, Amsterdams Türme, Giebelsteine, Brücken und Grachtenhäuser zu lesen.",
      "whatYouWillSee": [
        {
          "name": "Amsterdam Centraal",
          "note": "Der stattliche Bahnhof, wo beide Abenteuer beginnen."
        },
        {
          "name": "Der Schreierstoren und die Nieuwe Brug",
          "note": "Der alte Hafenturm und eine historische Brücke an der Prins Hendrikkade."
        },
        {
          "name": "Das West-Indisch Huis und der Brouwersgracht",
          "note": "Wappen am Herenmarkt und hohe Grachtenlagerhäuser."
        },
        {
          "name": "Die Beurs van Berlage und der Dam",
          "note": "Die frühere Handelsbörse und der Königspalast."
        },
        {
          "name": "Das Huis met de Hoofden und die Westerkerk",
          "note": "Das Haus mit den Köpfen am Keizersgracht und der Westerturm."
        },
        {
          "name": "Der Jordaan und der Herengracht",
          "note": "Prinsengracht 175, De Negen Straatjes und die Cromhouthuizen."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 12 Stationen für die Kinder und 13 Sehenswürdigkeiten für die Erwachsenen.",
        "Die Kinderroute ist 2,7 km lang und dauert 1,5 bis 2 Stunden; die Route für Erwachsene ist 4,0 km lang und dauert 2 bis 3 Stunden.",
        "Kinder schauen sich Türme, Schleusen, Bildsteine und Hebebalken genau an.",
        "Erwachsene lesen echte Fassaden, Tafeln und Brücken und treffen vier architektonische Entscheidungen, die ihr Grachtenhaus formen.",
        "Hinweise und Lösungen stehen getrennt hinten in beiden Heften. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 7 bis 10 spielen mit einem Erwachsenen, während Teenager und Erwachsene ab 16 die Architekturprüfung ablegen.",
      "metaDescriptionSuggestion": "Amsterdam-Paket: eine Schatzsuche für Kinder von 7 bis 10 und ein Architekturrätsel ab 16, zwei selbstgeführte Grachtenwanderungen bis in den Jordaan."
    }
  },
  "paris-kids": {
    "nl": {
      "missionHook": "Hoog op de Notre-Dame woont Gus, een kleine stenen waterspuwer die elke nacht een geheim bewaakt: de piepkleine gouden vonk in Point Zéro, de bronzen ster op het plein beneden. De legende zegt dat wie op Point Zéro stapt, ooit naar Parijs terugkeert, maar vanochtend is de vonk verdwenen. Bijou, een duif met een rode sjaal die dol is op blinkende dingen, is ermee weggevlogen naar haar geheime nest. Volg samen met Gus het spoor van Bijou, van het plein voor de kathedraal tot de Tuilerieën, en word een Sterrenwachter.",
      "whatYouWillSee": [
        {
          "name": "De Notre-Dame en haar grote westgevel",
          "note": "Het plein voor de kathedraal waar Gus woont, en de bronzen ster van Point Zéro."
        },
        {
          "name": "De Tour de l'Horloge",
          "note": "De gouden klok op het Île de la Cité."
        },
        {
          "name": "De Place Dauphine en de Pont Neuf",
          "note": "Een verborgen plein en de bronzen koning op de oudste brug van Parijs."
        },
        {
          "name": "De Pont des Arts en het Louvre",
          "note": "Een zicht op de grote koepel, de glazen piramide en een koning te paard."
        },
        {
          "name": "De Arc du Carrousel",
          "note": "De roze boog tussen het Louvre en de tuinen."
        },
        {
          "name": "De tuin van de Tuilerieën",
          "note": "De grote vijver en de poort van de gevleugelde paarden, waar het spoor eindigt."
        }
      ],
      "whatToExpect": [
        "Volg 12 checkpoints van de Notre-Dame naar de Tuilerieën, ongeveer 3,9 km door het hart van Parijs.",
        "Bij elke checkpoint kijken de kinderen naar een echt detail, zoals een standbeeld, een klok of een poort, en lossen ze een puzzel op.",
        "Puzzels leveren codeletters op voor het Ontdekkerspaspoort, en sommige ook gouden cijfers voor de Drie Sterrenzegels.",
        "Weinig tijd? Het Kleine Sterrenpad speelt alleen checkpoints 7 tot 12, ongeveer 1,9 km en 1 tot 1,5 uur.",
        "De volwassene houdt de hints en oplossingen bij, en een speurbingo houdt de ogen onderweg scherp. Print op A4 of US Letter, of speel op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene. Een magische manier om de Notre-Dame, het Louvre en de Tuilerieën door kinderogen te zien.",
      "metaDescriptionSuggestion": "Speurtocht in Parijs voor kinderen van 6 tot 12: help waterspuwer Gus de duif Bijou volgen van de Notre-Dame naar de Tuilerieën, langs 12 checkpoints."
    },
    "en": {
      "missionHook": "High on Notre-Dame Cathedral lives Gus, a small stone gargoyle who guards a secret every night: the tiny golden spark inside Point Zero, the bronze star in the square below. Legend says whoever steps on Point Zero will come back to Paris one day, but this morning the spark is gone. Bijou, a pigeon with a red scarf who loves shiny things, has flown off with it to her secret nest. Follow Bijou's trail with Gus, from the cathedral square to the Tuileries Garden, and become a Star Keeper.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame and its great west front",
          "note": "The cathedral square where Gus lives, and the bronze star of Point Zero."
        },
        {
          "name": "The Tour de l'Horloge",
          "note": "The golden clock on the Île de la Cité."
        },
        {
          "name": "Place Dauphine and the Pont Neuf",
          "note": "A hidden square and the bronze king on Paris's oldest bridge."
        },
        {
          "name": "The Pont des Arts and the Louvre",
          "note": "A view of the great dome, the glass pyramid and a king on a horse."
        },
        {
          "name": "The Arc du Carrousel",
          "note": "The pink arch between the Louvre and the gardens."
        },
        {
          "name": "The Tuileries Garden",
          "note": "The big pond and the gate of the winged horses, where the trail ends."
        }
      ],
      "whatToExpect": [
        "Follow 12 checkpoints from Notre-Dame to the Tuileries, about 3.9 km across the heart of Paris.",
        "At each checkpoint the children look at a real detail, such as a statue, a clock or a gate, and solve a puzzle.",
        "Puzzles give code letters for the Explorer Passport, and some give gold digits for the Three Star Seals.",
        "Short on time? The Little Star Trail plays only checkpoints 7 to 12, about 1.9 km and 1 to 1½ hours.",
        "The grown-up keeps the hints and solutions, and spotter bingo keeps eyes busy between stops. Print on A4 or US Letter, or play on your phone."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up. A magical way to see Notre-Dame, the Louvre and the Tuileries through children's eyes.",
      "metaDescriptionSuggestion": "Paris treasure hunt for kids aged 6–12: help the gargoyle Gus follow the pigeon Bijou from Notre-Dame to the Tuileries over 12 checkpoints. Print or phone."
    },
    "fr": {
      "missionHook": "Tout en haut de la cathédrale Notre-Dame vit Gus, une petite gargouille de pierre qui garde chaque nuit un secret : la minuscule étincelle dorée cachée dans le Point Zéro, l'étoile de bronze sur le parvis. La légende dit que celui qui marche sur le Point Zéro reviendra un jour à Paris, mais ce matin, l'étincelle a disparu. Bijou, un pigeon à l'écharpe rouge qui adore tout ce qui brille, s'est envolé avec elle jusqu'à son nid secret. Suivez la piste de Bijou avec Gus, du parvis de la cathédrale au jardin des Tuileries, et devenez Gardien de l'Étoile.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame et sa grande façade ouest",
          "note": "Le parvis où vit Gus, et l'étoile de bronze du Point Zéro."
        },
        {
          "name": "La Tour de l'Horloge",
          "note": "L'horloge dorée de l'Île de la Cité."
        },
        {
          "name": "La place Dauphine et le Pont Neuf",
          "note": "Une place cachée et le roi de bronze sur le plus vieux pont de Paris."
        },
        {
          "name": "Le pont des Arts et le Louvre",
          "note": "Une vue sur le grand dôme, la pyramide de verre et un roi à cheval."
        },
        {
          "name": "L'arc de triomphe du Carrousel",
          "note": "L'arc rose entre le Louvre et les jardins."
        },
        {
          "name": "Le jardin des Tuileries",
          "note": "Le grand bassin et la grille des chevaux ailés, où la piste s'achève."
        }
      ],
      "whatToExpect": [
        "Suivez 12 étapes de Notre-Dame aux Tuileries, environ 3,9 km à travers le cœur de Paris.",
        "À chaque étape, les enfants observent un détail réel, comme une statue, une horloge ou une grille, et résolvent une énigme.",
        "Les énigmes donnent des lettres-codes pour le Passeport d'explorateur, et certaines donnent des chiffres dorés pour les Trois Sceaux de l'Étoile.",
        "Peu de temps ? Le Petit Parcours de l'Étoile ne joue que les étapes 7 à 12, environ 1,9 km et 1 h à 1 h 30.",
        "L'adulte garde les indices et les solutions, et un bingo d'observation occupe les yeux entre les étapes. Imprimez en A4 ou US Letter, ou jouez sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte. Une façon magique de voir Notre-Dame, le Louvre et les Tuileries avec des yeux d'enfant.",
      "metaDescriptionSuggestion": "Chasse au trésor à Paris pour enfants de 6 à 12 ans : aidez la gargouille Gus à suivre le pigeon Bijou de Notre-Dame aux Tuileries, en 12 étapes."
    },
    "de": {
      "missionHook": "Hoch oben auf der Kathedrale Notre-Dame lebt Gus, ein kleiner steinerner Wasserspeier, der jede Nacht ein Geheimnis bewacht: den winzigen goldenen Funken im Point Zéro, dem bronzenen Stern auf dem Platz darunter. Die Legende sagt, wer auf den Point Zéro tritt, kehrt eines Tages nach Paris zurück, doch heute Morgen ist der Funke verschwunden. Bijou, eine Taube mit rotem Schal, die alles Glänzende liebt, ist damit zu ihrem geheimen Nest geflogen. Folgt mit Gus Bijous Spur, vom Platz vor der Kathedrale bis zum Tuileriengarten, und werdet Sternenhüter.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame und ihre große Westfassade",
          "note": "Der Platz vor der Kathedrale, wo Gus lebt, und der bronzene Stern des Point Zéro."
        },
        {
          "name": "Der Tour de l'Horloge",
          "note": "Die goldene Uhr auf der Île de la Cité."
        },
        {
          "name": "Die Place Dauphine und der Pont Neuf",
          "note": "Ein versteckter Platz und der bronzene König auf der ältesten Brücke von Paris."
        },
        {
          "name": "Der Pont des Arts und der Louvre",
          "note": "Ein Blick auf die große Kuppel, die Glaspyramide und einen König zu Pferd."
        },
        {
          "name": "Der Arc du Carrousel",
          "note": "Der rosafarbene Bogen zwischen dem Louvre und den Gärten."
        },
        {
          "name": "Der Tuileriengarten",
          "note": "Das große Becken und das Tor der geflügelten Pferde, wo die Spur endet."
        }
      ],
      "whatToExpect": [
        "Folgt 12 Stationen von Notre-Dame zu den Tuilerien, etwa 3,9 km durch das Herz von Paris.",
        "An jeder Station schauen sich die Kinder ein echtes Detail an, etwa eine Statue, eine Uhr oder ein Tor, und lösen ein Rätsel.",
        "Rätsel bringen Codebuchstaben für den Entdeckerpass, manche auch goldene Ziffern für die Drei Sternensiegel.",
        "Wenig Zeit? Die Kleine Sternentour spielt nur die Stationen 7 bis 12, etwa 1,9 km und 1 bis 1,5 Stunden.",
        "Die erwachsene Begleitung behält Hinweise und Lösungen, und ein Such-Bingo hält die Augen unterwegs wach. Druckt auf A4 oder US Letter, oder spielt auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung. Eine zauberhafte Art, Notre-Dame, den Louvre und die Tuilerien mit Kinderaugen zu sehen.",
      "metaDescriptionSuggestion": "Schatzsuche in Paris für Kinder von 6 bis 12: Helft dem Wasserspeier Gus, der Taube Bijou von Notre-Dame zu den Tuilerien zu folgen, über 12 Stationen."
    }
  },
  "paris-adult": {
    "nl": {
      "missionHook": "Élise Lemaire krijgt een brief: de Plan Lemaire, een ingekleurd stadsplan uit 1702, is in de kluis van haar oom Victor verwisseld voor een vervalsing. Victor, een handelaar in oude kaarten, is het spoor gaan volgen voor het koud wordt, en hij liet briefjes achter op hun oude manier, één per plek, te beginnen bij de gouden brug. Iemand uit zijn omgeving hielp de dief. Volg zijn briefjes van de Pont Alexandre III naar de Notre-Dame en zoek uit wie de kaart nam, en wie daarbij hielp.",
      "whatYouWillSee": [
        {
          "name": "De Pont Alexandre III",
          "note": "De gouden brug waar het spoor van Victor begint."
        },
        {
          "name": "De Arc de Triomphe du Carrousel en het Louvre",
          "note": "De boog, de glazen piramide en het standbeeld van Lodewijk XIV."
        },
        {
          "name": "De Kiosque des Noctambules en Les Deux Plateaux",
          "note": "Art-nouveau-ijzerwerk bij een metro-ingang en de gestreepte zuilen van het Palais-Royal."
        },
        {
          "name": "Saint-Germain-l'Auxerrois en het Institut de France",
          "note": "Een historische kerk en het Institut met zijn koepel aan de overkant van de Seine."
        },
        {
          "name": "De Pont Neuf en de Place Dauphine",
          "note": "Hendrik IV te paard en een stil driehoekig plein op het Île de la Cité."
        },
        {
          "name": "De Tour de l'Horloge en de Notre-Dame",
          "note": "De klokkentoren van de Conciergerie en de kathedraal met Point Zéro."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over ongeveer 5,8 km, van de Pont Alexandre III naar de Notre-Dame.",
        "Bij elke halte zoek je een echt detail, buiten, gratis en zichtbaar vanaf de openbare weg.",
        "Elk antwoord opent één verzegelde bewijskaart; foute antwoorden leiden naar doodlopende kaarten, dus kijk nog eens goed.",
        "Reken op 3 tot 3,5 uur met pauzes, in je eigen tempo.",
        "Hints en oplossingen bevatten twee hints en een plan B met foto of kaart voor elke halte. In de finale noem je de dief en de medeplichtige, en daarna lees je je ontknoping."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van mysteries, oude kaarten en lange wandelingen door klassiek Parijs.",
      "metaDescriptionSuggestion": "Detectivezaak in Parijs voor 16+: volg de briefjes van een kaartenhandelaar van de Pont Alexandre III naar de Notre-Dame. Wie verwisselde de Plan Lemaire?"
    },
    "en": {
      "missionHook": "A letter reaches Élise Lemaire: the Plan Lemaire, a hand-coloured city plan dated 1702, has been swapped for a fake in her uncle Victor's strongroom. Victor, an antique map dealer, has gone to follow the trail before it goes cold, and he left notes in their old way, one per place, starting at the golden bridge. Someone close to him helped the thief. Follow his notes from the Pont Alexandre III to Notre-Dame and find out who took the map, and who helped.",
      "whatYouWillSee": [
        {
          "name": "The Pont Alexandre III",
          "note": "The golden bridge where Victor's trail begins."
        },
        {
          "name": "The Arc de Triomphe du Carrousel and the Louvre",
          "note": "The arch, the glass pyramid and the statue of Louis XIV."
        },
        {
          "name": "The Kiosque des Noctambules and Les Deux Plateaux",
          "note": "Art nouveau ironwork at a metro entrance and the striped columns of the Palais-Royal."
        },
        {
          "name": "Saint-Germain-l'Auxerrois and the Institut de France",
          "note": "A historic church and the domed Institut across the Seine."
        },
        {
          "name": "The Pont Neuf and Place Dauphine",
          "note": "Henri IV on horseback and a quiet triangular square on the Île de la Cité."
        },
        {
          "name": "The Tour de l'Horloge and Notre-Dame",
          "note": "The clock tower of the Conciergerie and the cathedral with Point Zéro."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over about 5.8 km, from the Pont Alexandre III to Notre-Dame.",
        "At each stop you look for a real detail outdoors, free and visible from public space.",
        "Each answer opens one sealed evidence card; wrong answers lead to dead ends, so look again.",
        "Allow 3 to 3½ hours with breaks, at your own pace.",
        "Hints and solutions include two hints and a Plan B photo or map for every stop. At the finale you name the thief and the accomplice, then read your ending."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who like mysteries, maps and long walks through classic Paris.",
      "metaDescriptionSuggestion": "Paris detective game for ages 16+: follow a map dealer's notes from Pont Alexandre III to Notre-Dame and find who swapped the Plan Lemaire. 12 stops."
    },
    "fr": {
      "missionHook": "Une lettre parvient à Élise Lemaire : le Plan Lemaire, un plan de ville colorié à la main daté de 1702, a été remplacé par un faux dans la chambre forte de son oncle Victor. Victor, marchand de cartes anciennes, est parti suivre la piste avant qu'elle ne refroidisse, et il a laissé des notes à leur ancienne manière, une par lieu, en commençant par le pont doré. Quelqu'un de son entourage a aidé le voleur. Suivez ses notes du pont Alexandre III à Notre-Dame et découvrez qui a pris la carte, et qui l'a aidé.",
      "whatYouWillSee": [
        {
          "name": "Le pont Alexandre III",
          "note": "Le pont doré où commence la piste de Victor."
        },
        {
          "name": "L'arc de triomphe du Carrousel et le Louvre",
          "note": "L'arc, la pyramide de verre et la statue de Louis XIV."
        },
        {
          "name": "Le kiosque des Noctambules et Les Deux Plateaux",
          "note": "La ferronnerie Art nouveau d'une bouche de métro et les colonnes rayées du Palais-Royal."
        },
        {
          "name": "Saint-Germain-l'Auxerrois et l'Institut de France",
          "note": "Une église historique et l'Institut à coupole, de l'autre côté de la Seine."
        },
        {
          "name": "Le Pont Neuf et la place Dauphine",
          "note": "Henri IV à cheval et une paisible place triangulaire sur l'Île de la Cité."
        },
        {
          "name": "La Tour de l'Horloge et Notre-Dame",
          "note": "La tour de l'horloge de la Conciergerie et la cathédrale avec le Point Zéro."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur environ 5,8 km, du pont Alexandre III à Notre-Dame.",
        "À chaque étape, cherchez un détail réel, à l'extérieur, gratuit et visible depuis l'espace public.",
        "Chaque réponse ouvre une carte-indice scellée ; les mauvaises réponses mènent à des impasses, alors regardez encore.",
        "Comptez 3 h à 3 h 30 avec les pauses, à votre rythme.",
        "Les indices et solutions comprennent deux indices et un plan B avec photo ou carte pour chaque étape. À la finale, vous nommez le voleur et son complice, puis vous lisez votre dénouement."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment les mystères, les cartes anciennes et les longues promenades dans le Paris classique.",
      "metaDescriptionSuggestion": "Enquête à Paris dès 16 ans : suivez les notes d'un marchand de cartes du pont Alexandre III à Notre-Dame. Qui a remplacé le Plan Lemaire ? 12 étapes."
    },
    "de": {
      "missionHook": "Ein Brief erreicht Élise Lemaire: Der Plan Lemaire, ein handkolorierter Stadtplan von 1702, wurde im Tresorraum ihres Onkels Victor gegen eine Fälschung ausgetauscht. Victor, ein Händler für alte Karten, ist losgezogen, um der Spur zu folgen, bevor sie erkaltet, und er hat Notizen auf ihre alte Art hinterlassen, eine pro Ort, beginnend an der goldenen Brücke. Jemand aus seinem Umfeld hat dem Dieb geholfen. Folgt seinen Notizen vom Pont Alexandre III bis Notre-Dame und findet heraus, wer die Karte nahm und wer dabei half.",
      "whatYouWillSee": [
        {
          "name": "Der Pont Alexandre III",
          "note": "Die goldene Brücke, an der Victors Spur beginnt."
        },
        {
          "name": "Der Arc de Triomphe du Carrousel und der Louvre",
          "note": "Der Bogen, die Glaspyramide und die Statue Ludwigs XIV."
        },
        {
          "name": "Der Kiosque des Noctambules und Les Deux Plateaux",
          "note": "Jugendstil-Schmiedekunst an einem Metroeingang und die gestreiften Säulen des Palais-Royal."
        },
        {
          "name": "Saint-Germain-l'Auxerrois und das Institut de France",
          "note": "Eine historische Kirche und das Institut mit seiner Kuppel auf der anderen Seite der Seine."
        },
        {
          "name": "Der Pont Neuf und die Place Dauphine",
          "note": "Heinrich IV. zu Pferd und ein stiller dreieckiger Platz auf der Île de la Cité."
        },
        {
          "name": "Der Tour de l'Horloge und Notre-Dame",
          "note": "Der Uhrturm der Conciergerie und die Kathedrale mit dem Point Zéro."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über etwa 5,8 km, vom Pont Alexandre III bis Notre-Dame.",
        "An jedem Halt sucht ihr ein echtes Detail, draußen, kostenlos und vom öffentlichen Raum aus sichtbar.",
        "Jede Antwort öffnet eine versiegelte Beweiskarte; falsche Antworten führen in Sackgassen, also schaut noch einmal genau hin.",
        "Plant 3 bis 3,5 Stunden mit Pausen ein, in eurem eigenen Tempo.",
        "Hinweise und Lösungen enthalten zwei Hinweise und einen Plan B mit Foto oder Karte für jede Station. Im Finale benennt ihr den Dieb und den Komplizen und lest danach euer Ende."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Rätsel, alte Karten und lange Spaziergänge durch das klassische Paris mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Paris ab 16: Folgt den Notizen eines Kartenhändlers vom Pont Alexandre III bis Notre-Dame. Wer hat den Plan Lemaire ausgetauscht?"
    }
  },
  "paris-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in het hart van Parijs. In De waterspuwer en de gouden ster zoekt de kleine waterspuwer Gus naar de gouden vonk die Bijou, een duif met een rode sjaal, uit Point Zéro gestolen heeft. In De zaak van de verdwenen kaart is een zeldzaam stadsplan uit 1702 verwisseld voor een vervalsing, en een kaartenhandelaar laat briefjes achter voor zijn nicht, één per plek. Kinderen volgen de duif van de Notre-Dame naar de Tuilerieën, terwijl detectives de briefjes volgen van de Pont Alexandre III naar de Notre-Dame.",
      "whatYouWillSee": [
        {
          "name": "De Notre-Dame en Point Zéro",
          "note": "Waar waterspuwer Gus woont, en waar het detectivespoor eindigt."
        },
        {
          "name": "De Tour de l'Horloge en de Place Dauphine",
          "note": "De gouden klok en een verborgen plein op het Île de la Cité."
        },
        {
          "name": "De Pont Neuf en de Pont des Arts",
          "note": "De bronzen koning en een zicht op de grote koepel."
        },
        {
          "name": "Het Louvre en de Tuilerieën",
          "note": "De glazen piramide, de Arc du Carrousel en de tuin waar het kinderspoor eindigt."
        },
        {
          "name": "De Pont Alexandre III",
          "note": "De gouden brug waar het detectivespoor begint."
        },
        {
          "name": "De buurt van het Palais-Royal",
          "note": "De Kiosque des Noctambules en de gestreepte zuilen van Les Deux Plateaux."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen, elk met 12 haltes.",
        "De kinderroute is ongeveer 3,9 km en duurt 2 tot 3 uur, met een korter pad van ongeveer 1,9 km; de route voor volwassenen is ongeveer 5,8 km en duurt 3 tot 3,5 uur.",
        "Kinderen lossen puzzels op bij standbeelden, klokken en poorten en verzamelen codeletters.",
        "Detectives zoeken echte details buiten en openen verzegelde bewijskaarten.",
        "Hints, oplossingen en plan B-opties zijn voor beide spellen inbegrepen. Print op A4 of US Letter, of speel op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met verschillende leeftijden: kinderen van 6 tot 12 spelen de waterspuwerspeurtocht met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar het kaartmysterie oplossen.",
      "metaDescriptionSuggestion": "Bundel Parijs: een waterspuwerspeurtocht voor kinderen van 6 tot 12 en een detectivezaak voor 16+, twee wandelingen langs Notre-Dame, Louvre en Seine."
    },
    "en": {
      "missionHook": "Two adventures in the heart of Paris. In The Gargoyle and the Golden Star, the little gargoyle Gus searches for the golden spark stolen from Point Zero by Bijou, a pigeon with a red scarf. In The Case of the Vanished Map, a rare city plan from 1702 has been swapped for a fake, and a map dealer leaves notes for his niece, one per place. Children follow the pigeon from Notre-Dame to the Tuileries, while detectives follow the notes from the Pont Alexandre III to Notre-Dame.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame and Point Zero",
          "note": "Where the gargoyle Gus lives, and where the detective trail ends."
        },
        {
          "name": "The Tour de l'Horloge and Place Dauphine",
          "note": "The golden clock and a hidden square on the Île de la Cité."
        },
        {
          "name": "The Pont Neuf and the Pont des Arts",
          "note": "The bronze king and a view of the great dome."
        },
        {
          "name": "The Louvre and the Tuileries",
          "note": "The glass pyramid, the Arc du Carrousel and the garden where the children's trail ends."
        },
        {
          "name": "The Pont Alexandre III",
          "note": "The golden bridge where the detective trail begins."
        },
        {
          "name": "The Palais-Royal area",
          "note": "The Kiosque des Noctambules and the striped columns of Les Deux Plateaux."
        }
      ],
      "whatToExpect": [
        "Two complete games, each with 12 stops.",
        "The kids' route is about 3.9 km and takes 2–3 hours, with a shorter trail of about 1.9 km; the adult route is about 5.8 km and takes 3 to 3½ hours.",
        "Children solve puzzles at statues, clocks and gates and collect code letters.",
        "Detectives find real details outdoors and open sealed evidence cards.",
        "Hints, solutions and Plan B options are included for both games. Print on A4 or US Letter, or play on your phone."
      ],
      "whoIsItFor": "For mixed-age families: children aged 6–12 play the gargoyle treasure hunt with a grown-up, while teens and adults aged 16+ solve the map mystery.",
      "metaDescriptionSuggestion": "Paris bundle: a gargoyle treasure hunt for kids aged 6–12 and a detective case for ages 16+, two self-guided walks past Notre-Dame and the Louvre."
    },
    "fr": {
      "missionHook": "Deux aventures au cœur de Paris. Dans La gargouille et l'étoile d'or, la petite gargouille Gus cherche l'étincelle dorée volée au Point Zéro par Bijou, un pigeon à l'écharpe rouge. Dans L'affaire du plan disparu, un rare plan de ville de 1702 a été remplacé par un faux, et un marchand de cartes laisse des notes à sa nièce, une par lieu. Les enfants suivent le pigeon de Notre-Dame aux Tuileries, tandis que les détectives suivent les notes du pont Alexandre III à Notre-Dame.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame et le Point Zéro",
          "note": "Là où vit la gargouille Gus, et là où s'achève la piste de l'enquête."
        },
        {
          "name": "La Tour de l'Horloge et la place Dauphine",
          "note": "L'horloge dorée et une place cachée sur l'Île de la Cité."
        },
        {
          "name": "Le Pont Neuf et le pont des Arts",
          "note": "Le roi de bronze et une vue sur le grand dôme."
        },
        {
          "name": "Le Louvre et les Tuileries",
          "note": "La pyramide de verre, l'arc du Carrousel et le jardin où s'achève la piste des enfants."
        },
        {
          "name": "Le pont Alexandre III",
          "note": "Le pont doré où commence la piste de l'enquête."
        },
        {
          "name": "Le quartier du Palais-Royal",
          "note": "Le kiosque des Noctambules et les colonnes rayées des Deux Plateaux."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets, chacun avec 12 étapes.",
        "Le parcours enfants fait environ 3,9 km et dure 2 à 3 heures, avec un parcours raccourci d'environ 1,9 km ; le parcours adultes fait environ 5,8 km et dure 3 h à 3 h 30.",
        "Les enfants résolvent des énigmes devant des statues, des horloges et des grilles, et collectionnent des lettres-codes.",
        "Les détectives cherchent de vrais détails en extérieur et ouvrent des cartes-indices scellées.",
        "Des indices, des solutions et des options plan B sont inclus pour les deux jeux. Imprimez en A4 ou US Letter, ou jouez sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles de tous âges : les enfants de 6 à 12 ans jouent la chasse au trésor de la gargouille avec un adulte, tandis que les ados et adultes dès 16 ans résolvent le mystère du plan.",
      "metaDescriptionSuggestion": "Pack Paris : une chasse au trésor de la gargouille pour enfants de 6 à 12 ans et une enquête dès 16 ans, deux parcours près de Notre-Dame et du Louvre."
    },
    "de": {
      "missionHook": "Zwei Abenteuer im Herzen von Paris. In Der Wasserspeier und der goldene Stern sucht der kleine Wasserspeier Gus den goldenen Funken, den Bijou, eine Taube mit rotem Schal, vom Point Zéro gestohlen hat. In Der verschwundene Stadtplan wurde ein seltener Stadtplan von 1702 gegen eine Fälschung ausgetauscht, und ein Kartenhändler hinterlässt seiner Nichte Notizen, eine pro Ort. Kinder folgen der Taube von Notre-Dame zu den Tuilerien, während Detektive den Notizen vom Pont Alexandre III bis Notre-Dame folgen.",
      "whatYouWillSee": [
        {
          "name": "Notre-Dame und der Point Zéro",
          "note": "Wo der Wasserspeier Gus lebt, und wo die Detektivspur endet."
        },
        {
          "name": "Der Tour de l'Horloge und die Place Dauphine",
          "note": "Die goldene Uhr und ein versteckter Platz auf der Île de la Cité."
        },
        {
          "name": "Der Pont Neuf und der Pont des Arts",
          "note": "Der bronzene König und ein Blick auf die große Kuppel."
        },
        {
          "name": "Der Louvre und die Tuilerien",
          "note": "Die Glaspyramide, der Arc du Carrousel und der Garten, wo die Kinderspur endet."
        },
        {
          "name": "Der Pont Alexandre III",
          "note": "Die goldene Brücke, wo die Detektivspur beginnt."
        },
        {
          "name": "Die Gegend um das Palais-Royal",
          "note": "Der Kiosque des Noctambules und die gestreiften Säulen von Les Deux Plateaux."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele, jedes mit 12 Stationen.",
        "Die Kinderroute ist etwa 3,9 km lang und dauert 2 bis 3 Stunden, mit einer kürzeren Tour von etwa 1,9 km; die Route für Erwachsene ist etwa 5,8 km lang und dauert 3 bis 3,5 Stunden.",
        "Kinder lösen Rätsel an Statuen, Uhren und Toren und sammeln Codebuchstaben.",
        "Detektive finden echte Details im Freien und öffnen versiegelte Beweiskarten.",
        "Hinweise, Lösungen und Plan-B-Optionen sind für beide Spiele enthalten. Druckt auf A4 oder US Letter, oder spielt auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit gemischtem Alter: Kinder von 6 bis 12 spielen die Wasserspeier-Schatzsuche mit einem Erwachsenen, während Teenager und Erwachsene ab 16 das Kartenrätsel lösen.",
      "metaDescriptionSuggestion": "Paris-Paket: eine Wasserspeier-Schatzsuche für Kinder von 6 bis 12 und ein Detektivfall ab 16, zwei selbstgeführte Spaziergänge an Notre-Dame und Louvre."
    }
  },
  "new-york-kids": {
    "nl": {
      "missionHook": "In Battery Park, helemaal onderaan Manhattan, woont Hazel, een grijs eekhoorntje met een groene halsdoek. In haar boom bewaart ze een schat: een piepklein gouden appeltje, het hart van de Big Apple, dat de stad laat fonkelen. Maar vanochtend is het appeltje weg. Salty, een meeuw met een rood-witte sjaal die dol is op blinkende dingen, heeft het gegrist en is ermee over Lower Manhattan weggevlogen. Volg samen met Hazel het spoor van Salty, van Battery Park naar de Brooklyn Bridge, en word een Appelwachter.",
      "whatYouWillSee": [
        {
          "name": "Battery Park",
          "note": "Het zicht op de haven onderaan Manhattan en het ronde stenen fort."
        },
        {
          "name": "Bowling Green",
          "note": "Het grote grijze gebouw en het beroemde bronzen dier."
        },
        {
          "name": "Broad Street en Wall Street",
          "note": "De beurs en het standbeeld op de trappen."
        },
        {
          "name": "Broadway en Zuccotti Park",
          "note": "Een kerk met een hoge spits en een hoge sculptuur."
        },
        {
          "name": "City Hall Park",
          "note": "Het standbeeld op het dak van het stadhuis."
        },
        {
          "name": "De Brooklyn Bridge",
          "note": "De wandelweg en de eerste stenen toren, waar het spoor eindigt."
        }
      ],
      "whatToExpect": [
        "Volg 12 checkpoints van Battery Park naar de Brooklyn Bridge, ongeveer 3,2 km door Lower Manhattan.",
        "Bij elke checkpoint kijken de kinderen goed naar een echt gebouw, standbeeld of uitzicht en lossen ze een puzzel op.",
        "Puzzels leveren codeletters op voor het Ontdekkerspaspoort, en sommige ook gouden cijfers voor de Drie Appelzegels.",
        "Weinig tijd? Het Kleine Appelpad speelt alleen checkpoints 6 tot 12, ongeveer 2 km en 1,5 uur.",
        "De volwassene houdt de hints en oplossingen bij; een speurbingo en een kleurplaat vullen de pauzes. Print op A4 of US Letter, of speel op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, ook voor jongere kinderen op het kortere pad.",
      "metaDescriptionSuggestion": "Speurtocht in New York voor kinderen van 6 tot 12: help eekhoorn Hazel een meeuw volgen door Lower Manhattan, van Battery Park naar de Brooklyn Bridge."
    },
    "en": {
      "missionHook": "In Battery Park, at the very bottom of Manhattan, lives Hazel, a gray squirrel with a green neckerchief. In her tree she keeps a treasure: a tiny golden apple, the heart of the Big Apple, which keeps the city's sparkle. But this morning the apple is gone. Salty, a seagull with a red-and-white scarf who loves shiny things, has grabbed it and flown off across Lower Manhattan. Follow Salty's trail with Hazel, from Battery Park to the Brooklyn Bridge, and become an Apple Keeper.",
      "whatYouWillSee": [
        {
          "name": "Battery Park",
          "note": "The harbor view at the bottom of Manhattan and the round stone fort."
        },
        {
          "name": "Bowling Green",
          "note": "The great gray building and the famous bronze animal."
        },
        {
          "name": "Broad Street and Wall Street",
          "note": "The Stock Exchange and the statue on the steps."
        },
        {
          "name": "Broadway and Zuccotti Park",
          "note": "A church with a tall spire and a tall sculpture."
        },
        {
          "name": "City Hall Park",
          "note": "The statue on the roof of City Hall."
        },
        {
          "name": "The Brooklyn Bridge",
          "note": "The walkway and the first stone tower, where the trail ends."
        }
      ],
      "whatToExpect": [
        "Follow 12 checkpoints from Battery Park to the Brooklyn Bridge, about 3.2 km through Lower Manhattan.",
        "At each checkpoint the children look closely at a real building, statue or view and solve a puzzle.",
        "Puzzles give code letters for the Explorer Passport, and some give gold digits for the Three Apple Seals.",
        "Short on time? The Little Apple Trail plays only checkpoints 6 to 12, about 1.3 miles and 1½ hours.",
        "The grown-up keeps the hints and solutions; spotter bingo and a coloring page fill the breaks. Print on A4 or US Letter, or play on your phone."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, including younger kids on the shorter trail.",
      "metaDescriptionSuggestion": "New York treasure hunt for kids aged 6–12: help the squirrel Hazel follow a seagull across Lower Manhattan, from Battery Park to the Brooklyn Bridge."
    },
    "fr": {
      "missionHook": "Dans Battery Park, tout au sud de Manhattan, vit Hazel, un écureuil gris au foulard vert. Dans son arbre, elle garde un trésor : une minuscule pomme d'or, le cœur de la Grosse Pomme, qui fait scintiller la ville. Mais ce matin, la pomme a disparu. Salty, une mouette à l'écharpe rouge et blanche qui adore tout ce qui brille, l'a attrapée et s'est envolée à travers le sud de Manhattan. Suivez la piste de Salty avec Hazel, de Battery Park au pont de Brooklyn, et devenez Gardien de la Pomme.",
      "whatYouWillSee": [
        {
          "name": "Battery Park",
          "note": "La vue sur le port tout au sud de Manhattan et le fort rond en pierre."
        },
        {
          "name": "Bowling Green",
          "note": "Le grand bâtiment gris et le célèbre animal de bronze."
        },
        {
          "name": "Broad Street et Wall Street",
          "note": "La Bourse et la statue sur les marches."
        },
        {
          "name": "Broadway et Zuccotti Park",
          "note": "Une église au haut clocher et une grande sculpture."
        },
        {
          "name": "City Hall Park",
          "note": "La statue sur le toit de l'hôtel de ville."
        },
        {
          "name": "Le pont de Brooklyn",
          "note": "La promenade et la première tour de pierre, où la piste s'achève."
        }
      ],
      "whatToExpect": [
        "Suivez 12 étapes de Battery Park au pont de Brooklyn, environ 3,2 km à travers le sud de Manhattan.",
        "À chaque étape, les enfants observent un vrai bâtiment, une statue ou une vue, et résolvent une énigme.",
        "Les énigmes donnent des lettres-codes pour le Passeport d'explorateur, et certaines donnent des chiffres dorés pour les Trois Sceaux de la Pomme.",
        "Peu de temps ? Le Petit Parcours de la Pomme ne joue que les étapes 6 à 12, environ 2 km et 1 h 30.",
        "L'adulte garde les indices et les solutions ; un bingo d'observation et un coloriage remplissent les pauses. Imprimez en A4 ou US Letter, ou jouez sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, y compris les plus jeunes sur le parcours raccourci.",
      "metaDescriptionSuggestion": "Chasse au trésor à New York pour enfants de 6 à 12 ans : aidez l'écureuil Hazel à suivre une mouette dans le sud de Manhattan, de Battery Park à Brooklyn."
    },
    "de": {
      "missionHook": "Im Battery Park, ganz im Süden Manhattans, lebt Hazel, ein graues Eichhörnchen mit grünem Halstuch. In ihrem Baum hütet sie einen Schatz: einen winzigen goldenen Apfel, das Herz des Big Apple, der die Stadt zum Funkeln bringt. Doch heute Morgen ist der Apfel weg. Salty, eine Möwe mit rot-weißem Schal, die alles Glänzende liebt, hat ihn geschnappt und ist damit über Lower Manhattan davongeflogen. Folgt mit Hazel Saltys Spur, vom Battery Park bis zur Brooklyn Bridge, und werdet Apfelhüter.",
      "whatYouWillSee": [
        {
          "name": "Battery Park",
          "note": "Der Blick auf den Hafen im Süden Manhattans und das runde steinerne Fort."
        },
        {
          "name": "Bowling Green",
          "note": "Das große graue Gebäude und das berühmte Bronzetier."
        },
        {
          "name": "Broad Street und Wall Street",
          "note": "Die Börse und die Statue auf den Stufen."
        },
        {
          "name": "Broadway und Zuccotti Park",
          "note": "Eine Kirche mit hohem Turm und eine hohe Skulptur."
        },
        {
          "name": "City Hall Park",
          "note": "Die Statue auf dem Dach des Rathauses."
        },
        {
          "name": "Die Brooklyn Bridge",
          "note": "Der Fußweg und der erste steinerne Turm, wo die Spur endet."
        }
      ],
      "whatToExpect": [
        "Folgt 12 Stationen vom Battery Park zur Brooklyn Bridge, etwa 3,2 km durch Lower Manhattan.",
        "An jeder Station schauen sich die Kinder ein echtes Gebäude, eine Statue oder einen Ausblick genau an und lösen ein Rätsel.",
        "Rätsel bringen Codebuchstaben für den Entdeckerpass, manche auch goldene Ziffern für die Drei Apfelsiegel.",
        "Wenig Zeit? Die Kleine Apfeltour spielt nur die Stationen 6 bis 12, etwa 2 km und 1,5 Stunden.",
        "Die erwachsene Begleitung behält Hinweise und Lösungen; ein Such-Bingo und ein Ausmalbild füllen die Pausen. Druckt auf A4 oder US Letter, oder spielt auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, auch für jüngere Kinder auf der kürzeren Tour.",
      "metaDescriptionSuggestion": "Schatzsuche in New York für Kinder von 6 bis 12: Helft dem Eichhörnchen Hazel, einer Möwe durch Lower Manhattan zu folgen, bis zur Brooklyn Bridge."
    }
  },
  "new-york-adult": {
    "nl": {
      "missionHook": "Nora Bellamy krijgt een brief: maandag zal een gerechtelijke verkoop de Hudson Overture, een handgeschreven orkestpartituur uit 1891, naar het buitenland sturen, tenzij ze eerst bij de Thorne Foundation terechtkomt. Haar oom Oscar heeft de partituur, en hij wordt gevolgd. Zaterdag zal hij ze aan haar overhandigen, maar hij kan niet schrijven waar of wanneer. Hij liet zijn notitieboekje achter op hun oude manier, één blad per plek, te beginnen bij de gouden generaal. Iemand zal je naar de verkeerde plek proberen te sturen, dus vertrouw alleen zijn echte briefjes.",
      "whatYouWillSee": [
        {
          "name": "Grand Army Plaza",
          "note": "Het plein bij Central Park waar het spoor van Oscar begint, bij de gouden generaal."
        },
        {
          "name": "Rockefeller Center",
          "note": "Atlas, Prometheus op het Lower Plaza en Wisdom bij 30 Rockefeller Plaza."
        },
        {
          "name": "St. Patrick's Cathedral",
          "note": "De grote kathedraal aan Fifth Avenue."
        },
        {
          "name": "Times Square en Bryant Park",
          "note": "Father Duffy Square en de Lowell-fontein."
        },
        {
          "name": "De New York Public Library en Grand Central",
          "note": "De beroemde bibliotheekleeuwen en het statige station."
        },
        {
          "name": "Het Chrysler Building, het Empire State Building en het Flatiron",
          "note": "Drie iconen van de skyline, met als eindpunt Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over ongeveer 5,8 km, van Grand Army Plaza naar Madison Square Park.",
        "Bij elke halte zoek je een echt detail buiten, zichtbaar vanaf de stoep of een plein.",
        "Elk antwoord opent één blad uit Oscars notitieboekje, dat plekken en tijdstippen schrapt op je afsprakenraster.",
        "Reken op 3 tot 3,5 uur met pauzes, in je eigen tempo.",
        "Hints en oplossingen bevatten twee hints en een plan B met foto of kaart voor elke halte. In de finale noem je de plek en het tijdstip van de ontmoeting, en daarna lees je je ontknoping."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die van puzzels houden en Midtown Manhattan als detective willen ontdekken.",
      "metaDescriptionSuggestion": "Detectivezaak in New York voor 16+: ontcijfer het notitieboekje van een muziekarchivaris langs 12 haltes in Midtown, van Grand Army Plaza tot het Flatiron."
    },
    "en": {
      "missionHook": "A letter reaches Nora Bellamy: on Monday a court-ordered sale will send the Hudson Overture, a handwritten orchestral score from 1891, abroad, unless it reaches the Thorne Foundation first. Her uncle Oscar has the score, and he is being followed. On Saturday he will hand it to her, but he cannot write where or when. He left his notebook in their old way, one page per place, starting at the golden general. Someone will try to send you to the wrong place, so trust only his real notes.",
      "whatYouWillSee": [
        {
          "name": "Grand Army Plaza",
          "note": "The square by Central Park where Oscar's trail starts, at the golden general."
        },
        {
          "name": "Rockefeller Center",
          "note": "Atlas, Prometheus on the Lower Plaza and Wisdom at 30 Rockefeller Plaza."
        },
        {
          "name": "St. Patrick's Cathedral",
          "note": "The great cathedral on Fifth Avenue."
        },
        {
          "name": "Times Square and Bryant Park",
          "note": "Father Duffy Square and the Lowell Fountain."
        },
        {
          "name": "The New York Public Library and Grand Central",
          "note": "The famous library lions and the grand station."
        },
        {
          "name": "The Chrysler Building, the Empire State Building and the Flatiron",
          "note": "Three icons of the skyline, ending in Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over about 5.8 km, from Grand Army Plaza to Madison Square Park.",
        "At each stop you look for a real detail outdoors, visible from public sidewalks and plazas.",
        "Each answer opens one of Oscar's notebook pages, which rules out places and times on your Rendezvous Grid.",
        "Allow 3 to 3½ hours with breaks, at your own pace.",
        "Hints and solutions include two hints and a Plan B photo or map for every stop. At the finale you name the place and the time of the meeting, then read your ending."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who love puzzles and want to see Midtown Manhattan as detectives.",
      "metaDescriptionSuggestion": "New York detective game for ages 16+: decode a music archivist's notebook across 12 Midtown stops, from Grand Army Plaza to the Flatiron. Self-guided."
    },
    "fr": {
      "missionHook": "Une lettre parvient à Nora Bellamy : lundi, une vente ordonnée par un tribunal enverra la Hudson Overture, une partition d'orchestre manuscrite de 1891, à l'étranger, à moins qu'elle ne parvienne d'abord à la fondation Thorne. Son oncle Oscar a la partition, et il est suivi. Samedi, il la lui remettra, mais il ne peut pas écrire où ni quand. Il a laissé son carnet à leur ancienne manière, une page par lieu, en commençant par le général doré. Quelqu'un essaiera de vous envoyer au mauvais endroit, alors ne faites confiance qu'à ses vraies notes.",
      "whatYouWillSee": [
        {
          "name": "Grand Army Plaza",
          "note": "La place près de Central Park où commence la piste d'Oscar, au général doré."
        },
        {
          "name": "Rockefeller Center",
          "note": "Atlas, Prométhée sur la Lower Plaza et la Sagesse au 30 Rockefeller Plaza."
        },
        {
          "name": "La cathédrale Saint-Patrick",
          "note": "La grande cathédrale de la Cinquième Avenue."
        },
        {
          "name": "Times Square et Bryant Park",
          "note": "Father Duffy Square et la fontaine Lowell."
        },
        {
          "name": "La New York Public Library et Grand Central",
          "note": "Les célèbres lions de la bibliothèque et la grande gare."
        },
        {
          "name": "Le Chrysler Building, l'Empire State Building et le Flatiron",
          "note": "Trois icônes de la skyline, avec pour arrivée Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur environ 5,8 km, de Grand Army Plaza à Madison Square Park.",
        "À chaque étape, cherchez un détail réel à l'extérieur, visible depuis le trottoir ou une place.",
        "Chaque réponse ouvre une page du carnet d'Oscar, qui élimine des lieux et des heures sur votre grille de rendez-vous.",
        "Comptez 3 h à 3 h 30 avec les pauses, à votre rythme.",
        "Les indices et solutions comprennent deux indices et un plan B avec photo ou carte pour chaque étape. À la finale, vous nommez le lieu et l'heure de la rencontre, puis vous lisez votre dénouement."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment les énigmes et veulent découvrir Midtown Manhattan en détectives.",
      "metaDescriptionSuggestion": "Enquête à New York dès 16 ans : décodez le carnet d'un archiviste musical sur 12 étapes de Midtown, de Grand Army Plaza au Flatiron. Quel rendez-vous?"
    },
    "de": {
      "missionHook": "Ein Brief erreicht Nora Bellamy: Am Montag wird ein gerichtlich angeordneter Verkauf die Hudson Overture, eine handgeschriebene Orchesterpartitur von 1891, ins Ausland bringen, wenn sie nicht vorher zur Thorne Foundation gelangt. Ihr Onkel Oscar hat die Partitur, und er wird verfolgt. Am Samstag wird er sie ihr übergeben, aber er kann nicht schreiben, wo oder wann. Er hat sein Notizbuch auf ihre alte Art hinterlassen, eine Seite pro Ort, beginnend beim goldenen General. Jemand wird versuchen, euch an den falschen Ort zu schicken, also vertraut nur seinen echten Notizen.",
      "whatYouWillSee": [
        {
          "name": "Grand Army Plaza",
          "note": "Der Platz am Central Park, wo Oscars Spur beim goldenen General beginnt."
        },
        {
          "name": "Rockefeller Center",
          "note": "Atlas, Prometheus auf der Lower Plaza und die Weisheit am 30 Rockefeller Plaza."
        },
        {
          "name": "Die St. Patrick's Cathedral",
          "note": "Die große Kathedrale an der Fifth Avenue."
        },
        {
          "name": "Times Square und Bryant Park",
          "note": "Der Father Duffy Square und der Lowell-Brunnen."
        },
        {
          "name": "Die New York Public Library und Grand Central",
          "note": "Die berühmten Bibliothekslöwen und der prächtige Bahnhof."
        },
        {
          "name": "Das Chrysler Building, das Empire State Building und das Flatiron",
          "note": "Drei Ikonen der Skyline, mit Ziel im Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über etwa 5,8 km, vom Grand Army Plaza zum Madison Square Park.",
        "An jedem Halt sucht ihr ein echtes Detail draußen, sichtbar vom Gehweg oder einem Platz aus.",
        "Jede Antwort öffnet eine Seite aus Oscars Notizbuch, die Orte und Uhrzeiten auf eurem Treffpunkt-Raster ausschließt.",
        "Plant 3 bis 3,5 Stunden mit Pausen ein, in eurem eigenen Tempo.",
        "Hinweise und Lösungen enthalten zwei Hinweise und einen Plan B mit Foto oder Karte für jede Station. Im Finale benennt ihr Ort und Uhrzeit des Treffens und lest danach euer Ende."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Rätsel mögen und Midtown Manhattan als Detektive entdecken wollen.",
      "metaDescriptionSuggestion": "Detektivspiel in New York ab 16: Entschlüsselt das Notizbuch eines Musikarchivars an 12 Stationen in Midtown, vom Grand Army Plaza bis zum Flatiron."
    }
  },
  "new-york-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Manhattan. In De eekhoorn en de gouden appel zoekt eekhoorn Hazel naar het piepkleine gouden appeltje dat de stad laat fonkelen, gegrist door meeuw Salty. In Het rendez-vous van de Hudson-ouverture wordt een muziekarchivaris gevolgd en moet hij een kostbare partituur uit 1891 in het geheim overhandigen, zonder te schrijven waar of wanneer. Kinderen volgen de meeuw door Lower Manhattan, terwijl detectives een notitieboekje ontcijferen door Midtown.",
      "whatYouWillSee": [
        {
          "name": "Battery Park en Bowling Green",
          "note": "Het zicht op de haven, het ronde stenen fort en het beroemde bronzen dier."
        },
        {
          "name": "Wall Street en Broadway",
          "note": "De beurs, het standbeeld op de trappen en een kerk met een hoge spits."
        },
        {
          "name": "De Brooklyn Bridge",
          "note": "De wandelweg en de eerste stenen toren, waar het kinderspoor eindigt."
        },
        {
          "name": "Rockefeller Center en St. Patrick's Cathedral",
          "note": "Atlas, Prometheus en de grote kathedraal aan Fifth Avenue."
        },
        {
          "name": "Times Square en Bryant Park",
          "note": "Felle lichtreclames en de Lowell-fontein."
        },
        {
          "name": "Grand Central, het Chrysler Building en het Flatiron",
          "note": "Iconen van Midtown, met als eindpunt Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen, elk met 12 haltes, op aparte routes.",
        "De kinderroute is ongeveer 3,2 km en duurt 2 tot 3 uur, met een korter pad; de route voor volwassenen is ongeveer 5,8 km en duurt 3 tot 3,5 uur.",
        "Kinderen kijken goed naar gebouwen, standbeelden en uitzichten en verzamelen codeletters.",
        "Detectives openen bladzijden uit een notitieboekje die plekken en tijdstippen schrappen op een afsprakenraster.",
        "Hints, oplossingen en plan B-opties zijn inbegrepen. Print op A4 of US Letter, of speel op je gsm."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 spelen met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar het mysterie in Midtown opnemen.",
      "metaDescriptionSuggestion": "Bundel New York: een eekhoornspeurtocht voor kinderen van 6 tot 12 in Lower Manhattan en een detectivezaak voor 16+ door Midtown. Twee wandelingen."
    },
    "en": {
      "missionHook": "Two adventures in Manhattan. In The Squirrel and the Golden Apple, Hazel the squirrel searches for the tiny golden apple that keeps the city's sparkle, snatched by Salty the seagull. In The Hudson Overture Rendezvous, a music archivist is being followed and must secretly hand over a precious score from 1891, without writing where or when. Children follow the seagull through Lower Manhattan, while detectives decode a notebook across Midtown.",
      "whatYouWillSee": [
        {
          "name": "Battery Park and Bowling Green",
          "note": "The harbor view, the round stone fort and the famous bronze animal."
        },
        {
          "name": "Wall Street and Broadway",
          "note": "The Stock Exchange, the statue on the steps and a church with a tall spire."
        },
        {
          "name": "The Brooklyn Bridge",
          "note": "The walkway and the first stone tower, where the children's trail ends."
        },
        {
          "name": "Rockefeller Center and St. Patrick's Cathedral",
          "note": "Atlas, Prometheus and the great cathedral on Fifth Avenue."
        },
        {
          "name": "Times Square and Bryant Park",
          "note": "Bright lights and the Lowell Fountain."
        },
        {
          "name": "Grand Central, the Chrysler Building and the Flatiron",
          "note": "Midtown icons, ending in Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Two complete games, each with 12 stops, on separate routes.",
        "The kids' route is about 3.2 km and takes 2–3 hours, with a shorter trail; the adult route is about 5.8 km and takes 3 to 3½ hours.",
        "Children look closely at buildings, statues and views and collect code letters.",
        "Detectives open notebook pages that rule out places and times on a Rendezvous Grid.",
        "Hints, solutions and Plan B options are included. Print on A4 or US Letter, or play on your phone."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 play with a grown-up, while teens and adults aged 16+ take on the Midtown mystery.",
      "metaDescriptionSuggestion": "New York bundle: a squirrel treasure hunt for kids aged 6–12 in Lower Manhattan and a detective case for ages 16+ across Midtown. Two self-guided walks."
    },
    "fr": {
      "missionHook": "Deux aventures à Manhattan. Dans L'écureuil et la pomme d'or, l'écureuil Hazel cherche la minuscule pomme d'or qui fait scintiller la ville, attrapée par la mouette Salty. Dans Le rendez-vous de l'Ouverture Hudson, un archiviste musical est suivi et doit remettre en secret une précieuse partition de 1891, sans écrire où ni quand. Les enfants suivent la mouette dans le sud de Manhattan, tandis que les détectives décodent un carnet à travers Midtown.",
      "whatYouWillSee": [
        {
          "name": "Battery Park et Bowling Green",
          "note": "La vue sur le port, le fort rond en pierre et le célèbre animal de bronze."
        },
        {
          "name": "Wall Street et Broadway",
          "note": "La Bourse, la statue sur les marches et une église au haut clocher."
        },
        {
          "name": "Le pont de Brooklyn",
          "note": "La promenade et la première tour de pierre, où s'achève la piste des enfants."
        },
        {
          "name": "Rockefeller Center et la cathédrale Saint-Patrick",
          "note": "Atlas, Prométhée et la grande cathédrale de la Cinquième Avenue."
        },
        {
          "name": "Times Square et Bryant Park",
          "note": "Des lumières éclatantes et la fontaine Lowell."
        },
        {
          "name": "Grand Central, le Chrysler Building et le Flatiron",
          "note": "Des icônes de Midtown, avec pour arrivée Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets, chacun avec 12 étapes, sur des parcours séparés.",
        "Le parcours enfants fait environ 3,2 km et dure 2 à 3 heures, avec un parcours raccourci ; le parcours adultes fait environ 5,8 km et dure 3 h à 3 h 30.",
        "Les enfants observent bâtiments, statues et vues, et collectionnent des lettres-codes.",
        "Les détectives ouvrent des pages de carnet qui éliminent des lieux et des heures sur une grille de rendez-vous.",
        "Des indices, des solutions et des options plan B sont inclus. Imprimez en A4 ou US Letter, ou jouez sur votre téléphone."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans jouent avec un adulte, tandis que les ados et adultes dès 16 ans mènent l'enquête dans Midtown.",
      "metaDescriptionSuggestion": "Pack New York : une chasse au trésor de l'écureuil pour enfants de 6 à 12 ans dans le sud de Manhattan et une enquête dès 16 ans à travers Midtown."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Manhattan. In Das Eichhörnchen und der goldene Apfel sucht das Eichhörnchen Hazel den winzigen goldenen Apfel, der die Stadt zum Funkeln bringt, geschnappt von der Möwe Salty. In Das Treffen der Hudson-Ouvertüre wird ein Musikarchivar verfolgt und muss eine kostbare Partitur von 1891 heimlich übergeben, ohne zu schreiben, wo oder wann. Kinder folgen der Möwe durch Lower Manhattan, während Detektive ein Notizbuch quer durch Midtown entschlüsseln.",
      "whatYouWillSee": [
        {
          "name": "Battery Park und Bowling Green",
          "note": "Der Blick auf den Hafen, das runde steinerne Fort und das berühmte Bronzetier."
        },
        {
          "name": "Wall Street und Broadway",
          "note": "Die Börse, die Statue auf den Stufen und eine Kirche mit hohem Turm."
        },
        {
          "name": "Die Brooklyn Bridge",
          "note": "Der Fußweg und der erste steinerne Turm, wo die Kinderspur endet."
        },
        {
          "name": "Rockefeller Center und die St. Patrick's Cathedral",
          "note": "Atlas, Prometheus und die große Kathedrale an der Fifth Avenue."
        },
        {
          "name": "Times Square und Bryant Park",
          "note": "Helle Lichter und der Lowell-Brunnen."
        },
        {
          "name": "Grand Central, das Chrysler Building und das Flatiron",
          "note": "Ikonen von Midtown, mit Ziel im Madison Square Park."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele, jedes mit 12 Stationen, auf getrennten Routen.",
        "Die Kinderroute ist etwa 3,2 km lang und dauert 2 bis 3 Stunden, mit einer kürzeren Tour; die Route für Erwachsene ist etwa 5,8 km lang und dauert 3 bis 3,5 Stunden.",
        "Kinder schauen sich Gebäude, Statuen und Ausblicke genau an und sammeln Codebuchstaben.",
        "Detektive öffnen Notizbuchseiten, die Orte und Uhrzeiten auf einem Treffpunkt-Raster ausschließen.",
        "Hinweise, Lösungen und Plan-B-Optionen sind enthalten. Druckt auf A4 oder US Letter, oder spielt auf dem Handy."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 spielen mit einem Erwachsenen, während Teenager und Erwachsene ab 16 das Rätsel in Midtown übernehmen.",
      "metaDescriptionSuggestion": "New-York-Paket: eine Eichhörnchen-Schatzsuche für Kinder von 6 bis 12 in Lower Manhattan und ein Detektivfall ab 16 quer durch Midtown. Zwei Routen."
    }
  },
  "london-kids": {
    "nl": {
      "missionHook": "Tik… tak… KA-BOEM! Een wolk koperkleurige rook drijft over Trafalgar Square, en als die optrekt, staat er een vreemd machientje naast de fonteinen, met een gebarsten wijzerplaat, een wiebelige antenne en zeven lege gaten in de zijkant. Het is CHRONO, de tijdmachine van professor Pip Penny, en haar zeven onderdelen zijn weggevlogen, elk naar een andere tijd. Zonder die onderdelen kan CHRONO niemand naar huis brengen. Worden jullie haar Tijdingenieurs en halen jullie elk onderdeel terug, van Trafalgar Square tot het reuzenrad?",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "De start, naast de fonteinen, in de tijd van de zeilschepen."
        },
        {
          "name": "Whitehall en de klok van de koning",
          "note": "Een koninklijke klok op weg naar Westminster."
        },
        {
          "name": "Westminster Abbey",
          "note": "Ridders en kastelen uit het jaar 1245."
        },
        {
          "name": "Big Ben",
          "note": "De beroemde klokkentoren, in het stoomtijdperk."
        },
        {
          "name": "De strijdwagen van Boudica",
          "note": "De bronzen strijdwagen van de koningin van Romeins Brittannië."
        },
        {
          "name": "Westminster Bridge en het London Eye",
          "note": "Bruggen, machines en het reuzenrad, waar de onderdelen samenkomen."
        }
      ],
      "whatToExpect": [
        "Wandel langs 7 haltes over ongeveer 2,6 km, van Trafalgar Square naar het London Eye.",
        "Twee leeftijdssporen volgen dezelfde route: Kleine Ontdekkers kijken, tellen, tekenen en poseren, terwijl Jonge Avonturiers lezen, ontcijferen en logisch nadenken.",
        "Elke aanwijzing is te zien vanaf de stoep of het plein; je hoeft nergens binnen te gaan.",
        "Elke opgeloste aanwijzing brengt één onderdeel van CHRONO terug, dat je inkleurt op de Onderdelenpagina.",
        "Reken op 2 tot 3 uur met pauzes, en gebruik het plan B als er ter plaatse iets veranderd is. Bij de laatste halte bouw je CHRONO weer op en verbind je de onderdelen in de juiste tijdvolgorde."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, met opdrachten voor zowel jongere als oudere kinderen.",
      "metaDescriptionSuggestion": "Speurtocht in Londen voor kinderen van 6 tot 12: help de tijdmachine CHRONO haar zeven verloren onderdelen vinden, van Trafalgar Square tot het London Eye."
    },
    "en": {
      "missionHook": "Tick… tock… KA-BOOM! A puff of brass-coloured smoke drifts over Trafalgar Square, and when it clears, a strange little machine sits beside the fountains, with a cracked dial, a wobbly antenna and seven empty holes in its side. It is CHRONO, the time machine of Professor Pip Penny, and its seven parts have flown off, each one into a different time. Without its parts, CHRONO cannot take anyone home. Will you be its Time Engineers and bring back every part, from Trafalgar Square to the Giant Wheel?",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "The start, beside the fountains, in the age of sailing ships."
        },
        {
          "name": "Whitehall and the King's Clock",
          "note": "A royal clock on the way to Westminster."
        },
        {
          "name": "Westminster Abbey",
          "note": "Knights and castles from the year 1245."
        },
        {
          "name": "Big Ben",
          "note": "The famous clock tower, in the age of steam."
        },
        {
          "name": "Boudica's Chariot",
          "note": "The bronze chariot of the queen of Roman Britain."
        },
        {
          "name": "Westminster Bridge and the London Eye",
          "note": "Bridges, engines and the Giant Wheel, where the parts come together."
        }
      ],
      "whatToExpect": [
        "Walk 7 stops over about 2.6 km, from Trafalgar Square to the London Eye.",
        "Two age tracks share the same route: Little Explorers look, count, draw and pose, while Junior Adventurers read, decode and use logic.",
        "Every clue can be seen from the pavement or the square; you never need to go inside anything.",
        "Each solved clue brings back one part of CHRONO, which you colour in on the Parts Page.",
        "Allow 2–3 hours with breaks, and use the Plan B if something on site has changed. At the last stop you rebuild CHRONO and wire the parts in time order."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, with tasks that suit both younger and older children.",
      "metaDescriptionSuggestion": "London treasure hunt for kids aged 6–12: help the time machine CHRONO find its seven lost parts, from Trafalgar Square to the London Eye. Print or phone."
    },
    "fr": {
      "missionHook": "Tic… tac… BA-BOUM ! Un nuage de fumée couleur laiton flotte au-dessus de Trafalgar Square, et quand il se dissipe, une étrange petite machine se trouve près des fontaines, avec un cadran fêlé, une antenne bancale et sept trous vides sur le côté. C'est CHRONO, la machine à voyager dans le temps du professeur Pip Penny, et ses sept pièces se sont envolées, chacune dans une époque différente. Sans ses pièces, CHRONO ne peut ramener personne à la maison. Serez-vous ses Ingénieurs du Temps et rapporterez-vous chaque pièce, de Trafalgar Square à la grande roue ?",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "Le départ, près des fontaines, à l'époque des voiliers."
        },
        {
          "name": "Whitehall et l'horloge du roi",
          "note": "Une horloge royale sur le chemin de Westminster."
        },
        {
          "name": "L'abbaye de Westminster",
          "note": "Chevaliers et châteaux de l'an 1245."
        },
        {
          "name": "Big Ben",
          "note": "La célèbre tour de l'horloge, à l'ère de la vapeur."
        },
        {
          "name": "Le char de Boudica",
          "note": "Le char de bronze de la reine de la Bretagne romaine."
        },
        {
          "name": "Le pont de Westminster et le London Eye",
          "note": "Ponts, machines et la grande roue, où les pièces se rejoignent."
        }
      ],
      "whatToExpect": [
        "Parcourez 7 étapes sur environ 2,6 km, de Trafalgar Square au London Eye.",
        "Deux niveaux d'âge suivent le même parcours : les Petits Explorateurs regardent, comptent, dessinent et prennent la pose, tandis que les Jeunes Aventuriers lisent, décodent et raisonnent.",
        "Chaque indice est visible depuis le trottoir ou la place ; vous n'avez jamais besoin d'entrer quelque part.",
        "Chaque indice résolu rapporte une pièce de CHRONO, que vous coloriez sur la page des pièces.",
        "Comptez 2 à 3 heures avec les pauses, et utilisez le plan B si quelque chose a changé sur place. À la dernière étape, vous reconstruisez CHRONO et reliez les pièces dans l'ordre du temps."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, avec des défis adaptés aux plus jeunes comme aux plus grands.",
      "metaDescriptionSuggestion": "Chasse au trésor à Londres pour enfants de 6 à 12 ans : aidez la machine CHRONO à retrouver ses sept pièces perdues, de Trafalgar Square au London Eye."
    },
    "de": {
      "missionHook": "Tick… tack… KA-WUMM! Eine Wolke messingfarbener Rauch zieht über den Trafalgar Square, und als sie sich lichtet, steht neben den Brunnen eine seltsame kleine Maschine, mit gesprungenem Zifferblatt, wackliger Antenne und sieben leeren Löchern an der Seite. Es ist CHRONO, die Zeitmaschine von Professor Pip Penny, und ihre sieben Teile sind davongeflogen, jedes in eine andere Zeit. Ohne ihre Teile kann CHRONO niemanden nach Hause bringen. Werdet ihr ihre Zeit-Ingenieure und holt jedes Teil zurück, vom Trafalgar Square bis zum Riesenrad?",
      "whatYouWillSee": [
        {
          "name": "Der Trafalgar Square",
          "note": "Der Start neben den Brunnen, im Zeitalter der Segelschiffe."
        },
        {
          "name": "Whitehall und die Königsuhr",
          "note": "Eine königliche Uhr auf dem Weg nach Westminster."
        },
        {
          "name": "Westminster Abbey",
          "note": "Ritter und Burgen aus dem Jahr 1245."
        },
        {
          "name": "Big Ben",
          "note": "Der berühmte Uhrturm, im Zeitalter des Dampfes."
        },
        {
          "name": "Boudicas Streitwagen",
          "note": "Der bronzene Streitwagen der Königin des römischen Britanniens."
        },
        {
          "name": "Westminster Bridge und das London Eye",
          "note": "Brücken, Maschinen und das Riesenrad, wo die Teile zusammenkommen."
        }
      ],
      "whatToExpect": [
        "Geht 7 Stationen über etwa 2,6 km, vom Trafalgar Square zum London Eye.",
        "Zwei Altersstufen teilen sich dieselbe Route: Kleine Entdecker schauen, zählen, zeichnen und posieren, Junior-Abenteurer lesen, entschlüsseln und denken logisch.",
        "Jeder Hinweis ist vom Gehweg oder vom Platz aus zu sehen; ihr müsst nirgends hineingehen.",
        "Jedes gelöste Rätsel bringt ein Teil von CHRONO zurück, das ihr auf der Teilleseite ausmalt.",
        "Plant 2 bis 3 Stunden mit Pausen ein, und nutzt den Plan B, falls sich vor Ort etwas geändert hat. An der letzten Station baut ihr CHRONO wieder zusammen und verbindet die Teile in der richtigen Zeitfolge."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, mit Aufgaben für jüngere und ältere Kinder.",
      "metaDescriptionSuggestion": "Schatzsuche in London für Kinder von 6 bis 12: Helft der Zeitmaschine CHRONO, ihre sieben verlorenen Teile zu finden, vom Trafalgar Square zum London Eye."
    }
  },
  "london-adult": {
    "nl": {
      "missionHook": "Vijf officieren van het Bureau kregen elk een exemplaar van Richtlijn LANTERN: het tijdstip, de plek, het wachtwoord en het escorte voor een ontmoeting met een informant. Wat niemand van hen wist: elk exemplaar was een beetje anders, een oude contraspionagetruc die de kanarieval heet. Vanmorgen doken stukken van LANTERN op bij een koerier die bekendstaat als MAGPIE. Het lek is echt, en maar één exemplaar kan er woord voor woord mee overeenkomen. Volg de gecodeerde stroken van de Tower naar Southwark, en ontmasker de mol.",
      "whatYouWillSee": [
        {
          "name": "Tower Hill",
          "note": "Het standbeeld van Trajanus en een zicht op de White Tower met haar vier torentjes."
        },
        {
          "name": "The Monument",
          "note": "De grote zuil aan Fish Street Hill, ter herinnering aan de Grote Brand."
        },
        {
          "name": "Leadenhall Market",
          "note": "De sierlijke overdekte markt in de City."
        },
        {
          "name": "De Royal Exchange",
          "note": "De historische beurs bij Bank."
        },
        {
          "name": "St Paul's Cathedral en Temple Bar",
          "note": "Het standbeeld van koningin Anna en de poort die verhuisde, op Paternoster Square."
        },
        {
          "name": "Bankside en Southwark",
          "note": "De Millennium Bridge, Shakespeare's Globe, Winchester Palace en Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Wandel langs 11 haltes over ongeveer 4,4 km, van Tower Hill naar Southwark Cathedral.",
        "Bij elke halte zoek je een detail in steen of brons en gebruik je het om een strook te ontcijferen.",
        "Elke ontcijferde strook vult het bewijsraster van het gelekte memo aan.",
        "Reken op 3 tot 4 uur met pauzes; elke sleutel is zichtbaar vanaf de stoep of een openbaar plein, zonder tickets.",
        "Hints en oplossingen zijn inbegrepen voor als je vastzit. Op het einde vergelijk je het gelekte memo met de vijf exemplaren en ontmasker je de mol."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van spionageverhalen, codes en de geschiedenis van de City of London.",
      "metaDescriptionSuggestion": "Detectivezaak in Londen voor 16+: een spionagemysterie van Tower Hill naar Southwark Cathedral. Ontcijfer 11 stroken en vind wie Richtlijn LANTERN lekte."
    },
    "en": {
      "missionHook": "Five officers of the Bureau received a copy of Directive LANTERN: the time, place, codeword and escort for a meeting with an informant. What none of them knew is that every copy was slightly different, an old counter-intelligence trick called a canary trap. This morning, pieces of LANTERN turned up in the hands of a courier known as MAGPIE. The leak is real, and only one copy can match it word for word. Follow the coded strips from the Tower to Southwark, and name the mole.",
      "whatYouWillSee": [
        {
          "name": "Tower Hill",
          "note": "The statue of Trajan and a view of the White Tower with its four turrets."
        },
        {
          "name": "The Monument",
          "note": "The great column on Fish Street Hill, commemorating the Great Fire."
        },
        {
          "name": "Leadenhall Market",
          "note": "The ornate covered market in the City."
        },
        {
          "name": "The Royal Exchange",
          "note": "The historic exchange at Bank."
        },
        {
          "name": "St Paul's Cathedral and Temple Bar",
          "note": "The statue of Queen Anne and the gate that moved, in Paternoster Square."
        },
        {
          "name": "Bankside and Southwark",
          "note": "The Millennium Bridge, Shakespeare's Globe, Winchester Palace and Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Walk 11 stops over about 4.4 km, from Tower Hill to Southwark Cathedral.",
        "At each stop you find a detail in stone or bronze and use it to decode a strip.",
        "Every decoded strip fills in the evidence matrix of the leaked memo.",
        "Allow 3–4 hours with breaks; every key is visible from the pavement or a public square, with no tickets.",
        "Hints and solutions are included for when you get stuck. At the end you compare the leaked memo with the five copies and name the mole."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who enjoy spy stories, codes and the history of the City of London.",
      "metaDescriptionSuggestion": "London detective game for ages 16+: a spy mystery from Tower Hill to Southwark Cathedral. Decode 11 strips and find which officer leaked Directive LANTERN."
    },
    "fr": {
      "missionHook": "Cinq officiers du Bureau ont reçu chacun un exemplaire de la Directive LANTERN : l'heure, le lieu, le mot de passe et l'escorte d'une rencontre avec un informateur. Ce qu'aucun d'eux ne savait : chaque exemplaire était légèrement différent, une vieille ruse du contre-espionnage appelée le piège du canari. Ce matin, des fragments de LANTERN ont été retrouvés entre les mains d'un coursier connu sous le nom de MAGPIE. La fuite est réelle, et un seul exemplaire peut y correspondre mot pour mot. Suivez les bandes codées de la Tour à Southwark, et démasquez la taupe.",
      "whatYouWillSee": [
        {
          "name": "Tower Hill",
          "note": "La statue de Trajan et une vue sur la Tour Blanche et ses quatre tourelles."
        },
        {
          "name": "Le Monument",
          "note": "La grande colonne de Fish Street Hill, en mémoire du Grand Incendie."
        },
        {
          "name": "Leadenhall Market",
          "note": "Le marché couvert ouvragé de la City."
        },
        {
          "name": "Le Royal Exchange",
          "note": "La bourse historique de Bank."
        },
        {
          "name": "La cathédrale Saint-Paul et Temple Bar",
          "note": "La statue de la reine Anne et la porte qui a déménagé, sur Paternoster Square."
        },
        {
          "name": "Bankside et Southwark",
          "note": "Le Millennium Bridge, le Shakespeare's Globe, le palais de Winchester et la cathédrale de Southwark."
        }
      ],
      "whatToExpect": [
        "Parcourez 11 étapes sur environ 4,4 km, de Tower Hill à la cathédrale de Southwark.",
        "À chaque étape, trouvez un détail dans la pierre ou le bronze et utilisez-le pour décoder une bande.",
        "Chaque bande décodée remplit la matrice de preuves de la note qui a fuité.",
        "Comptez 3 à 4 heures avec les pauses ; chaque clé est visible depuis le trottoir ou une place publique, sans billet.",
        "Des indices et des solutions sont inclus si vous êtes bloqué. À la fin, comparez la note qui a fuité avec les cinq exemplaires et démasquez la taupe."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment les histoires d'espionnage, les codes et l'histoire de la City de Londres.",
      "metaDescriptionSuggestion": "Enquête à Londres dès 16 ans : un mystère d'espionnage de Tower Hill à la cathédrale de Southwark. Décodez 11 bandes et trouvez la fuite de LANTERN."
    },
    "de": {
      "missionHook": "Fünf Offiziere des Büros erhielten eine Kopie der Direktive LANTERN: Uhrzeit, Ort, Kennwort und Eskorte für ein Treffen mit einem Informanten. Was keiner von ihnen wusste: Jede Kopie war ein wenig anders, ein alter Trick der Spionageabwehr, die sogenannte Canary Trap. Heute Morgen tauchten Teile von LANTERN in den Händen eines Kuriers namens MAGPIE auf. Das Leck ist echt, und nur eine Kopie kann Wort für Wort dazu passen. Folgt den verschlüsselten Streifen vom Tower nach Southwark und benennt den Maulwurf.",
      "whatYouWillSee": [
        {
          "name": "Tower Hill",
          "note": "Die Statue des Trajan und ein Blick auf den White Tower mit seinen vier Türmchen."
        },
        {
          "name": "Das Monument",
          "note": "Die große Säule auf Fish Street Hill, zur Erinnerung an den Großen Brand."
        },
        {
          "name": "Leadenhall Market",
          "note": "Der verzierte überdachte Markt in der City."
        },
        {
          "name": "Die Royal Exchange",
          "note": "Die historische Börse bei Bank."
        },
        {
          "name": "St Paul's Cathedral und Temple Bar",
          "note": "Die Statue von Königin Anne und das Tor, das umzog, auf dem Paternoster Square."
        },
        {
          "name": "Bankside und Southwark",
          "note": "Die Millennium Bridge, Shakespeares Globe, Winchester Palace und Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Geht 11 Stationen über etwa 4,4 km, von Tower Hill zur Southwark Cathedral.",
        "An jeder Station findet ihr ein Detail in Stein oder Bronze und nutzt es, um einen Streifen zu entschlüsseln.",
        "Jeder entschlüsselte Streifen füllt die Beweismatrix des durchgesickerten Memos.",
        "Plant 3 bis 4 Stunden mit Pausen ein; jeder Schlüssel ist vom Gehweg oder einem öffentlichen Platz aus sichtbar, ohne Eintrittskarten.",
        "Hinweise und Lösungen sind enthalten, falls ihr feststeckt. Am Ende vergleicht ihr das durchgesickerte Memo mit den fünf Kopien und benennt den Maulwurf."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Spionagegeschichten, Codes und die Geschichte der City of London mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in London ab 16: ein Spionagefall von Tower Hill zur Southwark Cathedral. Entschlüsselt 11 Streifen und findet den Verräter von LANTERN."
    }
  },
  "london-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Londen. In De kapotte Tijdmachine landt CHRONO naast de fonteinen van Trafalgar Square met zeven onderdelen die elk in een andere tijd verloren zijn. In De Kanarieval kregen vijf officieren elk een iets ander exemplaar van een geheime richtlijn, en stukken ervan doken op bij een koerier die bekendstaat als MAGPIE. Kinderen reizen door het verleden van Londen van Trafalgar Square naar het London Eye, terwijl detectives gecodeerde stroken volgen van de Tower naar Southwark.",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "De start van het avontuur met de tijdmachine."
        },
        {
          "name": "Westminster Abbey en Big Ben",
          "note": "Ridders, kastelen en het stoomtijdperk."
        },
        {
          "name": "De strijdwagen van Boudica en het London Eye",
          "note": "Romeins Brittannië en het reuzenrad aan de South Bank."
        },
        {
          "name": "Tower Hill",
          "note": "Het standbeeld van Trajanus en de White Tower."
        },
        {
          "name": "The Monument en Leadenhall Market",
          "note": "De zuil van de Grote Brand en de sierlijke overdekte markt."
        },
        {
          "name": "St Paul's en Southwark",
          "note": "Temple Bar, de Millennium Bridge, Shakespeare's Globe en Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 7 haltes voor de kinderen en 11 haltes voor de detectives, op verschillende routes.",
        "De kinderroute is ongeveer 2,6 km en duurt 2 tot 3 uur; de route voor volwassenen is ongeveer 4,4 km en duurt 3 tot 4 uur.",
        "Kinderen halen onderdelen van CHRONO terug, met twee leeftijdssporen op dezelfde route.",
        "Detectives ontcijferen stroken met details in steen of brons en vullen een bewijsraster aan.",
        "Hints, oplossingen en plan B-opties zijn inbegrepen. Print op A4 of US Letter, of speel op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met verschillende leeftijden: kinderen van 6 tot 12 worden Tijdingenieurs met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar op de mol jagen.",
      "metaDescriptionSuggestion": "Bundel Londen: een tijdmachine-speurtocht voor kinderen van 6 tot 12 rond Westminster en een spionagemysterie voor 16+ van de Tower naar Southwark."
    },
    "en": {
      "missionHook": "Two adventures in London. In The Broken Time Machine, CHRONO lands beside the fountains of Trafalgar Square with seven parts missing, each lost in a different time. In The Canary Trap, five officers received slightly different copies of a secret directive, and pieces of it turned up in the hands of a courier known as MAGPIE. Children travel through London's past from Trafalgar Square to the London Eye, while detectives follow coded strips from the Tower to Southwark.",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "The start of the time machine adventure."
        },
        {
          "name": "Westminster Abbey and Big Ben",
          "note": "Knights, castles and the age of steam."
        },
        {
          "name": "Boudica's Chariot and the London Eye",
          "note": "Roman Britain and the Giant Wheel on the South Bank."
        },
        {
          "name": "Tower Hill",
          "note": "The statue of Trajan and the White Tower."
        },
        {
          "name": "The Monument and Leadenhall Market",
          "note": "The Great Fire column and the ornate covered market."
        },
        {
          "name": "St Paul's and Southwark",
          "note": "Temple Bar, the Millennium Bridge, Shakespeare's Globe and Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Two complete games: 7 stops for the kids and 11 stops for the detectives, on different routes.",
        "The kids' route is about 2.6 km and takes 2–3 hours; the adult route is about 4.4 km and takes 3–4 hours.",
        "Children win back parts of CHRONO with two age tracks on the same route.",
        "Detectives decode strips using details in stone or bronze and fill in an evidence matrix.",
        "Hints, solutions and Plan B options are included. Print on A4 or US Letter, or play on your phone."
      ],
      "whoIsItFor": "For mixed-age families: children aged 6–12 become Time Engineers with a grown-up, while teens and adults aged 16+ hunt the mole.",
      "metaDescriptionSuggestion": "London bundle: a time-machine treasure hunt for kids aged 6–12 around Westminster and a spy mystery for ages 16+ from the Tower to Southwark. Two walks."
    },
    "fr": {
      "missionHook": "Deux aventures à Londres. Dans La Machine temporelle en panne, CHRONO atterrit près des fontaines de Trafalgar Square avec sept pièces manquantes, chacune perdue dans une époque différente. Dans Le Piège du Canari, cinq officiers ont reçu des exemplaires légèrement différents d'une directive secrète, et des fragments ont été retrouvés entre les mains d'un coursier connu sous le nom de MAGPIE. Les enfants voyagent dans le passé de Londres de Trafalgar Square au London Eye, tandis que les détectives suivent des bandes codées de la Tour à Southwark.",
      "whatYouWillSee": [
        {
          "name": "Trafalgar Square",
          "note": "Le départ de l'aventure de la machine temporelle."
        },
        {
          "name": "L'abbaye de Westminster et Big Ben",
          "note": "Chevaliers, châteaux et l'ère de la vapeur."
        },
        {
          "name": "Le char de Boudica et le London Eye",
          "note": "La Bretagne romaine et la grande roue de la rive sud."
        },
        {
          "name": "Tower Hill",
          "note": "La statue de Trajan et la Tour Blanche."
        },
        {
          "name": "Le Monument et Leadenhall Market",
          "note": "La colonne du Grand Incendie et le marché couvert ouvragé."
        },
        {
          "name": "Saint-Paul et Southwark",
          "note": "Temple Bar, le Millennium Bridge, le Shakespeare's Globe et la cathédrale de Southwark."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 7 étapes pour les enfants et 11 étapes pour les détectives, sur des parcours différents.",
        "Le parcours enfants fait environ 2,6 km et dure 2 à 3 heures ; le parcours adultes fait environ 4,4 km et dure 3 à 4 heures.",
        "Les enfants récupèrent les pièces de CHRONO, avec deux niveaux d'âge sur le même parcours.",
        "Les détectives décodent des bandes grâce à des détails dans la pierre ou le bronze et remplissent une matrice de preuves.",
        "Des indices, des solutions et des options plan B sont inclus. Imprimez en A4 ou US Letter, ou jouez sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles de tous âges : les enfants de 6 à 12 ans deviennent Ingénieurs du Temps avec un adulte, tandis que les ados et adultes dès 16 ans traquent la taupe.",
      "metaDescriptionSuggestion": "Pack Londres : une chasse au trésor de la machine temporelle pour enfants de 6 à 12 ans autour de Westminster et un mystère d'espionnage dès 16 ans."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in London. In Die kaputte Zeitmaschine landet CHRONO neben den Brunnen des Trafalgar Square, mit sieben fehlenden Teilen, jedes in einer anderen Zeit verloren. In Die Kanarienfalle erhielten fünf Offiziere leicht unterschiedliche Kopien einer geheimen Direktive, und Teile davon tauchten in den Händen eines Kuriers namens MAGPIE auf. Kinder reisen durch Londons Vergangenheit vom Trafalgar Square zum London Eye, während Detektive verschlüsselten Streifen vom Tower nach Southwark folgen.",
      "whatYouWillSee": [
        {
          "name": "Der Trafalgar Square",
          "note": "Der Start des Zeitmaschinen-Abenteuers."
        },
        {
          "name": "Westminster Abbey und Big Ben",
          "note": "Ritter, Burgen und das Zeitalter des Dampfes."
        },
        {
          "name": "Boudicas Streitwagen und das London Eye",
          "note": "Das römische Britannien und das Riesenrad am Südufer."
        },
        {
          "name": "Tower Hill",
          "note": "Die Statue des Trajan und der White Tower."
        },
        {
          "name": "Das Monument und Leadenhall Market",
          "note": "Die Säule zum Großen Brand und der verzierte überdachte Markt."
        },
        {
          "name": "St Paul's und Southwark",
          "note": "Temple Bar, die Millennium Bridge, Shakespeares Globe und Southwark Cathedral."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 7 Stationen für die Kinder und 11 Stationen für die Detektive, auf verschiedenen Routen.",
        "Die Kinderroute ist etwa 2,6 km lang und dauert 2 bis 3 Stunden; die Route für Erwachsene ist etwa 4,4 km lang und dauert 3 bis 4 Stunden.",
        "Kinder gewinnen Teile von CHRONO zurück, mit zwei Altersstufen auf derselben Route.",
        "Detektive entschlüsseln Streifen mithilfe von Details in Stein oder Bronze und füllen eine Beweismatrix.",
        "Hinweise, Lösungen und Plan-B-Optionen sind enthalten. Druckt auf A4 oder US Letter, oder spielt auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit gemischtem Alter: Kinder von 6 bis 12 werden mit einem Erwachsenen zu Zeit-Ingenieuren, während Teenager und Erwachsene ab 16 den Maulwurf jagen.",
      "metaDescriptionSuggestion": "London-Paket: eine Zeitmaschinen-Schatzsuche für Kinder von 6 bis 12 rund um Westminster und ein Spionagefall ab 16 vom Tower nach Southwark. Zwei Touren."
    }
  },
  "rome-kids": {
    "nl": {
      "missionHook": "Met Tito de stenen schildpad als gids volg je 12 echte haltes door historisch Rome — van de Fontana delle Tartarughe, het Pantheon en Bernini's olifant tot Piazza Navona. Kies 6–8 jaar (speels speuren, tellen en spiegelpuzzels) of 9–12 jaar (lettercodes, Latijnse inscripties en De Schaduwschrijver) op dezelfde route van 2,8 km.",
      "whatYouWillSee": [
        { "name": "Fontana delle Tartarughe", "note": "Startpunt op Piazza Mattei, waar Tito de schildpad het avontuur opent." },
        { "name": "Sant'Andrea della Valle & Largo Argentina", "note": "Romeinse tempelruïnes en gevels vol verborgen aanwijzingen." },
        { "name": "Het Pantheon", "note": "De beroemde koepel en het grote plein vol details op kinderooghoogte." },
        { "name": "Piazza della Minerva", "note": "Bernini's marmeren olifant met de Egyptische obelisk op zijn rug." },
        { "name": "Fontana dei Libri & Piazza di Pasquino", "note": "Stenen boeken, sprekende beelden en korte raadsels onderweg." },
        { "name": "Piazza Navona", "note": "Feestelijke finale bij de Vierstromenfontein midden in Rome." }
      ],
      "whatToExpect": [
        "Wandel 12 echte historische haltes over 2,8 km (ca. 2–2,5 uur op gezinstempo).",
        "Kies bij je bestelling jouw leeftijdseditie (6–8 of 9–12 jaar) en speltaal (6 talen: NL, EN, FR, DE, ES, IT).",
        "Ontvang direct alle 3 formaten (3 PDF's): Interactieve Smartphone 9:16, A4 Kleur (24 p.) en A4 Ink-Saver.",
        "100% offline PDF zonder app, login of gps, met een slim 3-traps hintsysteem zodat niemand vastloopt.",
        "Alle haltes liggen in de openbare ruimte — geen toegangstickets nodig."
      ],
      "whoIsItFor": "Gezinnen met kinderen van 6 tot 12 jaar (met een volwassene) die historisch Rome speels en schermarm te voet willen verkennen.",
      "metaDescriptionSuggestion": "Rome met kinderen: 100% offline wandelspel van 2,8 km langs 12 echte haltes. Kies 6–8 of 9–12 jaar en je speltaal en ontvang direct 3 PDF-formaten."
    },
    "en": {
      "missionHook": "With Tito the stone turtle as your guide, follow 12 real landmarks through historic Rome — from Fontana delle Tartarughe, the Pantheon and Bernini's elephant to Piazza Navona. Choose Ages 6–8 (playful spotting, counting and mirror puzzles) or Ages 9–12 (letter codes, Latin inscriptions and the Shadow Scribe) along the same 2.8 km route.",
      "whatYouWillSee": [
        { "name": "Fontana delle Tartarughe", "note": "The starting fountain on Piazza Mattei where Tito opens the quest." },
        { "name": "Sant'Andrea della Valle & Largo Argentina", "note": "Ancient temple ruins and facades packed with real-world clues." },
        { "name": "The Pantheon", "note": "The ancient dome and piazza filled with details kids love to spot." },
        { "name": "Piazza della Minerva", "note": "Bernini's marble elephant carrying an Egyptian obelisk." },
        { "name": "Fontana dei Libri & Piazza di Pasquino", "note": "Stone books, talking statues and quick puzzles along the lanes." },
        { "name": "Piazza Navona", "note": "The grand finale by the Fountain of the Four Rivers." }
      ],
      "whatToExpect": [
        "Walk 12 real historic stops over 2.8 km (about 2–2.5 hours at family pace).",
        "Choose your age edition (6–8 or 9–12) and game language (6 languages: EN, NL, FR, DE, ES, IT) at checkout.",
        "Receive all 3 PDF formats immediately: Interactive Smartphone 9:16, A4 Premium Colour (24 p.) and A4 Ink-Saver.",
        "100% offline PDF with no app, login or GPS, plus a 3-step hint ladder so nobody ever gets stuck.",
        "Every stop is in the open air — no museum or monument tickets required."
      ],
      "whoIsItFor": "Families with children aged 6 to 12 (with a grown-up) who want to explore historic Rome on foot with real-world clues instead of screen maps.",
      "metaDescriptionSuggestion": "Rome with kids: 100% offline 2.8 km walking adventure across 12 real landmarks. Choose Ages 6–8 or 9–12 and your language to get all 3 PDF formats."
    },
    "fr": {
      "missionHook": "Avec Tito la tortue de pierre comme guide, suivez 12 vrais arrêts dans le centre historique de Rome — de la Fontana delle Tartarughe au Panthéon, l'éléphant du Bernin et la Piazza Navona. Choisissez 6–8 ans (observation, comptage et énigmes miroir) ou 9–12 ans (codes de lettres et inscriptions latines) sur le même parcours de 2,8 km.",
      "whatYouWillSee": [
        { "name": "Fontana delle Tartarughe", "note": "Point de départ sur la Piazza Mattei où Tito lance l'aventure." },
        { "name": "Sant'Andrea della Valle et Largo Argentina", "note": "Vestiges antiques et façades riches en indices à observer." },
        { "name": "Le Panthéon", "note": "La célèbre coupole et sa place pleine de détails à repérer." },
        { "name": "Piazza della Minerva", "note": "L'éléphant de marbre du Bernin portant un obélisque égyptien." },
        { "name": "Fontana dei Libri et Piazza di Pasquino", "note": "Livres de pierre, statues parlantes et énigmes en chemin." },
        { "name": "Piazza Navona", "note": "Final festif devant la fontaine des Quatre-Fleuves." }
      ],
      "whatToExpect": [
        "Parcourez 12 vraies étapes historiques sur 2,8 km (environ 2 à 2 h 30 à rythme familial).",
        "Choisissez votre tranche d'âge (6–8 ou 9–12 ans) et votre langue de jeu (6 langues : FR, EN, NL, DE, ES, IT).",
        "Recevez immédiatement les 3 formats PDF : Smartphone 9:16 interactif, A4 Couleur (24 p.) et A4 Économique.",
        "PDF 100 % hors ligne sans application ni GPS, avec 3 niveaux d'indices pour ne jamais rester bloqué.",
        "Toutes les étapes sont en plein air — aucun billet d'entrée nécessaire."
      ],
      "whoIsItFor": "Les familles avec des enfants de 6 à 12 ans (avec un adulte) souhaitant découvrir la Rome historique à pied de manière ludique.",
      "metaDescriptionSuggestion": "Rome avec enfants : jeu de piste 100 % hors ligne de 2,8 km et 12 vrais arrêts. Choisissez 6–8 ou 9–12 ans et votre langue pour recevoir 3 formats PDF."
    },
    "de": {
      "missionHook": "Mit Tito der Steinschildkröte als Begleiter entdeckt ihr 12 echte Stationen im historischen Rom — von der Fontana delle Tartarughe über das Pantheon und Berninis Elefanten bis zur Piazza Navona. Wählt 6–8 Jahre (spielerisches Suchen, Zählen und Spiegelrätsel) oder 9–12 Jahre (Buchstabencodes und lateinische Inschriften) auf derselben 2,8-km-Route.",
      "whatYouWillSee": [
        { "name": "Fontana delle Tartarughe", "note": "Startpunkt auf der Piazza Mattei, wo Tito die Suche eröffnet." },
        { "name": "Sant'Andrea della Valle & Largo Argentina", "note": "Antike Tempelruinen und Fassaden voller echter Hinweise." },
        { "name": "Das Pantheon", "note": "Die berühmte Kuppel und der Platz voller Details auf Augenhöhe." },
        { "name": "Piazza della Minerva", "note": "Berninis Marmorelefant mit dem ägyptischen Obelisken." },
        { "name": "Fontana dei Libri & Piazza di Pasquino", "note": "Steinerne Bücher, sprechende Statuen und kurze Rätsel unterwegs." },
        { "name": "Piazza Navona", "note": "Großes Finale am Vierströmebrunnen mitten in Rom." }
      ],
      "whatToExpect": [
        "Entdeckt 12 echte historische Stationen auf 2,8 km (ca. 2–2,5 Stunden im Familientempo).",
        "Wählt beim Kauf eure Altersedition (6–8 oder 9–12 Jahre) und Spielsprache (6 Sprachen: DE, EN, NL, FR, ES, IT).",
        "Erhaltet sofort alle 3 PDF-Formate: Interaktives Smartphone 9:16, A4 Farbe (24 S.) und A4 Ink-Saver.",
        "100 % Offline-PDF ohne App, Login oder GPS, mit 3-stufigem Hinweissystem für entspanntes Spielen.",
        "Alle Stationen liegen im Freien — keine Eintrittskarten erforderlich."
      ],
      "whoIsItFor": "Familien mit Kindern von 6 bis 12 Jahren (mit einem Erwachsenen), die das historische Rom spielerisch zu Fuß entdecken möchten.",
      "metaDescriptionSuggestion": "Rom mit Kindern: 100 % Offline-Stadtrallye (2,8 km, 12 echte Stationen). Wähle 6–8 oder 9–12 Jahre und deine Sprache und erhalte sofort 3 PDF-Formate."
    }
  },
  "rome-adult": {
    "nl": {
      "missionHook": "Augustus 1676. Rome zindert in de hitte van het pauselijk conclaaf. De pauselijke koerier Matteo Rossi verdwijnt spoorloos kort nadat hij een verzegeld dossier langs de Passetto di Borgo probeert weg te smokkelen. In zijn spoor duiken vervalste kanselarijdocumenten, diplomatieke alibi's en verborgen aanwijzingen op langs twaalf historische locaties tussen Castel Sant'Angelo, Campo de' Fiori, Via Giulia en het Tibereiland. Verzamel het echte bewijs ter plaatse, kraak drie opeenvolgende finalesloten en neem aan het einde een onomkeerbare morele beslissing.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo & Castel Sant’Angelo",
          "note": "De geheime pauselijke vluchtgang en de Engelenbrug met Bernini’s marmeren engelen."
        },
        {
          "name": "Arco dei Banchi & Via dei Coronari",
          "note": "Renaissancebanken, geheime doorgangen en historische gevels op weg naar het centrum."
        },
        {
          "name": "Arco degli Acetari & Campo de’ Fiori",
          "note": "Een verborgen Romeinse binnenplaats en het levendige marktplein vol 17e-eeuwse intriges."
        },
        {
          "name": "Palazzo Farnese & Via Giulia",
          "note": "Het paleis van de Franse gezant, de Arco Farnese en Palazzo Spada."
        },
        {
          "name": "Portico d’Ottavia & Teatro di Marcello",
          "note": "Antieke zuilengalerijen en Romeins steenwerk in de historische Joodse wijk."
        },
        {
          "name": "Ponte Fabricio & Tibereiland",
          "note": "De oudste nog intacte brug van Rome als decor voor je drie finalesloten en eindoordeel."
        }
      ],
      "whatToExpect": [
        "Download direct na aankoop alle 3 PDF-formaten in jouw gekozen taal (geen app, geen account, geen mobiel internet nodig).",
        "Wandel op eigen tempo langs 12 echte Romeinse locaties (~3,4 km, ca. 2,5–3 uur) zonder verplichte betalende toegang.",
        "Observeer echte architectuur, inscripties en straatdetails om valse verklaringen te ontkrachten en bewijsstukken te verzamelen.",
        "Gebruik je verzamelde bewijsdossier om de drie finalesloten te openen en kies uiteindelijk jouw eigen epiloog."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van historische thrillers, echte architectuurdetails en scherp speurwerk in Rome.",
      "metaDescriptionSuggestion": "Rome 1676 — Het Passetto-Protocol: historische thriller voor volwassenen (12 haltes, 3,4 km, 6 talen). Directe offline PDF in 3 formaten."
    },
    "en": {
      "missionHook": "August 1676. Rome swelters through the suspense of a papal conclave. Papal courier Matteo Rossi disappears without a trace shortly after attempting to smuggle a sealed dossier along the Passetto di Borgo. In his wake emerge forged chancery documents, diplomatic alibis, and physical clues hidden in plain sight across twelve historic landmarks between Castel Sant'Angelo, Campo de' Fiori, Via Giulia, and Tiber Island. Verify real stone details on location, break three sequential finale locks, and face an irreversible moral choice at the end.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo & Castel Sant’Angelo",
          "note": "The secret papal escape corridor and Bernini’s marble angels on Ponte Sant’Angelo."
        },
        {
          "name": "Arco dei Banchi & Via dei Coronari",
          "note": "Renaissance banking arches and historic street facades leading into old Rome."
        },
        {
          "name": "Arco degli Acetari & Campo de’ Fiori",
          "note": "A tucked-away Roman courtyard and the lively square at the heart of 1676 intrigue."
        },
        {
          "name": "Palazzo Farnese & Via Giulia",
          "note": "The French envoy’s palace, the Arco Farnese, and Palazzo Spada."
        },
        {
          "name": "Portico d’Ottavia & Teatro di Marcello",
          "note": "Ancient colonnades and Roman stonework across the historic Jewish Quarter."
        },
        {
          "name": "Ponte Fabricio & Tiber Island",
          "note": "Rome’s oldest intact bridge, where three finale locks await your final verdict."
        }
      ],
      "whatToExpect": [
        "Download all 3 PDF formats immediately after purchase in your chosen language (no app, no login, no mobile data required).",
        "Walk at your own pace across 12 real Roman landmarks (~3.4 km, approx. 2.5–3 hours) with zero mandatory entry tickets.",
        "Inspect real architecture, Latin inscriptions, and street alignments to dismantle forged testimonies and record real on-site evidence.",
        "Cross-check your collected evidence dossier to crack three finale locks and choose your own ending."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who enjoy historical thrillers, real architectural observation, and sharp deduction in Rome.",
      "metaDescriptionSuggestion": "Rome 1676 — The Passetto Protocol: adult historical walking game across 12 Roman landmarks (3.4 km, 6 languages). Instant offline PDF in 3 formats."
    },
    "fr": {
      "missionHook": "Août 1676. Rome étouffe sous la tension du conclave pontifical. Le courrier papal Matteo Rossi disparaît sans laisser de trace peu après avoir tenté d'exfiltrer un dossier scellé le long du Passetto di Borgo. Sur sa piste surgissent des documents de chancellerie falsifiés, des alibis diplomatiques et des indices gravés dans la pierre à travers douze lieux historiques entre le Castel Sant'Angelo, Campo de' Fiori, Via Giulia et l'Île Tibérine. Vérifiez les faits sur place, déverrouillez trois serrures finales successives et tranchez face à un dilemme moral décisif.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo & Château Saint-Ange",
          "note": "Le couloir secret papal et les anges de marbre du Bernin sur le pont Saint-Ange."
        },
        {
          "name": "Arco dei Banchi & Via dei Coronari",
          "note": "Voûtes bancaires de la Renaissance et façades historiques vers le cœur de Rome."
        },
        {
          "name": "Arco degli Acetari & Campo de’ Fiori",
          "note": "Une cour cachée et la place animée au cœur des intrigues du conclave de 1676."
        },
        {
          "name": "Palais Farnèse & Via Giulia",
          "note": "Le palais de l’ambassadeur de France, l’Arco Farnese et le Palais Spada."
        },
        {
          "name": "Portique d’Octavie & Théâtre de Marcellus",
          "note": "Colonnes antiques et pierre romaine dans le quartier historique juif."
        },
        {
          "name": "Pont Fabricius & Île Tibérine",
          "note": "Le plus ancien pont intact de Rome, théâtre de vos trois verrous finaux."
        }
      ],
      "whatToExpect": [
        "Téléchargez immédiatement les 3 formats PDF dans la langue choisie (aucune application, aucun compte, aucun réseau requis).",
        "Parcourez librement 12 vrais sites romains (~3,4 km, env. 2h30–3h) sans aucune entrée payante obligatoire.",
        "Observez l'architecture réelle, les inscriptions latines et les perspectives urbaines pour déjouer les faux témoignages.",
        "Croisez vos pièces à conviction pour ouvrir les trois serrures finales et choisir votre propre épilogue."
      ],
      "whoIsItFor": "Pour adultes et ados dès 16 ans amateurs de thrillers historiques, d’observation architecturale et d’enquêtes en autonomie.",
      "metaDescriptionSuggestion": "Rome 1676 — Le Protocole du Passetto : jeu de piste thriller pour adultes (12 étapes, 3,4 km, 6 langues). PDF hors ligne immédiat en 3 formats."
    },
    "de": {
      "missionHook": "August 1676. Rom flirrt in der Hitze des päpstlichen Konklaves. Der päpstliche Kurier Matteo Rossi verschwindet spurlos, kurz nachdem er versucht hat, eine versiegelte Akte entlang des Passetto di Borgo in Sicherheit zu bringen. Auf seiner Spur tauchen gefälschte Kanzleidokumente, diplomatische Alibis und steinerne Beweise an zwölf historischen Schauplätzen zwischen Engelsburg, Campo de' Fiori, Via Giulia und Tiberinsel auf. Prüfen Sie echte Architekturdetails vor Ort, knacken Sie drei aufeinanderfolgende Finalschlösser und treffen Sie am Ende eine folgenschwere moralische Entscheidung.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo & Engelsburg",
          "note": "Der geheime päpstliche Fluchtgang und Berninis Marmor-Engel auf der Engelsbrücke."
        },
        {
          "name": "Arco dei Banchi & Via dei Coronari",
          "note": "Renaissance-Bögen und historische Fassaden auf dem Weg ins alte Rom."
        },
        {
          "name": "Arco degli Acetari & Campo de’ Fiori",
          "note": "Ein versteckter römischer Innenhof und der lebendige Platz voller Konklave-Intrigen."
        },
        {
          "name": "Palazzo Farnese & Via Giulia",
          "note": "Der Palast des französischen Gesandten, der Arco Farnese und Palazzo Spada."
        },
        {
          "name": "Portico d’Ottavia & Marcellustheater",
          "note": "Antike Säulengänge und römisches Mauerwerk im historischen jüdischen Viertel."
        },
        {
          "name": "Ponte Fabricio & Tiberinsel",
          "note": "Roms älteste erhaltene Brücke als Schauplatz der drei Final-Schlösser."
        }
      ],
      "whatToExpect": [
        "Laden Sie direkt nach dem Kauf alle 3 PDF-Formate in Ihrer Wunschsprache herunter (keine App, kein Login, kein mobiles Internet nötig).",
        "Erkunden Sie in eigenem Tempo 12 echte römische Schauplätze (~3,4 km, ca. 2,5–3 Stunden) ganz ohne Pflichteintritte.",
        "Prüfen Sie echte Bauwerke, lateinische Inschriften und Sichtachsen vor Ort, um falsche Aussagen zu widerlegen.",
        "Kombinieren Sie Ihr Beweisdossier, knacken Sie alle drei Finalschlösser und wählen Sie Ihren eigenen Epilog."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16 Jahren, die historische Thriller, echte Architekturdetails und kluge Deduktion lieben.",
      "metaDescriptionSuggestion": "Rom 1676 — Das Passetto-Protokoll: historisches Stadtspiel für Erwachsene (12 Stationen, 3,4 km, 6 Sprachen). Sofort-PDF in 3 Formaten."
    },
    "es": {
      "missionHook": "Agosto de 1676. Roma arde bajo la tensión del cónclave papal. El correo pontificio Matteo Rossi desaparece sin dejar rastro poco después de intentar sacar un expediente sellado a lo largo del Passetto di Borgo. Tras sus pasos emergen documentos de cancillería falsificados, coartadas diplomáticas y pistas reales en doce lugares históricos entre Castel Sant'Angelo, Campo de' Fiori, Via Giulia y la Isla Tiberina. Verifica cada detalle en persona, abre tres cerraduras finales consecutivas y toma al final una decisión moral decisiva.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo y Castel Sant’Angelo",
          "note": "El pasadizo secreto papal y los ángeles de mármol de Bernini en el puente."
        },
        {
          "name": "Arco dei Banchi y Via dei Coronari",
          "note": "Arcos renacentistas y fachadas históricas camino del centro antiguo."
        },
        {
          "name": "Arco degli Acetari y Campo de’ Fiori",
          "note": "Un patio romano oculto y la plaza vibrante en el centro de las intrigas de 1676."
        },
        {
          "name": "Palazzo Farnese y Via Giulia",
          "note": "El palacio del enviado francés, el Arco Farnese y el Palazzo Spada."
        },
        {
          "name": "Pórtico de Octavia y Teatro de Marcelo",
          "note": "Columnatas antiguas y piedra romana en el histórico barrio judío."
        },
        {
          "name": "Ponte Fabricio e Isla Tiberina",
          "note": "El puente intacto más antiguo de Roma, escenario de tus tres cierres finales."
        }
      ],
      "whatToExpect": [
        "Descarga al instante los 3 formatos PDF en el idioma elegido (sin app, sin registro y sin conexión a internet).",
        "Recorre a tu ritmo 12 ubicaciones reales de Roma (~3,4 km, aprox. 2,5–3 horas) sin entradas de pago obligatorias.",
        "Observa la arquitectura real, inscripciones latinas y calles históricas para desmontar declaraciones falsas.",
        "Cruza las pruebas reunidas en tu expediente para abrir las tres cerraduras finales y elegir tu propio epílogo."
      ],
      "whoIsItFor": "Para adultos y jóvenes desde 16 años amantes de los thrillers históricos, la observación arquitectónica y la deducción.",
      "metaDescriptionSuggestion": "Roma 1676 — El Protocolo del Passetto: thriller urbano para adultos (12 paradas, 3,4 km, 6 idiomas). PDF sin conexión inmediato en 3 formatos."
    },
    "it": {
      "missionHook": "Agosto 1676. Roma brucia nella tensione del conclave papale. Il corriere pontificio Matteo Rossi scompare nel nulla poco dopo aver tentato di mettere in salvo un fascicolo sigillato lungo il Passetto di Borgo. Sulle sue tracce affiorano atti di cancelleria contraffatti, alibi diplomatici e indizi reali tra dodici luoghi storici da Castel Sant'Angelo a Campo de' Fiori, Via Giulia e l'Isola Tiberina. Verifica di persona architetture e iscrizioni, forza tre serrature finali consecutive e affronta un'irreversibile scelta morale.",
      "whatYouWillSee": [
        {
          "name": "Passetto di Borgo e Castel Sant’Angelo",
          "note": "Il passaggio segreto papale e gli angeli in marmo del Bernini su Ponte Sant’Angelo."
        },
        {
          "name": "Arco dei Banchi e Via dei Coronari",
          "note": "Archi rinascimentali e facciate storiche verso il cuore antico di Roma."
        },
        {
          "name": "Arco degli Acetari e Campo de’ Fiori",
          "note": "Un cortile nascosto e la piazza animata al centro degli intrighi del 1676."
        },
        {
          "name": "Palazzo Farnese e Via Giulia",
          "note": "Il palazzo dell’ambasciatore francese, l’Arco Farnese e Palazzo Spada."
        },
        {
          "name": "Portico d’Ottavia e Teatro di Marcello",
          "note": "Antichi colonnati e pietra romana nello storico quartiere ebraico."
        },
        {
          "name": "Ponte Fabricio e Isola Tiberina",
          "note": "Il ponte intatto più antico di Roma, teatro dei tre sigilli finali."
        }
      ],
      "whatToExpect": [
        "Scarica subito tutti e 3 i formati PDF nella lingua scelta (nessuna app, nessun account, nessuna connessione necessaria).",
        "Cammina al tuo ritmo tra 12 veri luoghi romani (~3,4 km, circa 2,5–3 ore) senza alcun biglietto d'ingresso obbligatorio.",
        "Osserva architetture, iscrizioni latine e scorci reali per smontare testimonianze false e raccogliere prove certe.",
        "Incrocia il tuo fascicolo di prove per aprire le tre serrature finali e scegliere il tuo epilogo."
      ],
      "whoIsItFor": "Per adulti e ragazzi dai 16 anni che amano i thriller storici, l’osservazione dal vivo e la deduzione.",
      "metaDescriptionSuggestion": "Roma 1676 — Il Protocollo del Passetto: thriller storico urbano per adulti (12 tappe, 3,4 km, 6 lingue). PDF offline immediato in 3 formati."
    }
  },
  "rome-bundle": {
    "nl": {
      "missionHook": "Haal het maximale uit jullie stedentrip naar Rome met beide complete stadsspellen in één voordeelbundel. Kies jouw taal en de gewenste Kids-leeftijdsgroep (6–8 of 9–12 jaar) en ontvang direct 6 kant-en-klare offline PDF's: 3 formaten van Rome Kids — De Stenen Parade (Smartphone, A4 Colour, A4 Ink-Saver) én 3 formaten van Rome 1676 — Het Passetto-Protocol (Smartphone, A4 Colour, A4 Ink-Saver).",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe & Pantheon (Kids)",
          "note": "Start en hoogtepunten van De Stenen Parade langs 12 kindvriendelijke haltes (2,8 km)."
        },
        {
          "name": "Piazza Navona (Kids-finale)",
          "note": "De beroemde fonteinen en stenen dieren van Rome als feestelijke afsluiting voor 6–8 en 9–12 jaar."
        },
        {
          "name": "Passetto di Borgo & Castel Sant’Angelo (Adult 1676)",
          "note": "De geheime pauselijke vluchtgang en Bernini’s engelen aan de start van de historische thriller (12 haltes, 3,4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palazzo Farnese & Tibereiland (Adult 1676)",
          "note": "Diplomatieke intriges, vervalste akten en de drie finalesloten op Ponte Fabricio."
        }
      ],
      "whatToExpect": [
        "2 complete Rome-wandelspellen voor €19,95 (bespaar €4,95 t.o.v. €24,90 los).",
        "Kies je speltaal (NL, EN, FR, DE, ES, IT) en Kids-leeftijdsgroep (6–8 of 9–12 jaar).",
        "Directe download van 6 offline PDF’s: Smartphone 9:16, A4 Kleur en A4 Ink-Saver voor elk spel.",
        "€0 verplichte entreegelden — 100% op straat te spelen zonder app of internet."
      ],
      "whoIsItFor": "Voor gezinnen, vriendengroepen en stellen die zowel Rome Kids als Rome 1676 Adult op één trip willen spelen.",
      "metaDescriptionSuggestion": "Rome Bundel (€19,95, bespaar €4,95): Rome Kids (6–8 of 9–12) + Rome 1676 Adult (16+). 24 haltes, 6 talen, 6 directe offline PDF’s."
    },
    "en": {
      "missionHook": "Get the most out of your Rome trip with both complete self-guided walking games in one value bundle. Choose your language and Kids age edition (6–8 or 9–12) and receive 6 ready-to-play offline PDFs immediately: all 3 formats of Rome Kids — The Stone Parade plus all 3 formats of Rome 1676 — The Passetto Protocol.",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe & Pantheon (Kids)",
          "note": "Start and highlights of The Stone Parade across 12 family-friendly stops (2.8 km)."
        },
        {
          "name": "Piazza Navona (Kids Finale)",
          "note": "Rome’s famous fountains and stone animals for both the 6–8 and 9–12 age editions."
        },
        {
          "name": "Passetto di Borgo & Castel Sant’Angelo (Adult 1676)",
          "note": "The secret papal corridor and Bernini’s angels opening the 1676 historical thriller (12 stops, 3.4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palazzo Farnese & Tiber Island (Adult 1676)",
          "note": "Diplomatic intrigue, forged chancery papers, and three finale locks at Ponte Fabricio."
        }
      ],
      "whatToExpect": [
        "2 complete Rome walking games for €19.95 (save €4.95 vs €24.90 separately).",
        "Choose your game language (NL, EN, FR, DE, ES, IT) and Kids age edition (6–8 or 9–12).",
        "Instant download of 6 offline PDFs: Smartphone 9:16, A4 Colour, and A4 Ink-Saver for each game.",
        "€0 mandatory entry fees — 100% playable outdoors with no app or mobile data."
      ],
      "whoIsItFor": "For families and multi-generational groups wanting both Rome Kids and Rome 1676 Adult on one trip.",
      "metaDescriptionSuggestion": "Rome Bundle (€19.95, save €4.95): Rome Kids (ages 6–8 or 9–12) + Rome 1676 Adult (16+). 24 stops, 6 languages, 6 instant offline PDFs."
    },
    "fr": {
      "missionHook": "Profitez pleinement de votre séjour à Rome avec nos deux jeux de piste complets dans un seul pack avantageux. Choisissez votre langue et la tranche d'âge Enfants (6–8 ou 9–12 ans) et recevez immédiatement 6 PDF hors ligne prêts à jouer : les 3 formats de Rome Enfants ainsi que les 3 formats de Rome 1676 — Le Protocole du Passetto.",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe & Panthéon (Enfants)",
          "note": "Départ et temps forts de La Parade de Pierre sur 12 étapes familiales (2,8 km)."
        },
        {
          "name": "Piazza Navona (Finale Enfants)",
          "note": "Fontaines célèbres et animaux de pierre de Rome pour les éditions 6–8 et 9–12 ans."
        },
        {
          "name": "Passetto di Borgo & Château Saint-Ange (Adultes 1676)",
          "note": "Le couloir papal secret et les anges du Bernin au départ du thriller historique (12 étapes, 3,4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palais Farnèse & Île Tibérine (Adultes 1676)",
          "note": "Intrigues diplomatiques, faux actes et trois verrous finaux sur le pont Fabricius."
        }
      ],
      "whatToExpect": [
        "2 jeux de piste complets à Rome pour 19,95 € (économisez 4,95 € sur 24,90 €).",
        "Choisissez votre langue (NL, EN, FR, DE, ES, IT) et l’âge Enfants (6–8 ou 9–12 ans).",
        "Téléchargement immédiat de 6 PDF hors ligne : Smartphone 9:16, A4 Couleur et A4 Économique.",
        "0 € d’entrée obligatoire — jouable 100 % en extérieur sans appli ni réseau."
      ],
      "whoIsItFor": "Pour les familles et groupes souhaitant jouer à la fois à Rome Enfants et à Rome 1676 Adultes.",
      "metaDescriptionSuggestion": "Pack Rome (19,95 €, -4,95 €) : Rome Enfants (6–8 ou 9–12 ans) + Rome 1676 Adultes (16+). 24 étapes, 6 langues, 6 PDF hors ligne."
    },
    "de": {
      "missionHook": "Holen Sie das Beste aus Ihrer Rom-Reise heraus mit beiden kompletten Stadtspielen in einem Vorteilspaket. Wählen Sie Ihre Sprache und die Kinder-Altersstufe (6–8 oder 9–12 Jahre) und erhalten Sie sofort 6 spielfertige Offline-PDFs: alle 3 Formate von Rom Kinder plus alle 3 Formate von Rom 1676 — Das Passetto-Protokoll.",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe & Pantheon (Kinder)",
          "note": "Start und Höhepunkte der Steinparade über 12 familienfreundliche Stationen (2,8 km)."
        },
        {
          "name": "Piazza Navona (Kinder-Finale)",
          "note": "Roms berühmte Brunnen und steinerne Tiere für die Ausgaben 6–8 und 9–12 Jahre."
        },
        {
          "name": "Passetto di Borgo & Engelsburg (Erwachsene 1676)",
          "note": "Der geheime päpstliche Fluchtgang und Berninis Engel zum Auftakt des Thrillers (12 Stationen, 3,4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palazzo Farnese & Tiberinsel (Erwachsene 1676)",
          "note": "Diplomatische Intrigen, gefälschte Akten und drei Final-Schlösser am Ponte Fabricio."
        }
      ],
      "whatToExpect": [
        "2 komplette Rom-Stadtspiele für 19,95 € (4,95 € sparen gegenüber 24,90 € einzeln).",
        "Wähle deine Spielsprache (NL, EN, FR, DE, ES, IT) und Kinder-Altersstufe (6–8 oder 9–12 Jahre).",
        "Sofort-Download von 6 Offline-PDFs: Smartphone 9:16, A4 Farbe und A4 Ink-Saver für jedes Spiel.",
        "0 € verpflichtende Eintritte — 100 % draußen spielbar ohne App oder Internet."
      ],
      "whoIsItFor": "Für Familien und Gruppen, die sowohl Rom Kinder als auch Rom 1676 Erwachsene erleben möchten.",
      "metaDescriptionSuggestion": "Rom-Paket (19,95 €, 4,95 € sparen): Rom Kinder (6–8 oder 9–12) + Rom 1676 Erwachsene (16+). 24 Stationen, 6 Sprachen, 6 Offline-PDFs."
    },
    "es": {
      "missionHook": "Aprovecha al máximo tu viaje a Roma con los dos juegos urbanos completos en un solo pack ahorro. Elige tu idioma y la edición infantil (6–8 o 9–12 años) y recibe al instante 6 PDF sin conexión listos para jugar: los 3 formatos de Roma Niños y los 3 formatos de Roma 1676 — El Protocolo del Passetto.",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe y Panteón (Niños)",
          "note": "Inicio y momentos clave de El Desfile de Piedra en 12 paradas familiares (2,8 km)."
        },
        {
          "name": "Piazza Navona (Final Niños)",
          "note": "Fuentes famosas y animales de piedra de Roma para las ediciones de 6–8 y 9–12 años."
        },
        {
          "name": "Passetto di Borgo y Castel Sant’Angelo (Adultos 1676)",
          "note": "El pasadizo secreto papal y los ángeles de Bernini al inicio del thriller histórico (12 paradas, 3,4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palazzo Farnese e Isla Tiberina (Adultos 1676)",
          "note": "Intrigas diplomáticas, documentos falsos y tres cierres finales en Ponte Fabricio."
        }
      ],
      "whatToExpect": [
        "2 juegos urbanos completos de Roma por 19,95 € (ahorra 4,95 € frente a 24,90 €).",
        "Elige tu idioma (NL, EN, FR, DE, ES, IT) y la edición infantil (6–8 o 9–12 años).",
        "Descarga inmediata de 6 PDF sin conexión: Smartphone 9:16, A4 Color y A4 Ahorro de tinta.",
        "0 € en entradas obligatorias — 100 % jugable en la calle sin app ni datos."
      ],
      "whoIsItFor": "Para familias y grupos que quieren disfrutar tanto de Roma Niños como de Roma 1676 Adultos.",
      "metaDescriptionSuggestion": "Pack Roma (19,95 €, ahorra 4,95 €): Roma Niños (6–8 o 9–12) + Roma 1676 Adultos (16+). 24 paradas, 6 idiomas, 6 PDF sin conexión."
    },
    "it": {
      "missionHook": "Vivi al meglio il tuo viaggio a Roma con entrambi i giochi urbani completi in un unico pacchetto conveniente. Scegli la lingua e la fascia d'età Bambini (6–8 o 9–12 anni) e ricevi subito 6 PDF offline pronti da giocare: tutti e 3 i formati di Roma Bambini e tutti e 3 i formati di Roma 1676 — Il Protocollo del Passetto.",
      "whatYouWillSee": [
        {
          "name": "Fontana delle Tartarughe e Pantheon (Bambini)",
          "note": "Partenza e tappe chiave de La Parata di Pietra lungo 12 tappe per famiglie (2,8 km)."
        },
        {
          "name": "Piazza Navona (Finale Bambini)",
          "note": "Celebri fontane e animali di pietra di Roma per le edizioni 6–8 e 9–12 anni."
        },
        {
          "name": "Passetto di Borgo e Castel Sant’Angelo (Adulti 1676)",
          "note": "Il passaggio segreto papale e gli angeli del Bernini all’inizio del thriller storico (12 tappe, 3,4 km)."
        },
        {
          "name": "Campo de’ Fiori, Palazzo Farnese e Isola Tiberina (Adulti 1676)",
          "note": "Intrighi diplomatici, atti falsificati e tre sigilli finali a Ponte Fabricio."
        }
      ],
      "whatToExpect": [
        "2 giochi urbani completi di Roma a 19,95 € (risparmi 4,95 € rispetto a 24,90 €).",
        "Scegli la lingua (NL, EN, FR, DE, ES, IT) e la fascia d’età Bambini (6–8 o 9–12 anni).",
        "Download immediato di 6 PDF offline: Smartphone 9:16, A4 Colore e A4 Risparmio inchiostro.",
        "0 € di biglietti obbligatori — 100 % giocabile all’aperto senza app né rete."
      ],
      "whoIsItFor": "Per famiglie e gruppi che vogliono vivere sia Roma Bambini che Roma 1676 Adulti nello stesso viaggio.",
      "metaDescriptionSuggestion": "Pacchetto Roma (19,95 €, -4,95 €): Roma Bambini (6–8 o 9–12) + Roma 1676 Adulti (16+). 24 tappe, 6 lingue, 6 PDF offline."
    }
  },
  "barcelona-kids": {
    "nl": {
      "missionHook": "Krak-krak! Iets kleins en glanzends klettert over de stoep: Tessa, een klein draakje van gebroken tegeltjes, turkoois, kobaltblauw en goud, met een gele buik die rinkelt als ze lacht. Vannacht joeg een wilde zeewind door de oude stad en blies haar Zonnemozaïek uit elkaar, het beeld dat ze al honderd jaar bewaakt. Zeven stukjes vlogen weg naar zeven bijzondere plekken, en de wind maakte van elk stukje een dubbelganger die er net op lijkt. Help Tessa de echte stukjes terug te vinden, van het Palau de la Música Catalana tot de Plaça Reial.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "Het schitterende concertgebouw waar de zoektocht van Tessa begint."
        },
        {
          "name": "Plaça Nova",
          "note": "De oude Romeinse poort en de letters van Bàrcino."
        },
        {
          "name": "Carrer del Bisbe",
          "note": "Het gotische straatje met het medaillon van Sant Jordi."
        },
        {
          "name": "La Rambla",
          "note": "Het mozaïek van Miró in het plaveisel en de draak op Casa Bruno Cuadros."
        },
        {
          "name": "Palau Güell",
          "note": "Het paleis van Gaudí met zijn beroemde ijzeren hekken."
        },
        {
          "name": "Plaça Reial",
          "note": "Het plein met de lantaarnpalen van Gaudí, waar het mozaïek weer compleet wordt."
        }
      ],
      "whatToExpect": [
        "Wandel langs 7 haltes over ongeveer 1,6 km door de oude stad.",
        "Twee leeftijdssporen volgen dezelfde route: Kleine Ontdekkers tellen, zoeken en tekenen, terwijl Jonge Avonturiers afleiden, rekenen en schetsen.",
        "Bij elke halte kijk je goed naar de echte stad, en je antwoord levert een merkteken op.",
        "Op het Tegelblad is het stukje met jouw merkteken dat van Tessa; kleur het in op de juiste plek van het Mozaïekblad.",
        "Reken op 1,5 tot 2,5 uur met pauzes; alles is buiten en gratis. Op het einde verschijnt er een verborgen beeld in het mozaïek."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, zeker voor kinderen die dol zijn op kleuren, mozaïeken en draken.",
      "metaDescriptionSuggestion": "Speurtocht in Barcelona voor kinderen van 6 tot 12: help tegeldrake Tessa de zeven stukjes van haar Zonnemozaïek terugvinden, tot aan de Plaça Reial."
    },
    "en": {
      "missionHook": "Crac-crac! Something small and shiny clatters along the pavement: Tessa, a little dragon made of broken tiles, turquoise, cobalt and gold, with a yellow belly that clinks when she laughs. Last night a wild wind from the sea swept through the old town and scattered her Sun Mosaic, the picture she has guarded for a hundred years. Seven pieces flew away to seven special places, and the wind made a look-alike twin of every piece. Help Tessa find the real pieces, from the Palau de la Música Catalana to Plaça Reial.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "The dazzling concert hall where Tessa's hunt begins."
        },
        {
          "name": "Plaça Nova",
          "note": "The old Roman gate and the Bàrcino letters."
        },
        {
          "name": "Carrer del Bisbe",
          "note": "The Gothic lane with the Sant Jordi medallion."
        },
        {
          "name": "La Rambla",
          "note": "The Miró mosaic in the pavement and the dragon on Casa Bruno Cuadros."
        },
        {
          "name": "Palau Güell",
          "note": "Gaudí's palace with its famous iron gates."
        },
        {
          "name": "Plaça Reial",
          "note": "The square with Gaudí's lampposts, where the mosaic comes together."
        }
      ],
      "whatToExpect": [
        "Walk 7 stops over about 1.6 km through the old town.",
        "Two age tracks share the route: Little Explorers count, spot and draw, while Junior Adventurers deduce, calculate and sketch.",
        "At every stop you look closely at the real city, and your answer gives a mark.",
        "On the Tile Tray, the piece showing your mark is Tessa's; colour it into the Mosaic Sheet.",
        "Allow 1.5 to 2.5 hours with breaks; everything is outdoors and free. At the end, a hidden picture appears in the mosaic."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, especially kids who love colours, mosaics and dragons.",
      "metaDescriptionSuggestion": "Barcelona treasure hunt for kids aged 6–12: help the tile dragon Tessa find the seven pieces of her Sun Mosaic, from Palau de la Música to Plaça Reial."
    },
    "fr": {
      "missionHook": "Crac-crac ! Quelque chose de petit et de brillant cliquette sur le trottoir : Tessa, un petit dragon fait de carreaux cassés, turquoise, bleu cobalt et or, avec un ventre jaune qui tinte quand elle rit. La nuit dernière, un vent sauvage venu de la mer a balayé la vieille ville et dispersé sa Mosaïque du Soleil, l'image qu'elle garde depuis cent ans. Sept morceaux se sont envolés vers sept endroits spéciaux, et le vent a fabriqué un sosie de chaque morceau. Aidez Tessa à retrouver les vrais morceaux, du Palau de la Música Catalana à la plaça Reial.",
      "whatYouWillSee": [
        {
          "name": "Le Palau de la Música Catalana",
          "note": "La salle de concert éblouissante où commence la quête de Tessa."
        },
        {
          "name": "La plaça Nova",
          "note": "L'ancienne porte romaine et les lettres de Bàrcino."
        },
        {
          "name": "Le carrer del Bisbe",
          "note": "La ruelle gothique avec le médaillon de Sant Jordi."
        },
        {
          "name": "La Rambla",
          "note": "La mosaïque de Miró dans le pavement et le dragon de la Casa Bruno Cuadros."
        },
        {
          "name": "Le Palau Güell",
          "note": "Le palais de Gaudí et ses célèbres grilles en fer."
        },
        {
          "name": "La plaça Reial",
          "note": "La place aux lampadaires de Gaudí, où la mosaïque se reconstitue."
        }
      ],
      "whatToExpect": [
        "Parcourez 7 étapes sur environ 1,6 km à travers la vieille ville.",
        "Deux niveaux d'âge suivent le même parcours : les Petits Explorateurs comptent, repèrent et dessinent, tandis que les Jeunes Aventuriers déduisent, calculent et esquissent.",
        "À chaque étape, observez la vraie ville, et votre réponse vous donne une marque.",
        "Sur le plateau des carreaux, le morceau qui porte votre marque est celui de Tessa ; coloriez-le à sa place sur la feuille de mosaïque.",
        "Comptez 1 h 30 à 2 h 30 avec les pauses ; tout est en extérieur et gratuit. À la fin, une image cachée apparaît dans la mosaïque."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, surtout les enfants qui adorent les couleurs, les mosaïques et les dragons.",
      "metaDescriptionSuggestion": "Chasse au trésor à Barcelone pour enfants de 6 à 12 ans : aidez le dragon Tessa à retrouver les sept morceaux de sa Mosaïque du Soleil, en ville."
    },
    "de": {
      "missionHook": "Klack-klack! Etwas Kleines und Glänzendes klappert über den Gehweg: Tessa, ein kleiner Drache aus zerbrochenen Fliesen, türkis, kobaltblau und gold, mit einem gelben Bauch, der klirrt, wenn sie lacht. Letzte Nacht fegte ein wilder Wind vom Meer durch die Altstadt und zerstreute ihr Sonnenmosaik, das Bild, das sie seit hundert Jahren bewacht. Sieben Teile flogen zu sieben besonderen Orten, und der Wind machte von jedem Teil einen täuschend ähnlichen Zwilling. Helft Tessa, die echten Teile zu finden, vom Palau de la Música Catalana bis zur Plaça Reial.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "Der funkelnde Konzertsaal, wo Tessas Suche beginnt."
        },
        {
          "name": "Plaça Nova",
          "note": "Das alte römische Tor und die Bàrcino-Buchstaben."
        },
        {
          "name": "Carrer del Bisbe",
          "note": "Die gotische Gasse mit dem Medaillon des heiligen Georg."
        },
        {
          "name": "La Rambla",
          "note": "Das Miró-Mosaik im Pflaster und der Drache am Casa Bruno Cuadros."
        },
        {
          "name": "Palau Güell",
          "note": "Gaudís Palast mit seinen berühmten schmiedeeisernen Toren."
        },
        {
          "name": "Plaça Reial",
          "note": "Der Platz mit Gaudís Laternen, wo das Mosaik zusammenkommt."
        }
      ],
      "whatToExpect": [
        "Geht 7 Stationen über etwa 1,6 km durch die Altstadt.",
        "Zwei Altersstufen teilen sich die Route: Kleine Entdecker zählen, entdecken und zeichnen, Junior-Abenteurer schlussfolgern, rechnen und skizzieren.",
        "An jeder Station schaut ihr euch die echte Stadt genau an, und eure Antwort ergibt ein Zeichen.",
        "Auf dem Fliesentablett ist das Teil mit eurem Zeichen Tessas Teil; malt es auf dem Mosaikblatt aus.",
        "Plant 1,5 bis 2,5 Stunden mit Pausen ein; alles ist draußen und kostenlos. Am Ende erscheint ein verborgenes Bild im Mosaik."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, besonders für Kinder, die Farben, Mosaike und Drachen mögen.",
      "metaDescriptionSuggestion": "Schatzsuche in Barcelona für Kinder von 6 bis 12: Helft dem Fliesendrachen Tessa, die sieben Teile ihres Sonnenmosaiks zu finden, bis zur Plaça Reial."
    }
  },
  "barcelona-adult": {
    "nl": {
      "missionHook": "Vanavond om half acht veilt het veilinghuis Subhastes Mirall Lot 47: een ontwerp in potlood en inkt voor een zeshoekige vloertegel, toegeschreven aan Antoni Gaudí, rond 1906. Núria Pi heeft geen oog dichtgedaan. Zij bezit het notitieboek van haar overgrootmoeder Aurora Pi, een tekenares die tussen 1905 en 1911 in de architectenateliers van de Eixample werkte en wier naam op geen enkel gebouw staat. Núria is ervan overtuigd dat Lot 47 het werk van Aurora is. Wandel langs de negen huizen die Aurora schetste, vergelijk ze met de echte gevels, en vertel Núria wie Lot 47 tekende.",
      "whatYouWillSee": [
        {
          "name": "Casa Calvet",
          "note": "Het huis van de verzamelaar aan Carrer de Casp, waar de route begint."
        },
        {
          "name": "Passeig de Gràcia",
          "note": "De banklantaarns van Pere Falqués langs de grote laan van Barcelona."
        },
        {
          "name": "Casa Lleó i Morera en Casa Amatller",
          "note": "Leeuwen en moerbeibomen, en het chocoladepaleis."
        },
        {
          "name": "Casa Batlló en Casa Milà",
          "note": "De drakenrug en de stenen golf van La Pedrera."
        },
        {
          "name": "Casa de les Punxes",
          "note": "Het huis met de punten aan de Avinguda Diagonal."
        },
        {
          "name": "Casa Fuster en Casa Vicens",
          "note": "Het witte paleis en het kleurrijke zomerhuis van Gaudí in Gràcia."
        }
      ],
      "whatToExpect": [
        "Wandel langs 9 haltes over ongeveer 3,4 km, van Casa Calvet via de Passeig de Gràcia naar Gràcia.",
        "Bij elke halte vergelijk je de schetsen van Aurora met de echte gevels en beantwoord je één vraag.",
        "De schetsen van Aurora zijn niet altijd getrouw, dus noteer de verschillen.",
        "Drie losse stroken calqueerpapier verbergen iets wat je op het Overlay-blad weer samenlegt.",
        "Reken op 2 tot 3 uur met pauzes, in je eigen tempo. Hints, oplossingen en een plan B met foto zijn voor elke halte inbegrepen."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van architectuur, kunst en een goed mysterie.",
      "metaDescriptionSuggestion": "Detectivezaak in Barcelona voor 16+: vergelijk de schetsen van een vergeten tekenares met 9 echte gevels, van Casa Calvet tot Casa Vicens, vóór de veiling."
    },
    "en": {
      "missionHook": "Tonight at half past seven, the auction house Subhastes Mirall will sell Lot 47: a pencil-and-ink design for a hexagonal floor tile, attributed to Antoni Gaudí, about 1906. Núria Pi has not slept. She owns the notebook of her great-grandmother Aurora Pi, a draughtswoman who worked in the architects' studios of the Eixample and whose name appears on no building. Núria is convinced Lot 47 is Aurora's work. Walk the nine houses Aurora sketched, compare them with the real facades, and tell Núria who drew Lot 47.",
      "whatYouWillSee": [
        {
          "name": "Casa Calvet",
          "note": "The collector's house on Carrer de Casp, where the route starts."
        },
        {
          "name": "Passeig de Gràcia",
          "note": "The bench-lamps by Pere Falqués along Barcelona's grand avenue."
        },
        {
          "name": "Casa Lleó i Morera and Casa Amatller",
          "note": "Lions and mulberries, and the chocolate palace."
        },
        {
          "name": "Casa Batlló and Casa Milà",
          "note": "The dragon's back and the stone wave of La Pedrera."
        },
        {
          "name": "Casa de les Punxes",
          "note": "The house of spikes on Avinguda Diagonal."
        },
        {
          "name": "Casa Fuster and Casa Vicens",
          "note": "The white palace and Gaudí's colourful summer house in Gràcia."
        }
      ],
      "whatToExpect": [
        "Walk 9 stops over about 3.4 km, from Casa Calvet along Passeig de Gràcia into Gràcia.",
        "At each stop you compare Aurora's sketches with the real facades and answer one question.",
        "Aurora's sketches are not always faithful, so note the differences.",
        "Three loose strips of tracing paper hide something you rebuild on the Overlay Sheet.",
        "Allow 2–3 hours with breaks, at your own pace. Hints and solutions and a Plan B photo card are included for every stop."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who love architecture, art and a good mystery.",
      "metaDescriptionSuggestion": "Barcelona detective game for ages 16+: compare a forgotten draughtswoman's sketches with 9 real facades, from Casa Calvet to Casa Vicens, before auction."
    },
    "fr": {
      "missionHook": "Ce soir à sept heures et demie, la maison de ventes Subhastes Mirall vendra le lot 47 : un dessin au crayon et à l'encre d'un carrelage hexagonal, « attribué à Antoni Gaudí, vers 1906 ». Núria Pi n'a pas fermé l'œil. Elle possède le carnet de son arrière-grand-mère Aurora Pi, une dessinatrice qui a travaillé dans les ateliers d'architectes de l'Eixample entre 1905 et 1911 et dont le nom ne figure sur aucun bâtiment. Núria est convaincue que le lot 47 est l'œuvre d'Aurora. Parcourez les neuf maisons qu'Aurora a dessinées, comparez-les aux vraies façades, et dites à Núria qui a dessiné le lot 47.",
      "whatYouWillSee": [
        {
          "name": "La Casa Calvet",
          "note": "La maison du collectionneur, carrer de Casp, où commence le parcours."
        },
        {
          "name": "Le passeig de Gràcia",
          "note": "Les lampadaires-bancs de Pere Falqués le long de la grande avenue de Barcelone."
        },
        {
          "name": "La Casa Lleó i Morera et la Casa Amatller",
          "note": "Des lions et des mûriers, et le palais du chocolat."
        },
        {
          "name": "La Casa Batlló et la Casa Milà",
          "note": "Le dos du dragon et la vague de pierre de La Pedrera."
        },
        {
          "name": "La Casa de les Punxes",
          "note": "La maison aux pointes sur l'avinguda Diagonal."
        },
        {
          "name": "La Casa Fuster et la Casa Vicens",
          "note": "Le palais blanc et la maison d'été colorée de Gaudí à Gràcia."
        }
      ],
      "whatToExpect": [
        "Parcourez 9 étapes sur environ 3,4 km, de la Casa Calvet le long du passeig de Gràcia jusqu'à Gràcia.",
        "À chaque étape, comparez les croquis d'Aurora avec les vraies façades et répondez à une question.",
        "Les croquis d'Aurora ne sont pas toujours fidèles, alors notez les différences.",
        "Trois bandes de papier calque cachent quelque chose que vous reconstituez sur la feuille de superposition.",
        "Comptez 2 à 3 heures avec les pauses, à votre rythme. Des indices, des solutions et une carte plan B avec photo sont inclus pour chaque étape."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment l'architecture, l'art et les bons mystères.",
      "metaDescriptionSuggestion": "Enquête à Barcelone dès 16 ans : comparez les croquis d'une dessinatrice oubliée à 9 vraies façades, de la Casa Calvet à la Casa Vicens, avant la vente."
    },
    "de": {
      "missionHook": "Heute Abend um halb acht versteigert das Auktionshaus Subhastes Mirall Los 47: einen Entwurf in Bleistift und Tusche für eine sechseckige Bodenfliese, Antoni Gaudí zugeschrieben, um 1906. Núria Pi hat nicht geschlafen. Sie besitzt das Notizbuch ihrer Urgroßmutter Aurora Pi, einer Zeichnerin, die in den Architektenateliers des Eixample arbeitete und deren Name auf keinem Gebäude steht. Núria ist überzeugt, dass Los 47 Auroras Werk ist. Geht die neun Häuser ab, die Aurora skizzierte, vergleicht sie mit den echten Fassaden und sagt Núria, wer Los 47 gezeichnet hat.",
      "whatYouWillSee": [
        {
          "name": "Casa Calvet",
          "note": "Das Haus des Sammlers an der Carrer de Casp, wo die Route beginnt."
        },
        {
          "name": "Passeig de Gràcia",
          "note": "Die Banklaternen von Pere Falqués entlang Barcelonas großer Allee."
        },
        {
          "name": "Casa Lleó i Morera und Casa Amatller",
          "note": "Löwen und Maulbeeren, und der Schokoladenpalast."
        },
        {
          "name": "Casa Batlló und Casa Milà",
          "note": "Der Drachenrücken und die steinerne Welle von La Pedrera."
        },
        {
          "name": "Casa de les Punxes",
          "note": "Das Haus der Spitzen an der Avinguda Diagonal."
        },
        {
          "name": "Casa Fuster und Casa Vicens",
          "note": "Der weiße Palast und Gaudís farbenfrohes Sommerhaus in Gràcia."
        }
      ],
      "whatToExpect": [
        "Geht 9 Stationen über etwa 3,4 km, von der Casa Calvet über den Passeig de Gràcia bis nach Gràcia.",
        "An jeder Station vergleicht ihr Auroras Skizzen mit den echten Fassaden und beantwortet eine Frage.",
        "Auroras Skizzen sind nicht immer originalgetreu, also notiert die Unterschiede.",
        "Drei lose Pauspapierstreifen verbergen etwas, das ihr auf dem Overlay-Blatt zusammensetzt.",
        "Plant 2 bis 3 Stunden mit Pausen ein, in eurem eigenen Tempo. Hinweise und Lösungen sowie eine Plan-B-Fotokarte sind für jede Station enthalten."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Architektur, Kunst und ein gutes Rätsel mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Barcelona ab 16: Vergleicht die Skizzen einer vergessenen Zeichnerin mit 9 echten Fassaden, von der Casa Calvet zur Casa Vicens."
    }
  },
  "barcelona-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Barcelona. In Tessa and the Lost Mosaic zoekt een klein draakje van gebroken tegeltjes de zeven stukjes van haar Zonnemozaïek, uit elkaar geblazen door een wilde zeewind. In The Architect's Secret komt vanavond een tegelontwerp onder de hamer dat aan Gaudí wordt toegeschreven, en het notitieboek van een vergeten tekenares vertelt misschien een ander verhaal. Kinderen jagen op mozaïekstukjes door de oude stad, terwijl detectives schetsen vergelijken met de grote gevels van de Passeig de Gràcia.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "Het schitterende concertgebouw waar de zoektocht van Tessa begint."
        },
        {
          "name": "Plaça Nova en Carrer del Bisbe",
          "note": "Romeinse letters en het medaillon van Sant Jordi in de Gotische Wijk."
        },
        {
          "name": "La Rambla en Plaça Reial",
          "note": "Het mozaïek van Miró, de draak van Casa Bruno Cuadros en de lantaarnpalen van Gaudí."
        },
        {
          "name": "Casa Calvet en Passeig de Gràcia",
          "note": "De start van de detectiveroute en de banklantaarns."
        },
        {
          "name": "Casa Batlló en Casa Milà",
          "note": "De drakenrug en de stenen golf van La Pedrera."
        },
        {
          "name": "Casa de les Punxes en Casa Vicens",
          "note": "Het huis met de punten en het zomerhuis van Gaudí in Gràcia."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 7 haltes voor de kinderen en 9 haltes voor de volwassenen.",
        "De kinderroute is ongeveer 1,6 km en duurt 1,5 tot 2,5 uur; de route voor volwassenen is ongeveer 3,4 km en duurt 2 tot 3 uur.",
        "Kinderen zoeken de echte mozaïekstukjes, met twee leeftijdssporen op dezelfde route.",
        "Detectives vergelijken de schetsen van een tekenares met echte gevels en leggen stroken calqueerpapier samen.",
        "Hints, oplossingen en plan B-opties zijn inbegrepen. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 helpen Tessa met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar het kunstmysterie oplossen.",
      "metaDescriptionSuggestion": "Bundel Barcelona: een mozaïekspeurtocht voor kinderen van 6 tot 12 in de oude stad en een architectuurmysterie voor 16+ langs de Passeig de Gràcia."
    },
    "en": {
      "missionHook": "Two adventures in Barcelona. In Tessa and the Lost Mosaic, a little dragon made of broken tiles searches for the seven pieces of her Sun Mosaic, scattered by a wild wind from the sea. In The Architect's Secret, a tile design attributed to Gaudí goes under the hammer tonight, and the notebook of a forgotten draughtswoman may tell a different story. Children hunt mosaic pieces through the old town, while detectives compare sketches with the great facades of Passeig de Gràcia.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "The dazzling concert hall where Tessa's hunt begins."
        },
        {
          "name": "Plaça Nova and Carrer del Bisbe",
          "note": "Roman letters and the Sant Jordi medallion in the Gothic Quarter."
        },
        {
          "name": "La Rambla and Plaça Reial",
          "note": "The Miró mosaic, the Casa Bruno Cuadros dragon and Gaudí's lampposts."
        },
        {
          "name": "Casa Calvet and Passeig de Gràcia",
          "note": "The start of the detective route and the bench-lamps."
        },
        {
          "name": "Casa Batlló and Casa Milà",
          "note": "The dragon's back and the stone wave of La Pedrera."
        },
        {
          "name": "Casa de les Punxes and Casa Vicens",
          "note": "The house of spikes and Gaudí's summer house in Gràcia."
        }
      ],
      "whatToExpect": [
        "Two complete games: 7 stops for the kids and 9 stops for the adults.",
        "The kids' route is about 1.6 km and takes 1.5 to 2.5 hours; the adult route is about 3.4 km and takes 2–3 hours.",
        "Children find the real mosaic pieces with two age tracks on the same route.",
        "Detectives compare a draughtswoman's sketches with real facades and rebuild tracing-paper strips.",
        "Hints, solutions and Plan B options are included. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 help Tessa with a grown-up, while teens and adults aged 16+ solve the art mystery.",
      "metaDescriptionSuggestion": "Barcelona bundle: a mosaic treasure hunt for kids aged 6–12 in the old town and an architecture mystery for ages 16+ along Passeig de Gràcia. Two walks."
    },
    "fr": {
      "missionHook": "Deux aventures à Barcelone. Dans Tessa and the Lost Mosaic, un petit dragon fait de carreaux cassés cherche les sept morceaux de sa Mosaïque du Soleil, dispersés par un vent sauvage venu de la mer. Dans The Architect's Secret, un dessin de carrelage attribué à Gaudí passe ce soir sous le marteau, et le carnet d'une dessinatrice oubliée raconte peut-être une autre histoire. Les enfants chassent les morceaux de mosaïque dans la vieille ville, tandis que les détectives comparent des croquis aux grandes façades du passeig de Gràcia.",
      "whatYouWillSee": [
        {
          "name": "Le Palau de la Música Catalana",
          "note": "La salle de concert éblouissante où commence la quête de Tessa."
        },
        {
          "name": "La plaça Nova et le carrer del Bisbe",
          "note": "Des lettres romaines et le médaillon de Sant Jordi dans le quartier gothique."
        },
        {
          "name": "La Rambla et la plaça Reial",
          "note": "La mosaïque de Miró, le dragon de la Casa Bruno Cuadros et les lampadaires de Gaudí."
        },
        {
          "name": "La Casa Calvet et le passeig de Gràcia",
          "note": "Le départ du parcours de l'enquête et les lampadaires-bancs."
        },
        {
          "name": "La Casa Batlló et la Casa Milà",
          "note": "Le dos du dragon et la vague de pierre de La Pedrera."
        },
        {
          "name": "La Casa de les Punxes et la Casa Vicens",
          "note": "La maison aux pointes et la maison d'été de Gaudí à Gràcia."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 7 étapes pour les enfants et 9 étapes pour les adultes.",
        "Le parcours enfants fait environ 1,6 km et dure 1 h 30 à 2 h 30 ; le parcours adultes fait environ 3,4 km et dure 2 à 3 heures.",
        "Les enfants retrouvent les vrais morceaux de mosaïque, avec deux niveaux d'âge sur le même parcours.",
        "Les détectives comparent les croquis d'une dessinatrice aux vraies façades et reconstituent des bandes de papier calque.",
        "Des indices, des solutions et des options plan B sont inclus. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans aident Tessa avec un adulte, tandis que les ados et adultes dès 16 ans résolvent le mystère artistique.",
      "metaDescriptionSuggestion": "Pack Barcelone : une chasse au trésor de mosaïque pour enfants de 6 à 12 ans dans la vieille ville et un mystère d'architecture dès 16 ans, à pied."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Barcelona. In Tessa and the Lost Mosaic sucht ein kleiner Drache aus zerbrochenen Fliesen die sieben Teile ihres Sonnenmosaiks, die ein wilder Wind vom Meer zerstreut hat. In The Architect's Secret kommt heute Abend ein Fliesenentwurf unter den Hammer, der Gaudí zugeschrieben wird, und das Notizbuch einer vergessenen Zeichnerin könnte eine andere Geschichte erzählen. Kinder jagen Mosaikteile durch die Altstadt, während Detektive Skizzen mit den großen Fassaden des Passeig de Gràcia vergleichen.",
      "whatYouWillSee": [
        {
          "name": "Palau de la Música Catalana",
          "note": "Der funkelnde Konzertsaal, wo Tessas Suche beginnt."
        },
        {
          "name": "Plaça Nova und Carrer del Bisbe",
          "note": "Römische Buchstaben und das Medaillon des heiligen Georg im Gotischen Viertel."
        },
        {
          "name": "La Rambla und Plaça Reial",
          "note": "Das Miró-Mosaik, der Drache am Casa Bruno Cuadros und Gaudís Laternen."
        },
        {
          "name": "Casa Calvet und Passeig de Gràcia",
          "note": "Der Start der Detektivroute und die Banklaternen."
        },
        {
          "name": "Casa Batlló und Casa Milà",
          "note": "Der Drachenrücken und die steinerne Welle von La Pedrera."
        },
        {
          "name": "Casa de les Punxes und Casa Vicens",
          "note": "Das Haus der Spitzen und Gaudís Sommerhaus in Gràcia."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 7 Stationen für die Kinder und 9 Stationen für die Erwachsenen.",
        "Die Kinderroute ist etwa 1,6 km lang und dauert 1,5 bis 2,5 Stunden; die Route für Erwachsene ist etwa 3,4 km lang und dauert 2 bis 3 Stunden.",
        "Kinder finden die echten Mosaikteile, mit zwei Altersstufen auf derselben Route.",
        "Detektive vergleichen die Skizzen einer Zeichnerin mit echten Fassaden und setzen Pauspapierstreifen zusammen.",
        "Hinweise, Lösungen und Plan-B-Optionen sind enthalten. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 helfen Tessa mit einem Erwachsenen, während Teenager und Erwachsene ab 16 das Kunsträtsel lösen.",
      "metaDescriptionSuggestion": "Barcelona-Paket: eine Mosaik-Schatzsuche für Kinder von 6 bis 12 in der Altstadt und ein Architekturrätsel ab 16 entlang des Passeig de Gràcia. Zwei Wege."
    }
  },
  "venice-kids": {
    "nl": {
      "missionHook": "Psst! Hier beneden, naast de waterput! Een klein gouden leeuwtje met donzige vleugels gluurt naar je. Hij is Zeno, een gevleugeld leeuwenwelpje, en vannacht is het zijn allereerste wachtbeurt. Morgenavond houden de maskers van Venetië hun Geheime Carnavalsfeest, maar het mooiste masker van allemaal is verdwenen uit het atelier van Nonna Ottavia. Het enige wat Zeno heeft, is de Magische Eilandenkaart van Nonna. Bij elke halte vertelt jouw antwoord hem welke brug hij moet oversteken. En blijf alsjeblieft dicht bij hem… hij is een leeuw, maar zwemmen kan hij echt niet goed.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "Een stil pleintje in Cannaregio waar Zeno's eerste wacht begint."
        },
        {
          "name": "Campo dei Mori",
          "note": "Het plein van de Moren, met het standbeeld van Sior Rioba."
        },
        {
          "name": "Ponte Chiodo",
          "note": "Een brug over de Rio di San Felice."
        },
        {
          "name": "Campo Santi Apostoli",
          "note": "Een levendig plein onderweg door de stad."
        },
        {
          "name": "Corte Seconda del Milion",
          "note": "Een klein binnenhof dat verbonden is met het verhaal van Marco Polo."
        },
        {
          "name": "Campo Santi Giovanni e Paolo en Santa Maria Formosa",
          "note": "Een statig plein, de boog van de Calle del Paradiso en het gezicht op de klokkentoren."
        }
      ],
      "whatToExpect": [
        "Wandel langs 8 haltes over ongeveer 2,1 km door Cannaregio en Castello.",
        "Twee leeftijdssporen volgen dezelfde route: Kleine Ontdekkers kiezen het juiste prentje, terwijl Jonge Avonturiers tellen, lezen en nadenken.",
        "Elk antwoord wordt een zet op de Magische Eilandenkaart, over één brug.",
        "Eindigt een zet in een kanaal zonder brug, dan is het splash! Kijk je antwoord nog eens na.",
        "Reken op 1,5 tot 2,5 uur met pauzes; alles is buiten en gratis. Op het einde zoek je het echte carnavalsmasker tussen de maskers."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, die houden van kaarten, bruggen en een vleugje carnavalsmagie.",
      "metaDescriptionSuggestion": "Speurtocht in Venetië voor kinderen van 6 tot 12: help leeuwenwelpje Zeno bruggen oversteken met de Magische Eilandenkaart, tot Santa Maria Formosa."
    },
    "en": {
      "missionHook": "Psst! Down here, next to the well! A small golden lion with fluffy wings is peeping at you. He is Zeno, a winged lion cub, and tonight it is his very first turn on guard. Tomorrow night the masks of Venice hold their Secret Carnival Party, but the most beautiful mask of all has vanished from Nonna Ottavia's workshop. All Zeno has is Nonna's Magic Island Map. At every stop your answer tells him which bridge to cross. And please stay close to him… he is a lion, but he is really not good at swimming.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "A quiet square in Cannaregio where Zeno's first night begins."
        },
        {
          "name": "Campo dei Mori",
          "note": "The square of the Moors, with the statue of Sior Rioba."
        },
        {
          "name": "Ponte Chiodo",
          "note": "A bridge on the Rio di San Felice."
        },
        {
          "name": "Campo Santi Apostoli",
          "note": "A lively square on the way through the city."
        },
        {
          "name": "Corte Seconda del Milion",
          "note": "A small courtyard linked to the story of Marco Polo."
        },
        {
          "name": "Campo Santi Giovanni e Paolo and Santa Maria Formosa",
          "note": "A grand square, the arch of Calle del Paradiso and the bell-tower face."
        }
      ],
      "whatToExpect": [
        "Walk 8 stops over about 2.1 km through Cannaregio and Castello.",
        "Two age tracks share the route: Little Explorers pick the right picture, while Junior Adventurers count, read and think.",
        "Each answer becomes a move on the Magic Island Map, across one bridge.",
        "If a move ends in a canal with no bridge, splash! Check your answer again.",
        "Allow 1.5 to 2.5 hours with breaks; everything is outdoors and free. At the end, find the real Carnival Mask among the masks."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, who enjoy maps, bridges and a touch of carnival magic.",
      "metaDescriptionSuggestion": "Venice treasure hunt for kids aged 6–12: help the winged lion cub Zeno cross bridges with the Magic Island Map, from Madonna dell'Orto to Formosa."
    },
    "fr": {
      "missionHook": "Psst ! Ici, en bas, près du puits ! Un petit lion doré aux ailes duveteuses vous observe. C'est Zeno, un lionceau ailé, et cette nuit, c'est sa toute première garde. Demain soir, les masques de Venise organisent leur Bal secret du carnaval, mais le plus beau masque de tous a disparu de l'atelier de Nonna Ottavia. Tout ce que Zeno possède, c'est la Carte magique des îles de Nonna. À chaque étape, votre réponse lui indique quel pont traverser. Et restez près de lui, s'il vous plaît… c'est un lion, mais il ne nage vraiment pas très bien.",
      "whatYouWillSee": [
        {
          "name": "Le campo della Madonna dell'Orto",
          "note": "Une petite place tranquille de Cannaregio où commence la première garde de Zeno."
        },
        {
          "name": "Le campo dei Mori",
          "note": "La place des Maures, avec la statue de Sior Rioba."
        },
        {
          "name": "Le ponte Chiodo",
          "note": "Un pont sur le rio di San Felice."
        },
        {
          "name": "Le campo Santi Apostoli",
          "note": "Une place animée sur le chemin à travers la ville."
        },
        {
          "name": "La corte Seconda del Milion",
          "note": "Une petite cour liée à l'histoire de Marco Polo."
        },
        {
          "name": "Le campo Santi Giovanni e Paolo et Santa Maria Formosa",
          "note": "Une grande place, l'arche de la calle del Paradiso et le visage du clocher."
        }
      ],
      "whatToExpect": [
        "Parcourez 8 étapes sur environ 2,1 km à travers Cannaregio et Castello.",
        "Deux niveaux d'âge suivent le même parcours : les Petits Explorateurs choisissent la bonne image, tandis que les Jeunes Aventuriers comptent, lisent et réfléchissent.",
        "Chaque réponse devient un déplacement sur la Carte magique des îles, par un seul pont.",
        "Si un déplacement finit dans un canal sans pont, plouf ! Vérifiez votre réponse.",
        "Comptez 1 h 30 à 2 h 30 avec les pauses ; tout est en extérieur et gratuit. À la fin, trouvez le vrai masque de carnaval parmi les masques."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, qui aiment les cartes, les ponts et un brin de magie de carnaval.",
      "metaDescriptionSuggestion": "Chasse au trésor à Venise pour enfants de 6 à 12 ans : aidez le lionceau ailé Zeno à traverser les ponts avec la Carte magique des îles, à Venise."
    },
    "de": {
      "missionHook": "Psst! Hier unten, neben dem Brunnen! Ein kleiner goldener Löwe mit flauschigen Flügeln schaut zu euch herüber. Er ist Zeno, ein geflügeltes Löwenjunges, und heute Nacht ist er zum allerersten Mal auf Wache. Morgen Nacht feiern die Masken Venedigs ihr geheimes Karnevalsfest, aber die schönste Maske von allen ist aus Nonna Ottavias Werkstatt verschwunden. Alles, was Zeno hat, ist Nonnas magische Inselkarte. An jeder Station sagt ihm eure Antwort, welche Brücke er überqueren soll. Und bitte bleibt nah bei ihm … er ist ein Löwe, aber schwimmen kann er wirklich nicht gut.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "Ein stiller Platz in Cannaregio, wo Zenos erste Nacht beginnt."
        },
        {
          "name": "Campo dei Mori",
          "note": "Der Platz der Mauren, mit der Statue des Sior Rioba."
        },
        {
          "name": "Ponte Chiodo",
          "note": "Eine Brücke über den Rio di San Felice."
        },
        {
          "name": "Campo Santi Apostoli",
          "note": "Ein lebendiger Platz auf dem Weg durch die Stadt."
        },
        {
          "name": "Corte Seconda del Milion",
          "note": "Ein kleiner Hof, der mit der Geschichte von Marco Polo verbunden ist."
        },
        {
          "name": "Campo Santi Giovanni e Paolo und Santa Maria Formosa",
          "note": "Ein prächtiger Platz, der Bogen der Calle del Paradiso und das Gesicht am Glockenturm."
        }
      ],
      "whatToExpect": [
        "Geht 8 Stationen über etwa 2,1 km durch Cannaregio und Castello.",
        "Zwei Altersstufen teilen sich die Route: Kleine Entdecker wählen das richtige Bild, Junior-Abenteurer zählen, lesen und denken nach.",
        "Jede Antwort wird zu einem Zug auf der magischen Inselkarte, über eine Brücke.",
        "Endet ein Zug in einem Kanal ohne Brücke, platsch! Prüft eure Antwort noch einmal.",
        "Plant 1,5 bis 2,5 Stunden mit Pausen ein; alles ist draußen und kostenlos. Am Ende findet ihr die echte Karnevalsmaske unter den Masken."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, die Karten, Brücken und ein wenig Karnevalszauber mögen.",
      "metaDescriptionSuggestion": "Schatzsuche in Venedig für Kinder von 6 bis 12: Helft dem geflügelten Löwenjungen Zeno mit der magischen Inselkarte über die Brücken, bis nach Formosa."
    }
  },
  "venice-adult": {
    "nl": {
      "missionHook": "Morgen om elf uur veilt kaartenhandelaar Ettore Brusa de verloren kaart van Morandin, een stadsplan ondertekend door Livia Morandin, een cartografe die in 1796 in Venetië werkte, een jaar voor de Republiek viel. Dit jaar doken nog twee kaarten op die door Livia ondertekend zijn, en de drie kaarten spreken elkaar tegen. Eén ervan is volgens archivaris Irene Scarpa een vervalsing, en één verbergt misschien waarvoor Livia ze echt tekende. Wandel de route, toets elke kaart aan de stad zelf, en vertel Irene welke kaart ze kan vertrouwen.",
      "whatYouWillSee": [
        {
          "name": "Campo San Giacomo di Rialto",
          "note": "Het kleine marktplein aan de voet van de Rialtobrug, met het gehurkte stenen figuur."
        },
        {
          "name": "Campo San Polo en de Frari",
          "note": "Een van de grootste pleinen van Venetië en de grote bakstenen kerk van de Frari."
        },
        {
          "name": "Campo San Rocco",
          "note": "De witte marmeren gevel van de Scuola Grande di San Rocco."
        },
        {
          "name": "Campo Santa Margherita en Ponte dei Pugni",
          "note": "Een levendig plein in Dorsoduro en de brug met de voetafdrukken."
        },
        {
          "name": "Squero di San Trovaso en de Zattere",
          "note": "De oude scheepswerf met haar huis in bergstijl, en de brede kade."
        },
        {
          "name": "Punta della Dogana",
          "note": "Het douanepunt op de punt van Dorsoduro, waar het onderzoek eindigt."
        }
      ],
      "whatToExpect": [
        "Wandel langs 10 haltes over ongeveer 3,2 km, van de Rialto via San Polo en Dorsoduro naar de Punta della Dogana.",
        "Elke halte vraagt één antwoord, een getal, een letter of een woord, dat je in het onderzoekslogboek noteert.",
        "Waar een halte over een kaart gaat, vergelijk je wat elke kaart toont met wat de stad je vertelt.",
        "Sommige antwoorden krijgen pas veel later betekenis, dus houd goede notities bij.",
        "Reken op 2,5 tot 3,5 uur met pauzes; elke brug heeft trappen. Plan B-fotokaarten en hints zijn inbegrepen als er ter plaatse iets verborgen of veranderd is."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van kaarten, geschiedenis en puzzels, en Venetië buiten de drukte willen zien.",
      "metaDescriptionSuggestion": "Detectivezaak in Venetië voor 16+: toets drie rivaliserende kaarten uit 1796 aan de stad, van de Rialto tot Punta della Dogana, en ontrafel het geheim."
    },
    "en": {
      "missionHook": "Tomorrow at eleven, the map dealer Ettore Brusa will auction the lost Morandin map, a city plan signed by Livia Morandin, a cartographer who worked in Venice in 1796, one year before the Republic fell. Two more maps signed by Livia have surfaced this year, and the three maps contradict each other. One of them, the archivist Irene Scarpa believes, is a forgery, and one may hide what Livia really drew it for. Walk the route, check every map against the city itself, and tell Irene which map she can trust.",
      "whatYouWillSee": [
        {
          "name": "Campo San Giacomo di Rialto",
          "note": "The small market square at the foot of the Rialto Bridge, with the crouching stone figure."
        },
        {
          "name": "Campo San Polo and the Frari",
          "note": "One of Venice's largest squares and the great brick church of the Frari."
        },
        {
          "name": "Campo San Rocco",
          "note": "The white marble front of the Scuola Grande di San Rocco."
        },
        {
          "name": "Campo Santa Margherita and Ponte dei Pugni",
          "note": "A lively campo in Dorsoduro and the bridge with the footprints."
        },
        {
          "name": "Squero di San Trovaso and the Zattere",
          "note": "The old boatyard with its mountain-style house, and the wide waterfront."
        },
        {
          "name": "Punta della Dogana",
          "note": "The customs point at the tip of Dorsoduro, where the investigation ends."
        }
      ],
      "whatToExpect": [
        "Walk 10 stops over about 3.2 km, from Rialto through San Polo and Dorsoduro to the Punta della Dogana.",
        "Each stop asks for one answer, a number, a letter or a word, which you write in the Investigation Log.",
        "Wherever a stop touches a map, you check what each map shows against what the city tells you.",
        "Some answers only make sense much later, so keep good notes.",
        "Allow 2½–3½ hours with breaks; every bridge has steps. Plan B photo cards and hints are included if something on site is hidden or changed."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who enjoy maps, history and puzzles, and want to see Venice beyond the crowds.",
      "metaDescriptionSuggestion": "Venice detective game for ages 16+: test three rival 1796 maps against the city, from Rialto to Punta della Dogana, and uncover the cartographer's secret."
    },
    "fr": {
      "missionHook": "Demain à onze heures, le marchand de cartes Ettore Brusa mettra aux enchères la carte perdue de Morandin, un plan de ville signé par Livia Morandin, une cartographe qui travaillait à Venise en 1796, un an avant la chute de la République. Deux autres cartes signées par Livia ont refait surface cette année, et les trois cartes se contredisent. L'une d'elles, selon l'archiviste Irene Scarpa, est un faux, et l'une cache peut-être ce pour quoi Livia l'a vraiment dessinée. Parcourez l'itinéraire, confrontez chaque carte à la ville elle-même, et dites à Irene à quelle carte elle peut se fier.",
      "whatYouWillSee": [
        {
          "name": "Le campo San Giacomo di Rialto",
          "note": "La petite place du marché au pied du pont du Rialto, avec la silhouette de pierre accroupie."
        },
        {
          "name": "Le campo San Polo et les Frari",
          "note": "L'une des plus grandes places de Venise et la grande église de brique des Frari."
        },
        {
          "name": "Le campo San Rocco",
          "note": "La façade de marbre blanc de la Scuola Grande di San Rocco."
        },
        {
          "name": "Le campo Santa Margherita et le ponte dei Pugni",
          "note": "Une place animée de Dorsoduro et le pont aux empreintes de pas."
        },
        {
          "name": "Le squero di San Trovaso et les Zattere",
          "note": "L'ancien chantier naval avec sa maison de style montagnard, et le large quai."
        },
        {
          "name": "La Punta della Dogana",
          "note": "La pointe de la douane à l'extrémité de Dorsoduro, où l'enquête s'achève."
        }
      ],
      "whatToExpect": [
        "Parcourez 10 étapes sur environ 3,2 km, du Rialto à la Punta della Dogana en passant par San Polo et Dorsoduro.",
        "Chaque étape demande une réponse, un nombre, une lettre ou un mot, que vous notez dans le journal d'enquête.",
        "Quand une étape concerne une carte, vous comparez ce que montre chaque carte avec ce que la ville vous apprend.",
        "Certaines réponses ne prennent leur sens que bien plus tard, alors prenez de bonnes notes.",
        "Comptez 2 h 30 à 3 h 30 avec les pauses ; chaque pont a des marches. Des cartes photo plan B et des indices sont inclus si quelque chose est caché ou a changé sur place."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment les cartes, l'histoire et les énigmes, et veulent voir Venise loin de la foule.",
      "metaDescriptionSuggestion": "Enquête à Venise dès 16 ans : confrontez trois cartes rivales de 1796 à la ville, du Rialto à la Punta della Dogana, et percez le secret de la cartographe."
    },
    "de": {
      "missionHook": "Morgen um elf versteigert der Kartenhändler Ettore Brusa die verschollene Morandin-Karte, einen Stadtplan, signiert von Livia Morandin, einer Kartografin, die 1796 in Venedig arbeitete, ein Jahr vor dem Fall der Republik. In diesem Jahr sind zwei weitere von Livia signierte Karten aufgetaucht, und die drei Karten widersprechen einander. Eine davon, glaubt die Archivarin Irene Scarpa, ist eine Fälschung, und eine könnte verbergen, wofür Livia sie wirklich gezeichnet hat. Geht die Route, prüft jede Karte an der Stadt selbst und sagt Irene, welcher Karte sie vertrauen kann.",
      "whatYouWillSee": [
        {
          "name": "Campo San Giacomo di Rialto",
          "note": "Der kleine Marktplatz am Fuß der Rialtobrücke, mit der kauernden Steinfigur."
        },
        {
          "name": "Campo San Polo und die Frari",
          "note": "Einer der größten Plätze Venedigs und die große Backsteinkirche der Frari."
        },
        {
          "name": "Campo San Rocco",
          "note": "Die weiße Marmorfront der Scuola Grande di San Rocco."
        },
        {
          "name": "Campo Santa Margherita und Ponte dei Pugni",
          "note": "Ein lebendiger Campo in Dorsoduro und die Brücke mit den Fußabdrücken."
        },
        {
          "name": "Squero di San Trovaso und die Zattere",
          "note": "Die alte Werft mit ihrem Haus im Bergstil und die breite Uferpromenade."
        },
        {
          "name": "Punta della Dogana",
          "note": "Die Zollspitze am Ende von Dorsoduro, wo die Untersuchung endet."
        }
      ],
      "whatToExpect": [
        "Geht 10 Stationen über etwa 3,2 km, von Rialto durch San Polo und Dorsoduro zur Punta della Dogana.",
        "Jede Station verlangt eine Antwort, eine Zahl, einen Buchstaben oder ein Wort, die ihr ins Untersuchungstagebuch schreibt.",
        "Wo eine Station eine Karte berührt, prüft ihr, was jede Karte zeigt, gegen das, was die Stadt euch sagt.",
        "Manche Antworten ergeben erst viel später Sinn, also macht gute Notizen.",
        "Plant 2,5 bis 3,5 Stunden mit Pausen ein; jede Brücke hat Stufen. Plan-B-Fotokarten und Hinweise sind enthalten, falls vor Ort etwas verdeckt oder verändert ist."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Karten, Geschichte und Rätsel mögen und Venedig abseits der Menschenmengen sehen wollen.",
      "metaDescriptionSuggestion": "Detektivspiel in Venedig ab 16: Prüft drei rivalisierende Karten von 1796 an der Stadt, von Rialto zur Punta della Dogana, und lüftet ihr Geheimnis."
    }
  },
  "venice-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Venetië, op twee verschillende routes. In Zeno and the Lost Carnival Mask zoekt een gevleugeld leeuwenwelpje op zijn eerste wachtbeurt naar het mooiste masker van Venetië, met een Magische Eilandenkaart. In The Cartographer's Secret spreken drie kaarten die in 1796 door een cartografe ondertekend zijn elkaar tegen, en één ervan is misschien een vervalsing. Kinderen huppelen over bruggen in Cannaregio en Castello, terwijl detectives de kaarten aan de stad toetsen van de Rialto tot de Punta della Dogana.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "Waar Zeno's eerste wacht begint."
        },
        {
          "name": "Campo dei Mori en Ponte Chiodo",
          "note": "Het standbeeld van Sior Rioba en een brug over de Rio di San Felice."
        },
        {
          "name": "Santa Maria Formosa",
          "note": "Het gezicht op de klokkentoren, waar de kinderroute eindigt."
        },
        {
          "name": "De Rialto en Campo San Polo",
          "note": "Het kleine marktplein aan de voet van de Rialtobrug en een van de grootste pleinen van Venetië."
        },
        {
          "name": "De Frari en San Rocco",
          "note": "De grote bakstenen kerk en de witte marmeren Scuola."
        },
        {
          "name": "Dorsoduro en Punta della Dogana",
          "note": "Ponte dei Pugni, de Squero di San Trovaso, de Zattere en het douanepunt."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 8 haltes voor de kinderen en 10 haltes voor de volwassenen.",
        "De kinderroute is ongeveer 2,1 km en duurt 1,5 tot 2,5 uur; de route voor volwassenen is ongeveer 3,2 km en duurt 2,5 tot 3,5 uur.",
        "De twee spellen gebruiken verschillende routes in verschillende delen van Venetië, dus je kunt ze op twee dagen spelen.",
        "Kinderen maken van elk antwoord een zet over een brug op de Magische Eilandenkaart.",
        "Detectives vergelijken elke kaart met wat de stad vertelt en houden een onderzoekslogboek bij. Hints, oplossingen en plan B-kaarten zijn inbegrepen; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 helpen Zeno met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar de kaarten onderzoeken.",
      "metaDescriptionSuggestion": "Bundel Venetië: een carnavalspeurtocht voor kinderen van 6 tot 12 en een kaartenmysterie voor 16+, twee wandelingen op verschillende routes door Venetië."
    },
    "en": {
      "missionHook": "Two adventures in Venice, on two different routes. In Zeno and the Lost Carnival Mask, a winged lion cub on his first night on guard searches for the most beautiful mask of Venice with a Magic Island Map. In The Cartographer's Secret, three maps signed by a cartographer in 1796 contradict each other, and one of them may be a forgery. Children hop across bridges in Cannaregio and Castello, while detectives test the maps against the city from Rialto to the Punta della Dogana.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "Where Zeno's first night on guard begins."
        },
        {
          "name": "Campo dei Mori and Ponte Chiodo",
          "note": "The statue of Sior Rioba and a bridge on the Rio di San Felice."
        },
        {
          "name": "Santa Maria Formosa",
          "note": "The bell-tower face, where the children's route ends."
        },
        {
          "name": "Rialto and Campo San Polo",
          "note": "The small market square at the foot of the Rialto Bridge and one of Venice's largest squares."
        },
        {
          "name": "The Frari and San Rocco",
          "note": "The great brick church and the white marble Scuola."
        },
        {
          "name": "Dorsoduro and Punta della Dogana",
          "note": "Ponte dei Pugni, the Squero di San Trovaso, the Zattere and the customs point."
        }
      ],
      "whatToExpect": [
        "Two complete games: 8 stops for the kids and 10 stops for the adults.",
        "The kids' route is about 2.1 km and takes 1.5 to 2.5 hours; the adult route is about 3.2 km and takes 2½–3½ hours.",
        "The two games use different routes in different parts of Venice, so you can play them on two days.",
        "Children turn each answer into a move across a bridge on the Magic Island Map.",
        "Detectives check each map against what the city tells them and keep an Investigation Log. Hints, solutions and Plan B cards are included; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 help Zeno with a grown-up, while teens and adults aged 16+ investigate the maps.",
      "metaDescriptionSuggestion": "Venice bundle: a carnival treasure hunt for kids aged 6–12 and a map mystery for ages 16+, two self-guided walks on different routes through Venice."
    },
    "fr": {
      "missionHook": "Deux aventures à Venise, sur deux parcours différents. Dans Zeno and the Lost Carnival Mask, un lionceau ailé, pour sa première garde, cherche le plus beau masque de Venise avec une Carte magique des îles. Dans The Cartographer's Secret, trois cartes signées par une cartographe en 1796 se contredisent, et l'une d'elles est peut-être un faux. Les enfants sautent de pont en pont à Cannaregio et Castello, tandis que les détectives confrontent les cartes à la ville, du Rialto à la Punta della Dogana.",
      "whatYouWillSee": [
        {
          "name": "Le campo della Madonna dell'Orto",
          "note": "Là où commence la première garde de Zeno."
        },
        {
          "name": "Le campo dei Mori et le ponte Chiodo",
          "note": "La statue de Sior Rioba et un pont sur le rio di San Felice."
        },
        {
          "name": "Santa Maria Formosa",
          "note": "Le visage du clocher, où s'achève le parcours des enfants."
        },
        {
          "name": "Le Rialto et le campo San Polo",
          "note": "La petite place du marché au pied du pont du Rialto et l'une des plus grandes places de Venise."
        },
        {
          "name": "Les Frari et San Rocco",
          "note": "La grande église de brique et la Scuola de marbre blanc."
        },
        {
          "name": "Dorsoduro et la Punta della Dogana",
          "note": "Le ponte dei Pugni, le squero di San Trovaso, les Zattere et la pointe de la douane."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 8 étapes pour les enfants et 10 étapes pour les adultes.",
        "Le parcours enfants fait environ 2,1 km et dure 1 h 30 à 2 h 30 ; le parcours adultes fait environ 3,2 km et dure 2 h 30 à 3 h 30.",
        "Les deux jeux suivent des parcours différents dans des quartiers différents de Venise, vous pouvez donc les jouer sur deux jours.",
        "Les enfants transforment chaque réponse en déplacement par un pont sur la Carte magique des îles.",
        "Les détectives confrontent chaque carte à ce que la ville leur apprend et tiennent un journal d'enquête. Des indices, des solutions et des cartes plan B sont inclus ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans aident Zeno avec un adulte, tandis que les ados et adultes dès 16 ans enquêtent sur les cartes.",
      "metaDescriptionSuggestion": "Pack Venise : une chasse au trésor du carnaval pour enfants de 6 à 12 ans et un mystère de cartes dès 16 ans, deux parcours différents à travers Venise."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Venedig, auf zwei verschiedenen Routen. In Zeno and the Lost Carnival Mask sucht ein geflügeltes Löwenjunges in seiner ersten Nacht auf Wache die schönste Maske Venedigs, mit einer magischen Inselkarte. In The Cartographer's Secret widersprechen sich drei Karten, die eine Kartografin 1796 signierte, und eine davon könnte eine Fälschung sein. Kinder hüpfen über Brücken in Cannaregio und Castello, während Detektive die Karten an der Stadt prüfen, von Rialto bis zur Punta della Dogana.",
      "whatYouWillSee": [
        {
          "name": "Campo della Madonna dell'Orto",
          "note": "Wo Zenos erste Nacht auf Wache beginnt."
        },
        {
          "name": "Campo dei Mori und Ponte Chiodo",
          "note": "Die Statue des Sior Rioba und eine Brücke über den Rio di San Felice."
        },
        {
          "name": "Santa Maria Formosa",
          "note": "Das Gesicht am Glockenturm, wo die Kinderroute endet."
        },
        {
          "name": "Rialto und Campo San Polo",
          "note": "Der kleine Marktplatz am Fuß der Rialtobrücke und einer der größten Plätze Venedigs."
        },
        {
          "name": "Die Frari und San Rocco",
          "note": "Die große Backsteinkirche und die weiße Marmor-Scuola."
        },
        {
          "name": "Dorsoduro und die Punta della Dogana",
          "note": "Ponte dei Pugni, der Squero di San Trovaso, die Zattere und die Zollspitze."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 8 Stationen für die Kinder und 10 Stationen für die Erwachsenen.",
        "Die Kinderroute ist etwa 2,1 km lang und dauert 1,5 bis 2,5 Stunden; die Route für Erwachsene ist etwa 3,2 km lang und dauert 2,5 bis 3,5 Stunden.",
        "Die beiden Spiele nutzen verschiedene Routen in verschiedenen Teilen Venedigs, ihr könnt sie also an zwei Tagen spielen.",
        "Kinder machen aus jeder Antwort einen Zug über eine Brücke auf der magischen Inselkarte.",
        "Detektive prüfen jede Karte gegen das, was die Stadt ihnen sagt, und führen ein Untersuchungstagebuch. Hinweise, Lösungen und Plan-B-Karten sind enthalten; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 helfen Zeno mit einem Erwachsenen, während Teenager und Erwachsene ab 16 die Karten untersuchen.",
      "metaDescriptionSuggestion": "Venedig-Paket: eine Karnevals-Schatzsuche für Kinder von 6 bis 12 und ein Kartenrätsel ab 16, zwei selbstgeführte Spaziergänge auf verschiedenen Routen."
    }
  },
  "edinburgh-kids": {
    "nl": {
      "missionHook": "Psst! Hier beneden, bij het kleine hondenstandbeeld! Een kleine zilverwitte eenhoorn met een manen van groene en paarse tartan gluurt achter een lantaarnpaal vandaan. Zij is Isla, een heel nieuwe beschermer van Edinburgh. Al honderden jaren wordt de stad bewaakt door geheime beschermers, en elke nacht houden hun spreuken de magie van de stad levend, maar vanochtend begonnen de spreuken te flikkeren. Beschermers worden altijd jong gekozen, en vandaag kunnen jullie erbij horen. Leer beschermersvaardigheden, win sterren, en misschien, heel misschien, maak je het Witte Hert wakker.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "Het kleine hondenstandbeeld waar de nieuwe beschermers Isla ontmoeten."
        },
        {
          "name": "De Grassmarket en de Vennel",
          "note": "Een historisch marktplein en een steil straatje met uitzicht."
        },
        {
          "name": "Victoria Street",
          "note": "De kleurrijke, gebogen straat van de Old Town."
        },
        {
          "name": "Castlehill en het Cannonball House",
          "note": "De klim naar het kasteel en een huis met een legende."
        },
        {
          "name": "Makars' Court en Wardrop's Court",
          "note": "Verborgen steegjes en binnenhoven langs de Royal Mile."
        },
        {
          "name": "Parliament Square en de Canongate",
          "note": "Het Heart of Midlothian, het John Knox House, de Canongate Tolbooth en een stille tuin op het einde."
        }
      ],
      "whatToExpect": [
        "Wandel langs 10 haltes over ongeveer 2,2 km, van Greyfriars Bobby naar Dunbar's Close Garden in de Canongate.",
        "Twee leeftijdssporen volgen dezelfde route, en allebei winnen ze bij elke halte dezelfde ster.",
        "Je leert zes beschermersvaardigheden, schrijft ze in je Toverboek en kiest welke vaardigheid een puzzel opent.",
        "Verzamel schatten en maak keuzes die het verhaal veranderen.",
        "Reken op 2 tot 3 uur met opdrachten en pauzes; verwacht steile straten, trappen en kasseien. Op het einde probeer je het Witte Hert wakker te maken met het Hertenslot."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, met verhalen, vaardigheden en keuzes voor jongere en oudere kinderen.",
      "metaDescriptionSuggestion": "Speurtocht in Edinburgh voor kinderen van 6 tot 12: sluit je aan bij eenhoorn Isla en de Geheime Beschermers langs 10 haltes, tot aan de Canongate."
    },
    "en": {
      "missionHook": "Psst! Down here, by the little dog statue! A small silver-white unicorn with a mane of green and purple tartan is peeping out from behind a lamp post. She is Isla, a very new guardian of Edinburgh. For hundreds of years the city has been looked after by secret guardians, and every night their spells keep its magic shining, but this morning the spells started to flicker. Guardians are always chosen young, and today you can join them. Learn guardian skills, win stars, and maybe, just maybe, wake the White Stag.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "The little dog statue where the new guardians meet Isla."
        },
        {
          "name": "The Grassmarket and the Vennel",
          "note": "A historic market square and a steep lane with a view."
        },
        {
          "name": "Victoria Street",
          "note": "The colourful curved street of the Old Town."
        },
        {
          "name": "Castlehill and the Cannonball House",
          "note": "The climb towards the castle and a house with a legend."
        },
        {
          "name": "Makars' Court and Wardrop's Court",
          "note": "Hidden closes and courtyards off the Royal Mile."
        },
        {
          "name": "Parliament Square and the Canongate",
          "note": "The Heart of Midlothian, John Knox House, the Canongate Tolbooth and a quiet garden at the end."
        }
      ],
      "whatToExpect": [
        "Walk 10 stops over about 2.2 km, from Greyfriars Bobby to Dunbar's Close Garden in the Canongate.",
        "Two age tracks share the route, and both win the same star at every stop.",
        "You learn six guardian skills, write them in your Spellbook and choose which skill opens a puzzle.",
        "Collect treasures and make choices that change the story.",
        "Allow 2–3 hours with tasks and breaks; expect steep streets, steps and cobbles. At the end, try to wake the White Stag with the Stag's Lock."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, with stories, skills and choices for younger and older kids.",
      "metaDescriptionSuggestion": "Edinburgh treasure hunt for kids aged 6–12: join Isla the unicorn and the Secret Guardians across 10 Old Town stops, from Greyfriars Bobby onward."
    },
    "fr": {
      "missionHook": "Psst ! Ici, en bas, près de la petite statue du chien ! Une petite licorne blanc argenté, à la crinière en tartan vert et violet, jette un œil derrière un lampadaire. C'est Isla, une toute nouvelle gardienne d'Édimbourg. Depuis des centaines d'années, la ville est protégée par des gardiens secrets, et chaque nuit leurs sorts font briller sa magie, mais ce matin, les sorts ont commencé à vaciller. Les gardiens sont toujours choisis jeunes, et aujourd'hui, vous pouvez les rejoindre. Apprenez des talents de gardien, gagnez des étoiles, et peut-être, peut-être, réveillerez-vous le Cerf blanc.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "La petite statue du chien où les nouveaux gardiens rencontrent Isla."
        },
        {
          "name": "Le Grassmarket et le Vennel",
          "note": "Une place de marché historique et une ruelle pentue avec vue."
        },
        {
          "name": "Victoria Street",
          "note": "La rue courbe et colorée de la vieille ville."
        },
        {
          "name": "Castlehill et la Cannonball House",
          "note": "La montée vers le château et une maison liée à une légende."
        },
        {
          "name": "Makars' Court et Wardrop's Court",
          "note": "Des ruelles et des cours cachées le long du Royal Mile."
        },
        {
          "name": "Parliament Square et le Canongate",
          "note": "Le Heart of Midlothian, la maison de John Knox, le Canongate Tolbooth et un jardin paisible à la fin."
        }
      ],
      "whatToExpect": [
        "Parcourez 10 étapes sur environ 2,2 km, de Greyfriars Bobby au jardin de Dunbar's Close, dans le Canongate.",
        "Deux niveaux d'âge suivent le même parcours, et les deux gagnent la même étoile à chaque étape.",
        "Vous apprenez six talents de gardien, vous les notez dans votre Grimoire et vous choisissez quel talent ouvre une énigme.",
        "Collectionnez des trésors et faites des choix qui changent l'histoire.",
        "Comptez 2 à 3 heures avec les défis et les pauses ; attendez-vous à des rues pentues, des marches et des pavés. À la fin, essayez de réveiller le Cerf blanc avec la Serrure du Cerf."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, avec des histoires, des talents et des choix pour les plus jeunes comme pour les plus grands.",
      "metaDescriptionSuggestion": "Chasse au trésor à Édimbourg pour enfants de 6 à 12 ans : rejoignez la licorne Isla et les Gardiens secrets sur 10 étapes de la vieille ville d'Édimbourg."
    },
    "de": {
      "missionHook": "Psst! Hier unten, bei der kleinen Hundestatue! Ein kleines silberweißes Einhorn mit einer Mähne aus grünem und violettem Tartan schaut hinter einem Laternenpfahl hervor. Sie ist Isla, eine ganz neue Hüterin von Edinburgh. Seit Hunderten von Jahren wird die Stadt von geheimen Hütern beschützt, und jede Nacht halten ihre Zauber ihre Magie am Leuchten, aber heute Morgen begannen die Zauber zu flackern. Hüter werden immer jung ausgewählt, und heute könnt ihr dazugehören. Lernt Hüterfähigkeiten, gewinnt Sterne und vielleicht, ganz vielleicht, weckt ihr den Weißen Hirsch.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "Die kleine Hundestatue, wo die neuen Hüter Isla treffen."
        },
        {
          "name": "Der Grassmarket und der Vennel",
          "note": "Ein historischer Marktplatz und eine steile Gasse mit Aussicht."
        },
        {
          "name": "Victoria Street",
          "note": "Die bunte, geschwungene Straße der Altstadt."
        },
        {
          "name": "Castlehill und das Cannonball House",
          "note": "Der Aufstieg zur Burg und ein Haus mit einer Legende."
        },
        {
          "name": "Makars' Court und Wardrop's Court",
          "note": "Versteckte Closes und Höfe abseits der Royal Mile."
        },
        {
          "name": "Parliament Square und die Canongate",
          "note": "Das Heart of Midlothian, das John Knox House, der Canongate Tolbooth und ein stiller Garten am Ende."
        }
      ],
      "whatToExpect": [
        "Geht 10 Stationen über etwa 2,2 km, von Greyfriars Bobby zum Dunbar's Close Garden in der Canongate.",
        "Zwei Altersstufen teilen sich die Route, und beide gewinnen an jeder Station denselben Stern.",
        "Ihr lernt sechs Hüterfähigkeiten, schreibt sie in euer Zauberbuch und wählt, welche Fähigkeit ein Rätsel öffnet.",
        "Sammelt Schätze und trefft Entscheidungen, die die Geschichte verändern.",
        "Plant 2 bis 3 Stunden mit Aufgaben und Pausen ein; rechnet mit steilen Straßen, Stufen und Kopfsteinpflaster. Am Ende versucht ihr, den Weißen Hirsch mit dem Hirschschloss zu wecken."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, mit Geschichten, Fähigkeiten und Entscheidungen für jüngere und ältere Kinder.",
      "metaDescriptionSuggestion": "Schatzsuche in Edinburgh für Kinder von 6 bis 12: Schließt euch dem Einhorn Isla und den geheimen Hütern an, über 10 Stationen durch die Altstadt."
    }
  },
  "edinburgh-adult": {
    "nl": {
      "missionHook": "Edinburgh is een stad die boven op zichzelf gebouwd is: straten kruisen elkaar via bruggen, en smalle steegjes, de closes, dalen in trappen af van de Royal Mile. In 2026 kreeg een archivaris drie losse bladzijden uit een familiezolder: het notitieboek van Meg Lorimer, de dochter van een drukker die in de jaren 1820 boodschappen door de Old Town bracht. Meg noteerde dertien closes die ze gebruikte tijdens de Grote Brand van november 1824, maar de dertiende heeft geen naam en staat op geen enkele kaart. Wandel de route die Meg beschrijft, en zoek uit wat er verborgen werd, en waarom.",
      "whatYouWillSee": [
        {
          "name": "De Vennel en de Flodden Wall",
          "note": "De start, naast een stuk van de oude stadsmuur."
        },
        {
          "name": "De Castle Esplanade en de Witches' Well",
          "note": "Een legende bovenaan de Royal Mile."
        },
        {
          "name": "Makars' Court en Brodie's Close",
          "note": "Verborgen hoekjes en de close die verbonden is met Deacon Brodie."
        },
        {
          "name": "Advocate's Close en Parliament Square",
          "note": "Een steile close en het Heart of Midlothian."
        },
        {
          "name": "Fleshmarket Close en de Cowgate",
          "note": "Smalle doorgangen en de straat onder de South Bridge."
        },
        {
          "name": "Tweeddale Court, World's End en de Canongate",
          "note": "Oude binnenhoven, de vroegere stadsgrens en Dunbar's Close Garden."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over ongeveer 2,9 km door de closes en binnenhoven van de Royal Mile.",
        "Het onderzoek verloopt in drie bedrijven, en je leest elk document twee keer.",
        "Je beoordeelt bronnen en beweringen op betrouwbaarheid en houdt een bewijslogboek en een tijdlijn bij.",
        "Sommige bevindingen krijgen later een andere betekenis, dus gebruik de rechterkolom van je logboek.",
        "Reken op 2,5 tot 3,5 uur met opdrachten en pauzes; de closes zijn steil en hebben trappen. Op het einde schrijf je je eindrapport, met minstens vijf onafhankelijke bewijsstukken."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van geschiedenis, archieven en mysteries met onbetrouwbare getuigen.",
      "metaDescriptionSuggestion": "Detectivezaak in Edinburgh voor 16+: volg het notitieboek van een drukkersdochter door 12 closes in de Old Town en vind de dertiende close zonder kaart."
    },
    "en": {
      "missionHook": "Edinburgh is a city built on top of itself: streets cross over streets on bridges, and narrow closes drop away from the Royal Mile in flights of steps. In 2026 an archivist received three loose pages from a family attic: the notebook of Meg Lorimer, a printer's daughter who carried messages through the Old Town in the 1820s. Meg listed thirteen closes she used during the Great Fire of November 1824, but the thirteenth has no name and appears on no map. Walk the route Meg describes, and find out what was hidden, and why.",
      "whatYouWillSee": [
        {
          "name": "The Vennel and the Flodden Wall",
          "note": "The start, beside a stretch of the old city wall."
        },
        {
          "name": "The Castle Esplanade and the Witches' Well",
          "note": "A legend at the top of the Royal Mile."
        },
        {
          "name": "Makars' Court and Brodie's Close",
          "note": "Hidden corners and the close linked to Deacon Brodie."
        },
        {
          "name": "Advocate's Close and Parliament Square",
          "note": "A steep close and the Heart of Midlothian."
        },
        {
          "name": "Fleshmarket Close and the Cowgate",
          "note": "Narrow passages and the street under the South Bridge."
        },
        {
          "name": "Tweeddale Court, World's End and the Canongate",
          "note": "Old courts, the former edge of the city and Dunbar's Close Garden."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over about 2.9 km through the closes and courts of the Royal Mile.",
        "The investigation runs in three acts, and you read every document twice.",
        "You grade sources and statements for reliability and keep an evidence log and a timeline.",
        "Several findings change meaning later, so use the right-hand column of your log.",
        "Allow 2½–3½ hours with tasks and breaks; closes are steep and stepped. At the end you write your final report, combining at least five independent pieces of evidence."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who love history, archives and mysteries with unreliable witnesses.",
      "metaDescriptionSuggestion": "Edinburgh detective game for ages 16+: follow a printer's daughter's notebook through 12 Old Town closes and find the thirteenth close on no map."
    },
    "fr": {
      "missionHook": "Édimbourg est une ville construite sur elle-même : des rues se croisent sur des ponts, et d'étroites ruelles, les closes, descendent du Royal Mile par des volées de marches. En 2026, une archiviste a reçu trois pages volantes venues d'un grenier familial : le carnet de Meg Lorimer, fille d'imprimeur qui portait des messages à travers la vieille ville dans les années 1820. Meg a noté treize closes qu'elle a empruntées pendant le Grand Incendie de novembre 1824, mais la treizième n'a pas de nom et ne figure sur aucune carte. Suivez l'itinéraire décrit par Meg, et découvrez ce qui a été caché, et pourquoi.",
      "whatYouWillSee": [
        {
          "name": "Le Vennel et le mur de Flodden",
          "note": "Le départ, près d'un pan de l'ancienne muraille de la ville."
        },
        {
          "name": "L'esplanade du château et le puits des sorcières",
          "note": "Une légende en haut du Royal Mile."
        },
        {
          "name": "Makars' Court et Brodie's Close",
          "note": "Des coins cachés et la ruelle liée à Deacon Brodie."
        },
        {
          "name": "Advocate's Close et Parliament Square",
          "note": "Une ruelle pentue et le Heart of Midlothian."
        },
        {
          "name": "Fleshmarket Close et le Cowgate",
          "note": "Des passages étroits et la rue sous le South Bridge."
        },
        {
          "name": "Tweeddale Court, World's End et le Canongate",
          "note": "De vieilles cours, l'ancienne limite de la ville et le jardin de Dunbar's Close."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur environ 2,9 km à travers les ruelles et les cours du Royal Mile.",
        "L'enquête se déroule en trois actes, et vous lisez chaque document deux fois.",
        "Vous évaluez la fiabilité des sources et des affirmations, et vous tenez un journal des preuves et une chronologie.",
        "Certaines découvertes changent de sens plus tard, alors utilisez la colonne de droite de votre journal.",
        "Comptez 2 h 30 à 3 h 30 avec les défis et les pauses ; les ruelles sont pentues et en escaliers. À la fin, vous rédigez votre rapport final en réunissant au moins cinq preuves indépendantes."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment l'histoire, les archives et les mystères aux témoins peu fiables.",
      "metaDescriptionSuggestion": "Enquête à Édimbourg dès 16 ans : suivez le carnet d'une fille d'imprimeur à travers 12 ruelles de la vieille ville et trouvez la treizième, sans carte."
    },
    "de": {
      "missionHook": "Edinburgh ist eine Stadt, die auf sich selbst gebaut ist: Straßen kreuzen Straßen auf Brücken, und schmale Closes fallen von der Royal Mile in Treppenfluchten ab. Im Jahr 2026 erhielt ein Archivar drei lose Seiten von einem Familiendachboden: das Notizbuch von Meg Lorimer, der Tochter eines Druckers, die in den 1820er-Jahren Botschaften durch die Altstadt trug. Meg listete dreizehn Closes auf, die sie während des Großen Brandes im November 1824 nutzte, aber der dreizehnte hat keinen Namen und steht auf keiner Karte. Geht die Route, die Meg beschreibt, und findet heraus, was versteckt wurde, und warum.",
      "whatYouWillSee": [
        {
          "name": "Der Vennel und die Flodden Wall",
          "note": "Der Start, neben einem Stück der alten Stadtmauer."
        },
        {
          "name": "Die Castle Esplanade und der Witches' Well",
          "note": "Eine Legende am oberen Ende der Royal Mile."
        },
        {
          "name": "Makars' Court und Brodie's Close",
          "note": "Versteckte Ecken und der Close, der mit Deacon Brodie verbunden ist."
        },
        {
          "name": "Advocate's Close und Parliament Square",
          "note": "Ein steiler Close und das Heart of Midlothian."
        },
        {
          "name": "Fleshmarket Close und die Cowgate",
          "note": "Schmale Durchgänge und die Straße unter der South Bridge."
        },
        {
          "name": "Tweeddale Court, World's End und die Canongate",
          "note": "Alte Höfe, der frühere Stadtrand und Dunbar's Close Garden."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über etwa 2,9 km durch die Closes und Höfe der Royal Mile.",
        "Die Untersuchung verläuft in drei Akten, und ihr lest jedes Dokument zweimal.",
        "Ihr bewertet Quellen und Aussagen nach ihrer Zuverlässigkeit und führt ein Beweisprotokoll und eine Zeitleiste.",
        "Mehrere Erkenntnisse ändern später ihre Bedeutung, also nutzt die rechte Spalte eures Protokolls.",
        "Plant 2,5 bis 3,5 Stunden mit Aufgaben und Pausen ein; die Closes sind steil und haben Stufen. Am Ende schreibt ihr euren Abschlussbericht und verbindet mindestens fünf unabhängige Beweisstücke."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Geschichte, Archive und Rätsel mit unzuverlässigen Zeugen mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Edinburgh ab 16: Folgt dem Notizbuch einer Druckerstochter durch 12 Closes der Altstadt und findet den dreizehnten Close ohne Karte."
    }
  },
  "edinburgh-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in de Old Town van Edinburgh. In The Secret Guardians of Edinburgh vraagt Isla, een heel nieuwe eenhoornbeschermer, jonge helpers om de flikkerende magie van de stad terug te brengen. In The Thirteenth Close noteerde de dochter van een drukker dertien closes tijdens de Grote Brand van 1824, en de dertiende heeft geen naam en staat op geen enkele kaart. Kinderen leren beschermersvaardigheden van Greyfriars Bobby tot de Canongate, terwijl detectives de closes en binnenhoven van de Royal Mile volgen.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "Het kleine hondenstandbeeld waar de nieuwe beschermers Isla ontmoeten."
        },
        {
          "name": "De Grassmarket, de Vennel en Victoria Street",
          "note": "Een historisch plein, een steil straatje en een kleurrijke straat."
        },
        {
          "name": "Castlehill en de Royal Mile",
          "note": "Het Cannonball House, Makars' Court en Parliament Square."
        },
        {
          "name": "De Canongate",
          "note": "Het John Knox House, de Canongate Tolbooth en Dunbar's Close Garden."
        },
        {
          "name": "De closes",
          "note": "Brodie's Close, Advocate's Close en Fleshmarket Close op de detectiveroute."
        },
        {
          "name": "De Cowgate en World's End",
          "note": "De straat onder de South Bridge en de vroegere stadsgrens."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 10 haltes voor de kinderen en 12 haltes voor de volwassenen.",
        "De kinderroute is ongeveer 2,2 km en duurt 2 tot 3 uur; de route voor volwassenen is ongeveer 2,9 km en duurt 2,5 tot 3,5 uur.",
        "Beide routes lopen door de Old Town: speel ze op twee dagen, of laat de kinderen spelen terwijl de volwassenen aan de zaak werken.",
        "Kinderen leren beschermersvaardigheden, winnen sterren en maken keuzes die het verhaal veranderen.",
        "Detectives beoordelen getuigen, houden een bewijslogboek bij en schrijven een eindrapport. Verwacht steile straten, trappen en kasseien; hints en oplossingen zijn inbegrepen."
      ],
      "whoIsItFor": "Voor gezinnen met verschillende leeftijden: kinderen van 6 tot 12 sluiten zich met een volwassene aan bij de Geheime Beschermers, terwijl tieners en volwassenen vanaf 16 jaar de dertiende close onderzoeken.",
      "metaDescriptionSuggestion": "Bundel Edinburgh: een eenhoornspeurtocht voor kinderen van 6 tot 12 en de detectivezaak The Thirteenth Close voor 16+, twee wandelingen door de Old Town."
    },
    "en": {
      "missionHook": "Two adventures in Edinburgh's Old Town. In The Secret Guardians of Edinburgh, Isla, a very new unicorn guardian, asks young helpers to bring back the flickering magic of the city. In The Thirteenth Close, a printer's daughter listed thirteen closes during the Great Fire of 1824, and the thirteenth has no name and appears on no map. Children learn guardian skills from Greyfriars Bobby to the Canongate, while detectives follow the closes and courts of the Royal Mile.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "The little dog statue where the new guardians meet Isla."
        },
        {
          "name": "The Grassmarket, the Vennel and Victoria Street",
          "note": "A historic square, a steep lane and a colourful street."
        },
        {
          "name": "Castlehill and the Royal Mile",
          "note": "The Cannonball House, Makars' Court and Parliament Square."
        },
        {
          "name": "The Canongate",
          "note": "John Knox House, the Canongate Tolbooth and Dunbar's Close Garden."
        },
        {
          "name": "The closes",
          "note": "Brodie's Close, Advocate's Close and Fleshmarket Close on the detective route."
        },
        {
          "name": "The Cowgate and World's End",
          "note": "The street under the South Bridge and the former edge of the city."
        }
      ],
      "whatToExpect": [
        "Two complete games: 10 stops for the kids and 12 stops for the adults.",
        "The kids' route is about 2.2 km and takes 2–3 hours; the adult route is about 2.9 km and takes 2½–3½ hours.",
        "Both routes run through the Old Town: play them on two days, or let the children play while the grown-ups work on the case.",
        "Children learn guardian skills, win stars and make choices that change the story.",
        "Detectives grade witnesses, keep an evidence log and write a final report. Expect steep streets, steps and cobbles; hints and solutions are included."
      ],
      "whoIsItFor": "For mixed-age families: children aged 6–12 join the Secret Guardians with a grown-up, while teens and adults aged 16+ investigate the thirteenth close.",
      "metaDescriptionSuggestion": "Edinburgh bundle: a unicorn treasure hunt for kids aged 6–12 and The Thirteenth Close detective case for ages 16+, two self-guided Old Town walks."
    },
    "fr": {
      "missionHook": "Deux aventures dans la vieille ville d'Édimbourg. Dans The Secret Guardians of Edinburgh, Isla, une toute nouvelle gardienne licorne, demande à de jeunes aides de ramener la magie vacillante de la ville. Dans The Thirteenth Close, une fille d'imprimeur a noté treize ruelles pendant le Grand Incendie de 1824, et la treizième n'a pas de nom et ne figure sur aucune carte. Les enfants apprennent des talents de gardien de Greyfriars Bobby au Canongate, tandis que les détectives suivent les ruelles et les cours du Royal Mile.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "La petite statue du chien où les nouveaux gardiens rencontrent Isla."
        },
        {
          "name": "Le Grassmarket, le Vennel et Victoria Street",
          "note": "Une place historique, une ruelle pentue et une rue colorée."
        },
        {
          "name": "Castlehill et le Royal Mile",
          "note": "La Cannonball House, Makars' Court et Parliament Square."
        },
        {
          "name": "Le Canongate",
          "note": "La maison de John Knox, le Canongate Tolbooth et le jardin de Dunbar's Close."
        },
        {
          "name": "Les closes",
          "note": "Brodie's Close, Advocate's Close et Fleshmarket Close sur le parcours de l'enquête."
        },
        {
          "name": "Le Cowgate et World's End",
          "note": "La rue sous le South Bridge et l'ancienne limite de la ville."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 10 étapes pour les enfants et 12 étapes pour les adultes.",
        "Le parcours enfants fait environ 2,2 km et dure 2 à 3 heures ; le parcours adultes fait environ 2,9 km et dure 2 h 30 à 3 h 30.",
        "Les deux parcours traversent la vieille ville : jouez-les sur deux jours, ou laissez les enfants jouer pendant que les adultes mènent l'enquête.",
        "Les enfants apprennent des talents de gardien, gagnent des étoiles et font des choix qui changent l'histoire.",
        "Les détectives évaluent les témoins, tiennent un journal des preuves et rédigent un rapport final. Attendez-vous à des rues pentues, des marches et des pavés ; les indices et les solutions sont inclus."
      ],
      "whoIsItFor": "Pour les familles de tous âges : les enfants de 6 à 12 ans rejoignent les Gardiens secrets avec un adulte, tandis que les ados et adultes dès 16 ans enquêtent sur la treizième ruelle.",
      "metaDescriptionSuggestion": "Pack Édimbourg : une chasse au trésor de la licorne pour enfants de 6 à 12 ans et l'enquête The Thirteenth Close dès 16 ans, deux parcours en ville."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in der Altstadt von Edinburgh. In The Secret Guardians of Edinburgh bittet Isla, eine ganz neue Einhorn-Hüterin, junge Helfer, die flackernde Magie der Stadt zurückzubringen. In The Thirteenth Close listete die Tochter eines Druckers dreizehn Closes während des Großen Brandes von 1824 auf, und der dreizehnte hat keinen Namen und steht auf keiner Karte. Kinder lernen Hüterfähigkeiten von Greyfriars Bobby bis zur Canongate, während Detektive den Closes und Höfen der Royal Mile folgen.",
      "whatYouWillSee": [
        {
          "name": "Greyfriars Bobby",
          "note": "Die kleine Hundestatue, wo die neuen Hüter Isla treffen."
        },
        {
          "name": "Der Grassmarket, der Vennel und Victoria Street",
          "note": "Ein historischer Platz, eine steile Gasse und eine bunte Straße."
        },
        {
          "name": "Castlehill und die Royal Mile",
          "note": "Das Cannonball House, Makars' Court und Parliament Square."
        },
        {
          "name": "Die Canongate",
          "note": "Das John Knox House, der Canongate Tolbooth und Dunbar's Close Garden."
        },
        {
          "name": "Die Closes",
          "note": "Brodie's Close, Advocate's Close und Fleshmarket Close auf der Detektivroute."
        },
        {
          "name": "Die Cowgate und World's End",
          "note": "Die Straße unter der South Bridge und der frühere Stadtrand."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 10 Stationen für die Kinder und 12 Stationen für die Erwachsenen.",
        "Die Kinderroute ist etwa 2,2 km lang und dauert 2 bis 3 Stunden; die Route für Erwachsene ist etwa 2,9 km lang und dauert 2,5 bis 3,5 Stunden.",
        "Beide Routen führen durch die Altstadt: Spielt sie an zwei Tagen, oder lasst die Kinder spielen, während die Erwachsenen am Fall arbeiten.",
        "Kinder lernen Hüterfähigkeiten, gewinnen Sterne und treffen Entscheidungen, die die Geschichte verändern.",
        "Detektive bewerten Zeugen, führen ein Beweisprotokoll und schreiben einen Abschlussbericht. Rechnet mit steilen Straßen, Stufen und Kopfsteinpflaster; Hinweise und Lösungen sind enthalten."
      ],
      "whoIsItFor": "Für Familien mit gemischtem Alter: Kinder von 6 bis 12 schließen sich mit einem Erwachsenen den geheimen Hütern an, während Teenager und Erwachsene ab 16 den dreizehnten Close untersuchen.",
      "metaDescriptionSuggestion": "Edinburgh-Paket: eine Einhorn-Schatzsuche für Kinder von 6 bis 12 und der Detektivfall The Thirteenth Close ab 16, zwei Spaziergänge durch die Altstadt."
    }
  },
  "prague-kids": {
    "nl": {
      "missionHook": "Voor zonsopgang glipte een ondeugend magisch wezen uit het geheime Bestiarium van Praag en verdween in de historische straten. Met jullie interactieve gsm-gids of printbare A4-boekje volgt het gezin echte beeldhouwwerken, standbeelden, vergulde uithangborden en bakens langs de rivier. Verzamel vier wezensaanwijzingen en kraak samen de finale van het Bestiarium met twaalf kandidaten.",
      "whatYouWillSee": [
        {
          "name": "De Astronomische Klok van de Oude Stad",
          "note": "Het startpunt op het Oudestadsplein (Staroměstské náměstí), waar het avontuur begint."
        },
        {
          "name": "Het Huis bij de Stenen Klok",
          "note": "Een gotisch huis in de Oude Stad, een van de echte haltes onderweg."
        },
        {
          "name": "De Gouden Beren",
          "note": "Vergulde geveltekens die kinderen onderweg kunnen zoeken."
        },
        {
          "name": "De Oudestadsbrugtoren",
          "note": "De toren aan de Oude Stad-kant van de Karelsbrug."
        },
        {
          "name": "De Karelsbrug",
          "note": "De stenen brug over de Moldau, met beelden langs de borstwering."
        },
        {
          "name": "Kampa Park",
          "note": "Het eindpunt van de wandeling, bij het eiland Kampa aan de rivier."
        }
      ],
      "whatToExpect": [
        "Wandel 11 haltes van de Astronomische Klok naar Kampa Park: 2,23 km op de standaardroute, of 2,74 km op de trapvrije buggyroute zonder trappen.",
        "Kinderen van 6 tot 8 volgen een kort voorleesverhaal en een visuele hoofdopdracht; voor 9 tot 12 is er bij elke halte een optionele Master Explorer-bonus.",
        "Onderweg verzamelen jullie vier wezensaanwijzingen voor de finale met twaalf kandidaten in het Bestiarium.",
        "Reken op 95 tot 115 minuten in een rustig gezinstempo, met pauzes voor chocolademelk of een snack.",
        "Alle 11 haltes liggen op openbare straten en pleinen, zonder toegangstickets. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, ook met een buggy, die graag echte gevels, beelden en rivierplekken in Praag bekijken.",
      "metaDescriptionSuggestion": "Speurtocht in Praag voor kinderen van 6 tot 12: volg The Great Creature Escape van de Astronomische Klok tot Kampa Park, met buggyroute."
    },
    "en": {
      "missionHook": "Before sunrise, a mischievous magical creature slipped out of Prague’s secret Bestiary and vanished into the historic streets. With your interactive phone guide or printable A4 booklet, your family follows real carvings, statues, gilded signs and river landmarks. Collect four creature clues and crack the 12-creature Bestiary finale together.",
      "whatYouWillSee": [
        {
          "name": "The Old Town Astronomical Clock",
          "note": "The starting point on Old Town Square (Staroměstské náměstí), where the adventure begins."
        },
        {
          "name": "The House at the Stone Bell",
          "note": "A Gothic house in the Old Town, one of the real stops along the walk."
        },
        {
          "name": "The Golden Bears",
          "note": "Gilded house signs that children can look for along the route."
        },
        {
          "name": "The Old Town Bridge Tower",
          "note": "The tower on the Old Town side of Charles Bridge."
        },
        {
          "name": "Charles Bridge",
          "note": "The stone bridge over the Vltava, lined with statues."
        },
        {
          "name": "Kampa Park",
          "note": "The finish of the walk, by Kampa Island on the river."
        }
      ],
      "whatToExpect": [
        "Walk 11 stops from the Astronomical Clock to Kampa Park: 2.23 km on the standard route, or 2.74 km on the stroller step-free route with 0 stairs.",
        "Ages 6 to 8 follow a short read-aloud story and a visual main challenge; ages 9 to 12 can try the optional Master Explorer Bonus at each stop.",
        "Along the way you collect four creature clues for the 12-creature Bestiary finale.",
        "Allow 95 to 115 minutes at a relaxed family pace, with pauses for hot chocolate or a snack.",
        "All 11 stops are on open public streets and squares, with no entry tickets. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, including families with a stroller, who like looking closely at real facades, statues and riverside spots in Prague.",
      "metaDescriptionSuggestion": "Prague treasure hunt for kids aged 6–12: follow The Great Creature Escape from the Astronomical Clock to Kampa Park, with a stroller route."
    },
    "fr": {
      "missionHook": "Avant le lever du soleil, une créature magique espiègle s’est échappée du Bestiaire secret de Prague et a disparu dans les rues historiques. Avec votre guide interactif sur téléphone ou votre livret A4 à imprimer, la famille suit de vraies sculptures, statues, enseignes dorées et points de repère au bord de l’eau. Rassemblez quatre indices de créature et percez ensemble le final du Bestiaire à douze candidats.",
      "whatYouWillSee": [
        {
          "name": "L’horloge astronomique de la Vieille Ville",
          "note": "Le point de départ sur la place de la Vieille Ville (Staroměstské náměstí), où commence l’aventure."
        },
        {
          "name": "La maison à la Cloche de pierre",
          "note": "Une maison gothique de la Vieille Ville, l’une des vraies étapes du parcours."
        },
        {
          "name": "Les Ours d’or",
          "note": "Des enseignes dorées que les enfants peuvent chercher en chemin."
        },
        {
          "name": "La tour du pont de la Vieille Ville",
          "note": "La tour côté Vieille Ville du pont Charles."
        },
        {
          "name": "Le pont Charles",
          "note": "Le pont de pierre sur la Vltava, bordé de statues."
        },
        {
          "name": "Le parc Kampa",
          "note": "L’arrivée de la promenade, près de l’île de Kampa au bord de la rivière."
        }
      ],
      "whatToExpect": [
        "Parcourez 11 étapes de l’horloge astronomique au parc Kampa : 2,23 km sur l’itinéraire standard, ou 2,74 km sur l’itinéraire poussette sans marches.",
        "Les 6–8 ans suivent une courte histoire lue à voix haute et un défi visuel principal ; les 9–12 ans peuvent tenter le bonus Master Explorer à chaque étape.",
        "En chemin, vous rassemblez quatre indices de créature pour le final du Bestiaire à douze candidats.",
        "Comptez 95 à 115 minutes à un rythme familial tranquille, avec des pauses chocolat chaud ou goûter.",
        "Les 11 étapes se trouvent dans des rues et places publiques, sans billet d’entrée. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, y compris avec une poussette, qui aiment observer de vraies façades, statues et lieux au bord de l’eau à Prague.",
      "metaDescriptionSuggestion": "Chasse au trésor à Prague pour enfants de 6 à 12 ans : suivez The Great Creature Escape de l’horloge astronomique jusqu’au parc Kampa, à pied."
    },
    "de": {
      "missionHook": "Vor Sonnenaufgang schlüpfte ein schelmisches magisches Wesen aus Prags geheimem Bestiarium und verschwand in den historischen Gassen. Mit dem interaktiven Handyführer oder dem druckbaren A4-Heft folgt die Familie echten Steinmetzarbeiten, Statuen, vergoldeten Schildern und Orientierungspunkten am Fluss. Sammelt vier Wesenshinweise und knackt gemeinsam das Finale des Bestiariums mit zwölf Kandidaten.",
      "whatYouWillSee": [
        {
          "name": "Die Astronomische Uhr der Altstadt",
          "note": "Der Startpunkt am Altstädter Ring (Staroměstské náměstí), wo das Abenteuer beginnt."
        },
        {
          "name": "Das Haus zur Steinernen Glocke",
          "note": "Ein gotisches Haus in der Altstadt, eine der echten Stationen unterwegs."
        },
        {
          "name": "Die Goldenen Bären",
          "note": "Vergoldete Hauszeichen, nach denen Kinder unterwegs Ausschau halten können."
        },
        {
          "name": "Der Altstädter Brückenturm",
          "note": "Der Turm auf der Altstadtseite der Karlsbrücke."
        },
        {
          "name": "Die Karlsbrücke",
          "note": "Die steinerne Brücke über die Moldau, gesäumt von Statuen."
        },
        {
          "name": "Der Kampa-Park",
          "note": "Das Ziel des Spaziergangs, bei der Insel Kampa am Fluss."
        }
      ],
      "whatToExpect": [
        "Geht 11 Stationen von der Astronomischen Uhr zum Kampa-Park: 2,23 km auf der Standardroute oder 2,74 km auf der stufenfreien Kinderwagenroute ohne Treppen.",
        "Kinder von 6 bis 8 folgen einer kurzen Vorlesegeschichte und einer visuellen Hauptaufgabe; für 9 bis 12 gibt es an jeder Station den optionalen Master-Explorer-Bonus.",
        "Unterwegs sammelt ihr vier Wesenshinweise für das Finale des Bestiariums mit zwölf Kandidaten.",
        "Plant 95 bis 115 Minuten in ruhigem Familientempo ein, mit Pausen für heiße Schokolade oder einen Snack.",
        "Alle 11 Stationen liegen auf öffentlichen Straßen und Plätzen, ohne Eintrittskarten. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, auch mit Kinderwagen, die echte Fassaden, Statuen und Orte am Fluss in Prag genau anschauen möchten.",
      "metaDescriptionSuggestion": "Schatzsuche in Prag für Kinder von 6 bis 12: Folgt The Great Creature Escape von der Astronomischen Uhr bis zum Kampa-Park, mit Kinderwagenroute."
    }
  },
  "prague-adult": {
    "nl": {
      "missionHook": "In 1612 stierf keizer Rudolf II op de Praagse Burcht en liet hij Europa’s grootste rariteitenkabinet na. Vanavond wil een privéveilinghuis uit Zürich vier betwiste loten verkopen in de Ungelt-binnenplaats. Met archiefplaten, waszegels en onderschepte briefjes bekijk je echte Praagse architectuur, scheid je vervalsing van geschiedenis en kies je hoe de nacht eindigt.",
      "whatYouWillSee": [
        {
          "name": "Malá Strana",
          "note": "De wijk waar de wandeling van 2,87 km begint, onder meer bij Nerudova."
        },
        {
          "name": "Het eiland Kampa",
          "note": "Het eiland onder de brug, met de Čertovka en de molen bij het Grootpriorijplein."
        },
        {
          "name": "De Karelsbrug",
          "note": "De oversteek over de Moldau, langs het beeld van Sint-Jan Nepomucenus."
        },
        {
          "name": "De Karlova-straat",
          "note": "De oude straat van de brug naar het Oude Stadsplein."
        },
        {
          "name": "Het Oude Stadsplein",
          "note": "Het plein met historische huizen zoals het Huis bij de Minuut."
        },
        {
          "name": "De Ungelt-binnenplaats",
          "note": "De historische koopmanshof waar de avond in de finale samenkomt."
        }
      ],
      "whatToExpect": [
        "Wandel 11 haltes over 2,87 km van Malá Strana via het eiland Kampa, de Karelsbrug, Karlova en het Oude Stadsplein naar de Ungelt-binnenplaats.",
        "Je bekijkt archiefplaten, waszegels en onderschepte briefjes en toetst ze aan echte gevels, torens en binnenplaatsen.",
        "Het spel is bedoeld voor solo of coöperatief spel, met Partner A- en Partner B-opdrachten op één gsm plus solo-instructies bij elke halte.",
        "Reken op 2u15 tot 2u30 in een rustig tempo; je kunt altijd pauzeren voor koffie.",
        "Alle 11 haltes liggen op openbare straten en pleinen, zonder museumtickets. Speel met de printbare A4-boekjes of de offline gsm-pdf van 98 pagina’s; de bestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor volwassenen vanaf 16 jaar, solo of samen, die houden van een historische stadsthriller, echte architectuur en een avondwandeling door Praag.",
      "metaDescriptionSuggestion": "Stadsthriller in Praag voor 16+: The Emperor’s Missing Cabinet, 11 haltes en 2,87 km van Malá Strana via de Karelsbrug tot Ungelt, zonder app."
    },
    "en": {
      "missionHook": "In 1612, Emperor Rudolf II died in Prague Castle, leaving behind Europe’s greatest cabinet of curiosities. Tonight, a private Zurich auction house plans to sell four disputed lots in Ungelt Courtyard. Armed with archival plates, wax seals and intercepted notes, you inspect real Prague architecture to separate forgery from history and decide how the night ends.",
      "whatYouWillSee": [
        {
          "name": "Malá Strana",
          "note": "The quarter where the 2.87 km walk begins, including Nerudova Street."
        },
        {
          "name": "Kampa Island",
          "note": "The island below the bridge, with the Čertovka canal and the mill by Grand Priory Square."
        },
        {
          "name": "Charles Bridge",
          "note": "The crossing over the Vltava, past the statue of St John of Nepomuk."
        },
        {
          "name": "Karlova Street",
          "note": "The old street leading from the bridge toward Old Town Square."
        },
        {
          "name": "Old Town Square",
          "note": "The square with historic houses such as the House at the Minute."
        },
        {
          "name": "Ungelt Courtyard",
          "note": "The historic merchant courtyard where the evening’s finale comes together."
        }
      ],
      "whatToExpect": [
        "Walk 11 stops over 2.87 km from Malá Strana via Kampa Island, Charles Bridge, Karlova Street and Old Town Square to Ungelt Courtyard.",
        "You examine archival plates, wax seals and intercepted notes, then test them against real facades, towers and courtyards.",
        "The game is built for solo or cooperative play, with Partner A and Partner B prompts on one phone plus solo instructions at every stop.",
        "Allow 2h15 to 2h30 at an unrushed pace; you can pause for coffee anytime.",
        "All 11 stops are on open public streets and squares, with no museum tickets. Play from the printable A4 booklets or the offline 98-page phone PDF; the files are in English."
      ],
      "whoIsItFor": "For adults aged 16+, solo or together, who enjoy a historical city thriller, real architecture and an evening walk through Prague.",
      "metaDescriptionSuggestion": "Prague city thriller for ages 16+: The Emperor’s Missing Cabinet, 11 stops and 2.87 km from Malá Strana via Charles Bridge to Ungelt Courtyard."
    },
    "fr": {
      "missionHook": "En 1612, l’empereur Rodolphe II mourut au château de Prague, laissant derrière lui le plus grand cabinet de curiosités d’Europe. Ce soir, une maison de ventes privée de Zurich prévoit de vendre quatre lots contestés dans la cour de l’Ungelt. Armé de planches d’archives, de sceaux de cire et de notes interceptées, vous inspectez la vraie architecture de Prague pour séparer le faux de l’histoire et décider comment la nuit se termine.",
      "whatYouWillSee": [
        {
          "name": "Malá Strana",
          "note": "Le quartier où commence la promenade de 2,87 km, notamment dans la rue Nerudova."
        },
        {
          "name": "L’île de Kampa",
          "note": "L’île sous le pont, avec le canal Čertovka et le moulin près de la place du Grand Prieuré."
        },
        {
          "name": "Le pont Charles",
          "note": "La traversée de la Vltava, devant la statue de saint Jean Népomucène."
        },
        {
          "name": "La rue Karlova",
          "note": "L’ancienne rue qui mène du pont vers la place de la Vieille Ville."
        },
        {
          "name": "La place de la Vieille Ville",
          "note": "La place aux maisons historiques, comme la maison À la Minute."
        },
        {
          "name": "La cour de l’Ungelt",
          "note": "La cour marchande historique où le final de la soirée se joue."
        }
      ],
      "whatToExpect": [
        "Parcourez 11 étapes sur 2,87 km de Malá Strana à la cour de l’Ungelt, via l’île de Kampa, le pont Charles, la rue Karlova et la place de la Vieille Ville.",
        "Vous examinez des planches d’archives, des sceaux de cire et des notes interceptées, puis vous les confrontez aux vraies façades, tours et cours.",
        "Le jeu se joue en solo ou en coopération, avec des consignes Partenaire A et Partenaire B sur un seul téléphone, plus des instructions solo à chaque étape.",
        "Comptez 2 h 15 à 2 h 30 à un rythme tranquille ; vous pouvez faire une pause café à tout moment.",
        "Les 11 étapes se trouvent dans des rues et places publiques, sans billet de musée. Jouez avec les livrets A4 à imprimer ou le PDF mobile hors ligne de 98 pages ; les fichiers sont en anglais."
      ],
      "whoIsItFor": "Pour les adultes dès 16 ans, en solo ou à deux, qui aiment un thriller urbain historique, la vraie architecture et une promenade du soir dans Prague.",
      "metaDescriptionSuggestion": "Thriller urbain à Prague dès 16 ans : The Emperor’s Missing Cabinet, 11 étapes et 2,87 km de Malá Strana au pont Charles jusqu’à Ungelt."
    },
    "de": {
      "missionHook": "1612 starb Kaiser Rudolf II. auf der Prager Burg und hinterließ Europas größte Wunderkammer. Heute Abend will ein privates Zürcher Auktionshaus vier umstrittene Lose im Ungelt-Hof verkaufen. Mit Archivtafeln, Wachssiegeln und abgefangenen Notizen prüft ihr echte Prager Architektur, trennt Fälschung von Geschichte und entscheidet, wie die Nacht endet.",
      "whatYouWillSee": [
        {
          "name": "Die Kleinseite (Malá Strana)",
          "note": "Das Viertel, in dem der 2,87 km lange Spaziergang beginnt, unter anderem in der Nerudagasse."
        },
        {
          "name": "Die Insel Kampa",
          "note": "Die Insel unter der Brücke, mit dem Čertovka-Kanal und der Mühle am Großprioratsplatz."
        },
        {
          "name": "Die Karlsbrücke",
          "note": "Die Überquerung der Moldau, vorbei an der Statue des heiligen Johannes von Nepomuk."
        },
        {
          "name": "Die Karlsgasse (Karlova)",
          "note": "Die alte Gasse von der Brücke zum Altstädter Ring."
        },
        {
          "name": "Der Altstädter Ring",
          "note": "Der Platz mit historischen Häusern wie dem Haus zur Minute."
        },
        {
          "name": "Der Ungelt-Hof",
          "note": "Der historische Kaufmannshof, an dem das Finale des Abends zusammenkommt."
        }
      ],
      "whatToExpect": [
        "Geht 11 Stationen über 2,87 km von der Kleinseite über die Insel Kampa, die Karlsbrücke, die Karlsgasse und den Altstädter Ring zum Ungelt-Hof.",
        "Ihr prüft Archivtafeln, Wachssiegel und abgefangene Notizen und vergleicht sie mit echten Fassaden, Türmen und Höfen.",
        "Das Spiel ist für Solo- oder Koop-Spiel gedacht, mit Hinweisen für Partner A und Partner B auf einem Handy plus Solo-Anleitungen an jeder Station.",
        "Plant 2 Std. 15 Min. bis 2 Std. 30 Min. in ruhigem Tempo ein; eine Kaffeepause ist jederzeit möglich.",
        "Alle 11 Stationen liegen auf öffentlichen Straßen und Plätzen, ohne Museumstickets. Spielt mit den druckbaren A4-Heften oder dem Offline-Handy-PDF mit 98 Seiten; die Dateien sind auf Englisch."
      ],
      "whoIsItFor": "Für Erwachsene ab 16, allein oder zu zweit, die einen historischen Stadtthriller, echte Architektur und einen Abendspaziergang durch Prag mögen.",
      "metaDescriptionSuggestion": "Stadtthriller in Prag ab 16: The Emperor’s Missing Cabinet, 11 Stationen und 2,87 km von der Kleinseite über die Karlsbrücke nach Ungelt."
    }
  },
  "prague-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Praag, allebei met 11 haltes. In The Great Creature Escape volgt een gezin het spoor van een magisch wezen dat uit het geheime Bestiarium glipte, van de Astronomische Klok tot Kampa Park. In The Emperor’s Missing Cabinet onderzoekt een volwassene vier betwiste veilingloten, van Malá Strana via de Karelsbrug tot de Ungelt-binnenplaats. Samen zijn dat 22 haltes en zes Engelstalige pdf’s.",
      "whatYouWillSee": [
        {
          "name": "De Astronomische Klok",
          "note": "Het startpunt van het kinderspel op het Oudestadsplein."
        },
        {
          "name": "De Karelsbrug en de Oudestadsbrugtoren",
          "note": "De brug en de toren die beide routes aandoen."
        },
        {
          "name": "Kampa Park en het eiland Kampa",
          "note": "Het eindpunt van het kinderspel, en een halte op de route voor volwassenen."
        },
        {
          "name": "Malá Strana",
          "note": "Het begin van de wandeling voor volwassenen, 2,87 km tot Ungelt."
        },
        {
          "name": "Karlova en het Oude Stadsplein",
          "note": "De straat en het plein op de route van The Emperor’s Missing Cabinet."
        },
        {
          "name": "De Ungelt-binnenplaats",
          "note": "De historische koopmanshof aan het einde van de thriller voor volwassenen."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 11 haltes voor de kinderen en 11 haltes voor de volwassenen, samen 22 haltes.",
        "De kinderroute is 2,23 km (of 2,74 km trapvrij met de buggy) en duurt 95 tot 115 minuten; de route voor volwassenen is 2,87 km en duurt 2u15 tot 2u30.",
        "Kinderen van 6 tot 12 zoeken echte gevels, beelden en rivierbakens; wie 9 tot 12 is, kan de Master Explorer-bonus proberen.",
        "Volwassenen vanaf 16 spelen solo of samen en toetsen archiefstukken aan echte architectuur.",
        "Je krijgt alle 6 Engelstalige pdf’s: voor elk spel een interactieve gsm-pdf, een A4-kleurboekje en een A4-inktbesparend boekje."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 spelen The Great Creature Escape met een volwassene, terwijl tieners en volwassenen vanaf 16 The Emperor’s Missing Cabinet spelen.",
      "metaDescriptionSuggestion": "Bundel Praag: The Great Creature Escape voor kinderen van 6 tot 12 en The Emperor’s Missing Cabinet voor 16+, samen 22 haltes in Praag."
    },
    "en": {
      "missionHook": "Two adventures in Prague, each with 11 stops. In The Great Creature Escape, a family follows the trail of a magical creature that slipped out of the secret Bestiary, from the Astronomical Clock to Kampa Park. In The Emperor’s Missing Cabinet, an adult investigates four disputed auction lots, from Malá Strana via Charles Bridge to Ungelt Courtyard. Together that is 22 stops and all six English PDFs.",
      "whatYouWillSee": [
        {
          "name": "The Astronomical Clock",
          "note": "The starting point of the kids’ game on Old Town Square."
        },
        {
          "name": "Charles Bridge and the Old Town Bridge Tower",
          "note": "The bridge and tower that both routes pass."
        },
        {
          "name": "Kampa Park and Kampa Island",
          "note": "The finish of the kids’ game, and a stop on the adult route."
        },
        {
          "name": "Malá Strana",
          "note": "The start of the adult walk, 2.87 km through to Ungelt."
        },
        {
          "name": "Karlova Street and Old Town Square",
          "note": "The street and square on the route of The Emperor’s Missing Cabinet."
        },
        {
          "name": "Ungelt Courtyard",
          "note": "The historic merchant courtyard at the end of the adult thriller."
        }
      ],
      "whatToExpect": [
        "Two complete games: 11 stops for the kids and 11 stops for the adults, 22 stops in total.",
        "The kids’ route is 2.23 km (or 2.74 km step-free with a stroller) and takes 95 to 115 minutes; the adult route is 2.87 km and takes 2h15 to 2h30.",
        "Children aged 6–12 look for real facades, statues and river landmarks; ages 9–12 can try the Master Explorer Bonus.",
        "Adults aged 16+ play solo or together and test archival clues against real architecture.",
        "You receive all 6 English PDFs: for each game an interactive phone PDF, an A4 colour booklet and an A4 ink-saving booklet."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 play The Great Creature Escape with a grown-up, while teens and adults aged 16+ play The Emperor’s Missing Cabinet.",
      "metaDescriptionSuggestion": "Prague bundle: The Great Creature Escape for kids aged 6–12 and The Emperor’s Missing Cabinet for ages 16+, 22 stops across both games."
    },
    "fr": {
      "missionHook": "Deux aventures à Prague, chacune en 11 étapes. Dans The Great Creature Escape, une famille suit la piste d’une créature magique échappée du Bestiaire secret, de l’horloge astronomique au parc Kampa. Dans The Emperor’s Missing Cabinet, un adulte enquête sur quatre lots de vente contestés, de Malá Strana à la cour de l’Ungelt en passant par le pont Charles. Ensemble, cela fait 22 étapes et les six PDF en anglais.",
      "whatYouWillSee": [
        {
          "name": "L’horloge astronomique",
          "note": "Le point de départ du jeu enfants, sur la place de la Vieille Ville."
        },
        {
          "name": "Le pont Charles et la tour du pont de la Vieille Ville",
          "note": "Le pont et la tour que les deux parcours empruntent."
        },
        {
          "name": "Le parc Kampa et l’île de Kampa",
          "note": "L’arrivée du jeu enfants, et une étape du parcours adultes."
        },
        {
          "name": "Malá Strana",
          "note": "Le départ de la promenade adultes, 2,87 km jusqu’à l’Ungelt."
        },
        {
          "name": "La rue Karlova et la place de la Vieille Ville",
          "note": "La rue et la place sur le parcours de The Emperor’s Missing Cabinet."
        },
        {
          "name": "La cour de l’Ungelt",
          "note": "La cour marchande historique à la fin du thriller pour adultes."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 11 étapes pour les enfants et 11 étapes pour les adultes, soit 22 étapes au total.",
        "Le parcours enfants fait 2,23 km (ou 2,74 km sans marches avec une poussette) et dure 95 à 115 minutes ; le parcours adultes fait 2,87 km et dure 2 h 15 à 2 h 30.",
        "Les enfants de 6 à 12 ans observent de vraies façades, statues et points de repère au bord de l’eau ; les 9–12 ans peuvent tenter le bonus Master Explorer.",
        "Les adultes dès 16 ans jouent en solo ou ensemble et confrontent des indices d’archives à la vraie architecture.",
        "Vous recevez les 6 PDF en anglais : pour chaque jeu un PDF mobile interactif, un livret A4 couleur et un livret A4 économe en encre."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans jouent à The Great Creature Escape avec un adulte, tandis que les ados et adultes dès 16 ans jouent à The Emperor’s Missing Cabinet.",
      "metaDescriptionSuggestion": "Pack Prague : The Great Creature Escape pour enfants de 6 à 12 ans et The Emperor’s Missing Cabinet dès 16 ans, 22 étapes au total, à pied."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Prag, jeweils mit 11 Stationen. In The Great Creature Escape folgt eine Familie der Spur eines magischen Wesens, das aus dem geheimen Bestiarium geschlüpft ist, von der Astronomischen Uhr bis zum Kampa-Park. In The Emperor’s Missing Cabinet untersucht ein Erwachsener vier umstrittene Auktionslose, von der Kleinseite über die Karlsbrücke bis zum Ungelt-Hof. Zusammen sind das 22 Stationen und alle sechs englischen PDFs.",
      "whatYouWillSee": [
        {
          "name": "Die Astronomische Uhr",
          "note": "Der Startpunkt des Kinderspiels am Altstädter Ring."
        },
        {
          "name": "Die Karlsbrücke und der Altstädter Brückenturm",
          "note": "Die Brücke und der Turm, die beide Routen berühren."
        },
        {
          "name": "Der Kampa-Park und die Insel Kampa",
          "note": "Das Ziel des Kinderspiels und eine Station der Route für Erwachsene."
        },
        {
          "name": "Die Kleinseite (Malá Strana)",
          "note": "Der Start des Spaziergangs für Erwachsene, 2,87 km bis nach Ungelt."
        },
        {
          "name": "Die Karlsgasse und der Altstädter Ring",
          "note": "Die Gasse und der Platz auf der Route von The Emperor’s Missing Cabinet."
        },
        {
          "name": "Der Ungelt-Hof",
          "note": "Der historische Kaufmannshof am Ende des Thrillers für Erwachsene."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 11 Stationen für die Kinder und 11 Stationen für die Erwachsenen, zusammen 22 Stationen.",
        "Die Kinderroute ist 2,23 km lang (oder 2,74 km stufenfrei mit dem Kinderwagen) und dauert 95 bis 115 Minuten; die Route für Erwachsene ist 2,87 km lang und dauert 2 Std. 15 Min. bis 2 Std. 30 Min.",
        "Kinder von 6 bis 12 suchen echte Fassaden, Statuen und Orientierungspunkte am Fluss; wer 9 bis 12 ist, kann den Master-Explorer-Bonus versuchen.",
        "Erwachsene ab 16 spielen allein oder zusammen und prüfen Archivhinweise an echter Architektur.",
        "Ihr erhaltet alle 6 englischen PDFs: für jedes Spiel ein interaktives Handy-PDF, ein A4-Farbheft und ein A4-tintensparendes Heft."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 spielen The Great Creature Escape mit einer erwachsenen Begleitung, während Teenager und Erwachsene ab 16 The Emperor’s Missing Cabinet spielen.",
      "metaDescriptionSuggestion": "Prag-Paket: The Great Creature Escape für Kinder von 6 bis 12 und The Emperor’s Missing Cabinet ab 16, zusammen 22 Stationen in der Altstadt."
    }
  },
  "florence-kids": {
    "nl": {
      "missionHook": "KLIK-TIK! Uit een houten kist naast de fontein springt Pip, een piepklein mechanisch vogeltje van gepolijst hout en glanzende koperen tandwieltjes, met één felblauwe staartveer. Een slimme jonge kunstenares, Bianca, komt aangesneld met een oud leren schetsboek: meester Leonardo verborg zijn grootste onafgewerkte uitvinding ergens in Firenze. Maar iemand veranderde details op zijn eerste schets om jullie op een dwaalspoor te brengen, en een lange vreemdeling met een kapmantel, de Verzamelaar van Schaduwen, glipt weg achter een stenen pilaar. Volg Pip en Bianca langs elf haltes naar de Arno.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "De lange bogenrij van het Ospedale degli Innocenti, waar Pip verschijnt."
        },
        {
          "name": "De Dom en het Baptisterium",
          "note": "De grote kathedraal en de Poorten van het Paradijs."
        },
        {
          "name": "Piazza della Repubblica",
          "note": "Het plein met de Zuil van de Overvloed."
        },
        {
          "name": "Orsanmichele en de buchetta del vino",
          "note": "De kerk van de gilden en een piepklein historisch wijnluikje."
        },
        {
          "name": "Il Porcellino en Piazza della Signoria",
          "note": "Het bronzen zwijntje bij de Mercato Nuovo, het Palazzo Vecchio en de Loggia dei Lanzi."
        },
        {
          "name": "Ponte Vecchio en Ponte Santa Trinita",
          "note": "De brug van het goud en het zicht over de Arno, waar het avontuur eindigt."
        }
      ],
      "whatToExpect": [
        "Wandel langs 11 haltes over ongeveer 2,69 km op een vlakke route door het centrum van Firenze.",
        "Lees elk stukje van het verhaal hardop voor, kijk goed naar het echte monument en los samen de opdracht op.",
        "Bij veel puzzels vergelijk je een tekening met het echte gebouw en zoek je wat er veranderd is.",
        "Optionele bonus: het kleine blauwe veertje van Pip zit verstopt in 7 illustraties bij de haltes.",
        "Reken op 1,5 tot 2 uur met opdrachten en pauzes. Alle oplossingen staan veilig helemaal achteraan in het boekje."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, zeker voor jonge fans van uitvinders, kunst en mysteries.",
      "metaDescriptionSuggestion": "Speurtocht in Firenze voor kinderen van 6 tot 12: volg Pip en Bianca op het spoor van Leonardo langs 11 haltes, tot aan de Ponte Santa Trinita aan de Arno."
    },
    "en": {
      "missionHook": "CLICK-WHIRR! Out of a wooden crate beside the fountain hops Pip, a tiny mechanical bird made of polished wood and shiny brass gears, with one bright blue tail feather. A clever young artist named Bianca hurries over with an old leather sketchbook: Master Leonardo hid his greatest unfinished invention somewhere in Florence. But someone changed details on his first sketch to trick you, and a tall cloaked stranger, the Collector of Shadows, slips out of sight behind a stone pillar. Follow Pip and Bianca across eleven stops to the Arno.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "The long arched portico of the Ospedale degli Innocenti, where Pip appears."
        },
        {
          "name": "The Duomo and the Baptistery",
          "note": "The great cathedral and the Gates of Paradise."
        },
        {
          "name": "Piazza della Repubblica",
          "note": "The square with the Column of Abundance."
        },
        {
          "name": "Orsanmichele and the buchetta del vino",
          "note": "The church of the guilds and a tiny historic wine window."
        },
        {
          "name": "Il Porcellino and Piazza della Signoria",
          "note": "The bronze boar at the Mercato Nuovo, Palazzo Vecchio and the Loggia dei Lanzi."
        },
        {
          "name": "Ponte Vecchio and Ponte Santa Trinita",
          "note": "The bridge of gold and the Arno skyline, where the adventure ends."
        }
      ],
      "whatToExpect": [
        "Walk 11 stops over about 2.69 km on a flat route through the centre of Florence.",
        "Read each part of the story aloud, look closely at the real landmark and solve the challenge together.",
        "Many puzzles ask you to compare a drawing with the real building and spot what has changed.",
        "Optional bonus: Pip's tiny blue feather is hidden inside 7 stop illustrations.",
        "Allow 1½–2 hours with tasks and breaks. All answers are kept safely at the very back of the booklet."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, especially young fans of inventors, art and mysteries.",
      "metaDescriptionSuggestion": "Florence treasure hunt for kids aged 6–12: follow Pip and Bianca on Leonardo's trail across 11 stops, from Santissima Annunziata to Ponte Santa Trinita."
    },
    "fr": {
      "missionHook": "CLIC-VRRR ! D'une caisse en bois près de la fontaine surgit Pip, un minuscule oiseau mécanique en bois poli et engrenages de laiton brillants, avec une plume de queue d'un bleu vif. Une jeune artiste pleine d'esprit, Bianca, arrive en courant avec un vieux carnet de croquis en cuir : maître Léonard a caché sa plus grande invention inachevée quelque part à Florence. Mais quelqu'un a modifié des détails sur son premier croquis pour vous tromper, et un grand inconnu en cape, le Collectionneur d'ombres, se glisse derrière un pilier de pierre. Suivez Pip et Bianca à travers onze étapes jusqu'à l'Arno.",
      "whatYouWillSee": [
        {
          "name": "La piazza della Santissima Annunziata",
          "note": "Le long portique à arcades de l'Ospedale degli Innocenti, où Pip apparaît."
        },
        {
          "name": "Le Duomo et le Baptistère",
          "note": "La grande cathédrale et les Portes du Paradis."
        },
        {
          "name": "La piazza della Repubblica",
          "note": "La place avec la colonne de l'Abondance."
        },
        {
          "name": "Orsanmichele et la buchetta del vino",
          "note": "L'église des corporations et un minuscule guichet à vin historique."
        },
        {
          "name": "Il Porcellino et la piazza della Signoria",
          "note": "Le petit cochon de bronze du Mercato Nuovo, le Palazzo Vecchio et la loggia dei Lanzi."
        },
        {
          "name": "Le Ponte Vecchio et le Ponte Santa Trinita",
          "note": "Le pont de l'or et la vue sur l'Arno, où l'aventure s'achève."
        }
      ],
      "whatToExpect": [
        "Parcourez 11 étapes sur environ 2,69 km, sur un itinéraire plat à travers le centre de Florence.",
        "Lisez chaque passage de l'histoire à voix haute, observez le vrai monument et résolvez le défi ensemble.",
        "Beaucoup d'énigmes demandent de comparer un dessin avec le vrai bâtiment et de repérer ce qui a changé.",
        "Bonus facultatif : la petite plume bleue de Pip est cachée dans 7 illustrations d'étapes.",
        "Comptez 1 h 30 à 2 h avec les défis et les pauses. Toutes les solutions sont rangées en sécurité tout à la fin du livret."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, surtout les jeunes fans d'inventeurs, d'art et de mystères.",
      "metaDescriptionSuggestion": "Chasse au trésor à Florence pour enfants de 6 à 12 ans : suivez Pip et Bianca sur la piste de Léonard, en 11 étapes, jusqu'au Ponte Santa Trinita."
    },
    "de": {
      "missionHook": "KLICK-SURR! Aus einer Holzkiste neben dem Brunnen hüpft Pip, ein winziger mechanischer Vogel aus poliertem Holz und glänzenden Messingzahnrädern, mit einer leuchtend blauen Schwanzfeder. Eine kluge junge Künstlerin namens Bianca eilt mit einem alten Lederskizzenbuch herbei: Meister Leonardo hat seine größte unvollendete Erfindung irgendwo in Florenz versteckt. Aber jemand hat Details auf seiner ersten Skizze verändert, um euch in die Irre zu führen, und ein großer verhüllter Fremder, der Sammler der Schatten, verschwindet hinter einer steinernen Säule. Folgt Pip und Bianca über elf Stationen bis zum Arno.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "Die lange Bogenhalle des Ospedale degli Innocenti, wo Pip auftaucht."
        },
        {
          "name": "Der Dom und das Baptisterium",
          "note": "Die große Kathedrale und die Paradiespforte."
        },
        {
          "name": "Piazza della Repubblica",
          "note": "Der Platz mit der Säule des Überflusses."
        },
        {
          "name": "Orsanmichele und die Buchetta del vino",
          "note": "Die Kirche der Zünfte und ein winziges historisches Weinfenster."
        },
        {
          "name": "Il Porcellino und die Piazza della Signoria",
          "note": "Das bronzene Wildschwein am Mercato Nuovo, der Palazzo Vecchio und die Loggia dei Lanzi."
        },
        {
          "name": "Ponte Vecchio und Ponte Santa Trinita",
          "note": "Die Brücke des Goldes und die Skyline am Arno, wo das Abenteuer endet."
        }
      ],
      "whatToExpect": [
        "Geht 11 Stationen über etwa 2,69 km auf einer flachen Route durch das Zentrum von Florenz.",
        "Lest jeden Teil der Geschichte laut vor, schaut euch die echte Sehenswürdigkeit genau an und löst die Aufgabe gemeinsam.",
        "Viele Rätsel bitten euch, eine Zeichnung mit dem echten Gebäude zu vergleichen und zu entdecken, was sich verändert hat.",
        "Optionaler Bonus: Pips winzige blaue Feder ist in 7 Stationsillustrationen versteckt.",
        "Plant 1,5 bis 2 Stunden mit Aufgaben und Pausen ein. Alle Antworten stehen sicher ganz hinten im Heft."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, besonders für junge Fans von Erfindern, Kunst und Rätseln.",
      "metaDescriptionSuggestion": "Schatzsuche in Florenz für Kinder von 6 bis 12: Folgt Pip und Bianca auf Leonardos Spur über 11 Stationen, von Santissima Annunziata bis zum Arno."
    }
  },
  "florence-adult": {
    "nl": {
      "missionHook": "Firenze, 26 april 1478. Tommaso Altoviti, een jonge klerk van 24, ontdekte een geheime goudtransfer aan de vooravond van de Pazzi-samenzwering. Hij verdween bij dageraad op zondag en werd tegen de middag dood aangetroffen in een kelder in de Oltrarno, met een halfverbrand blad uit een bankboek en een gebroken rood waszegel in zijn hand. Vijf verdachten hebben elk een motief en een alibi. Wandel langs twaalf historische plekken op beide oevers van de Arno, bestudeer de archiefstukken, en reconstrueer wat er die ochtend gebeurde.",
      "whatYouWillSee": [
        {
          "name": "Palazzo Medici Riccardi",
          "note": "Het paleis van de Medici aan de Via Larga, waar de zaak begint."
        },
        {
          "name": "San Lorenzo en de Dom",
          "note": "De parochiekerk van de Medici en de kathedraal, het toneel van de aanslag."
        },
        {
          "name": "Palazzo Pazzi en het Bargello",
          "note": "Het paleis van de familie Pazzi en het oude gerechtsgebouw."
        },
        {
          "name": "Santa Croce en Orsanmichele",
          "note": "Het mecenaat van de Pazzi bij Santa Croce, en de gilden en geldwisselaars."
        },
        {
          "name": "Piazza della Signoria en Ponte Vecchio",
          "note": "De zetel van het stadsbestuur en de oversteek over de Arno."
        },
        {
          "name": "De Oltrarno",
          "note": "Via Maggio, Piazza Santo Spirito en Piazza de' Pitti, het paleis van de rivaal."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 plekken over ongeveer 3,9 km, van Palazzo Medici Riccardi over de Arno naar Piazza de' Pitti.",
        "Als een plek naar een bewijsstuk verwijst, bekijk je het archiefstuk: bankboeken, kwitanties, gildewapens, waszegels en kalligrafie.",
        "Je ondervraagt vijf verdachten en vergelijkt hun alibi's met het bewijs.",
        "Reken op 2,25 tot 2,75 uur met pauzes.",
        "De officiële reconstructie en de controlesleutel zitten apart helemaal achteraan. Speel met het printbare A4-dossier of de offline gsm-pdf in 9:16."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die houden van renaissancegeschiedenis, samenzweringen en zorgvuldig detectivewerk.",
      "metaDescriptionSuggestion": "Detectivezaak in Firenze voor 16+: een moordmysterie uit 1478 langs 12 plekken van Palazzo Medici Riccardi tot Palazzo Pitti. Ondervraag vijf verdachten."
    },
    "en": {
      "missionHook": "Florence, 26 April 1478. Tommaso Altoviti, a young clerk of 24, discovered a clandestine gold transfer on the eve of the Pazzi Conspiracy. He vanished at dawn on Sunday and was found dead in an Oltrarno cellar by midday, clutching a half-burned banking ledger leaf and a broken red wax seal. Five suspects each have a motive and an alibi. Walk twelve historic sites on both banks of the Arno, inspect the archival exhibits, and reconstruct what happened that morning.",
      "whatYouWillSee": [
        {
          "name": "Palazzo Medici Riccardi",
          "note": "The Medici palace on Via Larga, where the case starts."
        },
        {
          "name": "San Lorenzo and the Duomo",
          "note": "The Medici parish church and the cathedral, scene of the attack."
        },
        {
          "name": "Palazzo Pazzi and the Bargello",
          "note": "The palace of the Pazzi family and the old palace of justice."
        },
        {
          "name": "Santa Croce and Orsanmichele",
          "note": "The Pazzi patronage at Santa Croce and the guilds and money-changers."
        },
        {
          "name": "Piazza della Signoria and Ponte Vecchio",
          "note": "The seat of government and the crossing over the Arno."
        },
        {
          "name": "The Oltrarno",
          "note": "Via Maggio, Piazza Santo Spirito and Piazza de' Pitti, the rival's palace."
        }
      ],
      "whatToExpect": [
        "Walk 12 sites over about 3.9 km, from Palazzo Medici Riccardi across the Arno to Piazza de' Pitti.",
        "Whenever a site refers to an exhibit, you inspect the archival document: bank ledgers, receipts, guild heraldry, wax seals and calligraphy.",
        "You cross-examine five suspects and compare their alibis with the evidence.",
        "Allow 2¼–2¾ hours with breaks.",
        "The official reconstruction and verification key are kept separately at the very back. Play from the printable A4 dossier or the offline 9:16 phone PDF."
      ],
      "whoIsItFor": "For adults and teens aged 16+ who love Renaissance history, conspiracies and careful detective work.",
      "metaDescriptionSuggestion": "Florence detective game for ages 16+: a 1478 murder mystery across 12 sites from Palazzo Medici Riccardi to Palazzo Pitti. Cross-examine five suspects."
    },
    "fr": {
      "missionHook": "Florence, 26 avril 1478. Tommaso Altoviti, un jeune commis de 24 ans, a découvert un transfert d'or clandestin à la veille de la conjuration des Pazzi. Il a disparu à l'aube du dimanche et a été retrouvé mort à midi dans une cave de l'Oltrarno, serrant une page de registre bancaire à moitié brûlée et un sceau de cire rouge brisé. Cinq suspects ont chacun un mobile et un alibi. Parcourez douze lieux historiques sur les deux rives de l'Arno, examinez les pièces d'archives, et reconstituez ce qui s'est passé ce matin-là.",
      "whatYouWillSee": [
        {
          "name": "Le palazzo Medici Riccardi",
          "note": "Le palais des Médicis, via Larga, où commence l'affaire."
        },
        {
          "name": "San Lorenzo et le Duomo",
          "note": "L'église paroissiale des Médicis et la cathédrale, théâtre de l'attaque."
        },
        {
          "name": "Le palazzo Pazzi et le Bargello",
          "note": "Le palais de la famille Pazzi et l'ancien palais de justice."
        },
        {
          "name": "Santa Croce et Orsanmichele",
          "note": "Le mécénat des Pazzi à Santa Croce, et les corporations et changeurs."
        },
        {
          "name": "La piazza della Signoria et le Ponte Vecchio",
          "note": "Le siège du gouvernement et la traversée de l'Arno."
        },
        {
          "name": "L'Oltrarno",
          "note": "La via Maggio, la piazza Santo Spirito et la piazza de' Pitti, le palais du rival."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 lieux sur environ 3,9 km, du palazzo Medici Riccardi à la piazza de' Pitti en traversant l'Arno.",
        "Quand un lieu renvoie à une pièce, vous examinez le document d'archives : registres bancaires, reçus, armoiries de corporations, sceaux de cire et calligraphie.",
        "Vous interrogez cinq suspects et comparez leurs alibis aux preuves.",
        "Comptez 2 h 15 à 2 h 45 avec les pauses.",
        "La reconstitution officielle et la clé de vérification sont rangées à part, tout à la fin. Jouez avec le dossier A4 à imprimer ou le PDF mobile 9:16 hors ligne."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans qui aiment l'histoire de la Renaissance, les conspirations et le travail de détective minutieux.",
      "metaDescriptionSuggestion": "Enquête à Florence dès 16 ans : un mystère criminel de 1478 à travers 12 lieux, du palazzo Medici Riccardi au palazzo Pitti. Interrogez cinq suspects."
    },
    "de": {
      "missionHook": "Florenz, 26. April 1478. Tommaso Altoviti, ein junger Schreiber von 24 Jahren, entdeckte am Vorabend der Pazzi-Verschwörung eine heimliche Goldüberweisung. Er verschwand am Sonntag im Morgengrauen und wurde mittags tot in einem Keller im Oltrarno gefunden, mit einem halb verbrannten Blatt eines Bankbuchs und einem zerbrochenen roten Wachssiegel in der Hand. Fünf Verdächtige haben jeweils ein Motiv und ein Alibi. Geht zwölf historische Orte auf beiden Ufern des Arno ab, untersucht die Archivexponate und rekonstruiert, was an jenem Morgen geschah.",
      "whatYouWillSee": [
        {
          "name": "Palazzo Medici Riccardi",
          "note": "Der Medici-Palast an der Via Larga, wo der Fall beginnt."
        },
        {
          "name": "San Lorenzo und der Dom",
          "note": "Die Pfarrkirche der Medici und die Kathedrale, Schauplatz des Angriffs."
        },
        {
          "name": "Palazzo Pazzi und der Bargello",
          "note": "Der Palast der Familie Pazzi und der alte Justizpalast."
        },
        {
          "name": "Santa Croce und Orsanmichele",
          "note": "Die Stiftung der Pazzi in Santa Croce und die Zünfte und Geldwechsler."
        },
        {
          "name": "Piazza della Signoria und Ponte Vecchio",
          "note": "Der Sitz der Regierung und der Übergang über den Arno."
        },
        {
          "name": "Das Oltrarno",
          "note": "Via Maggio, Piazza Santo Spirito und Piazza de' Pitti, der Palast des Rivalen."
        }
      ],
      "whatToExpect": [
        "Geht 12 Orte über etwa 3,9 km, vom Palazzo Medici Riccardi über den Arno zur Piazza de' Pitti.",
        "Wenn ein Ort auf ein Exponat verweist, untersucht ihr das Archivdokument: Bankbücher, Quittungen, Zunftwappen, Wachssiegel und Kalligrafie.",
        "Ihr verhört fünf Verdächtige und vergleicht ihre Alibis mit den Beweisen.",
        "Plant 2¼ bis 2¾ Stunden mit Pausen ein.",
        "Die offizielle Rekonstruktion und der Prüfschlüssel stehen getrennt ganz hinten. Spielt mit dem druckbaren A4-Dossier oder dem Offline-Handy-PDF im Format 9:16."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die Renaissance-Geschichte, Verschwörungen und sorgfältige Detektivarbeit mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Florenz ab 16: ein Mordfall von 1478 an 12 Orten vom Palazzo Medici Riccardi zum Palazzo Pitti. Verhört fünf Verdächtige und löst den Fall"
    }
  },
  "florence-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Firenze, op twee verschillende routes. In The Lost Invention of Leonardo volgen het kleine mechanische vogeltje Pip en de jonge kunstenares Bianca de schetsen van Leonardo, terwijl een Verzamelaar van Schaduwen met kapmantel van achter stenen pilaren toekijkt. In The Medici Conspiracy wordt in 1478 een jonge klerk dood aangetroffen met een halfverbrand bankboek en een gebroken waszegel, aan de vooravond van de Pazzi-samenzwering. Kinderen verkennen het vlakke centrum, terwijl detectives beide oevers van de Arno oversteken.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "De bogenrij van het Ospedale degli Innocenti, waar Pip verschijnt."
        },
        {
          "name": "De Dom en het Baptisterium",
          "note": "De kathedraal en de Poorten van het Paradijs."
        },
        {
          "name": "Orsanmichele en Il Porcellino",
          "note": "De kerk van de gilden en het bronzen zwijntje."
        },
        {
          "name": "Piazza della Signoria en Ponte Vecchio",
          "note": "Het Palazzo Vecchio, de Loggia dei Lanzi en de brug van het goud."
        },
        {
          "name": "Palazzo Medici Riccardi en San Lorenzo",
          "note": "De start van de detectiveroute."
        },
        {
          "name": "Santa Croce en de Oltrarno",
          "note": "Het mecenaat van de Pazzi, Via Maggio, Santo Spirito en Piazza de' Pitti."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 11 haltes voor de kinderen en 12 plekken voor de volwassenen.",
        "De kinderroute is ongeveer 2,69 km en duurt 1,5 tot 2 uur; de route voor volwassenen is ongeveer 3,9 km en duurt 2,25 tot 2,75 uur.",
        "Ideaal voor twee dagen in Firenze.",
        "Kinderen vergelijken tekeningen met echte gebouwen en zoeken het verstopte blauwe veertje van Pip.",
        "Detectives bestuderen archiefstukken en ondervragen vijf verdachten. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 volgen Pip en Bianca met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar de zaak van de Medici onderzoeken.",
      "metaDescriptionSuggestion": "Bundel Firenze: een Leonardo-speurtocht voor kinderen van 6 tot 12 en een moordmysterie rond de Medici uit 1478 voor 16+, twee wandelingen door Firenze."
    },
    "en": {
      "missionHook": "Two adventures in Florence, on two distinct routes. In The Lost Invention of Leonardo, the tiny mechanical bird Pip and the young artist Bianca follow Leonardo's sketches, while a cloaked Collector of Shadows watches from behind stone pillars. In The Medici Conspiracy, a young clerk is found dead in 1478 with a half-burned ledger and a broken wax seal, on the eve of the Pazzi Conspiracy. Children explore the flat centre, while detectives cross both banks of the Arno.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "The portico of the Ospedale degli Innocenti, where Pip appears."
        },
        {
          "name": "The Duomo and the Baptistery",
          "note": "The cathedral and the Gates of Paradise."
        },
        {
          "name": "Orsanmichele and Il Porcellino",
          "note": "The church of the guilds and the bronze boar."
        },
        {
          "name": "Piazza della Signoria and Ponte Vecchio",
          "note": "Palazzo Vecchio, the Loggia dei Lanzi and the bridge of gold."
        },
        {
          "name": "Palazzo Medici Riccardi and San Lorenzo",
          "note": "The start of the detective route."
        },
        {
          "name": "Santa Croce and the Oltrarno",
          "note": "Pazzi patronage, Via Maggio, Santo Spirito and Piazza de' Pitti."
        }
      ],
      "whatToExpect": [
        "Two complete games: 11 stops for the kids and 12 sites for the adults.",
        "The kids' route is about 2.69 km and takes 1½–2 hours; the adult route is about 3.9 km and takes 2¼–2¾ hours.",
        "Ideal for two days in Florence.",
        "Children compare drawings with real buildings and hunt for Pip's hidden blue feather.",
        "Detectives inspect archival exhibits and cross-examine five suspects. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 follow Pip and Bianca with a grown-up, while teens and adults aged 16+ investigate the Medici case.",
      "metaDescriptionSuggestion": "Florence bundle: a Leonardo treasure hunt for kids aged 6–12 and a 1478 Medici murder mystery for ages 16+, two self-guided walks through Florence."
    },
    "fr": {
      "missionHook": "Deux aventures à Florence, sur deux parcours distincts. Dans The Lost Invention of Leonardo, le petit oiseau mécanique Pip et la jeune artiste Bianca suivent les croquis de Léonard, tandis qu'un Collectionneur d'ombres en cape observe derrière des piliers de pierre. Dans The Medici Conspiracy, un jeune commis est retrouvé mort en 1478 avec un registre à moitié brûlé et un sceau de cire brisé, à la veille de la conjuration des Pazzi. Les enfants explorent le centre plat, tandis que les détectives traversent les deux rives de l'Arno.",
      "whatYouWillSee": [
        {
          "name": "La piazza della Santissima Annunziata",
          "note": "Le portique de l'Ospedale degli Innocenti, où Pip apparaît."
        },
        {
          "name": "Le Duomo et le Baptistère",
          "note": "La cathédrale et les Portes du Paradis."
        },
        {
          "name": "Orsanmichele et Il Porcellino",
          "note": "L'église des corporations et le petit cochon de bronze."
        },
        {
          "name": "La piazza della Signoria et le Ponte Vecchio",
          "note": "Le Palazzo Vecchio, la loggia dei Lanzi et le pont de l'or."
        },
        {
          "name": "Le palazzo Medici Riccardi et San Lorenzo",
          "note": "Le départ du parcours de l'enquête."
        },
        {
          "name": "Santa Croce et l'Oltrarno",
          "note": "Le mécénat des Pazzi, la via Maggio, Santo Spirito et la piazza de' Pitti."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 11 étapes pour les enfants et 12 lieux pour les adultes.",
        "Le parcours enfants fait environ 2,69 km et dure 1 h 30 à 2 h ; le parcours adultes fait environ 3,9 km et dure 2 h 15 à 2 h 45.",
        "Idéal pour deux jours à Florence.",
        "Les enfants comparent des dessins aux vrais bâtiments et cherchent la plume bleue cachée de Pip.",
        "Les détectives examinent des pièces d'archives et interrogent cinq suspects. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans suivent Pip et Bianca avec un adulte, tandis que les ados et adultes dès 16 ans enquêtent sur l'affaire des Médicis.",
      "metaDescriptionSuggestion": "Pack Florence : une chasse au trésor de Léonard pour enfants de 6 à 12 ans et un mystère criminel des Médicis de 1478 dès 16 ans, deux parcours à pied."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Florenz, auf zwei unterschiedlichen Routen. In The Lost Invention of Leonardo folgen der winzige mechanische Vogel Pip und die junge Künstlerin Bianca Leonardos Skizzen, während ein verhüllter Sammler der Schatten hinter steinernen Säulen zusieht. In The Medici Conspiracy wird 1478 ein junger Schreiber tot aufgefunden, mit einem halb verbrannten Buchblatt und einem zerbrochenen Wachssiegel, am Vorabend der Pazzi-Verschwörung. Kinder erkunden das flache Zentrum, während Detektive beide Ufer des Arno überqueren.",
      "whatYouWillSee": [
        {
          "name": "Piazza della Santissima Annunziata",
          "note": "Die Bogenhalle des Ospedale degli Innocenti, wo Pip auftaucht."
        },
        {
          "name": "Der Dom und das Baptisterium",
          "note": "Die Kathedrale und die Paradiespforte."
        },
        {
          "name": "Orsanmichele und Il Porcellino",
          "note": "Die Kirche der Zünfte und das bronzene Wildschwein."
        },
        {
          "name": "Piazza della Signoria und Ponte Vecchio",
          "note": "Der Palazzo Vecchio, die Loggia dei Lanzi und die Brücke des Goldes."
        },
        {
          "name": "Palazzo Medici Riccardi und San Lorenzo",
          "note": "Der Start der Detektivroute."
        },
        {
          "name": "Santa Croce und das Oltrarno",
          "note": "Die Stiftung der Pazzi, Via Maggio, Santo Spirito und Piazza de' Pitti."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 11 Stationen für die Kinder und 12 Orte für die Erwachsenen.",
        "Die Kinderroute ist etwa 2,69 km lang und dauert 1,5 bis 2 Stunden; die Route für Erwachsene ist etwa 3,9 km lang und dauert 2¼ bis 2¾ Stunden.",
        "Ideal für zwei Tage in Florenz.",
        "Kinder vergleichen Zeichnungen mit echten Gebäuden und suchen Pips versteckte blaue Feder.",
        "Detektive untersuchen Archivexponate und verhören fünf Verdächtige. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 folgen Pip und Bianca mit einem Erwachsenen, während Teenager und Erwachsene ab 16 den Medici-Fall untersuchen.",
      "metaDescriptionSuggestion": "Florenz-Paket: eine Leonardo-Schatzsuche für Kinder von 6 bis 12 und ein Medici-Mordfall von 1478 ab 16, zwei selbstgeführte Spaziergänge durch Florenz."
    }
  },
  "berlin-kids": {
    "nl": {
      "missionHook": "Vannacht gebeurde er iets heel bijzonders in Berlijn. Klokslag middernacht bleven alle klokken in een eeuwenoude, verborgen werkplaats onder de stad tegelijk stilstaan, en de gloeiende gouden lijnen op haar grote mechanische kaart van Berlijn vervaagden een voor een in de mist. De ene na de andere verdwenen drie geheime beschermers van Berlijn spoorloos. Bij zonsopgang stond alleen een angstig jong beertje, Bruno, nog op de Alexanderplatz, met de herinnering aan het slaan van reusachtige vleugels en één dringend briefje: vind de beer die nooit had mogen bestaan. Alleen jullie scherpe ogen kunnen hem helpen.",
      "whatYouWillSee": [
        {
          "name": "De Wereldklok op de Alexanderplatz",
          "note": "De beroemde Urania-wereldklok, waar Bruno bij de start wacht."
        },
        {
          "name": "De Berlijnse Fernsehturm en de Marienkirche",
          "note": "De hoge tv-toren en de oude kerk aan het plein."
        },
        {
          "name": "Het Rotes Rathaus",
          "note": "Het rode stadhuis met zijn lange, versierde gevel."
        },
        {
          "name": "Het Nikolaiviertel",
          "note": "Het Knoblauchhaus, Sint-Joris en de draak, en de oude Nikolaikirche."
        },
        {
          "name": "De Stichtingsfontein",
          "note": "De Gründungsbrunnen en het stadszegel in de oude wijk."
        },
        {
          "name": "Het Museuminsel en de Schlossbrücke",
          "note": "Het Humboldt Forum, de Berliner Dom, de reusachtige granieten schaal bij het Altes Museum en de Slotbrug."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over 3,37 km op een vlakke route zonder trappen, van de Alexanderplatz naar de Schlossbrücke.",
        "Bij elk echt monument lees je het verhaal van Bruno en onderzoek je Berlijn zelf.",
        "Bij veel haltes hoort een beeldplaat die je vergelijkt met wat je ziet.",
        "Het verhaal ontvouwt zich in drie bedrijven, van het middernachtelijke spoor tot de grote finale.",
        "Reken op ongeveer 95 minuten met opdrachten en pauzes; er zijn geen toegangstickets nodig. Hints en oplossingen staan apart achteraan; print op A4 of speel offline op je gsm."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 7 tot 10 jaar en een volwassene, die houden van beren, geheimen en details spotten.",
      "metaDescriptionSuggestion": "Speurtocht in Berlijn voor kinderen van 7 tot 10: help beertje Bruno het middernachtelijke spoor volgen langs 12 haltes, tot aan de Schlossbrücke."
    },
    "en": {
      "missionHook": "Something extraordinary happened in Berlin last night. At exactly midnight, every clock inside an ancient hidden workshop beneath the city stopped at once, and the glowing golden lines on its great mechanical map of Berlin began fading into mist. One by one, three of Berlin's secret guardians vanished without a trace. By sunrise, only a frightened young bear named Bruno remained on Alexanderplatz, remembering the beat of enormous wings and one urgent note: find the bear who was never meant to exist. Only your sharp eyes can help him.",
      "whatYouWillSee": [
        {
          "name": "The World Clock on Alexanderplatz",
          "note": "The famous Urania World Clock, where Bruno waits at the start."
        },
        {
          "name": "The Berlin TV Tower and Marienkirche",
          "note": "The tall Fernsehturm and the old church on the square."
        },
        {
          "name": "The Rotes Rathaus",
          "note": "The red town hall with its long decorated facade."
        },
        {
          "name": "The Nikolaiviertel",
          "note": "Knoblauchhaus, St George and the Dragon, and the old Nikolaikirche."
        },
        {
          "name": "The Founding Fountain",
          "note": "The Gründungsbrunnen and the town seal in the old quarter."
        },
        {
          "name": "Museum Island and Schlossbrücke",
          "note": "The Humboldt Forum, Berlin Cathedral, the giant granite bowl at the Altes Museum and the Palace Bridge."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over 3.37 km on a flat, step-free route from Alexanderplatz to Schlossbrücke.",
        "At each real landmark you read Bruno's story and investigate Berlin itself.",
        "Many stops include a visual investigation plate to compare with what you see.",
        "The story unfolds in three acts, from the midnight trail to the grand finale.",
        "Allow about 95 minutes with tasks and breaks; no entry fees. Hints and solutions are kept separately at the back; print on A4 or play offline on your phone."
      ],
      "whoIsItFor": "For families with children aged 7–10 and a grown-up, who love bears, secrets and spotting details.",
      "metaDescriptionSuggestion": "Berlin treasure hunt for kids aged 7–10: help the bear cub Bruno follow the midnight trail across 12 stops, from Alexanderplatz to Schlossbrücke."
    },
    "fr": {
      "missionHook": "Cette nuit, quelque chose d'extraordinaire s'est produit à Berlin. À minuit pile, toutes les horloges d'un ancien atelier caché sous la ville se sont arrêtées en même temps, et les lignes dorées lumineuses de sa grande carte mécanique de Berlin se sont effacées une à une dans la brume. L'un après l'autre, trois des gardiens secrets de Berlin ont disparu sans laisser de trace. Au lever du soleil, seul un jeune ourson effrayé, Bruno, était encore sur l'Alexanderplatz, se souvenant du battement d'ailes immenses et d'un mot urgent : trouve l'ours qui n'aurait jamais dû exister. Seuls vos yeux perçants peuvent l'aider.",
      "whatYouWillSee": [
        {
          "name": "L'Horloge universelle de l'Alexanderplatz",
          "note": "La célèbre horloge Urania, où Bruno attend au départ."
        },
        {
          "name": "La tour de télévision et la Marienkirche",
          "note": "La haute Fernsehturm et la vieille église de la place."
        },
        {
          "name": "Le Rotes Rathaus",
          "note": "L'hôtel de ville rouge avec sa longue façade décorée."
        },
        {
          "name": "Le Nikolaiviertel",
          "note": "La Knoblauchhaus, saint Georges et le dragon, et la vieille Nikolaikirche."
        },
        {
          "name": "La fontaine de la Fondation",
          "note": "La Gründungsbrunnen et le sceau de la ville dans le vieux quartier."
        },
        {
          "name": "L'île aux Musées et le Schlossbrücke",
          "note": "Le Humboldt Forum, la cathédrale de Berlin, la gigantesque vasque de granit de l'Altes Museum et le pont du Château."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur 3,37 km, sur un itinéraire plat et sans marches, de l'Alexanderplatz au Schlossbrücke.",
        "Devant chaque vrai monument, vous lisez l'histoire de Bruno et vous enquêtez sur Berlin même.",
        "Beaucoup d'étapes comprennent une planche d'observation à comparer avec ce que vous voyez.",
        "L'histoire se déroule en trois actes, de la piste de minuit à la grande finale.",
        "Comptez environ 95 minutes avec les défis et les pauses ; aucun billet d'entrée n'est nécessaire. Les indices et les solutions sont rangés à part, à la fin ; imprimez en A4 ou jouez hors ligne sur votre téléphone."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 7 à 10 ans et un adulte, qui aiment les ours, les secrets et les détails à repérer.",
      "metaDescriptionSuggestion": "Chasse au trésor à Berlin pour enfants de 7 à 10 ans : aidez l'ourson Bruno à suivre la piste de minuit sur 12 étapes, jusqu'au Schlossbrücke. À imprimer."
    },
    "de": {
      "missionHook": "Etwas Außergewöhnliches ist letzte Nacht in Berlin geschehen. Genau um Mitternacht blieben alle Uhren in einer uralten verborgenen Werkstatt unter der Stadt auf einmal stehen, und die leuchtenden goldenen Linien auf ihrer großen mechanischen Karte von Berlin begannen, sich im Nebel aufzulösen. Einer nach dem anderen verschwanden drei von Berlins geheimen Hütern spurlos. Bei Sonnenaufgang blieb nur ein verängstigter junger Bär namens Bruno auf dem Alexanderplatz zurück, der sich an den Schlag riesiger Flügel erinnerte und an eine dringende Nachricht: Finde den Bären, den es nie hätte geben dürfen. Nur eure scharfen Augen können ihm helfen.",
      "whatYouWillSee": [
        {
          "name": "Die Weltzeituhr auf dem Alexanderplatz",
          "note": "Die berühmte Urania-Weltzeituhr, wo Bruno am Start wartet."
        },
        {
          "name": "Der Berliner Fernsehturm und die Marienkirche",
          "note": "Der hohe Fernsehturm und die alte Kirche am Platz."
        },
        {
          "name": "Das Rote Rathaus",
          "note": "Das rote Rathaus mit seiner langen verzierten Fassade."
        },
        {
          "name": "Das Nikolaiviertel",
          "note": "Das Knoblauchhaus, St. Georg und der Drache und die alte Nikolaikirche."
        },
        {
          "name": "Der Gründungsbrunnen",
          "note": "Der Gründungsbrunnen und das Stadtsiegel im alten Viertel."
        },
        {
          "name": "Die Museumsinsel und die Schlossbrücke",
          "note": "Das Humboldt Forum, der Berliner Dom, die riesige Granitschale am Alten Museum und die Schlossbrücke."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über 3,37 km auf einer flachen, stufenlosen Route vom Alexanderplatz zur Schlossbrücke.",
        "An jeder echten Sehenswürdigkeit lest ihr Brunos Geschichte und untersucht Berlin selbst.",
        "Viele Stationen enthalten eine Bildtafel zum Untersuchen, die ihr mit dem vergleicht, was ihr seht.",
        "Die Geschichte entfaltet sich in drei Akten, von der Mitternachtsspur bis zum großen Finale.",
        "Plant etwa 95 Minuten mit Aufgaben und Pausen ein; keine Eintrittsgelder. Hinweise und Lösungen stehen getrennt hinten; druckt auf A4 oder spielt offline auf dem Handy."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 7 bis 10 Jahren und einer erwachsenen Begleitung, die Bären, Geheimnisse und das Entdecken von Details mögen.",
      "metaDescriptionSuggestion": "Schatzsuche in Berlin für Kinder von 7 bis 10: Helft dem Bärenjungen Bruno, der Mitternachtsspur über 12 Stationen zu folgen, bis zur Schlossbrücke."
    }
  },
  "berlin-adult": {
    "nl": {
      "missionHook": "Berlijn, 6 november 1989, drie nachten voor de Berlijnse Muur onverwacht openging. Om 23.14 uur kraakte een noodbericht via de kortegolf over een afgeschermde Oost-Berlijnse frequentie, en viel toen stil in geruis. De afzender, cartograaf Lukas Brenner van het Ministerie van Handel, bij de westerse inlichtingendiensten alleen bekend als NACHTIGALL, verdween diezelfde nacht spoorloos. Meer dan vijfendertig jaar later dook een verzegelde envelop op met vier verdachtenprofielen en een spoor langs twaalf plekken. Reconstrueer de laatste uitzending, en zoek uit wie Brenner verraden heeft.",
      "whatYouWillSee": [
        {
          "name": "De Reichstag",
          "note": "Het westelijke portiek van het parlementsgebouw, waar het onderzoek begint."
        },
        {
          "name": "De Brandenburger Tor en de Pariser Platz",
          "note": "De verdeelde poort en de twee paviljoenen van de vroegere dode zone."
        },
        {
          "name": "Potsdamer Platz",
          "note": "De historische verkeerstoren bij het beroemde kruispunt."
        },
        {
          "name": "Het Detlev-Rohwedder-Haus en de Zimmerstraße",
          "note": "Het vroegere ministeriegebouw van de DDR en de naad in de kasseien waar de Muur liep."
        },
        {
          "name": "Checkpoint Charlie en de Gendarmenmarkt",
          "note": "De beroemde grensovergang, de Deutscher Dom en het Konzerthaus."
        },
        {
          "name": "Bebelplatz en Unter den Linden",
          "note": "De Alte Bibliothek, de Staatsoper en het ruiterstandbeeld van Frederik de Grote."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 plekken over 4,44 km door het centrum van Berlijn, van de Reichstag naar Unter den Linden.",
        "Je bestudeert archiefstukken, tekensporen op bouwtekeningen, tijdstempels en alibi's onderweg.",
        "De aanwijzingen gebruiken een vervalste bouwtekening, Romeinse cijfers, Latijnse inscripties en echte details buiten.",
        "Je stelt het onderzoeksbord van de Koude Oorlog samen met negen belangrijke bewijsstukken.",
        "Reken op 125 tot 150 minuten met pauzes; alles is buiten, zonder toegangstickets. Hints en alternatieve opdrachten zijn inbegrepen; speel met het A4-dossier of de offline gsm-pdf."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar die gefascineerd zijn door de Koude Oorlog, het verdeelde Berlijn en spionageverhalen.",
      "metaDescriptionSuggestion": "Detectivezaak in Berlijn voor 16+: een mysterie uit de Koude Oorlog in 1989 langs 12 plekken van de Reichstag tot Unter den Linden. Ontcijfer het bericht."
    },
    "en": {
      "missionHook": "Berlin, 6 November 1989, three nights before the Berlin Wall unexpectedly opened. At 23:14, an emergency shortwave transmission crackled across a restricted East Berlin frequency before cutting to static. Its sender, the Ministry of Trade cartographer Lukas Brenner, known to Western intelligence only as NACHTIGALL, vanished without trace the same night. More than thirty-five years later, a sealed envelope surfaced with four suspect profiles and a twelve-site trail. Reconstruct the final transmission, and find out who betrayed Brenner.",
      "whatYouWillSee": [
        {
          "name": "The Reichstag",
          "note": "The West Portico of the parliament building, where the investigation starts."
        },
        {
          "name": "Brandenburg Gate and Pariser Platz",
          "note": "The divided archway and the twin pavilions of the former dead zone."
        },
        {
          "name": "Potsdamer Platz",
          "note": "The historical traffic tower at the famous crossing."
        },
        {
          "name": "Detlev-Rohwedder-Haus and Zimmerstraße",
          "note": "The former GDR House of Ministries and the seam in the cobblestones where the Wall ran."
        },
        {
          "name": "Checkpoint Charlie and Gendarmenmarkt",
          "note": "The famous crossing point, the Deutscher Dom and the Konzerthaus."
        },
        {
          "name": "Bebelplatz and Unter den Linden",
          "note": "The Alte Bibliothek, the Staatsoper and the equestrian statue of Frederick the Great."
        }
      ],
      "whatToExpect": [
        "Walk 12 sites over 4.44 km through central Berlin, from the Reichstag to Unter den Linden.",
        "You examine archival documents, drafting marks, timestamps and alibis along the walk.",
        "Clues use a forged architectural blueprint, Roman numerals, Latin inscriptions and real outdoor details.",
        "You assemble the Cold War Evidence Review Board with nine key exhibits.",
        "Allow 125–150 minutes with pauses; entirely outdoors, with no entry fees. Hints and alternative challenges are included; play from the A4 dossier or the offline phone PDF."
      ],
      "whoIsItFor": "For adults and teens aged 16+ fascinated by the Cold War, divided Berlin and espionage stories.",
      "metaDescriptionSuggestion": "Berlin detective game for ages 16+: a 1989 Cold War mystery across 12 sites from the Reichstag to Unter den Linden. Reconstruct a lost transmission."
    },
    "fr": {
      "missionHook": "Berlin, 6 novembre 1989, trois nuits avant l'ouverture inattendue du mur de Berlin. À 23 h 14, une transmission d'urgence en ondes courtes a grésillé sur une fréquence est-allemande réservée, avant de se perdre dans les parasites. Son auteur, Lukas Brenner, cartographe au ministère du Commerce, connu des services occidentaux sous le seul nom de NACHTIGALL, a disparu sans laisser de trace la même nuit. Plus de trente-cinq ans plus tard, une enveloppe scellée a refait surface, avec quatre profils de suspects et une piste de douze lieux. Reconstituez la dernière transmission, et découvrez qui a trahi Brenner.",
      "whatYouWillSee": [
        {
          "name": "Le Reichstag",
          "note": "Le portique ouest du parlement, où commence l'enquête."
        },
        {
          "name": "La porte de Brandebourg et la Pariser Platz",
          "note": "L'arche divisée et les deux pavillons de l'ancienne zone morte."
        },
        {
          "name": "La Potsdamer Platz",
          "note": "La tour de circulation historique du célèbre carrefour."
        },
        {
          "name": "La Detlev-Rohwedder-Haus et la Zimmerstraße",
          "note": "L'ancien ministère de la RDA et la couture dans les pavés où passait le Mur."
        },
        {
          "name": "Checkpoint Charlie et le Gendarmenmarkt",
          "note": "Le célèbre point de passage, la Deutscher Dom et le Konzerthaus."
        },
        {
          "name": "La Bebelplatz et Unter den Linden",
          "note": "L'Alte Bibliothek, le Staatsoper et la statue équestre de Frédéric le Grand."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 lieux sur 4,44 km à travers le centre de Berlin, du Reichstag à Unter den Linden.",
        "Vous examinez des documents d'archives, des marques de dessin, des horodatages et des alibis en chemin.",
        "Les indices utilisent un plan d'architecte falsifié, des chiffres romains, des inscriptions latines et de vrais détails en extérieur.",
        "Vous assemblez le tableau des preuves de la guerre froide avec neuf pièces clés.",
        "Comptez 125 à 150 minutes avec les pauses ; tout est en extérieur, sans billet d'entrée. Des indices et des défis alternatifs sont inclus ; jouez avec le dossier A4 ou le PDF mobile hors ligne."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 16 ans fascinés par la guerre froide, Berlin divisé et les histoires d'espionnage.",
      "metaDescriptionSuggestion": "Enquête à Berlin dès 16 ans : un mystère de guerre froide en 1989 à travers 12 lieux, du Reichstag à Unter den Linden. Reconstituez une transmission perdue"
    },
    "de": {
      "missionHook": "Berlin, 6. November 1989, drei Nächte bevor die Berliner Mauer unerwartet geöffnet wurde. Um 23:14 Uhr knisterte eine Notfallsendung auf Kurzwelle über eine gesperrte Ost-Berliner Frequenz, bevor sie im Rauschen verstummte. Ihr Absender, der Kartograf des Ministeriums für Handel Lukas Brenner, westlichen Geheimdiensten nur als NACHTIGALL bekannt, verschwand in derselben Nacht spurlos. Mehr als fünfunddreißig Jahre später tauchte ein versiegelter Umschlag auf, mit vier Verdächtigenprofilen und einer Spur über zwölf Orte. Rekonstruiert die letzte Sendung und findet heraus, wer Brenner verraten hat.",
      "whatYouWillSee": [
        {
          "name": "Der Reichstag",
          "note": "Der Westportikus des Parlamentsgebäudes, wo die Untersuchung beginnt."
        },
        {
          "name": "Das Brandenburger Tor und der Pariser Platz",
          "note": "Der geteilte Torbogen und die Zwillingspavillons der früheren Todeszone."
        },
        {
          "name": "Der Potsdamer Platz",
          "note": "Der historische Verkehrsturm an der berühmten Kreuzung."
        },
        {
          "name": "Detlev-Rohwedder-Haus und Zimmerstraße",
          "note": "Das frühere Haus der Ministerien der DDR und die Naht im Kopfsteinpflaster, wo die Mauer verlief."
        },
        {
          "name": "Checkpoint Charlie und der Gendarmenmarkt",
          "note": "Der berühmte Grenzübergang, der Deutsche Dom und das Konzerthaus."
        },
        {
          "name": "Bebelplatz und Unter den Linden",
          "note": "Die Alte Bibliothek, die Staatsoper und das Reiterstandbild Friedrichs des Großen."
        }
      ],
      "whatToExpect": [
        "Geht 12 Orte über 4,44 km durch das Zentrum Berlins, vom Reichstag bis Unter den Linden.",
        "Ihr untersucht Archivdokumente, Zeichenvermerke, Zeitstempel und Alibis entlang des Weges.",
        "Die Hinweise nutzen einen gefälschten Bauplan, römische Zahlen, lateinische Inschriften und echte Details im Freien.",
        "Ihr stellt die Beweisübersicht des Kalten Krieges mit neun zentralen Exponaten zusammen.",
        "Plant 125 bis 150 Minuten mit Pausen ein; alles im Freien, ohne Eintrittsgelder. Hinweise und alternative Aufgaben sind enthalten; spielt mit dem A4-Dossier oder dem Offline-Handy-PDF."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16, die vom Kalten Krieg, dem geteilten Berlin und Spionagegeschichten fasziniert sind.",
      "metaDescriptionSuggestion": "Detektivspiel in Berlin ab 16: ein Fall aus dem Kalten Krieg von 1989 an 12 Orten vom Reichstag bis Unter den Linden. Rekonstruiert eine verlorene Sendung."
    }
  },
  "berlin-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Berlijn, op twee verschillende routes. In The Secret of the Berlin Bears wordt het jonge beertje Bruno wakker op de Alexanderplatz na een middernachtelijk mysterie waarin drie geheime beschermers verdwenen. In The Last Transmission verdween een cartograaf die bekendstond als NACHTIGALL drie nachten voor de Berlijnse Muur in 1989 openging, met achterlating van een laatste kortegolfbericht. Gezinnen volgen Bruno van de Alexanderplatz naar het Museuminsel, terwijl detectives de Koude Oorlog volgen van de Reichstag naar Unter den Linden.",
      "whatYouWillSee": [
        {
          "name": "De Alexanderplatz",
          "note": "De Wereldklok, waar Bruno bij de start wacht."
        },
        {
          "name": "De tv-toren en het Rotes Rathaus",
          "note": "De Fernsehturm, de Marienkirche en het rode stadhuis."
        },
        {
          "name": "Het Nikolaiviertel",
          "note": "Het Knoblauchhaus, de Nikolaikirche en de Stichtingsfontein."
        },
        {
          "name": "Het Museuminsel",
          "note": "Het Humboldt Forum, de Berliner Dom, het Altes Museum en de Schlossbrücke."
        },
        {
          "name": "De Reichstag en de Brandenburger Tor",
          "note": "De start van het spoor van de Koude Oorlog, met de Pariser Platz."
        },
        {
          "name": "Checkpoint Charlie en Unter den Linden",
          "note": "De beroemde grensovergang, de Gendarmenmarkt, de Bebelplatz en de Staatsoper."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen, elk met 12 haltes.",
        "De kinderroute is 3,37 km en duurt ongeveer 95 minuten; de route voor volwassenen is 4,44 km en duurt 125 tot 150 minuten.",
        "Kinderen vergelijken beeldplaten met echte monumenten.",
        "Detectives bestuderen archiefstukken, alibi's en een vervalste bouwtekening, en bouwen een onderzoeksbord op.",
        "Beide routes zijn buiten en zonder toegangstickets; hints en oplossingen zijn inbegrepen. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 7 tot 10 helpen Bruno met een volwassene, terwijl tieners en volwassenen vanaf 16 jaar de zaak uit de Koude Oorlog onderzoeken.",
      "metaDescriptionSuggestion": "Bundel Berlijn: een berenspeurtocht voor kinderen van 7 tot 10 van de Alexanderplatz tot het Museuminsel en een mysterie uit 1989 voor 16+. Twee routes."
    },
    "en": {
      "missionHook": "Two adventures in Berlin, on two distinct routes. In The Secret of the Berlin Bears, the young bear Bruno wakes on Alexanderplatz after a midnight mystery in which three secret guardians vanished. In The Last Transmission, a cartographer known as NACHTIGALL vanished three nights before the Berlin Wall opened in 1989, leaving a final shortwave message. Families follow Bruno from Alexanderplatz to Museum Island, while detectives trace the Cold War from the Reichstag to Unter den Linden.",
      "whatYouWillSee": [
        {
          "name": "Alexanderplatz",
          "note": "The World Clock, where Bruno waits at the start."
        },
        {
          "name": "The TV Tower and the Rotes Rathaus",
          "note": "The Fernsehturm, Marienkirche and the red town hall."
        },
        {
          "name": "The Nikolaiviertel",
          "note": "Knoblauchhaus, Nikolaikirche and the Founding Fountain."
        },
        {
          "name": "Museum Island",
          "note": "The Humboldt Forum, Berlin Cathedral, the Altes Museum and Schlossbrücke."
        },
        {
          "name": "The Reichstag and Brandenburg Gate",
          "note": "The start of the Cold War trail, with Pariser Platz."
        },
        {
          "name": "Checkpoint Charlie and Unter den Linden",
          "note": "The famous crossing, Gendarmenmarkt, Bebelplatz and the Staatsoper."
        }
      ],
      "whatToExpect": [
        "Two complete games, each with 12 stops.",
        "The kids' route is 3.37 km and takes about 95 minutes; the adult route is 4.44 km and takes 125–150 minutes.",
        "Children compare visual investigation plates with real landmarks.",
        "Detectives examine archival documents, alibis and a forged blueprint, and build an evidence board.",
        "Both routes are outdoors with no entry fees; hints and solutions are included. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 7–10 help Bruno with a grown-up, while teens and adults aged 16+ investigate the Cold War case.",
      "metaDescriptionSuggestion": "Berlin bundle: a bear treasure hunt for kids aged 7–10 from Alexanderplatz to Museum Island and a 1989 Cold War mystery for ages 16+. Two routes."
    },
    "fr": {
      "missionHook": "Deux aventures à Berlin, sur deux parcours distincts. Dans The Secret of the Berlin Bears, le jeune ourson Bruno se réveille sur l'Alexanderplatz après un mystère de minuit où trois gardiens secrets ont disparu. Dans The Last Transmission, un cartographe connu sous le nom de NACHTIGALL a disparu trois nuits avant l'ouverture du mur de Berlin en 1989, laissant un dernier message en ondes courtes. Les familles suivent Bruno de l'Alexanderplatz à l'île aux Musées, tandis que les détectives suivent la guerre froide du Reichstag à Unter den Linden.",
      "whatYouWillSee": [
        {
          "name": "L'Alexanderplatz",
          "note": "L'Horloge universelle, où Bruno attend au départ."
        },
        {
          "name": "La tour de télévision et le Rotes Rathaus",
          "note": "La Fernsehturm, la Marienkirche et l'hôtel de ville rouge."
        },
        {
          "name": "Le Nikolaiviertel",
          "note": "La Knoblauchhaus, la Nikolaikirche et la fontaine de la Fondation."
        },
        {
          "name": "L'île aux Musées",
          "note": "Le Humboldt Forum, la cathédrale de Berlin, l'Altes Museum et le Schlossbrücke."
        },
        {
          "name": "Le Reichstag et la porte de Brandebourg",
          "note": "Le départ de la piste de la guerre froide, avec la Pariser Platz."
        },
        {
          "name": "Checkpoint Charlie et Unter den Linden",
          "note": "Le célèbre point de passage, le Gendarmenmarkt, la Bebelplatz et le Staatsoper."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets, chacun avec 12 étapes.",
        "Le parcours enfants fait 3,37 km et dure environ 95 minutes ; le parcours adultes fait 4,44 km et dure 125 à 150 minutes.",
        "Les enfants comparent des planches d'observation aux vrais monuments.",
        "Les détectives examinent des documents d'archives, des alibis et un plan falsifié, et construisent un tableau de preuves.",
        "Les deux parcours sont en extérieur, sans billet d'entrée ; les indices et les solutions sont inclus. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 7 à 10 ans aident Bruno avec un adulte, tandis que les ados et adultes dès 16 ans enquêtent sur l'affaire de la guerre froide.",
      "metaDescriptionSuggestion": "Pack Berlin : une chasse au trésor des ours pour enfants de 7 à 10 ans, de l'Alexanderplatz à l'île aux Musées, et un mystère de 1989 dès 16 ans."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Berlin, auf zwei unterschiedlichen Routen. In The Secret of the Berlin Bears wacht der junge Bär Bruno auf dem Alexanderplatz auf, nach einem Mitternachtsrätsel, bei dem drei geheime Hüter verschwanden. In The Last Transmission verschwand ein Kartograf, bekannt als NACHTIGALL, drei Nächte bevor die Berliner Mauer 1989 geöffnet wurde, und hinterließ eine letzte Kurzwellenbotschaft. Familien folgen Bruno vom Alexanderplatz zur Museumsinsel, während Detektive dem Kalten Krieg vom Reichstag bis Unter den Linden nachspüren.",
      "whatYouWillSee": [
        {
          "name": "Der Alexanderplatz",
          "note": "Die Weltzeituhr, wo Bruno am Start wartet."
        },
        {
          "name": "Der Fernsehturm und das Rote Rathaus",
          "note": "Der Fernsehturm, die Marienkirche und das rote Rathaus."
        },
        {
          "name": "Das Nikolaiviertel",
          "note": "Das Knoblauchhaus, die Nikolaikirche und der Gründungsbrunnen."
        },
        {
          "name": "Die Museumsinsel",
          "note": "Das Humboldt Forum, der Berliner Dom, das Alte Museum und die Schlossbrücke."
        },
        {
          "name": "Der Reichstag und das Brandenburger Tor",
          "note": "Der Start der Spur durch den Kalten Krieg, mit dem Pariser Platz."
        },
        {
          "name": "Checkpoint Charlie und Unter den Linden",
          "note": "Der berühmte Grenzübergang, der Gendarmenmarkt, der Bebelplatz und die Staatsoper."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele, jedes mit 12 Stationen.",
        "Die Kinderroute ist 3,37 km lang und dauert etwa 95 Minuten; die Route für Erwachsene ist 4,44 km lang und dauert 125 bis 150 Minuten.",
        "Kinder vergleichen Bildtafeln zum Untersuchen mit echten Sehenswürdigkeiten.",
        "Detektive untersuchen Archivdokumente, Alibis und einen gefälschten Bauplan und bauen eine Beweistafel auf.",
        "Beide Routen sind im Freien, ohne Eintrittsgelder; Hinweise und Lösungen sind enthalten. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 7 bis 10 helfen Bruno mit einem Erwachsenen, während Teenager und Erwachsene ab 16 den Fall aus dem Kalten Krieg untersuchen.",
      "metaDescriptionSuggestion": "Berlin-Paket: eine Bären-Schatzsuche für Kinder von 7 bis 10 vom Alexanderplatz zur Museumsinsel und ein Fall aus dem Kalten Krieg von 1989 ab 16."
    }
  },
  "porto-kids": {
    "nl": {
      "missionHook": "Stop alles! Opa Bento is net terug van een wandeling door Porto met zijn reusachtige kartonnen telescoop en een dik leren schetsboek, vol elf wilde tekeningen van de stad. Sommige tekeningen van opa kloppen, andere hebben grappige fouten, en een paar zien er compleet onmogelijk uit, en toch beweert opa dat elke steen echt is. Onmogelijk? lacht zijn kleindochter Inês van tien. Laten we het nakijken! Word de officiële Werkelijkheidscheckers van Porto en volg het dalende pad van de Leeuwenfontein naar de Douro.",
      "whatYouWillSee": [
        {
          "name": "Fonte dos Leões",
          "note": "De ronde stenen fontein met bronzen dieren op de Praça de Gomes Teixeira, bovenaan de route."
        },
        {
          "name": "Casa Escondida en Jardim da Cordoaria",
          "note": "Een verborgen huis en de tuin bij de universiteit."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "De hoge barokke klokkentoren die boven de stad uitsteekt."
        },
        {
          "name": "Praça da Liberdade en het station São Bento",
          "note": "Het plein aan de grote laan en het station dat beroemd is om zijn betegelde hal."
        },
        {
          "name": "Igreja da Misericórdia en Jardim do Infante",
          "note": "Een historische kerk en een tuin op weg naar beneden, naar de rivier."
        },
        {
          "name": "Postigo do Carvão, de Ribeira en de Ponte Dom Luís I",
          "note": "Oude hoekjes aan de rivier, de kleurrijke Ribeira en de grote ijzeren brug over de Douro."
        }
      ],
      "whatToExpect": [
        "Wandel langs 11 haltes over 2,15 km, zachtjes bergaf van de Fonte dos Leões naar de Douro.",
        "Bij elke halte vergelijk je de schetsen van opa Bento met de echte stad en beslis je wat klopt.",
        "Oudere kinderen krijgen bonusopdrachten, zoals details tellen rond een fontein.",
        "Internet, apps, een schaar of andere spullen zijn niet nodig.",
        "Reken op 90 tot 120 minuten; let op de historische trams en gebruik de zebrapaden. Hints en alternatieve zichten staan achteraan, met de oplossingen daarna."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen van 6 tot 12 jaar en een volwassene, die graag fouten zoeken en dingen met hun eigen ogen controleren.",
      "metaDescriptionSuggestion": "Speurtocht in Porto voor kinderen van 6 tot 12: word checker met opa Bento en Inês langs 11 haltes bergaf, van de Leeuwenfontein tot aan de Douro."
    },
    "en": {
      "missionHook": "Stop everything! Grandpa Bento just came back from walking across Porto with his giant cardboard telescope and a thick leather sketchbook, filled with eleven wild drawings of the city. Some of his drawings are true, some have silly mistakes, and a few look completely impossible, yet Grandpa insists every single stone is real. Impossible? laughs his ten-year-old granddaughter Inês. Let's check! Become Porto's official Reality Checkers and follow the downhill trail from the Lion Fountain to the Douro River.",
      "whatYouWillSee": [
        {
          "name": "Fonte dos Leões",
          "note": "The round stone fountain with bronze animals on Praça de Gomes Teixeira, at the top of the route."
        },
        {
          "name": "Casa Escondida and Jardim da Cordoaria",
          "note": "A hidden house and the garden next to the university area."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "The tall baroque bell tower that rises above the city."
        },
        {
          "name": "Praça da Liberdade and São Bento station",
          "note": "The grand avenue square and the station famous for its tiled hall."
        },
        {
          "name": "Igreja da Misericórdia and Jardim do Infante",
          "note": "A historic church and a garden on the way down to the river."
        },
        {
          "name": "Postigo do Carvão, the Ribeira and Ponte Dom Luís I",
          "note": "Old riverside corners, the colourful Ribeira and the great iron bridge over the Douro."
        }
      ],
      "whatToExpect": [
        "Walk 11 stops over 2.15 km, gently downhill from Fonte dos Leões to the Douro.",
        "At each stop you compare Grandpa Bento's sketches with the real city and decide what is true.",
        "Older kids get bonus challenges, such as counting details around a fountain.",
        "No internet, apps, scissors or extra props are needed.",
        "Allow 90–120 minutes; watch for historic trams and use pedestrian crossings. Progressive hints and alternative views are at the back, with the solutions after them."
      ],
      "whoIsItFor": "For families with children aged 6–12 and a grown-up, who love spotting mistakes and checking things with their own eyes.",
      "metaDescriptionSuggestion": "Porto treasure hunt for kids aged 6–12: become Reality Checkers with Grandpa Bento and Inês on 11 downhill stops from the Lion Fountain to the Douro River."
    },
    "fr": {
      "missionHook": "Arrêtez tout ! Papi Bento revient tout juste d'une promenade à travers Porto avec son immense télescope en carton et un épais carnet de croquis en cuir, rempli de onze dessins farfelus de la ville. Certains dessins de papi sont vrais, d'autres ont de drôles d'erreurs, et quelques-uns semblent complètement impossibles, et pourtant papi jure que chaque pierre est réelle. Impossible ? rit sa petite-fille Inês, dix ans. Allons vérifier ! Devenez les Contrôleurs officiels de Porto et suivez le parcours en descente, de la fontaine aux Lions jusqu'au Douro.",
      "whatYouWillSee": [
        {
          "name": "Fonte dos Leões",
          "note": "La fontaine ronde en pierre aux animaux de bronze, sur la praça de Gomes Teixeira, en haut du parcours."
        },
        {
          "name": "Casa Escondida et Jardim da Cordoaria",
          "note": "Une maison cachée et le jardin près de l'université."
        },
        {
          "name": "La Torre dos Clérigos",
          "note": "La haute tour-clocher baroque qui domine la ville."
        },
        {
          "name": "La praça da Liberdade et la gare de São Bento",
          "note": "La place de la grande avenue et la gare célèbre pour son hall carrelé."
        },
        {
          "name": "L'Igreja da Misericórdia et le Jardim do Infante",
          "note": "Une église historique et un jardin sur le chemin de la rivière."
        },
        {
          "name": "Postigo do Carvão, la Ribeira et le pont Dom-Luís Ier",
          "note": "De vieux coins au bord de l'eau, la Ribeira colorée et le grand pont de fer sur le Douro."
        }
      ],
      "whatToExpect": [
        "Parcourez 11 étapes sur 2,15 km, en pente douce de la Fonte dos Leões jusqu'au Douro.",
        "À chaque étape, comparez les croquis de papi Bento avec la vraie ville et décidez ce qui est vrai.",
        "Les plus grands ont des défis bonus, comme compter des détails autour d'une fontaine.",
        "Pas besoin d'internet, d'application, de ciseaux ni d'autre matériel.",
        "Comptez 90 à 120 minutes ; attention aux tramways historiques et utilisez les passages piétons. Les indices progressifs et les vues alternatives sont à la fin, suivis des solutions."
      ],
      "whoIsItFor": "Pour les familles avec des enfants de 6 à 12 ans et un adulte, qui aiment repérer les erreurs et vérifier les choses de leurs propres yeux.",
      "metaDescriptionSuggestion": "Chasse au trésor à Porto pour enfants de 6 à 12 ans : devenez Contrôleurs avec papi Bento et Inês sur 11 étapes en descente, jusqu'au fleuve Douro."
    },
    "de": {
      "missionHook": "Halt, alles stehen bleiben! Großvater Bento ist gerade von einem Spaziergang durch Porto zurückgekommen, mit seinem riesigen Pappteleskop und einem dicken Lederskizzenbuch, voll mit elf wilden Zeichnungen der Stadt. Manche seiner Zeichnungen stimmen, manche haben alberne Fehler, und ein paar sehen völlig unmöglich aus, doch Großvater behauptet, jeder einzelne Stein sei echt. Unmöglich?, lacht seine zehnjährige Enkelin Inês. Das prüfen wir! Werdet Portos offizielle Wirklichkeitsprüfer und folgt der Spur bergab vom Löwenbrunnen bis zum Douro.",
      "whatYouWillSee": [
        {
          "name": "Fonte dos Leões",
          "note": "Der runde Steinbrunnen mit Bronzetieren auf der Praça de Gomes Teixeira, am oberen Ende der Route."
        },
        {
          "name": "Casa Escondida und Jardim da Cordoaria",
          "note": "Ein verstecktes Haus und der Garten neben dem Universitätsviertel."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "Der hohe barocke Glockenturm, der über der Stadt aufragt."
        },
        {
          "name": "Praça da Liberdade und der Bahnhof São Bento",
          "note": "Der große Platz an der Allee und der Bahnhof, berühmt für seine geflieste Halle."
        },
        {
          "name": "Igreja da Misericórdia und Jardim do Infante",
          "note": "Eine historische Kirche und ein Garten auf dem Weg hinunter zum Fluss."
        },
        {
          "name": "Postigo do Carvão, die Ribeira und die Ponte Dom Luís I",
          "note": "Alte Ecken am Fluss, die bunte Ribeira und die große Eisenbrücke über den Douro."
        }
      ],
      "whatToExpect": [
        "Geht 11 Stationen über 2,15 km, sanft bergab von der Fonte dos Leões zum Douro.",
        "An jeder Station vergleicht ihr Großvater Bentos Skizzen mit der echten Stadt und entscheidet, was stimmt.",
        "Ältere Kinder bekommen Bonusaufgaben, etwa Details rund um einen Brunnen zu zählen.",
        "Kein Internet, keine Apps, keine Schere und keine zusätzlichen Requisiten nötig.",
        "Plant 90 bis 120 Minuten ein; achtet auf die historischen Straßenbahnen und nutzt die Fußgängerüberwege. Schrittweise Hinweise und alternative Blickwinkel stehen hinten, danach folgen die Lösungen."
      ],
      "whoIsItFor": "Für Familien mit Kindern von 6 bis 12 Jahren und einer erwachsenen Begleitung, die gern Fehler entdecken und Dinge mit eigenen Augen prüfen.",
      "metaDescriptionSuggestion": "Schatzsuche in Porto für Kinder von 6 bis 12: Werdet Wirklichkeitsprüfer mit Großvater Bento und Inês, über 11 Stationen vom Löwenbrunnen bis zum Douro."
    }
  },
  "porto-adult": {
    "nl": {
      "missionHook": "In 1932, zo vertelt het fictieve verhaal, verdween het geheime gilde van meester-tegelbakkers van Porto, de Orde van de Blauwe Oven. Ze braken hun Meestertegel in stukken en verstopten twaalf aanwijzingen langs de historische heuvelrug van Porto. Het eerste zegel wacht open en bloot op de Praça de Gomes Teixeira, bewaakt door donkere bronzen wezens. Volg de twaalf aantekeningen bergaf naar de rivier, lees de tegels, stenen en inscripties, en leg de gebroken tegel weer samen.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "De Leeuwenfontein met haar gevleugelde wachters, en de gebouwen rond het plein."
        },
        {
          "name": "Rua das Carmelitas en Rua de São Filipe de Nery",
          "note": "De straat van de beroemde boekhandel en de muren van de oude wijk."
        },
        {
          "name": "Praça da Liberdade en São Bento",
          "note": "Het ruiterstandbeeld en het blauwe atrium van het station."
        },
        {
          "name": "Terreiro da Sé",
          "note": "Het plein bij de kathedraal met zijn bijzondere schandpaal."
        },
        {
          "name": "Rua das Flores en Miradouro da Vitória",
          "note": "De oude straat van de goudsmeden en een uitkijkpunt over de daken."
        },
        {
          "name": "De Ribeira, Rua da Alfândega en Praça do Infante",
          "note": "De laatste rivierpoort, het oude douanegebouw en het plein waar de tegel hersteld wordt."
        }
      ],
      "whatToExpect": [
        "Wandel langs 12 haltes over 2,57 km, grotendeels bergaf van de Praça de Gomes Teixeira naar de Praça do Infante.",
        "Elke halte is een opdracht op het terrein, gebaseerd op echte tegels, monumenten, data en inscripties.",
        "Je verzamelt aanwijzingen die naar het laatste mozaïek leiden.",
        "Reken op ongeveer 2 tot 2,5 uur; verwacht granieten trappen op delen van de route.",
        "Er zijn hints inbegrepen, en de oplossingen en de ontknoping zitten apart. Speel met het printbare A4-dossier of de offline gsm-pdf."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 14 jaar, koppels en vrienden die houden van tegels, geschiedenis en een mysterie met uitzicht.",
      "metaDescriptionSuggestion": "Detectivezaak in Porto voor 14+: volg de verdwenen Orde van de Blauwe Oven langs 12 haltes bergaf, van de Praça de Gomes Teixeira naar de Praça do Infante."
    },
    "en": {
      "missionHook": "In 1932, so the fictional story goes, Porto's secret guild of master azulejo tilemakers, the Order of the Blue Kiln, vanished, shattering their Master Azulejo and hiding twelve clues across Porto's historic ridge. The opening seal waits in plain sight on Praça de Gomes Teixeira, watched over by dark bronze creatures. Follow the twelve field entries downhill towards the river, read the tiles, stones and inscriptions, and piece the broken azulejo back together.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "The Lion Fountain with its winged guardians, and the buildings around the square."
        },
        {
          "name": "Rua das Carmelitas and Rua de São Filipe de Nery",
          "note": "The famous bookshop street and the walls of the old quarter."
        },
        {
          "name": "Praça da Liberdade and São Bento",
          "note": "The rider's statue and the blue atrium of the station."
        },
        {
          "name": "Terreiro da Sé",
          "note": "The cathedral square with its unusual pillory."
        },
        {
          "name": "Rua das Flores and Miradouro da Vitória",
          "note": "The old street of goldsmiths and a viewpoint over the rooftops."
        },
        {
          "name": "The Ribeira, Rua da Alfândega and Praça do Infante",
          "note": "The last river gate, the old customs house and the square where the mosaic is restored."
        }
      ],
      "whatToExpect": [
        "Walk 12 stops over 2.57 km, mostly downhill from Praça de Gomes Teixeira to Praça do Infante.",
        "Each stop is a field challenge based on real tiles, monuments, dates and inscriptions.",
        "You collect clues that lead to the final mosaic.",
        "Allow about 2 to 2.5 hours; expect granite stairs on parts of the route.",
        "Progressive hints are included, and the solutions and final revelation are kept separate. Play from the printable A4 dossier or the offline phone PDF."
      ],
      "whoIsItFor": "For adults and teens aged 14+, couples and friends who love tiles, history and a mystery with a view.",
      "metaDescriptionSuggestion": "Porto detective game for ages 14+: follow the lost Order of the Blue Kiln across 12 downhill stops, from Praça de Gomes Teixeira to Praça do Infante."
    },
    "fr": {
      "missionHook": "En 1932, raconte l'histoire fictive, la guilde secrète des maîtres azulejos de Porto, l'Ordre du Four bleu, a disparu après avoir brisé son Azulejo maître et caché douze indices le long de la crête historique de Porto. Le premier sceau attend, bien en vue, sur la praça de Gomes Teixeira, surveillé par de sombres créatures de bronze. Suivez les douze notes en descendant vers la rivière, lisez les carreaux, les pierres et les inscriptions, et reconstituez l'azulejo brisé.",
      "whatYouWillSee": [
        {
          "name": "La praça de Gomes Teixeira",
          "note": "La fontaine aux Lions et ses gardiens ailés, et les bâtiments autour de la place."
        },
        {
          "name": "La rua das Carmelitas et la rua de São Filipe de Nery",
          "note": "La rue de la célèbre librairie et les murs du vieux quartier."
        },
        {
          "name": "La praça da Liberdade et São Bento",
          "note": "La statue équestre et l'atrium bleu de la gare."
        },
        {
          "name": "Le Terreiro da Sé",
          "note": "La place de la cathédrale avec son pilori insolite."
        },
        {
          "name": "La rua das Flores et le Miradouro da Vitória",
          "note": "L'ancienne rue des orfèvres et un belvédère sur les toits."
        },
        {
          "name": "La Ribeira, la rua da Alfândega et la praça do Infante",
          "note": "La dernière porte de la rivière, l'ancienne douane et la place où l'azulejo est restauré."
        }
      ],
      "whatToExpect": [
        "Parcourez 12 étapes sur 2,57 km, surtout en descente, de la praça de Gomes Teixeira à la praça do Infante.",
        "Chaque étape est un défi de terrain fondé sur de vrais carreaux, monuments, dates et inscriptions.",
        "Vous rassemblez des indices qui mènent à la mosaïque finale.",
        "Comptez environ 2 h à 2 h 30 ; attendez-vous à des escaliers de granit sur une partie du parcours.",
        "Des indices progressifs sont inclus, et les solutions et la révélation finale sont rangées à part. Jouez avec le dossier A4 à imprimer ou le PDF mobile hors ligne."
      ],
      "whoIsItFor": "Pour les adultes et les ados dès 14 ans, les couples et les amis qui aiment les azulejos, l'histoire et un mystère avec vue.",
      "metaDescriptionSuggestion": "Enquête à Porto dès 14 ans : suivez l'Ordre disparu du Four bleu sur 12 étapes en descente, de la praça de Gomes Teixeira jusqu'à la praça do Infante."
    },
    "de": {
      "missionHook": "Im Jahr 1932, so erzählt die fiktive Geschichte, verschwand Portos geheime Zunft der Meister der Azulejo-Fliesen, der Orden des Blauen Ofens, zerschlug ihr Meister-Azulejo und versteckte zwölf Hinweise entlang Portos historischem Höhenrücken. Das erste Siegel wartet offen sichtbar auf der Praça de Gomes Teixeira, bewacht von dunklen Bronzetieren. Folgt den zwölf Feldeinträgen bergab Richtung Fluss, lest die Fliesen, Steine und Inschriften und setzt das zerbrochene Azulejo wieder zusammen.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "Der Löwenbrunnen mit seinen geflügelten Wächtern und die Gebäude rund um den Platz."
        },
        {
          "name": "Rua das Carmelitas und Rua de São Filipe de Nery",
          "note": "Die berühmte Buchhandlungsstraße und die Mauern des alten Viertels."
        },
        {
          "name": "Praça da Liberdade und São Bento",
          "note": "Die Reiterstatue und das blaue Atrium des Bahnhofs."
        },
        {
          "name": "Terreiro da Sé",
          "note": "Der Domplatz mit seinem ungewöhnlichen Pranger."
        },
        {
          "name": "Rua das Flores und Miradouro da Vitória",
          "note": "Die alte Straße der Goldschmiede und ein Aussichtspunkt über die Dächer."
        },
        {
          "name": "Die Ribeira, Rua da Alfândega und Praça do Infante",
          "note": "Das letzte Flusstor, das alte Zollhaus und der Platz, wo das Mosaik wiederhergestellt wird."
        }
      ],
      "whatToExpect": [
        "Geht 12 Stationen über 2,57 km, überwiegend bergab von der Praça de Gomes Teixeira zur Praça do Infante.",
        "Jede Station ist eine Feldaufgabe, die auf echten Fliesen, Denkmälern, Daten und Inschriften beruht.",
        "Ihr sammelt Hinweise, die zum abschließenden Mosaik führen.",
        "Plant etwa 2 bis 2,5 Stunden ein; rechnet auf Teilen der Route mit Granittreppen.",
        "Schrittweise Hinweise sind enthalten, und die Lösungen und die abschließende Enthüllung stehen getrennt. Spielt mit dem druckbaren A4-Dossier oder dem Offline-Handy-PDF."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 14, Paare und Freunde, die Fliesen, Geschichte und ein Rätsel mit Aussicht mögen.",
      "metaDescriptionSuggestion": "Detektivspiel in Porto ab 14: Folgt dem verschwundenen Orden des Blauen Ofens über 12 Stationen bergab, von Gomes Teixeira bis zur Praça do Infante."
    }
  },
  "porto-bundle": {
    "nl": {
      "missionHook": "Twee avonturen in Porto, allebei bergaf naar de Douro. In The Impossible City zit het wilde schetsboek van opa Bento vol tekeningen die onmogelijk lijken, en zijn kleindochter Inês wil ze nakijken aan de echte stad. In The Blue Tile Codex verdween in 1932 de fictieve Orde van de Blauwe Oven, die haar Meestertegel in stukken brak en twaalf aanwijzingen langs de historische heuvelrug verborg. Gezinnen worden Werkelijkheidscheckers, terwijl tieners en volwassenen het spoor van de blauwe tegels volgen.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "De Leeuwenfontein, waar beide avonturen beginnen."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "De hoge barokke klokkentoren boven de stad."
        },
        {
          "name": "Het station São Bento",
          "note": "Het station dat beroemd is om zijn betegelde hal."
        },
        {
          "name": "De Ribeira en de Ponte Dom Luís I",
          "note": "De kleurrijke oever en de grote ijzeren brug, waar de kinderroute eindigt."
        },
        {
          "name": "Terreiro da Sé en Rua das Flores",
          "note": "Het plein bij de kathedraal en de oude straat van de goudsmeden."
        },
        {
          "name": "Miradouro da Vitória en Praça do Infante",
          "note": "Een uitkijkpunt over de daken en het plein waar de route voor volwassenen eindigt."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen: 11 haltes voor de kinderen en 12 haltes voor de volwassenen.",
        "De kinderroute is 2,15 km en duurt 90 tot 120 minuten; de route voor volwassenen is 2,57 km en duurt ongeveer 2 tot 2,5 uur.",
        "Kinderen vergelijken de schetsen van opa Bento met de echte stad.",
        "Detectives lossen opdrachten op die gebaseerd zijn op echte tegels, monumenten, data en inscripties.",
        "Verwacht enkele granieten trappen op de route voor volwassenen; hints en oplossingen zijn inbegrepen. Print op A4 of speel offline op je gsm; de spelbestanden zijn in het Engels."
      ],
      "whoIsItFor": "Voor het hele gezin: kinderen van 6 tot 12 worden Werkelijkheidscheckers met een volwassene, terwijl tieners en volwassenen vanaf 14 jaar het mysterie van de blauwe tegels volgen.",
      "metaDescriptionSuggestion": "Bundel Porto: een speurtocht voor Werkelijkheidscheckers van 6 tot 12 en het mysterie The Blue Tile Codex voor 14+, twee wandelingen bergaf naar de Douro."
    },
    "en": {
      "missionHook": "Two adventures in Porto, both heading downhill towards the Douro. In The Impossible City, Grandpa Bento's wild sketchbook is full of drawings that look impossible, and his granddaughter Inês wants to check them against the real city. In The Blue Tile Codex, the fictional Order of the Blue Kiln vanished in 1932, shattering its Master Azulejo and hiding twelve clues across the historic ridge. Families become Reality Checkers, while teens and adults follow the trail of the blue tiles.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "The Lion Fountain, where both adventures begin."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "The tall baroque bell tower above the city."
        },
        {
          "name": "São Bento station",
          "note": "The station famous for its tiled hall."
        },
        {
          "name": "The Ribeira and Ponte Dom Luís I",
          "note": "The colourful riverside and the great iron bridge, where the children's route ends."
        },
        {
          "name": "Terreiro da Sé and Rua das Flores",
          "note": "The cathedral square and the old street of goldsmiths."
        },
        {
          "name": "Miradouro da Vitória and Praça do Infante",
          "note": "A viewpoint over the rooftops and the square where the adult route ends."
        }
      ],
      "whatToExpect": [
        "Two complete games: 11 stops for the kids and 12 stops for the adults.",
        "The kids' route is 2.15 km and takes 90–120 minutes; the adult route is 2.57 km and takes about 2 to 2.5 hours.",
        "Children compare Grandpa Bento's sketches with the real city.",
        "Detectives solve field challenges based on real tiles, monuments, dates and inscriptions.",
        "Expect some granite stairs on the adult route; hints and solutions are included. Print on A4 or play offline on your phone; the game files are in English."
      ],
      "whoIsItFor": "For the whole family: children aged 6–12 become Reality Checkers with a grown-up, while teens and adults aged 14+ follow the blue tile mystery.",
      "metaDescriptionSuggestion": "Porto bundle: a reality-check treasure hunt for kids aged 6–12 and The Blue Tile Codex mystery for ages 14+, two self-guided downhill walks to the Douro."
    },
    "fr": {
      "missionHook": "Deux aventures à Porto, toutes deux en descente vers le Douro. Dans The Impossible City, le carnet de croquis farfelu de papi Bento est plein de dessins qui semblent impossibles, et sa petite-fille Inês veut les vérifier face à la vraie ville. Dans The Blue Tile Codex, le fictif Ordre du Four bleu a disparu en 1932, après avoir brisé son Azulejo maître et caché douze indices le long de la crête historique. Les familles deviennent Contrôleurs, tandis que les ados et les adultes suivent la piste des azulejos bleus.",
      "whatYouWillSee": [
        {
          "name": "La praça de Gomes Teixeira",
          "note": "La fontaine aux Lions, où commencent les deux aventures."
        },
        {
          "name": "La Torre dos Clérigos",
          "note": "La haute tour-clocher baroque au-dessus de la ville."
        },
        {
          "name": "La gare de São Bento",
          "note": "La gare célèbre pour son hall carrelé."
        },
        {
          "name": "La Ribeira et le pont Dom-Luís Ier",
          "note": "Les quais colorés et le grand pont de fer, où s'achève le parcours des enfants."
        },
        {
          "name": "Le Terreiro da Sé et la rua das Flores",
          "note": "La place de la cathédrale et l'ancienne rue des orfèvres."
        },
        {
          "name": "Le Miradouro da Vitória et la praça do Infante",
          "note": "Un belvédère sur les toits et la place où s'achève le parcours adultes."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets : 11 étapes pour les enfants et 12 étapes pour les adultes.",
        "Le parcours enfants fait 2,15 km et dure 90 à 120 minutes ; le parcours adultes fait 2,57 km et dure environ 2 h à 2 h 30.",
        "Les enfants comparent les croquis de papi Bento avec la vraie ville.",
        "Les détectives relèvent des défis fondés sur de vrais carreaux, monuments, dates et inscriptions.",
        "Attendez-vous à quelques escaliers de granit sur le parcours adultes ; les indices et les solutions sont inclus. Imprimez en A4 ou jouez hors ligne sur votre téléphone ; les fichiers du jeu sont en anglais."
      ],
      "whoIsItFor": "Pour toute la famille : les enfants de 6 à 12 ans deviennent Contrôleurs avec un adulte, tandis que les ados et adultes dès 14 ans suivent le mystère des azulejos bleus.",
      "metaDescriptionSuggestion": "Pack Porto : une chasse au trésor de Contrôleurs pour enfants de 6 à 12 ans et le mystère The Blue Tile Codex dès 14 ans, deux parcours vers le Douro."
    },
    "de": {
      "missionHook": "Zwei Abenteuer in Porto, beide bergab Richtung Douro. In The Impossible City ist das wilde Skizzenbuch von Großvater Bento voller Zeichnungen, die unmöglich aussehen, und seine Enkelin Inês will sie an der echten Stadt prüfen. In The Blue Tile Codex verschwand 1932 der fiktive Orden des Blauen Ofens, zerschlug sein Meister-Azulejo und versteckte zwölf Hinweise entlang des historischen Höhenrückens. Familien werden zu Wirklichkeitsprüfern, während Teenager und Erwachsene der Spur der blauen Fliesen folgen.",
      "whatYouWillSee": [
        {
          "name": "Praça de Gomes Teixeira",
          "note": "Der Löwenbrunnen, wo beide Abenteuer beginnen."
        },
        {
          "name": "Torre dos Clérigos",
          "note": "Der hohe barocke Glockenturm über der Stadt."
        },
        {
          "name": "Der Bahnhof São Bento",
          "note": "Der Bahnhof, berühmt für seine geflieste Halle."
        },
        {
          "name": "Die Ribeira und die Ponte Dom Luís I",
          "note": "Das bunte Flussufer und die große Eisenbrücke, wo die Kinderroute endet."
        },
        {
          "name": "Terreiro da Sé und Rua das Flores",
          "note": "Der Domplatz und die alte Straße der Goldschmiede."
        },
        {
          "name": "Miradouro da Vitória und Praça do Infante",
          "note": "Ein Aussichtspunkt über die Dächer und der Platz, wo die Route für Erwachsene endet."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele: 11 Stationen für die Kinder und 12 Stationen für die Erwachsenen.",
        "Die Kinderroute ist 2,15 km lang und dauert 90 bis 120 Minuten; die Route für Erwachsene ist 2,57 km lang und dauert etwa 2 bis 2,5 Stunden.",
        "Kinder vergleichen Großvater Bentos Skizzen mit der echten Stadt.",
        "Detektive lösen Feldaufgaben, die auf echten Fliesen, Denkmälern, Daten und Inschriften beruhen.",
        "Rechnet auf der Route für Erwachsene mit einigen Granittreppen; Hinweise und Lösungen sind enthalten. Druckt auf A4 oder spielt offline auf dem Handy; die Spieldateien sind auf Englisch."
      ],
      "whoIsItFor": "Für die ganze Familie: Kinder von 6 bis 12 werden mit einem Erwachsenen zu Wirklichkeitsprüfern, während Teenager und Erwachsene ab 14 dem Rätsel der blauen Fliesen folgen.",
      "metaDescriptionSuggestion": "Porto-Paket: eine Schatzsuche zum Wirklichkeitsprüfen für Kinder von 6 bis 12 und das Rätsel The Blue Tile Codex ab 14, zwei Spaziergänge zum Douro."
    }
  },
  "lisbon-adult": {
    "nl": {
      "missionHook": "Oktober 1941. Neutraal Lissabon is de laatste open haven van Europa. Vanavond om middernacht vervallen de transitvisa van arts Dr. Clara Lindemann en haar tienjarige dochter Hannah. Hun enige uitweg is het neutrale schip Alvorada. Volg het inktregister van de verdwenen koerier Tomasz bergaf van Príncipe Real naar Cais do Sodré, toets elke potloodnotitie van Vesper aan de echte straten en ontgrendel de drie havensloten voor middernacht.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Start onder de grote ceder bij de centrale vijver waar Clara’s briefje begint."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "Het boventerras met zicht over de benedenstad richting de kasteelheuvel."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "De historische kabeltramhelling waar de derde halte en het geponste tramkaartje samenkomen."
        },
        {
          "name": "Bairro Alto & Chiado",
          "note": "Azulejo-portalen, stille steegjes en pleinen waar inkt en potlood elkaar tegenspreken."
        },
        {
          "name": "Cais do Sodré",
          "note": "De kade aan de Taag waar de drie havensloten en de ontknoping wachten."
        }
      ],
      "whatToExpect": [
        "12 haltes bergaf over 3,16 km (90–150 min) van Príncipe Real naar Cais do Sodré, 100% offline.",
        "Vergelijk aan elke halte Tomasz’ inktregister en Vespers potloodnotities met echte details op straat.",
        "Houd je bevestigde bevindingen bij in het Field Dossier en ontgrendel drie havensloten.",
        "Kies 1 van de 7 speltalen (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT) — los van de websitetaal.",
        "Ontvang automatisch alle 3 formaten: Smartphone Interactive (9:16), A4 Kleur en A4 Ink-Saver, incl. hints en oplossingen."
      ],
      "whoIsItFor": "Voor volwassenen en tieners vanaf 16 jaar, koppels, vrienden of reizigers die houden van historische spionagemysteries en codes.",
      "metaDescriptionSuggestion": "Lissabon 1941 (16+): wandelend spionagemysterie van Príncipe Real naar Cais do Sodré. 12 haltes, 3,16 km, 7 talen & 3 PDF-formaten."
    },
    "en": {
      "missionHook": "October 1941. Neutral Lisbon is Europe’s last open harbour. Tonight at midnight, the transit visas of physician Dr Clara Lindemann and her ten-year-old daughter Hannah expire. Their only passage out is aboard the neutral liner Alvorada. Follow vanished courier Tomasz’s ink ledger downhill from Príncipe Real to Cais do Sodré, test every pencil claim signed by Vesper against the real streets, and clear all three harbour locks before midnight.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Begin beneath the great cedar beside the ornamental lake where Clara’s note opens the ledger."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "The upper terrace overlooking the lower town and castle hill."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "The historic funicular lane where Stop 3 and a twice-punched tram ticket meet."
        },
        {
          "name": "Bairro Alto & Chiado",
          "note": "Tiled doorways, quiet alleys and squares where ink and pencil contradict each other."
        },
        {
          "name": "Cais do Sodré",
          "note": "The Tagus waterfront where all three harbour locks come together before midnight."
        }
      ],
      "whatToExpect": [
        "12 downhill stops over 3.16 km (90–150 min) from Príncipe Real to Cais do Sodré, 100% offline.",
        "At every stop, weigh Tomasz’s ink ledger against Vesper’s pencil margin using real street details.",
        "Record confirmed findings in your Field Dossier to clear three harbour locks at the finale.",
        "Choose any of 7 game languages (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT), independent of site language.",
        "Receive all 3 formats automatically: Smartphone Interactive (9:16), A4 Premium Colour and A4 Ink-Saver, with sealed hints and solutions."
      ],
      "whoIsItFor": "For adults and teens aged 16+, couples, friends or travellers who love historical espionage mysteries, ciphers and real-world observation.",
      "metaDescriptionSuggestion": "Lisbon 1941 (16+): walking espionage mystery from Príncipe Real to Cais do Sodré. 12 stops, 3.16 km, 7 languages & 3 PDF formats."
    },
    "fr": {
      "missionHook": "Octobre 1941. Lisbonne neutre est le dernier port ouvert d’Europe. À minuit, les visas de transit du Dr Clara Lindemann et de sa fille Hannah expirent. Leur seul passage est le paquebot Alvorada. Suivez le registre à l’encre du courrier disparu Tomasz en descente de Príncipe Real à Cais do Sodré, confrontez chaque note au crayon de Vesper aux vraies rues et débloquez les trois verrous du port.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Départ sous le grand cèdre près du bassin où la lettre de Clara ouvre le dossier."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "La terrasse supérieure avec vue sur la ville basse et la colline du château."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "La montée du funiculaire historique où vous attendent l’étape 3 et le ticket poinçonné."
        },
        {
          "name": "Bairro Alto & Chiado",
          "note": "Portails d’azulejos, ruelles calmes et places où l’encre et le crayon s’opposent."
        },
        {
          "name": "Cais do Sodré",
          "note": "Le quai du Tage où se dénouent les trois verrous du port avant minuit."
        }
      ],
      "whatToExpect": [
        "12 étapes en descente sur 3,16 km (90–150 min) de Príncipe Real à Cais do Sodré, 100 % hors ligne.",
        "À chaque étape, vérifiez le registre de Tomasz et les notes de Vesper grâce aux vrais détails de la rue.",
        "Consignez vos preuves dans le dossier de terrain pour ouvrir les trois verrous portuaires.",
        "Choisissez 1 des 7 langues de jeu (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT).",
        "Recevez automatiquement les 3 formats : Smartphone Interactif (9:16), A4 Couleur et A4 Éco-Encre, indices et solutions inclus."
      ],
      "whoIsItFor": "Pour adultes et ados dès 16 ans, couples, amis ou voyageurs amateurs d’espionnage historique et d’énigmes en plein air.",
      "metaDescriptionSuggestion": "Lisbonne 1941 (16+) : jeu d’espionnage à pied de Príncipe Real à Cais do Sodré. 12 étapes, 3,16 km, 7 langues et 3 formats PDF."
    },
    "de": {
      "missionHook": "Oktober 1941. Das neutrale Lissabon ist Europas letzter offener Hafen. Um Mitternacht laufen die Transitvisa von Ärztin Dr. Clara Lindemann und ihrer Tochter Hannah ab. Ihre einzige Passage ist die Alvorada. Folge dem Tinten-Register des verschwundenen Kuriers Tomasz bergab von Príncipe Real zum Cais do Sodré, prüfe Vespers Bleistiftnotizen an den echten Straßen und öffne alle drei Hafenschlösser.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Start unter der großen Zeder am Zierteich, wo Claras Notiz den Fall eröffnet."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "Die obere Terrasse mit Blick über die Unterstadt zum Burghügel."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "Die historische Standseilbahn-Gasse für Station 3 und das gelochte Ticket."
        },
        {
          "name": "Bairro Alto & Chiado",
          "note": "Azulejo-Portale, ruhige Gassen und Plätze voller Widersprüche zwischen Tinte und Bleistift."
        },
        {
          "name": "Cais do Sodré",
          "note": "Der Kai am Tejo, an dem sich vor Mitternacht alle drei Hafenschlösser schließen."
        }
      ],
      "whatToExpect": [
        "12 Stationen bergab über 3,16 km (90–150 Min.) von Príncipe Real zum Cais do Sodré, 100 % offline.",
        "Vergleiche an jeder Station Tomasz’ Register und Vespers Randnotizen mit echten Details vor Ort.",
        "Sammle deine Beweise im Feld-Dossier und entschlüssele drei Hafenschlösser.",
        "Wähle 1 von 7 Spielsprachen (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT).",
        "Erhalte automatisch alle 3 Formate: Smartphone Interaktiv (9:16), A4 Farbe und A4 Ink-Saver inkl. Hinweisen & Lösungen."
      ],
      "whoIsItFor": "Für Erwachsene und Jugendliche ab 16 Jahren, Paare, Freunde und Reisende mit Lust auf historische Spionage-Rätsel.",
      "metaDescriptionSuggestion": "Lissabon 1941 (16+): Spionage-Stadtspiel bergab von Príncipe Real zum Cais do Sodré. 12 Stationen, 3,16 km, 7 Sprachen & 3 PDF-Formate."
    },
    "es": {
      "missionHook": "Octubre de 1941. La Lisboa neutral es el último puerto abierto de Europa. Esta noche a medianoche caducan los visados de la doctora Clara Lindemann y su hija Hannah. Su único pasaje es el buque Alvorada. Sigue el registro del correo desaparecido Tomasz cuesta abajo desde Príncipe Real hasta Cais do Sodré, contrasta cada nota de Vesper con las calles reales y abre los tres cierres del puerto.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Comienzo bajo el gran cedro junto al estanque donde la nota de Clara inicia el dossier."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "La terraza superior con vistas sobre la ciudad baja hacia la colina del castillo."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "La histórica cuesta del funicular donde confluyen la parada 3 y el billete perforado."
        },
        {
          "name": "Bairro Alto y Chiado",
          "note": "Portales de azulejos, callejuelas y plazas donde tinta y lápiz se contradicen."
        },
        {
          "name": "Cais do Sodré",
          "note": "El muelle junto al Tajo donde se resuelven los tres cierres del puerto antes de medianoche."
        }
      ],
      "whatToExpect": [
        "12 paradas cuesta abajo en 3,16 km (90–150 min) de Príncipe Real a Cais do Sodré, 100 % sin conexión.",
        "Comprueba en cada parada el registro de Tomasz frente a las notas a lápiz de Vesper en la calle real.",
        "Anota tus hallazgos en el dossier de campo para abrir los tres cierres portuarios.",
        "Elige 1 de los 7 idiomas de juego (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT).",
        "Recibe automáticamente los 3 formatos: Smartphone Interactivo (9:16), A4 Color y A4 Ahorro de Tinta, con pistas y soluciones."
      ],
      "whoIsItFor": "Para adultos y jóvenes desde 16 años, parejas, amigos o viajeros amantes del espionaje histórico y los códigos.",
      "metaDescriptionSuggestion": "Lisboa 1941 (16+): misterio de espionaje a pie de Príncipe Real a Cais do Sodré. 12 paradas, 3,16 km, 7 idiomas y 3 formatos PDF."
    },
    "it": {
      "missionHook": "Ottobre 1941. La Lisbona neutrale è l’ultimo porto aperto d’Europa. A mezzanotte scadono i visti della dottoressa Clara Lindemann e di sua figlia Hannah. L’unica via d’uscita è la nave Alvorada. Segui il registro del corriere scomparso Tomasz in discesa da Príncipe Real a Cais do Sodré, verifica ogni nota a matita di Vesper sulle strade reali e sblocca i tre sigilli del porto.",
      "whatYouWillSee": [
        {
          "name": "Jardim do Príncipe Real",
          "note": "Partenza sotto il grande cedro presso il laghetto dove il biglietto di Clara apre il dossier."
        },
        {
          "name": "Miradouro de São Pedro de Alcântara",
          "note": "La terrazza superiore affacciata sulla città bassa e sulla collina del castello."
        },
        {
          "name": "Elevador da Glória — Calçada da Glória",
          "note": "La storica salita della funicolare con la tappa 3 e il biglietto forato."
        },
        {
          "name": "Bairro Alto e Chiado",
          "note": "Portali in azulejos, vicoli e piazze dove inchiostro e matita si contraddicono."
        },
        {
          "name": "Cais do Sodré",
          "note": "Il molo sul Tago dove si decidono i tre sigilli del porto prima di mezzanotte."
        }
      ],
      "whatToExpect": [
        "12 tappe in discesa su 3,16 km (90–150 min) da Príncipe Real a Cais do Sodré, 100 % offline.",
        "Confronta a ogni tappa il registro di Tomasz e le note di Vesper con i veri dettagli della città.",
        "Annota le prove nel dossier di campo per sbloccare i tre sigilli del porto.",
        "Scegli 1 delle 7 lingue di gioco (NL-BE, EN-GB, FR-FR, DE-DE, ES-ES, IT-IT, PT-PT).",
        "Ricevi automaticamente tutti e 3 i formati: Smartphone Interattivo (9:16), A4 Colore e A4 Ink-Saver, con indizi e soluzioni."
      ],
      "whoIsItFor": "Per adulti e ragazzi dai 16 anni in su, coppie, amici o viaggiatori appassionati di spionaggio storico ed enigmi all’aperto.",
      "metaDescriptionSuggestion": "Lisbona 1941 (16+): gioco di spionaggio a piedi da Príncipe Real a Cais do Sodré. 12 tappe, 3,16 km, 7 lingue e 3 formati PDF."
    }
  },
  "lisbon-bundle": {
    "nl": {
      "missionHook": "Twee complete Lissabon-avonturen in één voordelige bundel (€19,95). Kinderen (kies 6–8 of 9–12 jaar) zoeken het Verloren Azulejo-Kompas langs de Baixa en de Taag, terwijl volwassenen en tieners (16+) het 1941-spionagemysterie bergaf van Príncipe Real naar Cais do Sodré ontrafelen. Kies je leeftijdsgroep en 1 van de 7 speltalen en ontvang meteen alle 6 PDF’s.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas & Baixa",
          "note": "Het startpunt van de kinderspeurtocht langs pleinen, tegelgevels en de Taag."
        },
        {
          "name": "Casa dos Bicos",
          "note": "De beroemde puntgevel waar de kinderroute eindigt."
        },
        {
          "name": "Jardim do Príncipe Real & Miradouro",
          "note": "De start en het panoramaterras van Lissabon 1941."
        },
        {
          "name": "Elevador da Glória & Bairro Alto",
          "note": "Historische tramrails en azulejo-straten op de volwassenenroute."
        },
        {
          "name": "Cais do Sodré",
          "note": "De havenkade voor de finale van De Laatste Overtocht."
        }
      ],
      "whatToExpect": [
        "Twee volledige spellen (24 haltes samen): 2,48 km voor kinderen en 3,16 km bergaf voor volwassenen (16+).",
        "Kies de kinderleeftijd (6–8 of 9–12 jaar) én 1 van de 7 speltalen (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Automatische levering van alle 6 PDF’s: Smartphone Interactive (9:16), A4 Kleur en A4 Ink-Saver voor beide spellen.",
        "100% offline te spelen op eigen tempo, op twee verschillende dagen of elk met een eigen dossier.",
        "Inclusief stapsgewijze hints en oplossingen achteraan elk spel."
      ],
      "whoIsItFor": "Voor gezinnen met kinderen (6–12) en tieners of volwassenen (16+) die Lissabon met beide spellen willen beleven en €4,95 besparen.",
      "metaDescriptionSuggestion": "Lissabon Bundel (€19,95): kinderspeurtocht (6–8 of 9–12) + Lissabon 1941 (16+) samen. 24 haltes, 7 speltalen en 6 PDF’s inbegrepen."
    },
    "en": {
      "missionHook": "Two complete Lisbon walking games in one value bundle (€19.95). Kids (pick ages 6–8 or 9–12) hunt for The Lost Azulejo Compass across Baixa and the riverfront, while adults and teens (16+) solve Lisbon 1941 — The Last Passage downhill from Príncipe Real to Cais do Sodré. Pick your kids’ age band and any of 7 game languages to receive all 6 PDFs.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas & Baixa",
          "note": "The starting point of the kids’ trail along squares, tiled facades and the river."
        },
        {
          "name": "Casa dos Bicos",
          "note": "The spiked Renaissance facade where the kids’ adventure concludes."
        },
        {
          "name": "Jardim do Príncipe Real & Miradouro",
          "note": "The opening cedar garden and terrace overlook of Lisbon 1941."
        },
        {
          "name": "Elevador da Glória & Bairro Alto",
          "note": "Historic funicular rails and tiled alleys on the adult espionage route."
        },
        {
          "name": "Cais do Sodré",
          "note": "The Tagus quay where The Last Passage reaches its midnight finale."
        }
      ],
      "whatToExpect": [
        "Two full games (24 stops total): 2.48 km for kids and 3.16 km downhill for adults (16+).",
        "Choose the kids’ age band (6–8 or 9–12) plus any of 7 game languages (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Automatic delivery of all 6 PDFs: Smartphone Interactive (9:16), A4 Premium Colour and A4 Ink-Saver for both games.",
        "100% offline at your own pace — play on two separate days or split into two teams.",
        "Includes progressive hints and solutions at the back of each dossier."
      ],
      "whoIsItFor": "For families with kids (6–12) and teens or adults (16+) who want both Lisbon adventures together and save €4.95.",
      "metaDescriptionSuggestion": "Lisbon Bundle (€19.95): Kids’ treasure hunt (6–8 or 9–12) + Lisbon 1941 (16+) together. 24 stops, 7 game languages & 6 PDFs included."
    },
    "fr": {
      "missionHook": "Deux jeux de piste complets à Lisbonne dans un seul pack avantageux (19,95 €). Les enfants (6–8 ou 9–12 ans au choix) suivent La Boussole d’Azulejos Perdue, tandis que les adultes et ados (16+) mènent l’enquête Lisbonne 1941 en descente de Príncipe Real à Cais do Sodré. Choisissez la tranche d’âge et 1 des 7 langues pour recevoir les 6 PDF.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas & Baixa",
          "note": "Départ du jeu enfants entre places historiques, azulejos et bord du Tage."
        },
        {
          "name": "Casa dos Bicos",
          "note": "La célèbre façade à pointes où se conclut le parcours enfants."
        },
        {
          "name": "Jardim do Príncipe Real & Miradouro",
          "note": "Le jardin du cèdre et le belvédère du jeu Lisbonne 1941."
        },
        {
          "name": "Elevador da Glória & Bairro Alto",
          "note": "Rails du funiculaire et ruelles d’azulejos sur le parcours adultes."
        },
        {
          "name": "Cais do Sodré",
          "note": "Le quai du Tage où s’achève La Dernière Traversée."
        }
      ],
      "whatToExpect": [
        "Deux jeux complets (24 étapes au total) : 2,48 km pour enfants et 3,16 km en descente pour adultes (16+).",
        "Choisissez l’âge enfants (6–8 ou 9–12 ans) et 1 des 7 langues de jeu (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Livraison automatique des 6 PDF : Smartphone Interactif (9:16), A4 Couleur et A4 Éco-Encre pour les deux jeux.",
        "100 % hors ligne à votre rythme, sur deux jours ou en deux équipes.",
        "Indices progressifs et solutions inclus à la fin de chaque jeu."
      ],
      "whoIsItFor": "Pour les familles avec enfants (6–12 ans) et ados ou adultes (16+) souhaitant profiter des deux jeux à Lisbonne et économiser 4,95 €.",
      "metaDescriptionSuggestion": "Pack Lisbonne (19,95 €) : jeu enfants (6–8 ou 9–12 ans) + Lisbonne 1941 (16+) réunis. 24 étapes, 7 langues de jeu et 6 PDF inclus."
    },
    "de": {
      "missionHook": "Zwei komplette Lissabon-Stadtspiele in einem Vorteilspaket (19,95 €). Kinder (6–8 oder 9–12 Jahre nach Wahl) suchen den Verlorenen Azulejo-Kompass, während Erwachsene und Jugendliche (16+) Lissabon 1941 bergab von Príncipe Real zum Cais do Sodré lösen. Wähle die Kinder-Altersstufe und 1 von 7 Spielsprachen für alle 6 PDFs.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas & Baixa",
          "note": "Start der Kinder-Schatzsuche entlang historischer Plätze und des Tejo."
        },
        {
          "name": "Casa dos Bicos",
          "note": "Die berühmte Steinfassade am Ziel der Kinderroute."
        },
        {
          "name": "Jardim do Príncipe Real & Miradouro",
          "note": "Zederngarten und Aussichtsterrasse zum Start von Lissabon 1941."
        },
        {
          "name": "Elevador da Glória & Bairro Alto",
          "note": "Standseilbahn-Gasse und Azulejo-Gassen auf der Erwachsenenroute."
        },
        {
          "name": "Cais do Sodré",
          "note": "Der Hafen-Kai für das Finale von Die Letzte Überfahrt."
        }
      ],
      "whatToExpect": [
        "Zwei vollständige Spiele (24 Stationen): 2,48 km für Kinder und 3,16 km bergab für Erwachsene (16+).",
        "Wähle die Kinder-Altersstufe (6–8 oder 9–12 Jahre) sowie 1 von 7 Spielsprachen (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Automatische Lieferung aller 6 PDFs: Smartphone Interaktiv (9:16), A4 Farbe und A4 Ink-Saver für beide Spiele.",
        "100 % offline im eigenen Tempo, an zwei Tagen oder parallel spielbar.",
        "Inklusive gestaffelter Hinweise und Lösungen am Ende jedes Dossiers."
      ],
      "whoIsItFor": "Für Familien mit Kindern (6–12) und Jugendlichen oder Erwachsenen (16+), die beide Lissabon-Abenteuer kombinieren und 4,95 € sparen möchten.",
      "metaDescriptionSuggestion": "Lissabon-Paket (19,95 €): Kinderspiel (6–8 oder 9–12) + Lissabon 1941 (16+) zusammen. 24 Stationen, 7 Spielsprachen & 6 PDFs."
    },
    "es": {
      "missionHook": "Dos juegos completos por Lisboa en un solo pack (19,95 €). Los niños (elige 6–8 o 9–12 años) buscan La Brújula de Azulejos Perdida por la Baixa, mientras adultos y jóvenes (16+) resuelven Lisboa 1941 cuesta abajo de Príncipe Real a Cais do Sodré. Elige la edad infantil y 1 de los 7 idiomas para recibir los 6 PDF.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas y Baixa",
          "note": "Inicio de la búsqueda del tesoro infantil entre plazas, azulejos y el Tajo."
        },
        {
          "name": "Casa dos Bicos",
          "note": "La fachada renacentista donde termina el recorrido infantil."
        },
        {
          "name": "Jardim do Príncipe Real y Miradouro",
          "note": "El jardín del cedro y el mirador con los que arranca Lisboa 1941."
        },
        {
          "name": "Elevador da Glória y Bairro Alto",
          "note": "Vías históricas del funicular y callejuelas de la ruta de adultos."
        },
        {
          "name": "Cais do Sodré",
          "note": "El muelle del Tajo donde culmina La Última Travesía."
        }
      ],
      "whatToExpect": [
        "Dos juegos completos (24 paradas en total): 2,48 km infantil y 3,16 km cuesta abajo para adultos (16+).",
        "Elige la edad infantil (6–8 o 9–12 años) y 1 de los 7 idiomas de juego (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Entrega automática de los 6 PDF: Smartphone Interactivo (9:16), A4 Color y A4 Ahorro de Tinta para ambos juegos.",
        "100 % sin conexión y a tu ritmo, en dos días distintos o en dos equipos.",
        "Incluye pistas progresivas y soluciones al final de cada juego."
      ],
      "whoIsItFor": "Para familias con niños (6–12) y jóvenes o adultos (16+) que quieren ambos juegos de Lisboa y ahorrar 4,95 €.",
      "metaDescriptionSuggestion": "Pack Lisboa (19,95 €): juego infantil (6–8 o 9–12) + Lisboa 1941 (16+) juntos. 24 paradas, 7 idiomas de juego y 6 PDF incluidos."
    },
    "it": {
      "missionHook": "Due giochi completi a Lisbona in un unico pacchetto (19,95 €). I bambini (scegli 6–8 o 9–12 anni) cercano La Bussola di Azulejos Perduta tra Baixa e Tago, mentre adulti e ragazzi (16+) risolvono Lisbona 1941 in discesa da Príncipe Real a Cais do Sodré. Scegli la fascia d’età e 1 delle 7 lingue per ricevere tutti e 6 i PDF.",
      "whatYouWillSee": [
        {
          "name": "Cais das Colunas e Baixa",
          "note": "Partenza del percorso bambini tra piazze storiche, azulejos e lungofiume."
        },
        {
          "name": "Casa dos Bicos",
          "note": "La celebre facciata a punte dove si conclude la caccia al tesoro bambini."
        },
        {
          "name": "Jardim do Príncipe Real e Miradouro",
          "note": "Il giardino del cedro e il belvedere all’inizio di Lisbona 1941."
        },
        {
          "name": "Elevador da Glória e Bairro Alto",
          "note": "Binari storici della funicolare e vicoli del percorso adulti."
        },
        {
          "name": "Cais do Sodré",
          "note": "Il molo sul Tago dove si compie il finale de L’Ultimo Passaggio."
        }
      ],
      "whatToExpect": [
        "Due giochi completi (24 tappe totali): 2,48 km per bambini e 3,16 km in discesa per adulti (16+).",
        "Scegli l’età bambini (6–8 o 9–12 anni) e 1 delle 7 lingue di gioco (NL, EN, FR, DE, ES, IT, PT-PT).",
        "Consegna automatica di tutti e 6 i PDF: Smartphone Interattivo (9:16), A4 Colore e A4 Ink-Saver per entrambi i giochi.",
        "100 % offline al proprio ritmo, in due giornate diverse o in due squadre.",
        "Include indizi progressivi e soluzioni alla fine di ogni fascicolo."
      ],
      "whoIsItFor": "Per famiglie con bambini (6–12) e ragazzi o adulti (16+) che vogliono entrambi i giochi di Lisbona risparmiando 4,95 €.",
      "metaDescriptionSuggestion": "Pacchetto Lisbona (19,95 €): gioco bambini (6–8 o 9–12) + Lisbona 1941 (16+) insieme. 24 tappe, 7 lingue di gioco e 6 PDF inclusi."
    }
  },
};

