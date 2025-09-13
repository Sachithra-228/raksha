import crypto from "crypto";
import { PaymentAdapter, PaymentRequest, PaymentResponse, PaymentStatus, RefundRequest, RefundResponse } from "./types";

export class PayHereAdapter implements PaymentAdapter {
  private merchantId: string;
  private secret: string;
  private sandbox: boolean;
  private baseUrl: string;

  constructor() {
    this.merchantId = process.env.PAYHERE_MERCHANT_ID!;
    this.secret = process.env.PAYHERE_SECRET!;
    this.sandbox = process.env.PAYHERE_SANDBOX === "true";
    this.baseUrl = this.sandbox 
      ? "https://sandbox.payhere.lk/pay/checkout" 
      : "https://www.payhere.lk/pay/checkout";
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const paymentData = {
        merchant_id: this.merchantId,
        return_url: request.returnUrl,
        cancel_url: request.cancelUrl,
        notify_url: request.notifyUrl,
        first_name: request.customerName.split(" ")[0],
        last_name: request.customerName.split(" ").slice(1).join(" "),
        email: request.customerEmail,
        phone: request.customerPhone || "",
        address: "No 1, Galle Road",
        city: "Colombo",
        country: "Sri Lanka",
        order_id: request.orderId,
        items: request.description,
        currency: request.currency,
        amount: request.amount.toFixed(2),
        custom_1: JSON.stringify(request.metadata || {}),
      };

      // Generate hash
      const hashString = Object.keys(paymentData)
        .sort()
        .map(key => `${key}=${paymentData[key as keyof typeof paymentData]}`)
        .join("&") + `&merchant_secret=${this.secret}`;

      const hash = crypto.createHash("md5").update(hashString).digest("hex").toUpperCase();

      const formData = new URLSearchParams({
        ...paymentData,
        hash,
      });

      return {
        success: true,
        paymentUrl: `${this.baseUrl}?${formData.toString()}`,
        paymentId: request.orderId,
        raw: paymentData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Payment creation failed",
      };
    }
  }

  async getPaymentStatus(paymentId: string): Promise<PaymentStatus> {
    // PayHere doesn't provide a direct status check API
    // This would typically be handled via webhooks
    return {
      paymentId,
      status: "pending",
      amount: 0,
      currency: "LKR",
    };
  }

  async processRefund(request: RefundRequest): Promise<RefundResponse> {
    // PayHere refund implementation would go here
    // This requires their refund API
    return {
      success: false,
      error: "Refund not implemented for PayHere",
    };
  }

  verifyWebhook(payload: any, signature: string): boolean {
    try {
      const receivedHash = payload.hash;
      delete payload.hash;

      const hashString = Object.keys(payload)
        .sort()
        .map(key => `${key}=${payload[key]}`)
        .join("&") + `&merchant_secret=${this.secret}`;

      const calculatedHash = crypto.createHash("md5").update(hashString).digest("hex").toUpperCase();

      return receivedHash === calculatedHash;
    } catch (error) {
      return false;
    }
  }
}
