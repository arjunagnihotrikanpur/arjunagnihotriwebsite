import "server-only";
import crypto from "crypto";

export const SESSION_COOKIE_NAME = "admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function timingSafeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Compares fixed-length hashes rather than the raw strings directly, so a
// length mismatch on the input doesn't leak timing information either.
export function verifyPassword(password: string): boolean {
  if (!isAdminConfigured()) return false;
  const a = crypto.createHash("sha256").update(password).digest();
  const b = crypto.createHash("sha256").update(getSecret()).digest();
  return crypto.timingSafeEqual(a, b);
}

// Token = "<expiryTimestamp>.<hmacSignature>". Stateless — no session
// store needed — but can't be forged without knowing ADMIN_PASSWORD, and
// naturally expires.
export function createSessionToken(): string {
  const expires = Date.now() + SESSION_DURATION_MS;
  const payload = String(expires);
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || !isAdminConfigured()) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  if (!timingSafeEqualStrings(signature, sign(payload))) return false;
  const expires = Number(payload);
  if (!Number.isFinite(expires) || Date.now() > expires) return false;
  return true;
}

export const SESSION_MAX_AGE_SECONDS = SESSION_DURATION_MS / 1000;
