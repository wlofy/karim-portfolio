import { NextRequest, NextResponse } from "next/server";
import {
  checkPassword,
  isConfigured,
  sessionToken,
  SESSION_COOKIE,
} from "@/lib/admin-auth";

const isProd = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  if (!isConfigured()) {
    return NextResponse.json(
      {
        error:
          "No admin password is set. Add ADMIN_PASSWORD (and ADMIN_SESSION_SECRET) in your environment.",
      },
      { status: 500 },
    );
  }

  const { password } = await req.json().catch(() => ({ password: "" }));
  if (typeof password !== "string" || !checkPassword(password)) {
    // Slow down scripted brute-force attempts.
    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return res;
}
