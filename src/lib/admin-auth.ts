import "server-only";
import crypto from "crypto";

/*
 * Auth for the local /admin content manager.
 * Dev-only: every admin route refuses to run in production, so nothing is
 * exposed on the deployed static site. A signed httpOnly cookie holds the
 * session; the password lives in .env.local (never committed).
 */

const PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const SECRET = process.env.ADMIN_SESSION_SECRET ?? "insecure-dev-secret";

export const SESSION_COOKIE = "kz_admin";

/** Admin routes only operate in local development. */
export function isDev() {
  return process.env.NODE_ENV !== "production";
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

/** True when a submitted password matches ADMIN_PASSWORD (constant-time). */
export function checkPassword(pw: string) {
  if (!PASSWORD) return false; // no password configured -> deny
  return safeEqual(pw, PASSWORD);
}

/** The session token we set on successful login. */
export function sessionToken() {
  return crypto
    .createHmac("sha256", SECRET)
    .update(`authed:${PASSWORD}`)
    .digest("hex");
}

/** Validate a cookie's session token. */
export function isValidSession(token: string | undefined) {
  if (!token || !PASSWORD) return false;
  return safeEqual(token, sessionToken());
}

/** Whether a password has been configured at all. */
export function isConfigured() {
  return Boolean(PASSWORD);
}
