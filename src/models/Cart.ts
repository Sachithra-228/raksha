import mongoose, { Schema, Document } from "mongoose";

export interface ICart extends Document {
  _id: string;
  userId: mongoose.Types.ObjectId;
  items: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface ICartItem extends Document {
  _id: string;
  cartId: mongoose.Types.ObjectId;
  serviceType: "vehicle" | "activity" | "photography" | "tour";
  serviceId: mongoose.Types.ObjectId;
  start: Date;
  end: Date;
  quantity: number;
  meta: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const CartSchema = new Schema<ICart>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: [{
      type: Schema.Types.ObjectId,
      ref: "CartItem",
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

const CartItemSchema = new Schema<ICartItem>(
  {
    cartId: {
      type: Schema.Types.ObjectId,
      ref: "Cart",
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
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    meta: {
      type: Schema.Types.Mixed,
      default: {},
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
CartSchema.index({ userId: 1 });
CartSchema.index({ deletedAt: 1 });

CartItemSchema.index({ cartId: 1 });
CartItemSchema.index({ serviceType: 1, serviceId: 1 });
CartItemSchema.index({ deletedAt: 1 });

// Soft delete middleware
CartSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

CartItemSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export const Cart = mongoose.models.Cart || mongoose.model<ICart>("Cart", CartSchema);
export const CartItem = mongoose.models.CartItem || mongoose.model<ICartItem>("CartItem", CartItemSchema);
