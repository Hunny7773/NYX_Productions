import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const adminCookieName = "nyx_admin_session";
export const adminSessionMaxAge = 60 * 60 * 6;

function configuredCredentials() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  return username && username.length >= 3 && password && password.length >= 16 ? { username, password } : null;
}

function signature() {
  const credentials = configuredCredentials();
  return credentials ? createHmac("sha256", credentials.password).update(`nyx-admin-session-v1:${credentials.username}`).digest("base64url") : null;
}

function safeEqual(expected: string, supplied: string) {
  const expectedHash = createHmac("sha256", "nyx-auth-compare").update(expected).digest();
  const suppliedHash = createHmac("sha256", "nyx-auth-compare").update(supplied).digest();
  return timingSafeEqual(expectedHash, suppliedHash) && expected.length === supplied.length;
}

export function isAdminConfigured() {
  return configuredCredentials() !== null;
}

export function credentialsMatch(suppliedUsername: string, suppliedPassword: string) {
  const expected = configuredCredentials();
  return expected !== null && safeEqual(expected.username, suppliedUsername) && safeEqual(expected.password, suppliedPassword);
}

export function createAdminSession() {
  return signature();
}

export function isAdminSessionValid(supplied: string | undefined) {
  const expected = signature();
  return Boolean(expected && supplied && safeEqual(expected, supplied));
}
