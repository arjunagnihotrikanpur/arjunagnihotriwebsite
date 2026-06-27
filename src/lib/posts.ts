import "server-only";
import { getAdminDb, firebaseConfigured } from "@/lib/firebase/admin";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

type PostInput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
};

const COLLECTION = "posts";

// Any read in this file can legitimately fail for reasons that aren't
// "Firebase is broken" — most commonly a composite index that hasn't
// finished building yet (Firestore needs one whenever a query combines a
// where() with an orderBy() on a different field; it logs a direct
// "create it here" link the first time this happens — click that link,
// wait a minute or two for the index to build, and it resolves itself).
// Crashing the whole page over this is worse than just showing an empty
// list, so every read below is defensive.
function logFirestoreReadError(context: string, error: unknown) {
  console.error(
    `[posts] ${context} failed — returning empty/fallback instead of crashing the page.`,
    error,
  );
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  if (!firebaseConfigured) return [];
  try {
    const db = getAdminDb();
    const snapshot = await db!
      .collection(COLLECTION)
      .where("published", "==", true)
      .orderBy("createdAt", "desc")
      .get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Omit<BlogPost, "id">) }));
  } catch (error) {
    logFirestoreReadError("getPublishedPosts", error);
    return [];
  }
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!firebaseConfigured) return null;
  try {
    const db = getAdminDb();
    const snapshot = await db!
      .collection(COLLECTION)
      .where("slug", "==", slug)
      .where("published", "==", true)
      .limit(1)
      .get();
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...(doc.data() as Omit<BlogPost, "id">) };
  } catch (error) {
    logFirestoreReadError(`getPublishedPostBySlug(${slug})`, error);
    return null;
  }
}

// --- Admin-only reads/writes below. Always gate calls to these behind the
// session check in the admin layout/proxy — this file does not re-check
// auth itself. ---

export async function getAllPostsAdmin(): Promise<BlogPost[]> {
  if (!firebaseConfigured) return [];
  try {
    const db = getAdminDb();
    const snapshot = await db!.collection(COLLECTION).orderBy("createdAt", "desc").get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Omit<BlogPost, "id">) }));
  } catch (error) {
    logFirestoreReadError("getAllPostsAdmin", error);
    return [];
  }
}

export async function getPostByIdAdmin(id: string): Promise<BlogPost | null> {
  if (!firebaseConfigured) return null;
  try {
    const db = getAdminDb();
    const doc = await db!.collection(COLLECTION).doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...(doc.data() as Omit<BlogPost, "id">) };
  } catch (error) {
    logFirestoreReadError(`getPostByIdAdmin(${id})`, error);
    return null;
  }
}

export async function createPost(input: PostInput): Promise<string> {
  const db = getAdminDb();
  if (!db) throw new Error("Firebase is not configured.");
  const now = new Date().toISOString();
  const ref = await db.collection(COLLECTION).add({
    ...input,
    createdAt: now,
    updatedAt: now,
  });
  return ref.id;
}

export async function updatePost(id: string, input: PostInput): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new Error("Firebase is not configured.");
  await db
    .collection(COLLECTION)
    .doc(id)
    .set({ ...input, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function deletePost(id: string): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new Error("Firebase is not configured.");
  await db.collection(COLLECTION).doc(id).delete();
}

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  budget: string;
  city: string;
  details: string;
  status: string;
  leadType?: "full" | "quick";
  createdAt: string;
};

export async function getRecentInquiriesAdmin(limit = 10): Promise<Inquiry[]> {
  if (!firebaseConfigured) return [];
  try {
    const db = getAdminDb();
    const snapshot = await db!
      .collection("inquiries")
      .orderBy("createdAt", "desc")
      .limit(limit)
      .get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Inquiry);
  } catch (error) {
    logFirestoreReadError("getRecentInquiriesAdmin", error);
    return [];
  }
}
