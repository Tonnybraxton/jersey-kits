export interface PaymentRequest { orderNumber: string; amount: number; currency: string; email: string; phone: string }
export interface PaymentResult { provider: string; reference: string; status: "PENDING" | "REQUIRES_ACTION" | "SANDBOX_SIMULATED"; redirectUrl?: string; customerMessage: string }
export interface PaymentProvider { createPayment(request: PaymentRequest): Promise<PaymentResult> }
