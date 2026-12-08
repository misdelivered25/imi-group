import { z } from "zod";
import { ENQUIRY_SERVICES } from "@/lib/content";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email must be under 255 characters"),
  organisation: z.string().trim().max(150, "Organisation must be under 150 characters").optional().or(z.literal("")),
  phone: z.string().trim().max(40, "Phone number must be under 40 characters").optional().or(z.literal("")),
  service: z.enum(ENQUIRY_SERVICES as [string, ...string[]], { required_error: "Select a service" }),
  subject: z.string().trim().min(3, "Enter an enquiry subject").max(150, "Subject must be under 150 characters"),
  message: z.string().trim().min(20, "Tell us a little more about your enquiry").max(3000, "Message must be under 3,000 characters"),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required so we can respond" }) }),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
