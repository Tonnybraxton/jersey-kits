import type {
  Club,
  CompetitionBadge,
  KitType,
  League,
  Player,
  Product,
} from "./types";

export const seasons = [
  {
    id: "season-2627",
    name: "2026/27",
    slug: "2026-27",
    current: true,
    featured: true,
  },
  {
    id: "season-2526",
    name: "2025/26",
    slug: "2025-26",
    current: false,
    featured: true,
  },
  {
    id: "season-2425",
    name: "2024/25",
    slug: "2024-25",
    current: false,
    featured: false,
  },
  {
    id: "season-2324",
    name: "2023/24",
    slug: "2023-24",
    current: false,
    featured: false,
  },
  {
    id: "season-2223",
    name: "2022/23",
    slug: "2022-23",
    current: false,
    featured: true,
  },
  {
    id: "season-retro",
    name: "Retro",
    slug: "retro",
    current: false,
    featured: true,
  },
] as const;

export const leagues: League[] = [
  {
    id: "league-pl",
    name: "Premier League",
    slug: "premier-league",
    country: "England",
    accent: "#512c79",
    description:
      "All 20 English top-flight clubs, with complete home, away and third collections from 2022/23 onward.",
    image: "/images/leagues/premier-league.svg",
  },
  {
    id: "league-laliga",
    name: "LaLiga",
    slug: "la-liga",
    country: "Spain",
    accent: "#d71920",
    description:
      "All 20 Spanish top-flight clubs, spanning current shirts, recent seasons and heritage editions.",
    image: "/images/leagues/la-liga.svg",
  },
  {
    id: "league-seriea",
    name: "Serie A",
    slug: "serie-a",
    country: "Italy",
    accent: "#0755a5",
    description:
      "All 20 Italian top-flight clubs, with home, away, third and heritage collections.",
    image: "/images/leagues/serie-a.svg",
  },
  {
    id: "league-bundesliga",
    name: "Bundesliga",
    slug: "bundesliga",
    country: "Germany",
    accent: "#d20515",
    description:
      "All 18 German top-flight clubs and every seasonal shirt category from 2022/23 onward.",
    image: "/images/leagues/bundesliga.svg",
  },
  {
    id: "league-ligue1",
    name: "Ligue 1",
    slug: "ligue-1",
    country: "France",
    accent: "#091c3e",
    description:
      "All 18 French top-flight clubs, from new-season concepts to heritage-inspired shirts.",
    image: "/images/leagues/ligue-1.svg",
  },
];

type ClubSeed = [
  name: string,
  shortName: string,
  slug: string,
  primary: string,
  secondary: string,
  tertiary?: string,
  featured?: boolean,
];

