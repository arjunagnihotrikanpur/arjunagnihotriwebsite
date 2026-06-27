"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { z } from "zod";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/admin-session";
import { createPost, updatePost, deletePost } from "@/lib/posts";

const postSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug must be lowercase, hyphenated words only."),
  excerpt: z.string().trim().min(10).max(300),
  content: z.string().trim().min(20),
  category: z.string().trim().min(2).max(60),
  published: z.boolean(),
});

// Server actions are reachable as direct endpoints regardless of which page
// rendered the form, so this re-checks the session independently rather
// than trusting that only the protected layout could have called it.
async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    redirect("/admin/login");
  }
}

function parseFormData(formData: FormData) {
  return postSchema.parse({
    title: String(formData.get("title") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    excerpt: String(formData.get("excerpt") ?? ""),
    content: String(formData.get("content") ?? ""),
    category: String(formData.get("category") ?? ""),
    published: formData.get("published") === "on",
  });
}

export async function createPostAction(formData: FormData) {
  await requireAdmin();
  const data = parseFormData(formData);
  const id = await createPost(data);
  revalidatePath("/blog");
  redirect(`/admin/posts/${id}`);
}

export async function updatePostAction(id: string, formData: FormData) {
  await requireAdmin();
  const data = parseFormData(formData);
  await updatePost(id, data);
  revalidatePath("/blog");
  revalidatePath(`/blog/${data.slug}`);
  redirect("/admin");
}

export async function deletePostAction(id: string) {
  await requireAdmin();
  await deletePost(id);
  revalidatePath("/blog");
  redirect("/admin");
}
