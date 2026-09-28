import { describe, expect, it } from "vitest";
import { checkoutSchema } from "./schema";

describe("checkoutSchema", () => {
  it("supports guest checkout without a user id", () => {
    const result = checkoutSchema.safeParse({ email: "fan@example.com", phone: "+254700000000", firstName: "Amina", lastName: "Fan", address: "12 Stadium Road", city: "Nairobi", county: "Nairobi", countryCode: "KE", shippingMethod: "PICKUP", paymentMethod: "MOCK", lines: [{ productId: "p1", variantId: "v1", quantity: 1 }] });
    expect(result.success).toBe(true);
  });
});
