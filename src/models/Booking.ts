import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  _id: string;
  userId: mongoose.Types.ObjectId;
  serviceType: "vehicle" | "activity" | "photography" | "tour";
  serviceId: mongoose.Types.ObjectId;
  start: Date;
  end: Date;
  headcount: number;
  price: {
    subtotal: number;
    taxes: number;
    fees: number;
    total: number;
    currency: string;
  };
  status: "pending" | "confirmed" | "cancelled" | "completed";
  paymentId?: string;
  pickupLocation?: {
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  dropoffLocation?: {
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  specialRequests?: string;
  addOns?: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const BookingSchema = new Schema<IBooking>(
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
    start: {
      type: Date,
      required: true,
    },
    end: {
      type: Date,
      required: true,
    },
    headcount: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      subtotal: {
        type: Number,
        required: true,
        min: 0,
      },
      taxes: {
        type: Number,
        required: true,
        min: 0,
      },
      fees: {
        type: Number,
        required: true,
        min: 0,
      },
      total: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        default: "LKR",
      },
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    paymentId: {
      type: String,
    },
    pickupLocation: {
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    dropoffLocation: {
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    specialRequests: {
      type: String,
      maxlength: 500,
      trim: true,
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
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
    }],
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
BookingSchema.index({ userId: 1 });
BookingSchema.index({ serviceType: 1, serviceId: 1 });
BookingSchema.index({ status: 1 });
BookingSchema.index({ start: 1, end: 1 });
BookingSchema.index({ deletedAt: 1 });

// Soft delete middleware
BookingSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);
