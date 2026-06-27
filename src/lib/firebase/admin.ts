import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

// This file only ever runs on the server (the "server-only" import above
// throws a build error if anything tries to import it into client code).
//
// This is ONLY used for Firestore (storing inquiries + blog posts) — admin
// panel login is a separate, simpler password-based system, see
// src/lib/admin-session.ts. Until these three env vars are set, every
// function below is a safe no-op — pages that depend on Firestore render an
// empty/fallback state instead of crashing the build. See README.md.

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
// Private keys from env vars often have literal "\n" instead of real newlines.
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

export const firebaseConfigured = Boolean(projectId && clientEmail && privateKey);

let app: App | null = null;

function getFirebaseApp(): App | null {
  if (!firebaseConfigured) return null;
  if (getApps().length > 0) return getApps()[0];
  if (app) return app;

  app = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
  return app;
}

export function getAdminDb(): Firestore | null {
  const instance = getFirebaseApp();
  return instance ? getFirestore(instance) : null;
}
