import { PayHereAdapter } from "./payhere";
import { StripeAdapter } from "./stripe";
import { PaymentAdapter } from "./types";

export class PaymentService {
  private adapters: Map<string, PaymentAdapter> = new Map();

  constructor() {
    // Initialize adapters
    if (process.env.PAYHERE_MERCHANT_ID) {
      this.adapters.set("payhere", new PayHereAdapter());
    }
    
    if (process.env.STRIPE_SECRET_KEY) {
      this.adapters.set("stripe", new StripeAdapter());
    }
  }

  getAdapter(provider: string): PaymentAdapter | null {
    return this.adapters.get(provider) || null;
  }

  getDefaultAdapter(): PaymentAdapter | null {
    // Prefer PayHere for Sri Lanka, fallback to Stripe
    return this.getAdapter("payhere") || this.getAdapter("stripe");
  }

  getAvailableAdapters(): string[] {
    return Array.from(this.adapters.keys());
  }
}

export const paymentService = new PaymentService();
export * from "./types";
