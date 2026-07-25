import type { LeadStatus } from "@/config/business";

export interface LeadRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface DashboardSummary {
  total: number;
  new: number;
  contacted: number;
}
