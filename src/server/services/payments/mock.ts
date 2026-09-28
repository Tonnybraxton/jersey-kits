import type { PaymentProvider } from "./types";

export const mockPaymentProvider: PaymentProvider = {
  async createPayment(request) {
    if (process.env.NODE_ENV === "production" && process.env.PAYMENTS_MODE !== "mock") throw new Error("Sandbox payment is disabled in production");
    return { provider: "sandbox", reference: `mock_${crypto.randomUUID()}`, status: "SANDBOX_SIMULATED", customerMessage: `Sandbox simulation recorded for ${request.currency} ${request.amount}. No money was charged.` };
  },
};
