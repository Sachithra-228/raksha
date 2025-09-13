import mongoose, { Schema, Document } from "mongoose";

export interface IVehicle extends Document {
  _id: string;
  providerId: mongoose.Types.ObjectId;
  category: "Super Luxury SUVs" | "Luxury SUVs" | "Sedan Cars" | "Mini Coaches" | "Luxury Vans";
  make: string;
  vehicleModel: string;
  year: number;
  seats: number;
  luggage: number;
  transmission: "Manual" | "Automatic";
  images: string[];
  basePricePerDay: number;
  pricePerKm: number;
  pricePerHour: number;
  includedKm: number;
  excessKmRate: number;
  features: string[];
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const VehicleSchema = new Schema<IVehicle>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "Provider",
      required: true,
    },
    category: {
      type: String,
      enum: ["Super Luxury SUVs", "Luxury SUVs", "Sedan Cars", "Mini Coaches", "Luxury Vans"],
      required: true,
    },
    make: {
      type: String,
      required: true,
      trim: true,
    },
    vehicleModel: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1990,
      max: new Date().getFullYear() + 1,
    },
    seats: {
      type: Number,
      required: true,
      min: 1,
      max: 50,
    },
    luggage: {
      type: Number,
      required: true,
      min: 0,
    },
    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
      required: true,
    },
    images: [{
      type: String,
      required: true,
    }],
    basePricePerDay: {
      type: Number,
      required: true,
      min: 0,
    },
    pricePerKm: {
      type: Number,
      required: true,
      min: 0,
    },
    pricePerHour: {
      type: Number,
      required: true,
      min: 0,
    },
    includedKm: {
      type: Number,
      required: true,
      min: 0,
    },
    excessKmRate: {
      type: Number,
      required: true,
      min: 0,
    },
    features: [{
      type: String,
      trim: true,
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
VehicleSchema.index({ providerId: 1 });
VehicleSchema.index({ category: 1 });
VehicleSchema.index({ isAvailable: 1 });
VehicleSchema.index({ basePricePerDay: 1 });
VehicleSchema.index({ deletedAt: 1 });

// Text search index
VehicleSchema.index({
  make: "text",
  vehicleModel: "text",
  features: "text",
});

// Soft delete middleware
VehicleSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Vehicle || mongoose.model<IVehicle>("Vehicle", VehicleSchema);
