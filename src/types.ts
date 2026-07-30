// src/types.ts

export interface EnquiryFormData {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  businessType: string;
  service: string;
  message: string;

  existingBusiness: "Yes" | "No" | "";
  ongoingSupport: "Yes" | "No" | "";
  consultation: "Yes" | "No" | "";

  contactMethod: "Email" | "Phone" | "";

  agree: boolean;
}