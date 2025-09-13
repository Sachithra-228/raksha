import mongoose, { Schema, Document } from "mongoose";

export interface IPayment extends Document {
  _id: string;
  provider: "payhere" | "stripe";
  status: "pending" | "completed" | "failed" | "cancelled" | "refunded";
  amount: number;
  currency: string;
  bookingId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  raw: Record<string, any>;
  refundAmount?: number;
  refundReason?: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    provider: {
      type: String,
      enum: ["payhere", "stripe"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "cancelled", "refunded"],
      default: "pending",
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "LKR",
    },
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    raw: {
      type: Schema.Types.Mixed,
      default: {},
    },
    refundAmount: {
      type: Number,
      min: 0,
    },
    refundReason: {
      type: String,
      maxlength: 500,
      trim: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
PaymentSchema.index({ provider: 1 });
PaymentSchema.index({ status: 1 });
PaymentSchema.index({ bookingId: 1 });
PaymentSchema.index({ userId: 1 });
PaymentSchema.index({ deletedAt: 1 });

// Soft delete middleware
PaymentSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Payment || mongoose.model<IPayment>("Payment", PaymentSchema);
