import { scryptSync } from "node:crypto";
import { describe, expect, it } from "vitest";

import { verifyPassword } from "./password";

describe("verifyPassword", () => {
  it("accepts the matching scrypt password and rejects another", () => {
    const salt = "2f66726f6d2d746573742d73616c74";
    const encoded = scryptSync("correct horse battery staple", salt, 64).toString("hex");
    const stored = `scrypt$${salt}$${encoded}`;
    expect(verifyPassword("correct horse battery staple", stored)).toBe(true);
    expect(verifyPassword("incorrect password", stored)).toBe(false);
  });
});
