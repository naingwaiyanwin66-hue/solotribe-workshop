import { Schema, model, models } from "mongoose";
import { LEAD_STATUSES } from "@/config/business";

const leadSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: LEAD_STATUSES,
      default: "new",
    },
  },
  {
    timestamps: true,
  },
);

export interface LeadDocument {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  status: (typeof LEAD_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

export const Lead = models.Lead || model("Lead", leadSchema);
