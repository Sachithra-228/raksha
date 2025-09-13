import mongoose, { Schema, Document } from "mongoose";

export interface IActivity extends Document {
  _id: string;
  providerId: mongoose.Types.ObjectId;
  title: string;
  category: string;
  difficulty: "Easy" | "Moderate" | "Hard" | "Extreme";
  durationHours: number;
  maxGroup: number;
  basePrice: number;
  addOns: Array<{
    name: string;
    price: number;
  }>;
  inclusions: string[];
  exclusions: string[];
  safetyNotes: string[];
  images: string[];
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const ActivitySchema = new Schema<IActivity>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "Provider",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Moderate", "Hard", "Extreme"],
      required: true,
    },
    durationHours: {
      type: Number,
      required: true,
      min: 0.5,
      max: 168, // 1 week max
    },
    maxGroup: {
      type: Number,
      required: true,
      min: 1,
      max: 100,
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    addOns: [{
      name: {
        type: String,
        required: true,
        trim: true,
      },
      price: {
        type: Number,
        required: true,
        min: 0,
      },
    }],
    inclusions: [{
      type: String,
      trim: true,
    }],
    exclusions: [{
      type: String,
      trim: true,
    }],
    safetyNotes: [{
      type: String,
      trim: true,
    }],
    images: [{
      type: String,
      required: true,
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
ActivitySchema.index({ providerId: 1 });
ActivitySchema.index({ category: 1 });
ActivitySchema.index({ difficulty: 1 });
ActivitySchema.index({ isAvailable: 1 });
ActivitySchema.index({ basePrice: 1 });
ActivitySchema.index({ deletedAt: 1 });

// Text search index
ActivitySchema.index({
  title: "text",
  category: "text",
  inclusions: "text",
});

// Soft delete middleware
ActivitySchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Activity || mongoose.model<IActivity>("Activity", ActivitySchema);
