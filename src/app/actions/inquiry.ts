"use server";

import { z } from "zod";
import { getAdminDb, firebaseConfigured } from "@/lib/firebase/admin";

// NOTE: Both actions write to the SAME Firestore collection ("inquiries") with
// the SAME fields as before. The only change is one extra optional field,
// "source" (which page / ad the lead came from). Old records are unaffected.

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20)
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(1, "Please select a service."),
  budget: z.string().trim().min(1, "Please select a budget range."),
  city: z.string().trim().min(1, "Please select your city."),
  details: z.string().trim().min(10, "Please add a few details about your project.").max(2000),
});

export type InquiryFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof inquirySchema>, string>>;
};

function cleanSource(value: FormDataEntryValue | null): string {
  return String(value ?? "")
    .trim()
    .slice(0, 300);
}

export async function submitInquiry(
  _prevState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    city: String(formData.get("city") ?? ""),
    details: String(formData.get("details") ?? ""),
  };
  const source = cleanSource(formData.get("source"));

  const parsed = inquirySchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: InquiryFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof fieldErrors;
      fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  if (!firebaseConfigured) {
    // Firebase hasn't been connected yet. Logging server-side so the
    // submission isn't silently lost during local development/testing.
    console.warn(
      "[inquiry] Firebase is not configured — submission was not saved:",
      parsed.data,
    );
    return {
      status: "error",
      message:
        "This form is not fully connected yet. Please call or WhatsApp us directly for now.",
    };
  }

  try {
    const db = getAdminDb();
    await db!.collection("inquiries").add({
      ...parsed.data,
      leadType: "full",
      ...(source ? { source } : {}),
      createdAt: new Date().toISOString(),
      status: "new",
    });
    return {
      status: "success",
      message: "Thank you! I will call or message you within one business day.",
    };
  } catch (error) {
    console.error("[inquiry] Failed to write to Firestore:", error);
    return {
      status: "error",
      message: "Something went wrong. Please try again, or call / WhatsApp us directly.",
    };
  }
}

// --- Quick contact: a deliberately tiny alternative (name + phone only)
// for visitors who'd bail at the full form. Same Firestore collection, so
// it shows up in the same /admin inquiry list, just tagged differently.

const quickContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(20),
});

export type QuickContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof quickContactSchema>, string>>;
};

export async function submitQuickContact(
  _prevState: QuickContactState,
  formData: FormData,
): Promise<QuickContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };
  const source = cleanSource(formData.get("source"));

  const parsed = quickContactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: QuickContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof fieldErrors;
      fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  if (!firebaseConfigured) {
    console.warn(
      "[quick-contact] Firebase is not configured — submission was not saved:",
      parsed.data,
    );
    return {
      status: "error",
      message: "This form is not fully connected yet. Please call or WhatsApp us directly for now.",
    };
  }

  try {
    const db = getAdminDb();
    await db!.collection("inquiries").add({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: "",
      service: "",
      budget: "",
      city: "",
      details: "(Quick contact — requested a callback, no details given)",
      leadType: "quick",
      ...(source ? { source } : {}),
      createdAt: new Date().toISOString(),
      status: "new",
    });
    return { status: "success", message: "Thank you! I will call you back shortly." };
  } catch (error) {
    console.error("[quick-contact] Failed to write to Firestore:", error);
    return {
      status: "error",
      message: "Something went wrong. Please call or WhatsApp us directly for now.",
    };
  }
}
