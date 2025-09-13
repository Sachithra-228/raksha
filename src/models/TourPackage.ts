import mongoose, { Schema, Document } from "mongoose";

export interface ITourPackage extends Document {
  _id: string;
  providerId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  nights: number;
  maxParticipants: number;
  minParticipants: number;
  difficulty: "Easy" | "Moderate" | "Challenging";
  cities: string[];
  category: "Cultural" | "Adventure" | "Wildlife" | "Beach" | "Historical" | "Spiritual";
  hotelTier: "standard" | "comfort" | "premium" | "luxury";
  basePricePerPerson: number;
  inclusions: string[];
  exclusions: string[];
  images: string[];
  itinerary: Array<{
    day: number;
    city: string;
    activities: string[];
    accommodation?: string;
  }>;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const TourPackageSchema = new Schema<ITourPackage>(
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
    description: {
      type: String,
      required: true,
      maxlength: 2000,
      trim: true,
    },
    nights: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
    },
    maxParticipants: {
      type: Number,
      required: true,
      min: 1,
      max: 50,
    },
    minParticipants: {
      type: Number,
      required: true,
      min: 1,
      max: 50,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Moderate", "Challenging"],
      required: true,
    },
    cities: [{
      type: String,
      required: true,
      trim: true,
    }],
    category: {
      type: String,
      enum: ["Cultural", "Adventure", "Wildlife", "Beach", "Historical", "Spiritual"],
      required: true,
    },
    hotelTier: {
      type: String,
      enum: ["standard", "comfort", "premium", "luxury"],
      required: true,
    },
    basePricePerPerson: {
      type: Number,
      required: true,
      min: 0,
    },
    inclusions: [{
      type: String,
      trim: true,
    }],
    exclusions: [{
      type: String,
      trim: true,
    }],
    images: [{
      type: String,
      required: true,
    }],
    itinerary: [{
      day: {
        type: Number,
        required: true,
        min: 1,
      },
      city: {
        type: String,
        required: true,
        trim: true,
      },
      activities: [{
        type: String,
        trim: true,
      }],
      accommodation: {
        type: String,
        trim: true,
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
TourPackageSchema.index({ providerId: 1 });
TourPackageSchema.index({ nights: 1 });
TourPackageSchema.index({ category: 1 });
TourPackageSchema.index({ difficulty: 1 });
TourPackageSchema.index({ hotelTier: 1 });
TourPackageSchema.index({ isAvailable: 1 });
TourPackageSchema.index({ basePricePerPerson: 1 });
TourPackageSchema.index({ deletedAt: 1 });

// Text search index
TourPackageSchema.index({
  title: "text",
  description: "text",
  cities: "text",
  inclusions: "text",
});

// Soft delete middleware
TourPackageSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.TourPackage || mongoose.model<ITourPackage>("TourPackage", TourPackageSchema);
