/**
 * City-page questions built only from catalog facts in prisma/games.ts
 * (stops, distance, time, start/finish, ages, file languages).
 */
import { productName } from "@/content/product-names";
import { destinations, products, type GameProduct } from "../../prisma/games";
import { productTexts } from "../../prisma/translations";
import { isLocale, type Locale } from "@/lib/locales";

export type CityFaqItem = { q: string; a: string };

const LANG_NAME: Record<Locale, Record<string, string>> = {
  en: { en: "English", nl: "Dutch", fr: "French", de: "German", es: "Spanish", it: "Italian", pt: "Portuguese" },
  nl: { en: "Engels", nl: "Nederlands", fr: "Frans", de: "Duits", es: "Spaans", it: "Italiaans", pt: "Portugees" },
  fr: { en: "anglais", nl: "néerlandais", fr: "français", de: "allemand", es: "espagnol", it: "italien", pt: "portugais" },
  de: { en: "Englisch", nl: "Niederländisch", fr: "Französisch", de: "Deutsch", es: "Spanisch", it: "Italienisch", pt: "Portugiesisch" },
  es: { en: "inglés", nl: "neerlandés", fr: "francés", de: "alemán", es: "español", it: "italiano", pt: "portugués" },
  it: { en: "inglese", nl: "olandese", fr: "francese", de: "tedesco", es: "spagnolo", it: "italiano", pt: "portoghese" },
};

function cityName(slug: string, locale: Locale): string {
  const city = destinations.find((item) => item.slug === slug);
  if (!city) return slug;
  return city.name[locale] ?? city.name.en;
}

function gamesFor(slug: string): { kids: GameProduct; adult?: GameProduct; bundle?: GameProduct } | null {
  const rows = products.filter((item) => item.destinationSlug === slug);
  const kids = rows.find((item) => item.kind === "kids");
  const adult = rows.find((item) => item.kind === "adult");
  const bundle = rows.find((item) => item.kind === "bundle");
  if (!kids) return null;
  return { kids, adult, bundle };
}

function title(product: GameProduct, locale: Locale, city: string): string {
  return productName(product.slug, product.kind, locale, product.name, city);
}

function facts(product: GameProduct, locale: Locale): string {
  if (locale === "en") return product.facts;
  return (productTexts[product.slug]?.facts as Partial<Record<Locale, string>> | undefined)?.[locale] ?? product.facts;
}

