import { NextResponse } from "next/server";
import { adminCookieName, adminSessionMaxAge, createAdminSession, isAdminConfigured, credentialsMatch } from "@/lib/admin-auth";

const attempts = new Map<string, { count: number; resetsAt: number }>();
const attemptWindowMs = 15 * 60 * 1000;
const maxAttempts = 8;

function response(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return response("Request could not be verified.", 403);
  if (!isAdminConfigured()) return response("Admin login has not been configured on this server.", 503);

  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteKey = forwardedFor?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = attempts.get(remoteKey);
  if (recent && recent.resetsAt > now && recent.count >= maxAttempts) return response("Too many attempts. Please wait 15 minutes and try again.", 429);

  let suppliedUsername = "";
  let suppliedPassword = "";
  try {
    const body = await request.json() as { username?: unknown; password?: unknown };
    if (typeof body.username === "string") suppliedUsername = body.username;
    if (typeof body.password === "string") suppliedPassword = body.password;
  } catch {
    return response("Enter your admin password and try again.", 400);
  }

  if (!credentialsMatch(suppliedUsername, suppliedPassword)) {
    attempts.set(remoteKey, recent && recent.resetsAt > now ? { count: recent.count + 1, resetsAt: recent.resetsAt } : { count: 1, resetsAt: now + attemptWindowMs });
    return response("The password was not correct.", 401);
  }

  attempts.delete(remoteKey);
  const token = createAdminSession();
  if (!token) return response("Admin login is unavailable.", 503);
  const result = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  result.cookies.set(adminCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: adminSessionMaxAge,
  });
  return result;
}
