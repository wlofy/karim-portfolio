import "server-only";
import crypto from "crypto";

/*
 * Auth for the /admin content manager.
 * A signed httpOnly cookie holds the session; the password + secret live in
 * environment variables (.env.local locally, Vercel env vars in production).
 * The session token is an HMAC of the secret, so it can't be forged without it.
 */

const PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const SECRET = process.env.ADMIN_SESSION_SECRET ?? "insecure-dev-secret";

export const SESSION_COOKIE = "kz_admin";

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