function languageList(codes: string[], locale: Locale): string {
  const names = codes.map((code) => LANG_NAME[locale][code] ?? code.toUpperCase());
  if (locale === "en") {
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  }
  if (locale === "nl") {
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} en ${names[names.length - 1]}`;
  }
  if (locale === "fr") {
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} et ${names[names.length - 1]}`;
  }
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(", ")} und ${names[names.length - 1]}`;
}

function statedRoute(product: GameProduct): product is GameProduct & { routeFrom: string; routeTo: string } {
  return Boolean(product.routeFrom && product.routeTo && product.routeFrom !== "not stated" && product.routeTo !== "not stated");
}

function walkAnswer(locale: Locale, city: string, kids: GameProduct, adult?: GameProduct): string {
  const kidsTitle = title(kids, locale, city);
  if (!adult) {
    if (locale === "nl") return `Het kinderspel ${kidsTitle} in ${city}: ${facts(kids, locale)}`;
    if (locale === "fr") return `Le jeu enfants ${kidsTitle} à ${city} : ${facts(kids, locale)}`;
    if (locale === "de") return `Das Kinderspiel ${kidsTitle} in ${city}: ${facts(kids, locale)}`;
    if (locale === "es") return `El juego infantil ${kidsTitle} en ${city}: ${facts(kids, locale)}`;
    if (locale === "it") return `Il gioco per bambini ${kidsTitle} a ${city}: ${facts(kids, locale)}`;
    return `The kids’ game ${kidsTitle} in ${city}: ${facts(kids, locale)}`;
  }
  const adultTitle = title(adult, locale, city);
  if (locale === "nl") {
    return `Het kinderspel ${kidsTitle}: ${facts(kids, locale)} Het spel voor volwassenen ${adultTitle}: ${facts(adult, locale)}`;
  }
  if (locale === "fr") {
    return `Le jeu enfants ${kidsTitle} : ${facts(kids, locale)} Le jeu adultes ${adultTitle} : ${facts(adult, locale)}`;
  }
  if (locale === "de") {
    return `Das Kinderspiel ${kidsTitle}: ${facts(kids, locale)} Das Spiel für Erwachsene ${adultTitle}: ${facts(adult, locale)}`;
  }
  return `The kids’ game ${kidsTitle}: ${facts(kids, locale)} The adult game ${adultTitle}: ${facts(adult, locale)}`;
}

function routeAnswer(locale: Locale, city: string, kids: GameProduct, adult?: GameProduct): string {
  const kidsTitle = title(kids, locale, city);
  const adultTitle = adult ? title(adult, locale, city) : "";
  const parts: string[] = [];
  if (statedRoute(kids)) {
    if (locale === "nl") parts.push(`Het kinderspel ${kidsTitle} start bij ${kids.routeFrom} en eindigt bij ${kids.routeTo}.`);
    else if (locale === "fr") parts.push(`Le jeu enfants ${kidsTitle} commence à ${kids.routeFrom} et se termine à ${kids.routeTo}.`);
    else if (locale === "de") parts.push(`Das Kinderspiel ${kidsTitle} startet bei ${kids.routeFrom} und endet bei ${kids.routeTo}.`);
    else parts.push(`The kids’ game ${kidsTitle} starts at ${kids.routeFrom} and ends at ${kids.routeTo}.`);
  }
  if (adult && statedRoute(adult)) {
    if (locale === "nl") parts.push(`Het spel voor volwassenen ${adultTitle} start bij ${adult.routeFrom} en eindigt bij ${adult.routeTo}.`);
    else if (locale === "fr") parts.push(`Le jeu adultes ${adultTitle} commence à ${adult.routeFrom} et se termine à ${adult.routeTo}.`);
    else if (locale === "de") parts.push(`Das Spiel für Erwachsene ${adultTitle} startet bei ${adult.routeFrom} und endet bei ${adult.routeTo}.`);
    else parts.push(`The adult game ${adultTitle} starts at ${adult.routeFrom} and ends at ${adult.routeTo}.`);
  }
  return parts.join(" ");
}

function ageAnswer(locale: Locale, city: string, kids: GameProduct, adult?: GameProduct, bundle?: GameProduct): string {
  const { ageMin, ageMax } = kids;
  const kidsTitle = title(kids, locale, city);
  if (!adult || !bundle) {
    if (locale === "nl") return `${kidsTitle} is voor kinderen van ${ageMin} tot ${ageMax} jaar (met aparte edities voor 6–8 en 9–12 jaar), samen met een volwassene.`;
    if (locale === "fr") return `${kidsTitle} s’adresse aux enfants de ${ageMin} à ${ageMax} ans (éditions 6–8 et 9–12 ans), avec un adulte.`;
    if (locale === "de") return `${kidsTitle} ist für Kinder von ${ageMin} bis ${ageMax} Jahren (Ausgaben für 6–8 und 9–12 Jahre) mit einem Erwachsenen.`;
    if (locale === "es") return `${kidsTitle} es para niños de ${ageMin} a ${ageMax} años (ediciones 6–8 y 9–12 años), con un adulto.`;
    if (locale === "it") return `${kidsTitle} è per bambini dai ${ageMin} ai ${ageMax} anni (edizioni 6–8 e 9–12 anni), con un adulto.`;
    return `${kidsTitle} is for children aged ${ageMin} to ${ageMax} (separate 6–8 and 9–12 editions), with a grown-up.`;
  }
  const adultTitle = title(adult, locale, city);
  const bundleTitle = title(bundle, locale, city);
  if (locale === "nl") {
    return `${kidsTitle} is voor kinderen van ${ageMin} tot ${ageMax}, samen met een volwassene. ${adultTitle} is voor volwassenen en tieners vanaf 16. ${bundleTitle} bevat beide spellen.`;
  }
  if (locale === "fr") {
    return `${kidsTitle} s’adresse aux enfants de ${ageMin} à ${ageMax} ans, avec un adulte. ${adultTitle} est pour les adultes et les ados dès 16 ans. ${bundleTitle} réunit les deux jeux.`;
  }
  if (locale === "de") {
    return `${kidsTitle} ist für Kinder von ${ageMin} bis ${ageMax} Jahren mit einem Erwachsenen. ${adultTitle} ist für Erwachsene und Jugendliche ab 16. ${bundleTitle} enthält beide Spiele.`;
  }
  return `${kidsTitle} is for children aged ${ageMin} to ${ageMax}, with a grown-up. ${adultTitle} is for adults and teens from 16. ${bundleTitle} includes both games.`;
}

function languageAnswer(locale: Locale, city: string, kids: GameProduct, adult?: GameProduct, bundle?: GameProduct): string {
  const kidsLangs = languageList(kids.fileLocales, locale);
  if (!adult || !bundle) {
    if (locale === "nl") return `De spelbestanden voor ${city} zijn beschikbaar in het ${kidsLangs}.`;
    if (locale === "fr") return `Les fichiers du jeu pour ${city} sont disponibles en ${kidsLangs}.`;
    if (locale === "de") return `Die Spieldateien für ${city} gibt es auf ${kidsLangs}.`;
    if (locale === "es") return `Los archivos del juego para ${city} están disponibles en ${kidsLangs}.`;
    if (locale === "it") return `I file del gioco per ${city} sono disponibili in ${kidsLangs}.`;
    return `The game files for ${city} are available in ${kidsLangs}.`;
  }
  const adultLangs = languageList(adult.fileLocales, locale);
  const bundleLangs = languageList(bundle.fileLocales, locale);
  const sameKidsAdult = kids.fileLocales.join() === adult.fileLocales.join();
  const sameAll = sameKidsAdult && kids.fileLocales.join() === bundle.fileLocales.join();
  if (sameAll) {
    if (locale === "nl") return `De spelbestanden voor ${city} zijn beschikbaar in het ${kidsLangs}.`;
    if (locale === "fr") return `Les fichiers des jeux de ${city} sont disponibles en ${kidsLangs}.`;
    if (locale === "de") return `Die Spieldateien für ${city} gibt es auf ${kidsLangs}.`;
    return `The game files for ${city} are available in ${kidsLangs}.`;
  }
  if (sameKidsAdult) {
    if (locale === "nl") {
      return `De kind- en volwassenbestanden voor ${city} zijn beschikbaar in het ${kidsLangs}. De bundelbestanden zijn beschikbaar in het ${bundleLangs}.`;
    }
    if (locale === "fr") {
      return `Les fichiers enfants et adultes de ${city} sont disponibles en ${kidsLangs}. Les fichiers du lot sont disponibles en ${bundleLangs}.`;
    }
    if (locale === "de") {
      return `Die Kinder- und Erwachsenendateien für ${city} gibt es auf ${kidsLangs}. Die Paketdateien gibt es auf ${bundleLangs}.`;
    }
    return `The kids and adult files for ${city} are available in ${kidsLangs}. The bundle files are available in ${bundleLangs}.`;
  }
  if (locale === "nl") {
    return `De bestanden van ${title(kids, locale, city)}: ${kidsLangs}. De bestanden van ${title(adult, locale, city)}: ${adultLangs}. De bundelbestanden: ${bundleLangs}.`;
  }
  if (locale === "fr") {
    return `Fichiers de ${title(kids, locale, city)} : ${kidsLangs}. Fichiers de ${title(adult, locale, city)} : ${adultLangs}. Fichiers du lot : ${bundleLangs}.`;
  }
  if (locale === "de") {
    return `Dateien von ${title(kids, locale, city)}: ${kidsLangs}. Dateien von ${title(adult, locale, city)}: ${adultLangs}. Paketdateien: ${bundleLangs}.`;
  }
  return `Files for ${title(kids, locale, city)}: ${kidsLangs}. Files for ${title(adult, locale, city)}: ${adultLangs}. Bundle files: ${bundleLangs}.`;
}

export function cityFaq(slug: string, locale: string): CityFaqItem[] {
  const lang: Locale = isLocale(locale) ? locale : "en";
  const city = cityName(slug, lang);
  const games = gamesFor(slug);
  if (!games) return [];
  const { kids, adult, bundle } = games;

  const walkQ =
    lang === "nl"
      ? `Hoe lang duurt de wandeling in ${city} en hoe ver is ze?`
      : lang === "fr"
        ? `Combien de temps dure la balade à ${city} et quelle distance parcourt-on ?`
        : lang === "de"
          ? `Wie lange dauert der Spaziergang in ${city} und wie weit ist er?`
          : `How long is the walk in ${city} and how far is it?`;
  const routeQ =
    lang === "nl"
      ? `Waar starten en eindigen de spellen in ${city}?`
      : lang === "fr"
        ? `Où commencent et se terminent les jeux à ${city} ?`
        : lang === "de"
          ? `Wo starten und enden die Spiele in ${city}?`
          : `Where do the games in ${city} start and end?`;
  const ageQ =
    lang === "nl"
      ? `Voor welke leeftijd zijn de spellen in ${city}?`
      : lang === "fr"
        ? `Pour quel âge sont les jeux à ${city} ?`
        : lang === "de"
          ? `Für welches Alter sind die Spiele in ${city}?`
          : `What ages are the games in ${city} for?`;
  const langQ =
    lang === "nl"
      ? `In welke talen zijn de spelbestanden voor ${city}?`
      : lang === "fr"
        ? `Dans quelles langues sont les fichiers des jeux de ${city} ?`
        : lang === "de"
          ? `In welchen Sprachen gibt es die Spieldateien für ${city}?`
          : `Which languages are the game files for ${city} in?`;

  return [
    { q: walkQ, a: walkAnswer(lang, city, kids, adult) },
    { q: routeQ, a: routeAnswer(lang, city, kids, adult) },
    { q: ageQ, a: ageAnswer(lang, city, kids, adult, bundle) },
    { q: langQ, a: languageAnswer(lang, city, kids, adult, bundle) },
  ];
}