const clubSeeds: Record<string, ClubSeed[]> = {
  "premier-league": [
    ["Arsenal", "ARS", "arsenal", "#d71920", "#ffffff", "#14213d", true],
    ["Aston Villa", "AVL", "aston-villa", "#670e36", "#95bfe5"],
    ["Bournemouth", "BOU", "bournemouth", "#da291c", "#101010"],
    ["Brentford", "BRE", "brentford", "#e30613", "#ffffff"],
    [
      "Brighton & Hove Albion",
      "BHA",
      "brighton",
      "#0057b8",
      "#ffffff",
      "#ffcd00",
    ],
    ["Chelsea", "CHE", "chelsea", "#034694", "#ffffff", "#dba111", true],
    ["Coventry City", "COV", "coventry-city", "#6ab2e7", "#ffffff", "#172b4d"],
    [
      "Crystal Palace",
      "CRY",
      "crystal-palace",
      "#1b458f",
      "#c4122e",
      "#ffffff",
    ],
    ["Everton", "EVE", "everton", "#003399", "#ffffff"],
    ["Fulham", "FUL", "fulham", "#ffffff", "#111111", "#cc0000"],
    ["Hull City", "HUL", "hull-city", "#f5a12d", "#111111"],
    ["Ipswich Town", "IPS", "ipswich-town", "#0044aa", "#ffffff", "#e21c2a"],
    ["Leeds United", "LEE", "leeds-united", "#ffffff", "#1d428a", "#ffcd00"],
    ["Liverpool", "LIV", "liverpool", "#c8102e", "#00b2a9", "#f6eb61", true],
    [
      "Manchester City",
      "MCI",
      "manchester-city",
      "#6cabdd",
      "#1c2c5b",
      "#ffffff",
      true,
    ],
    [
      "Manchester United",
      "MUN",
      "manchester-united",
      "#da291c",
      "#fbe122",
      "#111111",
      true,
    ],
    [
      "Newcastle United",
      "NEW",
      "newcastle-united",
      "#111111",
      "#ffffff",
      "#41b6e6",
    ],
    ["Nottingham Forest", "NFO", "nottingham-forest", "#dd0000", "#ffffff"],
    ["Sunderland", "SUN", "sunderland", "#eb172b", "#ffffff", "#111111"],
    [
      "Tottenham Hotspur",
      "TOT",
      "tottenham-hotspur",
      "#132257",
      "#ffffff",
      "#42b7e8",
      true,
    ],
  ],
  "la-liga": [
    ["Athletic Club", "ATH", "athletic-club", "#ee2523", "#ffffff", "#111111"],
    [
      "Atlético de Madrid",
      "ATM",
      "atletico-madrid",
      "#cb3524",
      "#272e61",
      "#ffffff",
      true,
    ],
    ["CA Osasuna", "OSA", "osasuna", "#d91a21", "#0a1b42"],
    ["Celta", "CEL", "celta-vigo", "#8ac3ee", "#ffffff", "#c51d34"],
    ["Deportivo Alavés", "ALA", "deportivo-alaves", "#005dab", "#ffffff"],
    ["Elche CF", "ELC", "elche", "#ffffff", "#007a3d"],
    ["FC Barcelona", "BAR", "barcelona", "#004d98", "#a50044", "#edbb00", true],
    ["Getafe CF", "GET", "getafe", "#005999", "#d71920"],
    ["Levante UD", "LEV", "levante", "#b4053f", "#00529f"],
    ["Málaga CF", "MAL", "malaga", "#72c8e7", "#ffffff", "#17365d"],
    [
      "R. Racing Club",
      "RAC",
      "racing-santander",
      "#00843d",
      "#ffffff",
      "#111111",
    ],
    ["Rayo Vallecano", "RAY", "rayo-vallecano", "#ffffff", "#e1261c"],
    ["RC Deportivo", "DEP", "deportivo-la-coruna", "#0067b1", "#ffffff"],
    ["RCD Espanyol", "ESP", "espanyol", "#007fc8", "#ffffff"],
    ["Real Betis", "BET", "real-betis", "#00954c", "#ffffff"],
    [
      "Real Madrid",
      "RMA",
      "real-madrid",
      "#ffffff",
      "#febd11",
      "#2b2b6d",
      true,
    ],
    ["Real Sociedad", "RSO", "real-sociedad", "#0067b1", "#ffffff"],
    ["Sevilla FC", "SEV", "sevilla", "#ffffff", "#d71920", "#111111", true],
    ["Valencia CF", "VAL", "valencia", "#ffffff", "#111111", "#f68b1f"],
    ["Villarreal CF", "VIL", "villarreal", "#ffe667", "#005187"],
  ],
  "serie-a": [
    ["Atalanta", "ATA", "atalanta", "#1e71b8", "#111111"],
    ["Bologna", "BOL", "bologna", "#1b2a4e", "#9e1b32"],
    ["Cagliari", "CAG", "cagliari", "#b51d3b", "#162a52"],
    ["Como", "COM", "como", "#1d68a7", "#ffffff"],
    ["Fiorentina", "FIO", "fiorentina", "#5b2c83", "#ffffff"],
    ["Frosinone", "FRO", "frosinone", "#f4c430", "#1b3f8b"],
    ["Genoa", "GEN", "genoa", "#9b1c31", "#14213d"],
    ["Inter", "INT", "inter", "#0057b8", "#101820", "#d1b464", true],
    ["Juventus", "JUV", "juventus", "#ffffff", "#111111", "#f5c242", true],
    ["Lazio", "LAZ", "lazio", "#87d8f7", "#ffffff", "#1c2b59"],
    ["Lecce", "LEC", "lecce", "#f5c400", "#d71920", "#17365d"],
    ["Milan", "MIL", "ac-milan", "#fb090b", "#111111", "#ffffff", true],
    ["Monza", "MON", "monza", "#e30613", "#ffffff"],
    ["Napoli", "NAP", "napoli", "#12a0d7", "#ffffff", "#17365d", true],
    ["Parma", "PAR", "parma", "#ffd500", "#0057a8", "#ffffff"],
    ["Roma", "ROM", "roma", "#8e1f2f", "#f7a600", "#111111", true],
    ["Sassuolo", "SAS", "sassuolo", "#00a651", "#111111"],
    ["Torino", "TOR", "torino", "#7a263a", "#ffffff"],
    ["Udinese", "UDI", "udinese", "#ffffff", "#111111", "#c5a14e"],
    ["Venezia", "VEN", "venezia", "#111111", "#f26522", "#009f6b"],
  ],
  bundesliga: [
    ["FC Augsburg", "FCA", "augsburg", "#ba3733", "#46714f", "#ffffff"],
    [
      "1. FC Union Berlin",
      "FCU",
      "union-berlin",
      "#e30613",
      "#ffffff",
      "#f5c400",
    ],
    ["SV Werder Bremen", "SVW", "werder-bremen", "#008577", "#ffffff"],
    [
      "Borussia Dortmund",
      "BVB",
      "borussia-dortmund",
      "#fde100",
      "#111111",
      undefined,
      true,
    ],
    ["SV Elversberg", "SVE", "elversberg", "#111111", "#ffffff", "#f5c400"],
    [
      "Eintracht Frankfurt",
      "SGE",
      "eintracht-frankfurt",
      "#e1000f",
      "#111111",
      "#ffffff",
    ],
    ["SC Freiburg", "SCF", "freiburg", "#e30613", "#111111", "#ffffff"],
    ["Hamburger SV", "HSV", "hamburg", "#005ca9", "#ffffff", "#111111", true],
    ["TSG Hoffenheim", "TSG", "hoffenheim", "#1961ac", "#ffffff"],
    ["1. FC Köln", "KOE", "koln", "#ed1c24", "#ffffff"],
    ["RB Leipzig", "RBL", "rb-leipzig", "#ffffff", "#d71920", "#0f4c81"],
    [
      "Bayer 04 Leverkusen",
      "B04",
      "bayer-leverkusen",
      "#e32221",
      "#111111",
      undefined,
      true,
    ],
    ["1. FSV Mainz 05", "M05", "mainz", "#e30613", "#ffffff"],
    [
      "Borussia Mönchengladbach",
      "BMG",
      "borussia-monchengladbach",
      "#ffffff",
      "#111111",
      "#00a651",
    ],
    [
      "FC Bayern München",
      "FCB",
      "bayern-munich",
      "#dc052d",
      "#ffffff",
      "#0066b2",
      true,
    ],
    ["SC Paderborn 07", "SCP", "paderborn", "#005ca9", "#111111"],
    ["FC Schalke 04", "S04", "schalke", "#004d9d", "#ffffff", undefined, true],
    ["VfB Stuttgart", "VFB", "stuttgart", "#ffffff", "#e32219", "#111111"],
  ],
  "ligue-1": [
    ["Angers SCO", "SCO", "angers", "#111111", "#ffffff"],
    ["AJ Auxerre", "AJA", "auxerre", "#1664a8", "#ffffff"],
    ["Stade Brestois 29", "SB29", "brest", "#df1728", "#ffffff"],
    ["Le Havre AC", "HAC", "le-havre", "#7ab8dd", "#243c6b"],
    ["RC Lens", "RCL", "lens", "#d71920", "#f9d616", undefined, true],
    ["LOSC Lille", "LOSC", "lille", "#e21b2d", "#17213f"],
    ["FC Lorient", "FCL", "lorient", "#f58220", "#111111"],
    ["Olympique Lyonnais", "OL", "lyon", "#ffffff", "#17428c", "#d71920", true],
    ["Le Mans FC", "LMFC", "le-mans", "#d71920", "#f5c400"],
    [
      "Olympique de Marseille",
      "OM",
      "marseille",
      "#2faee0",
      "#ffffff",
      undefined,
      true,
    ],
    ["AS Monaco", "ASM", "monaco", "#e30613", "#ffffff", undefined, true],
    ["OGC Nice", "OGCN", "nice", "#e30613", "#111111"],
    ["Paris FC", "PFC", "paris-fc", "#17214a", "#6ab2e7"],
    [
      "Paris Saint-Germain",
      "PSG",
      "paris-saint-germain",
      "#004170",
      "#da291c",
      "#ffffff",
      true,
    ],
    ["Stade Rennais FC", "SRFC", "rennes", "#e30613", "#111111"],
    ["RC Strasbourg Alsace", "RCSA", "strasbourg", "#1683c7", "#ffffff"],
    ["Toulouse FC", "TFC", "toulouse", "#5b2c83", "#ffffff"],
    ["ESTAC Troyes", "ESTAC", "troyes", "#1d6eb5", "#ffffff"],
  ],
};

