import mongoose, { Schema, Document } from "mongoose";

export interface IProvider extends Document {
  _id: string;
  userId: mongoose.Types.ObjectId;
  type: "driver" | "activity" | "photographer";
  payoutAccount?: {
    bankName: string;
    accountNumber: string;
    accountHolderName: string;
  };
  ratingAvg: number;
  ratingCount: number;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const ProviderSchema = new Schema<IProvider>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["driver", "activity", "photographer"],
      required: true,
    },
    payoutAccount: {
      bankName: String,
      accountNumber: String,
      accountHolderName: String,
    },
    ratingAvg: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ratingCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isApproved: {
      type: Boolean,
      default: false,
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
ProviderSchema.index({ userId: 1 });
ProviderSchema.index({ type: 1 });
ProviderSchema.index({ isApproved: 1 });
ProviderSchema.index({ deletedAt: 1 });

// Soft delete middleware
ProviderSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Provider || mongoose.model<IProvider>("Provider", ProviderSchema);
