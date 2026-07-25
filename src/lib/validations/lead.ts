import { z } from "zod";
import { LEAD_STATUSES } from "@/config/business";

export const createLeadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(120, "Full name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .transform((value) => value.toLowerCase()),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .transform((value) => value || undefined),
  company: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .transform((value) => value || undefined),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message.")
    .max(2000, "Message is too long."),
});

export const updateLeadStatusSchema = z.object({
  status: z.enum(LEAD_STATUSES as [string, ...string[]], {
    message: "Please choose a valid lead status.",
  }),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadStatusInput = z.infer<typeof updateLeadStatusSchema>;