const countryForLeague = (leagueSlug: string) =>
  leagues.find((league) => league.slug === leagueSlug)?.country ?? "";
export const clubs: Club[] = Object.entries(clubSeeds).flatMap(
  ([leagueSlug, seeds]) =>
    seeds.map(
      (
        [
          name,
          shortName,
          slug,
          primaryColor,
          secondaryColor,
          tertiaryColor,
          featured = false,
        ],
        index,
      ) => ({
        id: `club-${leagueSlug}-${index + 1}`,
        name,
        shortName,
        slug,
        leagueSlug,
        country: countryForLeague(leagueSlug),
        primaryColor,
        secondaryColor,
        tertiaryColor,
        crest: `/art/badges/${slug}`,
        featured,
        identity: `${name} colours, terrace culture and matchday identity`,
        heritageLabel: `${shortName} archive`,
      }),
    ),
);

type PlayerSeed = [
  name: string,
  slug: string,
  clubSlug: string,
  number: number,
  position: string,
  country: string,
  era: string,
];
const playerSeeds: PlayerSeed[] = [
  [
    "Thierry Henry",
    "thierry-henry",
    "arsenal",
    14,
    "Forward",
    "France",
    "1999–2007",
  ],
  [
    "Dennis Bergkamp",
    "dennis-bergkamp",
    "arsenal",
    10,
    "Forward",
    "Netherlands",
    "1995–2006",
  ],
  [
    "Didier Drogba",
    "didier-drogba-chelsea",
    "chelsea",
    11,
    "Forward",
    "Côte d’Ivoire",
    "2004–2015",
  ],
  [
    "Frank Lampard",
    "frank-lampard",
    "chelsea",
    8,
    "Midfielder",
    "England",
    "2001–2014",
  ],
  [
    "Steven Gerrard",
    "steven-gerrard",
    "liverpool",
    8,
    "Midfielder",
    "England",
    "1998–2015",
  ],
  [
    "Kenny Dalglish",
    "kenny-dalglish",
    "liverpool",
    7,
    "Forward",
    "Scotland",
    "1977–1990",
  ],
  [
    "Sergio Agüero",
    "sergio-aguero",
    "manchester-city",
    10,
    "Forward",
    "Argentina",
    "2011–2021",
  ],
  [
    "Vincent Kompany",
    "vincent-kompany",
    "manchester-city",
    4,
    "Defender",
    "Belgium",
    "2008–2019",
  ],
  [
    "Wayne Rooney",
    "wayne-rooney",
    "manchester-united",
    10,
    "Forward",
    "England",
    "2004–2017",
  ],
  [
    "David Beckham",
    "david-beckham",
    "manchester-united",
    7,
    "Midfielder",
    "England",
    "1992–2003",
  ],
  [
    "Ledley King",
    "ledley-king",
    "tottenham-hotspur",
    26,
    "Defender",
    "England",
    "1999–2012",
  ],
  [
    "Gareth Bale",
    "gareth-bale",
    "tottenham-hotspur",
    11,
    "Forward",
    "Wales",
    "2007–2021",
  ],
  [
    "Zinedine Zidane",
    "zinedine-zidane",
    "real-madrid",
    5,
    "Midfielder",
    "France",
    "2001–2006",
  ],
  ["Raúl", "raul", "real-madrid", 7, "Forward", "Spain", "1994–2010"],
  [
    "Ronaldinho",
    "ronaldinho",
    "barcelona",
    10,
    "Forward",
    "Brazil",
    "2003–2008",
  ],
  ["Xavi", "xavi", "barcelona", 6, "Midfielder", "Spain", "1998–2015"],
  [
    "Fernando Torres",
    "fernando-torres",
    "atletico-madrid",
    9,
    "Forward",
    "Spain",
    "2001–2018",
  ],
  [
    "Diego Godín",
    "diego-godin",
    "atletico-madrid",
    2,
    "Defender",
    "Uruguay",
    "2010–2019",
  ],
  [
    "Franz Beckenbauer",
    "franz-beckenbauer",
    "bayern-munich",
    5,
    "Defender",
    "Germany",
    "1964–1977",
  ],
  [
    "Thomas Müller",
    "thomas-muller",
    "bayern-munich",
    25,
    "Forward",
    "Germany",
    "2008–2025",
  ],
  [
    "Marco Reus",
    "marco-reus",
    "borussia-dortmund",
    11,
    "Forward",
    "Germany",
    "2012–2024",
  ],
  [
    "Matthias Sammer",
    "matthias-sammer",
    "borussia-dortmund",
    6,
    "Defender",
    "Germany",
    "1993–1998",
  ],
  [
    "Paolo Maldini",
    "paolo-maldini",
    "ac-milan",
    3,
    "Defender",
    "Italy",
    "1985–2009",
  ],
  ["Kaká", "kaka", "ac-milan", 22, "Midfielder", "Brazil", "2003–2014"],
  [
    "Javier Zanetti",
    "javier-zanetti",
    "inter",
    4,
    "Defender",
    "Argentina",
    "1995–2014",
  ],
  ["Ronaldo", "ronaldo-inter", "inter", 10, "Forward", "Brazil", "1997–2002"],
  [
    "Alessandro Del Piero",
    "alessandro-del-piero",
    "juventus",
    10,
    "Forward",
    "Italy",
    "1993–2012",
  ],
  [
    "Gianluigi Buffon",
    "gianluigi-buffon",
    "juventus",
    1,
    "Goalkeeper",
    "Italy",
    "2001–2021",
  ],
  [
    "Francesco Totti",
    "francesco-totti",
    "roma",
    10,
    "Forward",
    "Italy",
    "1993–2017",
  ],
  [
    "Daniele De Rossi",
    "daniele-de-rossi",
    "roma",
    16,
    "Midfielder",
    "Italy",
    "2001–2019",
  ],
  [
    "Pauleta",
    "pauleta",
    "paris-saint-germain",
    9,
    "Forward",
    "Portugal",
    "2003–2008",
  ],
  [
    "Thiago Silva",
    "thiago-silva-psg",
    "paris-saint-germain",
    2,
    "Defender",
    "Brazil",
    "2012–2020",
  ],
  [
    "Jean-Pierre Papin",
    "jean-pierre-papin",
    "marseille",
    9,
    "Forward",
    "France",
    "1986–1992",
  ],
  [
    "Didier Drogba",
    "didier-drogba-marseille",
    "marseille",
    11,
    "Forward",
    "Côte d’Ivoire",
    "2003–2004",
  ],
  ["Juninho", "juninho", "lyon", 8, "Midfielder", "Brazil", "2001–2009"],
  [
    "Sidney Govou",
    "sidney-govou",
    "lyon",
    14,
    "Forward",
    "France",
    "2000–2010",
  ],
];

