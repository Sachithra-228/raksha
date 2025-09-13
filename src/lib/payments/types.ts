export interface PaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  description: string;
  returnUrl: string;
  cancelUrl: string;
  notifyUrl: string;
  metadata?: Record<string, any>;
}

export interface PaymentResponse {
  success: boolean;
  paymentUrl?: string;
  paymentId?: string;
  error?: string;
  raw?: any;
}

export interface PaymentStatus {
  paymentId: string;
  status: "pending" | "completed" | "failed" | "cancelled" | "refunded";
  amount: number;
  currency: string;
  transactionId?: string;
  raw?: any;
}

export interface RefundRequest {
  paymentId: string;
  amount: number;
  reason?: string;
}

export interface RefundResponse {
  success: boolean;
  refundId?: string;
  error?: string;
}

export interface PaymentAdapter {
  createPayment(request: PaymentRequest): Promise<PaymentResponse>;
  getPaymentStatus(paymentId: string): Promise<PaymentStatus>;
  processRefund(request: RefundRequest): Promise<RefundResponse>;
  verifyWebhook(payload: any, signature: string): boolean;
}
