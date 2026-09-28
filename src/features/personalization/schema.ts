import { z } from "zod";

export const personalizationSchema = z.object({
  name: z.string().trim().min(1, "Enter a name").max(12, "Use 12 characters or fewer").regex(/^[A-Za-zÀ-ÖØ-öø-ÿ .'-]+$/, "Use letters, spaces, apostrophes, periods or hyphens only"),
  number: z.coerce.number().int("Use a whole number").min(0, "Number must be 0 or higher").max(99, "Number must be 99 or lower"),
});

export type PersonalizationInput = z.infer<typeof personalizationSchema>;