export const players: Player[] = playerSeeds.map(
  ([name, slug, clubSlug, number, position, country, era], index) => ({
    id: `legend-${index + 1}`,
    name,
    slug,
    clubSlug,
    number,
    position,
    country,
    era,
    kind: "Legend",
    image: `/art/players/${slug}`,
  }),
);

const sizes = (sku: string, stock = 15) =>
  ["XS", "S", "M", "L", "XL", "2XL"].map((size, index) => ({
    id: `${sku}-${size}`,
    sku: `${sku}-${size}`,
    size,
    stock: Math.max(0, stock - index * 2),
    reserved: index === 2 ? 2 : 0,
    status:
      stock - index * 2 <= 0
        ? ("OUT_OF_STOCK" as const)
        : stock - index * 2 <= 4
          ? ("LOW_STOCK" as const)
          : ("IN_STOCK" as const),
  }));

const domesticBadgeByLeague: Record<string, string> = {
  "premier-league": "badge-premier-league",
  "la-liga": "badge-la-liga",
  "serie-a": "badge-serie-a",
  bundesliga: "badge-bundesliga",
  "ligue-1": "badge-ligue-1",
};

const seasonalKitTypes: KitType[] = ["Home", "Away", "Third"];
const seasonalProducts = clubs.flatMap((club, clubIndex) =>
  seasons
    .filter((season) => season.slug !== "retro")
    .flatMap((season, seasonIndex) =>
      seasonalKitTypes.map((kitType, kitIndex): Product => {
        const skuRoot =
          `${club.shortName.replace(/[^A-Z0-9]/gi, "").slice(0, 4)}-${season.slug.replace("-", "")}-${kitType[0]}`.toUpperCase();
        const price =
          9400 +
          kitIndex * 350 +
          (4 - seasonIndex) * 180 +
          (clubIndex % 4) * 100;
        const artRoot = `/art/kits/${club.slug}/${season.slug}/${kitType.toLowerCase()}`;
        return {
          id: `kit-${club.slug}-${season.slug}-${kitType.toLowerCase()}`,
          name: `${club.name} ${season.name} ${kitType} Jersey`,
          slug: `${club.slug}-${season.slug}-${kitType.toLowerCase()}-replica-jersey`,
          shortDescription: `${season.name} ${kitType.toLowerCase()} concept shirt`,
          description: `An original Jersey Kits Studio concept for the ${club.name} ${season.name} ${kitType.toLowerCase()} shirt slot. It uses club-inspired colours and independent artwork while licensed supplier photography is pending.`,
          clubSlug: club.slug,
          leagueSlug: club.leagueSlug,
          season: season.name,
          manufacturer: "Jersey Kits Studio",
          category: "Jerseys",
          productType: "Jersey",
          kitType,
          version: "Replica",
          audience: "Unisex",
          sleeve: "Short Sleeve",
          basePrice: price,
          currency: "KES",
          images: [`${artRoot}/front`, `${artRoot}/back`],
          badge: season.current
            ? "NEW"
            : club.featured && kitType === "Home"
              ? "BESTSELLER"
              : undefined,
          rating: 4.5 + ((clubIndex + kitIndex) % 5) / 10,
          reviewCount: 6 + ((clubIndex * 7 + seasonIndex * 3 + kitIndex) % 42),
          featured: Boolean(
            season.current && club.featured && kitType === "Home",
          ),
          officiallyLicensedProduct: false,
          authorizedRetailer: false,
          authenticityNotes:
            "Original development concept; no official club or manufacturer licensing claim.",
          materialDescription:
            "Lightweight recycled performance polyester concept specification.",
          careInstructions:
            "Machine wash cold, inside out. Air dry and do not iron decoration.",
          inventoryTier: season.current
            ? "A"
            : season.slug === "2022-23"
              ? "C"
              : "B",
          variants: sizes(skuRoot, season.current ? 18 : 10),
          personalization: true,
          compatibleBadges: [
            domesticBadgeByLeague[club.leagueSlug],
            "badge-europe",
          ],
        };
      }),
    ),
);

