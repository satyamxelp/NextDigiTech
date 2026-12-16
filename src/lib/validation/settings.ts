import { z } from "zod";

const httpUrl = z.union([
  z.literal(""),
  z.url({ protocol: /^https?$/, error: "Enter a full address starting with https://" }).max(300),
]);
const phone = z
  .string()
  .trim()
  .max(30)
  .refine((v) => !v || (/^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7), "Enter a valid number");

export const settingsSchema = z.object({
  contact_email: z.union([z.literal(""), z.email("Enter a valid email address")]),
  whatsapp_number: phone.refine((v) => !v || v.startsWith("+"), "Start with + and the country code"),
  phone,
  booking_url: httpUrl,
  instagram_url: httpUrl,
  facebook_url: httpUrl,
  linkedin_url: httpUrl,
  x_url: httpUrl,
  youtube_url: httpUrl,
});
