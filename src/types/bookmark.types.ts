import type { Types } from "mongoose";

export interface IBookmark {
  _id?: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  doctorId: Types.ObjectId | string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ToggleBookmarkResult {
  success: boolean;
  isBookmarked: boolean;
  message?: string;
  error?: string;
}
