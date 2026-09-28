import { cardPaymentProvider } from "./card";
import { mockPaymentProvider } from "./mock";
import { mpesaPaymentProvider } from "./mpesa";
import type { PaymentProvider } from "./types";

export function getPaymentProvider(method: "MPESA" | "CARD" | "MOCK"): PaymentProvider {
  if (method === "MPESA") return mpesaPaymentProvider;
  if (method === "CARD") return cardPaymentProvider;
  return mockPaymentProvider;
}
