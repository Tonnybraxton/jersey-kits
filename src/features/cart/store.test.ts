import { beforeEach, describe, expect, it } from "vitest";

import { useCartStore } from "./store";

describe("guest cart", () => {
  beforeEach(() => { localStorage.clear(); useCartStore.setState({ lines: [], open: false }); });

  it("persists configured cart lines", () => {
    useCartStore.getState().addLine({ lineId: "p:v:custom:TONNY:7", productId: "p", slug: "shirt", name: "Shirt", image: "/shirt.svg", size: "M", sku: "SKU-M", price: 1000, currency: "KES", quantity: 1, personalization: { mode: "custom", name: "TONNY", number: 7, price: 100 } });
    expect(useCartStore.getState().lines).toHaveLength(1);
    const stored = JSON.parse(localStorage.getItem("jersey-kits-cart") ?? "{}") as { state?: { lines?: unknown[] } };
    expect(stored.state?.lines).toHaveLength(1);
  });
});
