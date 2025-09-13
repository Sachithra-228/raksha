import mongoose, { Schema, Document } from "mongoose";

export interface IAvailability extends Document {
  _id: string;
  ownerType: "provider" | "vehicle" | "activity" | "photographer" | "tour";
  ownerId: mongoose.Types.ObjectId;
  date: Date;
  slots: Array<{
    start: Date;
    end: Date;
    quantity: number;
    price?: number;
  }>;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const AvailabilitySchema = new Schema<IAvailability>(
  {
    ownerType: {
      type: String,
      enum: ["provider", "vehicle", "activity", "photographer", "tour"],
      required: true,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    slots: [{
      start: {
        type: Date,
        required: true,
      },
      end: {
        type: Date,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 0,
      },
      price: {
        type: Number,
        min: 0,
      },
    }],
    isAvailable: {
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
AvailabilitySchema.index({ ownerType: 1, ownerId: 1 });
AvailabilitySchema.index({ date: 1 });
AvailabilitySchema.index({ isAvailable: 1 });
AvailabilitySchema.index({ deletedAt: 1 });

// Compound index for efficient queries
AvailabilitySchema.index({ ownerType: 1, ownerId: 1, date: 1 });

// Soft delete middleware
AvailabilitySchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Availability || mongoose.model<IAvailability>("Availability", AvailabilitySchema);
