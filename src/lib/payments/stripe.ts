import Stripe from "stripe";
import { PaymentAdapter, PaymentRequest, PaymentResponse, PaymentStatus, RefundRequest, RefundResponse } from "./types";

export class StripeAdapter implements PaymentAdapter {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2025-08-27.basil",
    });
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const session = await this.stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: request.currency.toLowerCase(),
              product_data: {
                name: request.description,
              },
              unit_amount: Math.round(request.amount * 100), // Convert to cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: request.returnUrl,
        cancel_url: request.cancelUrl,
        metadata: {
          orderId: request.orderId,
          ...request.metadata,
        },
        customer_email: request.customerEmail,
      });

      return {
        success: true,
        paymentUrl: session.url!,
        paymentId: session.id,
        raw: session,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Payment creation failed",
      };
    }
  }

  async getPaymentStatus(paymentId: string): Promise<PaymentStatus> {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(paymentId);
      
      let status: PaymentStatus["status"] = "pending";
      if (session.payment_status === "paid") {
        status = "completed";
      } else if (session.payment_status === "unpaid") {
        status = "failed";
      }

      return {
        paymentId,
        status,
        amount: (session.amount_total || 0) / 100, // Convert from cents
        currency: session.currency?.toUpperCase() || "USD",
        transactionId: session.payment_intent as string,
        raw: session,
      };
    } catch (error) {
      return {
        paymentId,
        status: "failed",
        amount: 0,
        currency: "USD",
      };
    }
  }

  async processRefund(request: RefundRequest): Promise<RefundResponse> {
    try {
      const refund = await this.stripe.refunds.create({
        payment_intent: request.paymentId,
        amount: Math.round(request.amount * 100), // Convert to cents
        reason: request.reason ? "requested_by_customer" : undefined,
        metadata: {
          reason: request.reason || "",
        },
      });

      return {
        success: true,
        refundId: refund.id,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Refund failed",
      };
    }
  }

  verifyWebhook(payload: any, signature: string): boolean {
    try {
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;
      this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
      return true;
    } catch (error) {
      return false;
    }
  }
}
