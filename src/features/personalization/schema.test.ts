import { describe, expect, it } from "vitest";

import { personalizationSchema } from "./schema";

describe("personalizationSchema", () => {
  it("accepts a valid football shirt name and number", () => {
    expect(personalizationSchema.safeParse({ name: "TONNY", number: 7 }).success).toBe(true);
  });

  it("rejects script input and impossible numbers", () => {
    expect(personalizationSchema.safeParse({ name: "<script>", number: 100 }).success).toBe(false);
  });
});
