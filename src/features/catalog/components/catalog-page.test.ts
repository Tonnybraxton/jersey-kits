import { describe, expect, it } from "vitest";

import { clubs, leagues, products } from "@/data/catalog";
import { filterAndSortProducts } from "./catalog-page";

describe("filterAndSortProducts", () => {
  it("filters by audience and kit type", () => {
    const result = filterAndSortProducts(products, {
      audience: "Kids",
      kitType: "Home",
    });
    expect(
      result.every(
        (product) => product.audience === "Kids" && product.kitType === "Home",
      ),
    ).toBe(true);
  });

  it("sorts prices ascending", () => {
    const result = filterAndSortProducts(products, { sort: "price-asc" });
    expect(result[0].basePrice).toBeLessThanOrEqual(
      result.at(-1)?.basePrice ?? 0,
    );
  });

  it("includes every 2026/27 top-five league club", () => {
    expect(clubs).toHaveLength(96);
    expect(
      Object.fromEntries(
        leagues.map((league) => [
          league.slug,
          clubs.filter((club) => club.leagueSlug === league.slug).length,
        ]),
      ),
    ).toEqual({
      "premier-league": 20,
      "la-liga": 20,
      "serie-a": 20,
      bundesliga: 18,
      "ligue-1": 18,
    });
  });

  it("gives every club five home, away and third seasons plus heritage and kids", () => {
    for (const club of clubs) {
      const clubProducts = products.filter(
        (product) => product.clubSlug === club.slug,
      );
      const seasonal = clubProducts.filter(
        (product) =>
          product.audience === "Unisex" &&
          ["Home", "Away", "Third"].includes(product.kitType),
      );
      expect(seasonal).toHaveLength(15);
      expect(new Set(seasonal.map((product) => product.season))).toEqual(
        new Set(["2022/23", "2023/24", "2024/25", "2025/26", "2026/27"]),
      );
      expect(clubProducts.some((product) => product.kitType === "Retro")).toBe(
        true,
      );
      expect(clubProducts.some((product) => product.audience === "Kids")).toBe(
        true,
      );
    }
  });
});
