"use server";

import { z } from "zod";
import { getAdminDb, firebaseConfigured } from "@/lib/firebase/admin";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(20)
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(1, "Select a service."),
  budget: z.string().trim().min(1, "Select a budget range."),
  city: z.string().trim().min(1, "Select your city."),
  details: z.string().trim().min(10, "Add a few details about your project.").max(2000),
});

export type InquiryFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof inquirySchema>, string>>;
};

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
        "This form isn't fully connected yet — Firebase setup is pending. Please email or call directly for now.",
    };
  }

  try {
    const db = getAdminDb();
    await db!.collection("inquiries").add({
      ...parsed.data,
      leadType: "full",
      createdAt: new Date().toISOString(),
      status: "new",
    });
    return { status: "success", message: "Thanks — we'll be in touch within one business day." };
  } catch (error) {
    console.error("[inquiry] Failed to write to Firestore:", error);
    return {
      status: "error",
      message: "Something went wrong submitting the form. Please try again or email us directly.",
    };
  }
}

// --- Quick contact: a deliberately tiny alternative (name + phone only)
// for visitors who'd bail at the full form. Same Firestore collection, so
// it shows up in the same /admin inquiry list, just tagged differently.

const quickContactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(20),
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
      message: "This form isn't fully connected yet. Please call or WhatsApp directly for now.",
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
      createdAt: new Date().toISOString(),
      status: "new",
    });
    return { status: "success", message: "Got it — we'll call you back shortly." };
  } catch (error) {
    console.error("[quick-contact] Failed to write to Firestore:", error);
    return {
      status: "error",
      message: "Something went wrong. Please call or WhatsApp us directly for now.",
    };
  }
}
