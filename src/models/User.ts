import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password?: string;
  role: "customer" | "provider" | "admin" | "superadmin";
  phone?: string;
  locale: "en" | "si" | "ta";
  image?: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["customer", "provider", "admin", "superadmin"],
      default: "customer",
    },
    phone: {
      type: String,
      trim: true,
    },
    locale: {
      type: String,
      enum: ["en", "si", "ta"],
      default: "en",
    },
    image: {
      type: String,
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
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ deletedAt: 1 });

// Soft delete middleware
UserSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
