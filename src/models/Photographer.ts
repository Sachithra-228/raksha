import mongoose, { Schema, Document } from "mongoose";

export interface IPhotographer extends Document {
  _id: string;
  providerId: mongoose.Types.ObjectId;
  genres: string[];
  hourlyRate: number;
  dayRate: number;
  portfolio: string[];
  serviceRadiusKm: number;
  languages: string[];
  equipment: string[];
  bio: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const PhotographerSchema = new Schema<IPhotographer>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "Provider",
      required: true,
    },
    genres: [{
      type: String,
      required: true,
      trim: true,
    }],
    hourlyRate: {
      type: Number,
      required: true,
      min: 0,
    },
    dayRate: {
      type: Number,
      required: true,
      min: 0,
    },
    portfolio: [{
      type: String,
      required: true,
    }],
    serviceRadiusKm: {
      type: Number,
      required: true,
      min: 0,
      max: 1000,
    },
    languages: [{
      type: String,
      required: true,
      trim: true,
    }],
    equipment: [{
      type: String,
      trim: true,
    }],
    bio: {
      type: String,
      maxlength: 1000,
      trim: true,
    },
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
PhotographerSchema.index({ providerId: 1 });
PhotographerSchema.index({ genres: 1 });
PhotographerSchema.index({ isAvailable: 1 });
PhotographerSchema.index({ hourlyRate: 1 });
PhotographerSchema.index({ dayRate: 1 });
PhotographerSchema.index({ deletedAt: 1 });

// Text search index
PhotographerSchema.index({
  genres: "text",
  bio: "text",
  equipment: "text",
});

// Soft delete middleware
PhotographerSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Photographer || mongoose.model<IPhotographer>("Photographer", PhotographerSchema);
