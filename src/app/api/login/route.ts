import { NextResponse } from "next/server";
import { COOKIE_NAME, createSessionToken, passwordMatches, SESSION_AGE } from "@/lib/auth";

const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: Request) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const entry = attempts.get(address);
  if (entry && entry.until > now && entry.count >= 6) {
    return NextResponse.json({ error: "Too many tries. Please wait a little and try again." }, { status: 429 });
  }
  let values: { username?: string; password?: string; remember?: boolean };
  try { values = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const usernameOk = Boolean(process.env.SITE_USERNAME && values.username === process.env.SITE_USERNAME);
  if (!usernameOk || !values.password || !passwordMatches(values.password)) {
    attempts.set(address, { count: entry && entry.until > now ? entry.count + 1 : 1, until: now + 15 * 60_000 });
    return NextResponse.json({ error: "Oops, meri jaan! Try our little secret again. ♡" }, { status: 401 });
  }
  attempts.delete(address);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, createSessionToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", ...(values.remember ? { maxAge: SESSION_AGE } : {}) });
  return response;
}
