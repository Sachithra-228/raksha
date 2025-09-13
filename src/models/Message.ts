import mongoose, { Schema, Document } from "mongoose";

export interface IMessageThread extends Document {
  _id: string;
  bookingId: mongoose.Types.ObjectId;
  participants: mongoose.Types.ObjectId[];
  lastMessage?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface IMessage extends Document {
  _id: string;
  threadId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  text: string;
  attachments: string[];
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const MessageThreadSchema = new Schema<IMessageThread>(
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
      unique: true,
    },
    participants: [{
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }],
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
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

const MessageSchema = new Schema<IMessage>(
  {
    threadId: {
      type: Schema.Types.ObjectId,
      ref: "MessageThread",
      required: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      maxlength: 2000,
      trim: true,
    },
    attachments: [{
      type: String,
    }],
    isRead: {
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
MessageThreadSchema.index({ bookingId: 1 });
MessageThreadSchema.index({ participants: 1 });
MessageThreadSchema.index({ deletedAt: 1 });

MessageSchema.index({ threadId: 1 });
MessageSchema.index({ senderId: 1 });
MessageSchema.index({ isRead: 1 });
MessageSchema.index({ deletedAt: 1 });

// Soft delete middleware
MessageThreadSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

MessageSchema.pre(/^find/, function () {
  if (!(this as any).getQuery().deletedAt) {
    (this as any).where({ deletedAt: null });
  }
});

export const MessageThread = mongoose.models.MessageThread || mongoose.model<IMessageThread>("MessageThread", MessageThreadSchema);
export const Message = mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema);
