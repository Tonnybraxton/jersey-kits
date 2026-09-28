import { clubs, leagues, players, products as developmentProducts } from "@/data/catalog";
import type { Product } from "@/data/types";

export function searchCatalog(query: string, products: Product[] = developmentProducts) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = (value: string) => terms.every((term) => value.toLowerCase().includes(term));
  return {
    products: products.filter((product) => matches([product.name, product.shortDescription, product.description, product.season, product.kitType, product.version, product.audience, product.manufacturer, product.category].join(" "))),
    clubs: clubs.filter((club) => matches(`${club.name} ${club.country}`)),
    players: players.filter((player) => matches(`${player.name} ${player.position} ${player.country}`)),
    leagues: leagues.filter((league) => matches(`${league.name} ${league.country}`)),
  };
}
