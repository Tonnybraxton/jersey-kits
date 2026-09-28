import { beforeEach, describe, expect, it } from "vitest";

import { useWishlistStore } from "./store";

describe("guest wishlist", () => {
  beforeEach(() => { localStorage.clear(); useWishlistStore.setState({ productIds: [] }); });

  it("adds and removes a product persistently", () => {
    useWishlistStore.getState().toggle("product-1");
    expect(useWishlistStore.getState().productIds).toEqual(["product-1"]);
    expect(localStorage.getItem("jersey-kits-wishlist")).toContain("product-1");
    useWishlistStore.getState().toggle("product-1");
    expect(useWishlistStore.getState().productIds).toEqual([]);
  });
});