const heritageProducts: Product[] = clubs.map((club, index) => ({
  id: `heritage-${club.slug}`,
  name: `${club.name} Heritage Icon Jersey`,
  slug: `${club.slug}-heritage-icon-retro-jersey`,
  shortDescription: "Heritage-inspired supporter shirt",
  description: `A Jersey Kits Studio heritage concept shaped by ${club.name} colour culture. The accompanying figure artwork is an original silhouette and not a photographic likeness.`,
  clubSlug: club.slug,
  leagueSlug: club.leagueSlug,
  season: "Retro",
  manufacturer: "Heritage Works",
  category: "Retro",
  productType: "Retro Jersey",
  kitType: "Retro",
  version: "Fan",
  audience: "Unisex",
  sleeve: "Short Sleeve",
  basePrice: 11600 + (index % 5) * 200,
  currency: "KES",
  images: [
    `/art/kits/${club.slug}/heritage/retro/front`,
    `/art/kits/${club.slug}/heritage/retro/back`,
    `/art/players/${club.slug}`,
  ],
  badge: "LIMITED",
  rating: 4.7 + (index % 3) / 10,
  reviewCount: 8 + (index % 27),
  featured: club.featured,
  officiallyLicensedProduct: false,
  authorizedRetailer: false,
  authenticityNotes:
    "Original heritage concept; not an original match-worn shirt or licensed reissue.",
  materialDescription: "Midweight heritage-touch recycled polyester.",
  careInstructions: "Gentle cold wash. Air dry.",
  inventoryTier: "C",
  variants: sizes(
    `${club.shortName.replace(/[^A-Z0-9]/gi, "").slice(0, 4)}-HER`,
    8,
  ),
  personalization: false,
  compatibleBadges: [],
}));

