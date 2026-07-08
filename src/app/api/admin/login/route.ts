import { NextRequest, NextResponse } from "next/server";
import {
  checkPassword,
  isConfigured,
  isDev,
  sessionToken,
  SESSION_COOKIE,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  if (!isDev()) {
    return NextResponse.json(
      { error: "The admin panel is only available in local development." },
      { status: 403 },
    );
  }
  if (!isConfigured()) {
    return NextResponse.json(
      { error: "Set ADMIN_PASSWORD in .env.local, then restart the dev server." },
      { status: 500 },
    );
  }

  const { password } = await req.json().catch(() => ({ password: "" }));
  if (typeof password !== "string" || !checkPassword(password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return res;
}
