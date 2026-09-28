import { getClub, getPlayer } from "@/data/catalog";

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
  const requestedSlug = (await params).slug;
  const player = getPlayer(requestedSlug);
  const club = player ? getClub(player.clubSlug) : getClub(requestedSlug);
  if (!club) return new Response("Not found", { status: 404 });
  const figureName = player?.name ?? `${club.name} club icon`;
  const figureNumber = player?.number ?? 10;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 900" role="img" aria-label="Original editorial silhouette celebrating ${escapeXml(figureName)}">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${club.primaryColor}"/><stop offset="1" stop-color="${club.tertiaryColor ?? club.secondaryColor}"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="20" stdDeviation="18" flood-opacity=".25"/></filter></defs>
    <rect width="720" height="900" fill="url(#bg)"/><circle cx="590" cy="130" r="210" fill="${club.secondaryColor}" opacity=".12"/><path d="M0 720 720 470v430H0Z" fill="#111" opacity=".18"/>
    <g filter="url(#shadow)"><circle cx="360" cy="208" r="82" fill="#181816"/><path d="M286 278c-58 28-95 86-98 165l-12 260h368l-12-260c-3-79-40-137-98-165-41 28-107 28-148 0Z" fill="${club.primaryColor}" stroke="${club.secondaryColor}" stroke-width="7"/><path d="M190 402 72 574l64 44 113-143M530 402l118 172-64 44-113-143" fill="none" stroke="${club.primaryColor}" stroke-width="62" stroke-linecap="round"/><path d="M310 294c16 28 84 28 100 0" fill="none" stroke="${club.secondaryColor}" stroke-width="12"/><text x="360" y="505" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="122" font-weight="900" fill="${club.secondaryColor}">${figureNumber}</text></g>
    <path d="M38 52h148" stroke="${club.secondaryColor}" stroke-width="5"/><text x="40" y="82" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="900" letter-spacing="3" fill="${club.secondaryColor}">ORIGINAL SILHOUETTE</text>
  </svg>`;
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