const kidsProducts: Product[] = clubs.map((club, index) => ({
  id: `kids-${club.slug}-2026-27-home`,
  name: `${club.name} 2026/27 Kids Home Kit`,
  slug: `${club.slug}-2026-27-kids-home-full-kit`,
  shortDescription: "Kids shirt, shorts and socks set",
  description: `An original Jersey Kits Studio youth concept in ${club.name} colours, supplied as a shirt, shorts and socks set.`,
  clubSlug: club.slug,
  leagueSlug: club.leagueSlug,
  season: "2026/27",
  manufacturer: "Jersey Kits Studio",
  category: "Kids",
  productType: "Full Kit",
  kitType: "Home",
  version: "Replica",
  audience: "Kids",
  sleeve: "Short Sleeve",
  basePrice: 7600 + (index % 4) * 150,
  currency: "KES",
  images: [
    `/art/kits/${club.slug}/2026-27/home/front`,
    `/art/kits/${club.slug}/2026-27/home/back`,
  ],
  badge: "NEW",
  rating: 4.7,
  reviewCount: 5 + (index % 19),
  featured: false,
  officiallyLicensedProduct: false,
  authorizedRetailer: false,
  authenticityNotes:
    "Original development concept; no official licensing claim.",
  materialDescription:
    "Soft recycled performance polyester concept specification.",
  careInstructions: "Machine wash cold with similar colours. Air dry.",
  inventoryTier: "A",
  variants: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"].map(
    (size, sizeIndex) => ({
      id: `${club.shortName}-K-${size}`,
      sku: `${club.shortName}-K-${size}`,
      size,
      stock: 14 - sizeIndex,
      reserved: 0,
      status: "IN_STOCK" as const,
    }),
  ),
  personalization: true,
  compatibleBadges: [domesticBadgeByLeague[club.leagueSlug]],
}));

