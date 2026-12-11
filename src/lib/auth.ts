import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "us_session";
const SESSION_AGE = 60 * 60 * 24 * 7;

export function passwordMatches(password: string) {
  const encoded = process.env.SITE_PASSWORD_HASH;
  if (!encoded) return false;
  const [salt, expected] = encoded.split(":");
  if (!salt || !expected) return false;
  const actual = scryptSync(password, salt, 64);
  const target = Buffer.from(expected, "hex");
  return target.length === actual.length && timingSafeEqual(target, actual);
}

export function hashPassword(password: string, salt: string) {
  return scryptSync(password, salt, 64).toString("hex");
}

function signature(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not configured");
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createSessionToken() {
  const payload = `${Date.now() + SESSION_AGE * 1000}`;
  return `${payload}.${signature(payload)}`;
}

export function validSession(token?: string) {
  if (!token) return false;
  const [payload, supplied] = token.split(".");
  if (!payload || !supplied || !/^\d+$/.test(payload)) return false;
  const expected = signature(payload);
  const a = Buffer.from(supplied, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && timingSafeEqual(a, b) && Number(payload) > Date.now();
}

export async function isAuthenticated() {
  const jar = await cookies();
  return validSession(jar.get(COOKIE_NAME)?.value);
}

export { SESSION_AGE };
