import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const theme = request.cookies.get("theme")?.value ?? null;
  const response = NextResponse.json({
    success: true,
    theme,
  });

  response.cookies.set("theme", "dark");

  return response;
}