export const products: Product[] = [
  ...seasonalProducts,
  ...heritageProducts,
  ...kidsProducts,
];

export const competitionBadges: CompetitionBadge[] = [
  ...leagues.map((league) => ({
    id: domesticBadgeByLeague[league.slug],
    name: `${league.name} Sleeve Set`,
    price: 1200,
    currency: "KES" as const,
    competition: league.name,
    eligibleLeagueSlugs: [league.slug],
    eligibleSeasons: seasons
      .filter((season) => season.slug !== "retro")
      .map((season) => season.name),
  })),
  {
    id: "badge-europe",
    name: "European Competition Sleeve Set",
    price: 1500,
    currency: "KES",
    competition: "European Competition",
    eligibleLeagueSlugs: leagues.map((league) => league.slug),
    eligibleSeasons: seasons
      .filter((season) => season.slug !== "retro")
      .map((season) => season.name),
  },
];

export const navigation = [
  { label: "New 26/27", href: "/new" },
  ...leagues.map((league) => ({
    label: league.name,
    href: `/leagues/${league.slug}`,
    leagueSlug: league.slug,
  })),
  { label: "Retro", href: "/retro" },
  { label: "Players", href: "/players" },
  { label: "Kids", href: "/kids" },
  { label: "Women", href: "/women" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Sale", href: "/sale" },
];

export const getClub = (slug: string) =>
  clubs.find((club) => club.slug === slug);
export const getLeague = (slug: string) =>
  leagues.find((league) => league.slug === slug);
export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);
export const getPlayer = (slug: string) =>
  players.find((player) => player.slug === slug);
export const productsForClub = (slug: string) =>
  products.filter((product) => product.clubSlug === slug);
export const productsForLeague = (slug: string) =>
  products.filter((product) => product.leagueSlug === slug);
