import mongoose, { Schema, Document } from "mongoose";

export interface IPromoCode extends Document {
  _id: string;
  code: string;
  discountType: "percent" | "amount";
  value: number;
  validFrom: Date;
  validTo: Date;
  maxUses: number;
  used: number;
  minSpend?: number;
  serviceTypes?: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const PromoCodeSchema = new Schema<IPromoCode>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    discountType: {
      type: String,
      enum: ["percent", "amount"],
      required: true,
    },
    value: {
      type: Number,
      required: true,
      min: 0,
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validTo: {
      type: Date,
      required: true,
    },
    maxUses: {
      type: Number,
      required: true,
      min: 1,
    },
    used: {
      type: Number,
      default: 0,
      min: 0,
    },
    minSpend: {
      type: Number,
      min: 0,
    },
    serviceTypes: [{
      type: String,
      enum: ["vehicle", "activity", "photography", "tour"],
    }],
    isActive: {
      type: Boolean,
      default: true,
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
PromoCodeSchema.index({ code: 1 });
PromoCodeSchema.index({ isActive: 1 });
PromoCodeSchema.index({ validFrom: 1, validTo: 1 });
PromoCodeSchema.index({ deletedAt: 1 });

// Soft delete middleware
PromoCodeSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.PromoCode || mongoose.model<IPromoCode>("PromoCode", PromoCodeSchema);
