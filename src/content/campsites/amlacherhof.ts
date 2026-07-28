import type { CampsiteConfig } from "../types";

const IMG = "/campsites/amlacherhof";

const amlacherhof: CampsiteConfig = {
  name: "Dolomiten Camping Amlacher Hof",
  shortName: "Amlacherhof",
  slug: "amlacherhof",
  ort: "Amlach bei Lienz",
  region: "Osttirol",
  brandKind: "Dolomitencamping",
  regionLong: "Lienzer Dolomiten · Osttirol · Österreich",

  heroVariant: "center",

  claim: "Dein Osttirol-Urlaub am Fuße der Lienzer Dolomiten",
  claimEmphasis: "Lienzer Dolomiten",
  emailDetail: "der historische Amlacher Hof mitten im Campingplatz",
  intro:
    "Mitten in Osttirol, am Fuße der Lienzer Dolomiten und nur 1,5 km von Lienz: Auf dem Amlacher Hof campst du auf großzügigen, begrünten Komfort-Stellplätzen — mit Bergblick, Freischwimmbad und kurzen Wegen ins nahe Lienz.",

  logo: { src: `${IMG}/logo-5d1032f33b.png`, alt: "Dolomiten Camping Amlacher Hof Logo" },

  statement: {
    text: "Hier wachst du mit Blick auf die Dolomiten auf — und bist in zehn Minuten mitten in Lienz.",
    emphasis: "Blick auf die Dolomiten",
  },

  pillars: [
    {
      title: "Am Fuße der Lienzer Dolomiten",
      text: "In sonniger, ruhiger Lage am Lienzer Talboden — Berge, Wald und Wiesen rund um den Platz.",
      image: { src: `${IMG}/gallery-aa7147a89c.webp`, alt: "Luftaufnahme: Dolomiten Camping Amlacher Hof in der Talsohle bei Lienz" },
    },
    {
      title: "Drauradweg & Dolomitenblick",
      text: "Der Drauradweg führt direkt am Platz vorbei — Dolomiten und Hohe Tauern starten vor der Haustür.",
      image: { src: `${IMG}/gallery-9d3707990e.webp`, alt: "Campingplatz Amlacherhof an der Talsohle mit Blick auf die Felsen der Dolomiten" },
    },
    {
      title: "Eigenes Freischwimmbad",
      text: "Im hauseigenen Freischwimmbad planschst du mit Bergpanorama — nur für unsere Hausgäste.",
      image: { src: `${IMG}/accommodation-721d0d9433.webp`, alt: "Luftaufnahme: Freischwimmbad am Dolomiten Camping Amlacher Hof aus der Vogelperspektive" },
    },
  ],

  usps: [
    "85 Komfort-Stellplätze",
    "Freischwimmbad",
    "Fahrradverleih am Platz",
    "Hunde willkommen",
    "Brötchenservice",
    "1,5 km nach Lienz",
  ],

  trust: {
    heading: "Warum Gäste zum Amlacher Hof zurückkommen",
    headingEmphasis: "zurückkommen",
    intro:
      "Familie Pfeifhofer führt den Dolomitencampingplatz persönlich: großzügige, parzellierte Plätze, moderne Sanitäranlagen mit Mietbädern und ein Freischwimmbad — Lienz und der Tristachersee liegen gleich nebenan.",
  },

  awards: [],

  saison: { von: "Mai", bis: "November" },

  hero: {
    aerial: { src: `${IMG}/hero-2b8d8a5111.webp`, alt: "Luftaufnahme: Dolomiten Camping Amlacher Hof vor den Lienzer Dolomiten" },
  },

  breather: {
    image: { src: `${IMG}/hero-cfdfd79ab9.webp`, alt: "Der historische Amlacher Hof in sonniger Lage bei Lienz" },
    line: "Urlaubsfreude am Fuße der Lienzer Dolomiten.",
  },

  camping: {
    heading: "Dein Platz am Amlacher Hof",
    intro:
      "85 großzügige Komfort-Stellplätze über 100 m², begrünt und parzelliert — dazu Apartments, Mobile Homes und alles, was einen entspannten Campingtag ausmacht.",
    features: [
      {
        title: "85 Komfort-Stellplätze",
        text: "Über 100 m² groß, begrünt und parzelliert — mit Strom, Wasser- und Kanalanschluss direkt am Platz.",
        image: { src: `${IMG}/gallery-b41ebc10d1.webp`, alt: "Luftaufnahme der parzellierten Komfort-Stellplätze am Amlacher Hof" },
      },
      {
        title: "Apartments & Zimmer",
        text: "Lieber feste Wände? Neu errichtete Apartments und Zimmer im Haupthaus stehen ebenfalls bereit.",
        image: { src: `${IMG}/accommodation-94de3095bd.webp`, alt: "Wohnküche eines Apartments am Amlacher Hof" },
      },
      {
        title: "Fahrradverleih & Bike Center",
        text: "Das Bike Center am Platz verleiht E-Mountainbikes, City- und Kinderräder für deine Touren.",
        image: { src: `${IMG}/activity-e57102ab70.webp`, alt: "Radfahren am Wasser bei Lienz" },
      },
      {
        title: "Ruhige Lage am Talboden",
        text: "Umgeben von Wald und Wiesen liegst du sonnig und ruhig, nur 1,5 km südlich von Lienz.",
        image: { src: `${IMG}/gallery-05b279ae97.webp`, alt: "Luftaufnahme der Stellplätze am Amlacher Hof" },
      },
    ],
  },

  kinder: {
    heading: "Für die kleinen Gäste",
    intro:
      "Trampolin, Gokart und ein Freischwimmbad direkt am Platz — hier ist für deine Kinder den ganzen Tag etwas los.",
    features: [
      {
        title: "Trampolin & Gokart",
        text: "Sporttrampolin und Gokart-Verleih warten am Platz auf die kleinen Gäste — Action inklusive.",
        image: { src: `${IMG}/activity-9fb54fd04d.webp`, alt: "Kind im Gokart am Amlacher Hof" },
      },
      {
        title: "Minigolf am Sportcenter",
        text: "Auf der Minigolfanlage des Freizeitzentrums am Amlacher Hof messt ihr euch Bahn für Bahn.",
        image: { src: `${IMG}/activity-32d75018e4.webp`, alt: "Kind beim Minigolf am Amlacher Hof" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Amlach",
    modes: [
      { title: "Mit dem Auto", text: "Über die Felbertauern- oder Drautalroute nach Lienz, dann 1,5 km südlich nach Amlach — beschildert." },
      { title: "Mit der Bahn", text: "Bahnhof Lienz (ca. 3 km) an der Pustertal- und Drautalbahn, weiter mit Bus oder Taxi." },
      { title: "Mit dem Flugzeug", text: "Flughäfen Klagenfurt (150 km), Innsbruck (180 km) oder Salzburg (210 km), weiter per Bahn oder Mietwagen." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Amlacher Hof",
    headingEmphasis: "Amlacher Hof",
    intro:
      "Vom historischen Haupthaus über den Pool bis zu den Plätzen im Grünen — ein paar Eindrücke aus Amlach.",
    tag: "Mai bis November",
    moreCount: 30,
    images: [
      { src: `${IMG}/gallery-da6ad0f9e2.webp`, alt: "Das historische Haupthaus des Amlacher Hofs mit Freischwimmbad" },
      { src: `${IMG}/accommodation-8303457228.webp`, alt: "Schlafzimmer mit Stockbett im Apartment" },
      { src: `${IMG}/activity-aad9438e42.webp`, alt: "Gäste im Freischwimmbad des Amlacher Hofs" },
      { src: `${IMG}/gallery-fd35c0ec81.webp`, alt: "Das historische Haupthaus des Amlacher Hofs in der Sommersonne" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Amlach",
    headingEmphasis: "deinen Platz",
    intro:
      "Sag uns Zeitraum und Personen — Familie Pfeifhofer meldet sich persönlich mit deinem Angebot und der Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise Vorsaison · Komfortstellplatz 2 Pers. inkl. Auto, Warmwasser & Strom · zzgl. Ortstaxe € 2,60 p. P. · Mobile Home & Mietcaravan: ab-Preise (bis € 139,- bzw. € 110,-/Nacht je nach Saison)",
    highlight: {
      title: "Direkt am Platz",
      text: "Freischwimmbad, Bike Center und Spielspaß für Kinder — alles ohne Anfahrt.",
    },
    categories: [
      { id: "stellplatz", label: "Komfort-Stellplatz", perNight: 39, perExtraGuest: 7 },
      { id: "mobilehome", label: "Mobile Home (ab)", perNight: 85, perExtraGuest: 35 },
      { id: "mietcaravan", label: "Mietcaravan (ab)", perNight: 79, perExtraGuest: 35 },
    ],
  },

  kontakt: {
    tel: "+43 699 1762 3171",
    telHref: "tel:+4369917623171",
    mail: "info@amlacherhof.at",
    adresse: "Seestraße 20 · 9908 Amlach · Osttirol",
    coords: { lat: 46.8134679, lng: 12.7629632 },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Familie", href: "#kinder" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default amlacherhof;
