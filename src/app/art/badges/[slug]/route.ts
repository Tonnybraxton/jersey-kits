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

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const club = getClub((await params).slug);
  if (!club) return new Response("Not found", { status: 404 });
  const letters = club.shortName.slice(0, 4);
  const tertiary = club.tertiaryColor ?? club.secondaryColor;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 250" role="img" aria-label="${escapeXml(club.name)} original development badge">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${club.primaryColor}"/><stop offset="1" stop-color="${tertiary}"/></linearGradient></defs>
    <path d="M110 8 201 40v74c0 59-36 104-91 128-55-24-91-69-91-128V40z" fill="url(#g)" stroke="${club.secondaryColor}" stroke-width="9"/>
    <path d="M110 28 181 52v61c0 47-27 82-71 104-44-22-71-57-71-104V52z" fill="none" stroke="${club.secondaryColor}" stroke-opacity=".7" stroke-width="3"/>
    <circle cx="110" cy="90" r="42" fill="${club.secondaryColor}" fill-opacity=".14"/>
    <text x="110" y="103" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="36" font-weight="900" fill="${club.secondaryColor}">${escapeXml(letters)}</text>
    <path d="M72 145h76" stroke="${club.secondaryColor}" stroke-width="5"/>
    <text x="110" y="174" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="${club.secondaryColor}">JERSEY KITS</text>
    <text x="110" y="193" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8" letter-spacing="1.5" fill="${club.secondaryColor}">CONCEPT CREST</text>
  </svg>`;
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
