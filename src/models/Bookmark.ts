import mongoose, { Schema, type Model } from "mongoose";
import type { IBookmark } from "@/types";

const BookmarkSchema = new Schema<IBookmark>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

BookmarkSchema.index({ userId: 1, doctorId: 1 }, { unique: true });

export const BookmarkModel: Model<IBookmark> =
  (mongoose.models.Bookmark as Model<IBookmark>) ||
  mongoose.model<IBookmark>("Bookmark", BookmarkSchema);

export const Bookmark = BookmarkModel;
