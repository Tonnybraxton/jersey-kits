import { describe, expect, it } from "vitest";
import { searchCatalog } from "./search";
describe("searchCatalog", () => { it("understands football-specific multi-term searches", () => { const results = searchCatalog("barcelona kids"); expect(results.products.some((product) => product.clubSlug === "barcelona" && product.audience === "Kids")).toBe(true); }); it("finds retro club products", () => { expect(searchCatalog("retro milan").products.length).toBeGreaterThan(0); }); });
