import { getClub } from "@/data/catalog";

const escapeXml = (value: string) =>
  value.replace(
    /[<>&"']/g,
    (character) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
      })[character] ?? character,
  );
const hash = (value: string) =>
  [...value].reduce(
    (sum, character) => (sum * 31 + character.charCodeAt(0)) >>> 0,
    7,
  );

export async function GET(
  _: Request,
  {
    params,
  }: {
    params: Promise<{
      slug: string;
      season: string;
      kit: string;
      view: string;
    }>;
  },
) {
  const { slug, season, kit, view } = await params;
  const club = getClub(slug);
  if (
    !club ||
    !["home", "away", "third", "retro"].includes(kit) ||
    !["front", "back"].includes(view)
  )
    return new Response("Not found", { status: 404 });
  const primary =
    kit === "home"
      ? club.primaryColor
      : kit === "away"
        ? club.secondaryColor
        : (club.tertiaryColor ??
          (club.secondaryColor.toLowerCase() === "#ffffff"
            ? "#202126"
            : "#f1e8d6"));
  const secondary =
    kit === "home"
      ? club.secondaryColor
      : kit === "away"
        ? club.primaryColor
        : club.primaryColor;
  const detail = club.tertiaryColor ?? secondary;
  const variation = hash(`${slug}-${season}-${kit}`) % 4;
  const seasonLabel =
    season === "heritage" ? "HERITAGE" : season.replace("-", "/");
  const pattern =
    variation === 0
      ? `<path d="M245 190h310M225 255h350M210 320h380M200 385h400M205 450h390M220 515h360" stroke="${secondary}" stroke-width="18" opacity=".2"/>`
      : variation === 1
        ? `<path d="M300 130h46v470h-46zm77 0h46v470h-46zm77 0h46v470h-46z" fill="${secondary}" opacity=".22"/>`
        : variation === 2
          ? `<path d="m220 170 360 360m-360-260 270 270m-270-70 180 180" stroke="${secondary}" stroke-width="28" opacity=".22"/>`
          : `<circle cx="400" cy="340" r="140" fill="none" stroke="${secondary}" stroke-width="22" opacity=".18"/><circle cx="400" cy="340" r="78" fill="none" stroke="${secondary}" stroke-width="14" opacity=".18"/>`;
  const face =
    view === "front"
      ? `<path d="M330 111c14 33 126 33 140 0" fill="none" stroke="${secondary}" stroke-width="18"/><path d="M372 154h56v34h-56z" fill="${secondary}" opacity=".9"/><text x="400" y="354" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="25" font-weight="900" letter-spacing="3" fill="${secondary}">${escapeXml(club.shortName)}</text><text x="400" y="390" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" letter-spacing="3" fill="${secondary}" opacity=".75">JERSEY KITS CONCEPT</text>`
      : `<text x="400" y="290" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="800" letter-spacing="5" fill="${secondary}">${escapeXml(club.shortName)}</text><text x="400" y="430" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="150" font-weight="900" fill="${secondary}">12</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="${escapeXml(`${club.name} ${seasonLabel} ${kit} ${view} original concept`)}">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${primary}" stop-opacity=".16"/><stop offset="1" stop-color="${detail}" stop-opacity=".28"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="24" stdDeviation="22" flood-opacity=".18"/></filter><clipPath id="shirt"><path d="M288 128 205 166 91 290l83 78 54-56v349c110 49 234 49 344 0V312l54 56 83-78-114-124-83-38c-12 47-212 47-224 0Z"/></clipPath></defs>
    <rect width="800" height="1000" fill="#f2f1eb"/><rect x="28" y="28" width="744" height="944" rx="34" fill="url(#bg)"/>
    <text x="58" y="82" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="900" letter-spacing="3" fill="#111">${escapeXml(club.name.toUpperCase())}</text><text x="742" y="82" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="#111">${seasonLabel} · ${kit.toUpperCase()}</text>
    <g filter="url(#s)"><path d="M288 128 205 166 91 290l83 78 54-56v349c110 49 234 49 344 0V312l54 56 83-78-114-124-83-38c-12 47-212 47-224 0Z" fill="${primary}" stroke="${secondary}" stroke-width="6"/> <g clip-path="url(#shirt)">${pattern}</g>${face}<path d="M205 166c34 43 70 50 105 55M595 166c-34 43-70 50-105 55" fill="none" stroke="${detail}" stroke-width="10" opacity=".7"/></g>
    <text x="400" y="864" text-anchor="middle" font-family="Georgia,serif" font-size="46" font-weight="700" fill="#111">${escapeXml(club.name)}</text><text x="400" y="900" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" letter-spacing="4" fill="#555">ORIGINAL DEVELOPMENT ARTWORK · NOT LICENSED</text>
  </svg>`;
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
