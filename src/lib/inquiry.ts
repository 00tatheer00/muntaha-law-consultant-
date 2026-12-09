// Shared between the client form and the server action.

export const inquirySubjects = [
  "General Inquiry",
  "Pharmaceutical Law",
  "Nutraceuticals Law",
  "Herbal Products Law",
  "Homeopathic Law",
  "DRAP Matters",
] as const;

export type InquiryField = "name" | "email" | "phone" | "subject" | "message";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
};

export const initialInquiryState: InquiryState = { status: "idle" };
