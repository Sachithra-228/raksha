import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  _id: string;
  userId: mongoose.Types.ObjectId;
  serviceType: "vehicle" | "activity" | "photography" | "tour";
  serviceId: mongoose.Types.ObjectId;
  bookingId: mongoose.Types.ObjectId;
  rating: number;
  text: string;
  images: string[];
  isVerified: boolean;
  isModerated: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    serviceType: {
      type: String,
      enum: ["vehicle", "activity", "photography", "tour"],
      required: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    text: {
      type: String,
      required: true,
      maxlength: 1000,
      trim: true,
    },
    images: [{
      type: String,
    }],
    isVerified: {
      type: Boolean,
      default: false,
    },
    isModerated: {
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
ReviewSchema.index({ userId: 1 });
ReviewSchema.index({ serviceType: 1, serviceId: 1 });
ReviewSchema.index({ bookingId: 1 });
ReviewSchema.index({ rating: 1 });
ReviewSchema.index({ isModerated: 1 });
ReviewSchema.index({ deletedAt: 1 });

// Text search index
ReviewSchema.index({
  text: "text",
});

// Soft delete middleware
ReviewSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Review || mongoose.model<IReview>("Review", ReviewSchema);
