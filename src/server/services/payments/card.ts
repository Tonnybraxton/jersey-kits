import type { PaymentProvider } from "./types";

export const cardPaymentProvider: PaymentProvider = {
  async createPayment() {
    if (!process.env.CARD_PAYMENT_SECRET_KEY) throw new Error("Card payments are not configured.");
    throw new Error("Connect the configured card provider's hosted checkout or payment-intent adapter. Raw card details must never reach this server.");
  },
};
