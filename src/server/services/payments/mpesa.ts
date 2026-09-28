import type { PaymentProvider } from "./types";

export const mpesaPaymentProvider: PaymentProvider = {
  async createPayment() {
    const required = [process.env.MPESA_CONSUMER_KEY, process.env.MPESA_CONSUMER_SECRET, process.env.MPESA_SHORTCODE, process.env.MPESA_PASSKEY, process.env.MPESA_CALLBACK_URL];
    if (required.some((value) => !value)) throw new Error("M-Pesa is not configured. Add the sandbox credentials listed in .env.example.");
    throw new Error("M-Pesa request signing is configured as an integration boundary; connect the approved Daraja client before enabling this method.");
  },
};
